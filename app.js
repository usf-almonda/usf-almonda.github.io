// USF — site público + área de profissionais (férias e formação)
// Não é preciso editar este ficheiro: as definições estão em config.js
const CFG = window.USF_CONFIG || {};
const U = CFG.usf || {};
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl = u => /^https:\/\//.test(String(u||'')) ? u : '';
const pad = n => String(n).padStart(2,'0');
const DOM = String(CFG.dominioEmail||'').toLowerCase().replace(/^@/,'');
const okDomain = e => !DOM || String(e).toLowerCase().endsWith('@'+DOM);

const GROUPS = [{k:'med',l:'Médico(a) especialista',p:'Médicos especialistas'},{k:'int',l:'Médico(a) interno(a)',p:'Médicos internos',excl:true},{k:'enf',l:'Enfermeiro(a)',p:'Enfermeiros'},{k:'sec',l:'Secretário(a) clínico(a)',p:'Secretários clínicos'}];
const EXCL = new Set(GROUPS.filter(g=>g.excl).map(g=>g.k)); // grupos que não contam para limites nem totais
const COLORS = ['#e6194b','#3cb44b','#4363d8','#f58231','#911eb4','#0fa3b1','#d6336c','#7cb518','#b8860b','#008080','#9a6324','#800000','#5c5cff','#ff6f91','#2f4858','#c77dff','#e9a800','#6b8e23'];
const MESES = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const MS = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
const WD = ['S','T','Q','Q','S','S','D'];
const TYPES = {F:'Férias', T:'Formação'};
const okColor = c => /^#[0-9a-fA-F]{6}$/.test(c) ? c : '#888888';
const okGroup = g => GROUPS.some(x => x.k === g) ? g : null;
const admins = (CFG.admins || []).map(e => String(e).toLowerCase().trim());
const RULES = CFG.regras || {};
const LIM = typeof RULES.limiteAusencia === 'number' ? RULES.limiteAusencia : 0.5;
const LIMMES = RULES.limitePorMes || {}; const limM = m => typeof LIMMES[m+1]==='number' ? LIMMES[m+1] : LIM;
const EFE = RULES.efetivos || {};
const folderSvg = '<svg width="26" height="22" viewBox="0 0 26 22" aria-hidden="true"><path d="M1 4a3 3 0 0 1 3-3h6l3 3h9a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3z" fill="#f2c12e"/><path d="M1 8h24v10a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3z" fill="#f7d35c"/></svg>';

/* ================= PÁGINA PÚBLICA ================= */
const TOPICS = [
  {id:'horarios', titulo:'Horários e contactos', resumo:'Sede em Torres Novas e Pólo da Olaia: horários, telefones, emails e moradas.', custom:'horarios'},
  ...(U.seccoes||[]),
  {id:'contactos-uteis', titulo:'Contactos úteis', resumo:'SNS 24, emergência, hospital, bombeiros e GNR.', custom:'uteis'},
  {id:'quem-somos', titulo:'Quem somos', resumo:'Missão, visão, valores e a equipa da USF Almonda.', custom:'sobre'}
];
const topicIds = new Set(TOPICS.map(t=>t.id));

function renderShell(){
  document.title = U.nome || 'USF';
  $('bNome').textContent = U.nome || 'USF';
  $('bUls').textContent = U.uls || '';
  if (U.logo) $('logo').src = U.logo; else $('logo').hidden = true;
  $('hNome').textContent = U.nome || '';
  $('hLema').textContent = U.lema || '';
  if (U.avisoTopo){ const nt=$('notice'); nt.hidden=false; nt.textContent=U.avisoTopo; $('pub').insertBefore(nt,$('pubView')); nt.style.cssText='margin:24px auto -18px;text-align:left;width:calc(min(1180px,100%) - 2*max(4vw,18px));border:1px solid #f1e2a6;border-radius:12px;padding:12px 18px'; }
  const L0=(U.locais||[])[0];
  $('quick').innerHTML = (L0&&L0.telefone?`<a class="pill" href="tel:${esc(L0.telefone.replace(/\s/g,''))}">Ligar · ${esc(L0.telefone)}</a>`:'')+
    `<a class="pill" href="#horarios">Horários e contactos</a><a class="pill" href="#aberta">Doença aguda</a><a class="pill urg" href="#fora">Urgência · 112</a>`;
  $('foot').innerHTML = `${esc(U.nome||'')} · ${esc(U.uls||'')}<br>${(U.locais||[]).map(l=>esc(l.nome+' — '+(l.morada||''))).join('<br>')}${safeUrl(U.facebook)?`<br><a href="${esc(U.facebook)}" target="_blank" rel="noopener">Facebook</a>`:''}`;
  for (const el of document.querySelectorAll('.dom')) el.textContent = DOM;
}
function renderPubHome(){
  const order=[...TOPICS.filter(t=>t.id==='quem-somos'),...TOPICS.filter(t=>t.id!=='quem-somos')];
  $('pubView').innerHTML = `<section class="sec view"><div class="wrap">
    <h2>Em que podemos ajudar?</h2><p class="sub">Escolha um tema.</p>
    <div class="topics stagger">${order.map(t=>{const q=t.id==='quem-somos'; return `<a class="topic${t.destaque?' hl':''}" href="#${esc(t.id)}"${q?' style="background:linear-gradient(160deg,#eef7f1 0%,#ddeee4 100%);border-color:#bcd9c7"':''}><span class="t">${esc(t.titulo)}</span>${t.resumo?`<span class="d">${esc(t.resumo)}</span>`:''}</a>`}).join('')}</div>
  </div></section>`;
}
function renderTopic(id){
  const t = TOPICS.find(x=>x.id===id); let body='';
  if (t.custom==='horarios'){
    body = `<div class="locs">${(U.locais||[]).map(l=>`<div class="loc"><h3>${esc(l.nome)}</h3>
      ${(l.horario||[]).map(([d,h])=>`<div class="kv"><span>${esc(d)}</span><span>${esc(h)}</span></div>`).join('')}
      ${l.telefone?`<a class="tel" href="tel:${esc(l.telefone.replace(/\s/g,''))}">${esc(l.telefone)}</a>`:''}
      ${l.email?`<p style="margin:4px 0;overflow-wrap:anywhere"><a href="mailto:${esc(l.email)}">${esc(l.email)}</a></p>`:''}
      ${l.morada?`<p class="addr">${esc(l.morada)}</p>`:''}</div>`).join('')}</div>
      <p class="note">Mantenha os seus dados e contactos atualizados junto do secretariado clínico.</p>`;
  } else if (t.custom==='uteis'){
    body = `<div class="uteis">${(U.contactosUteis||[]).map(([n,v])=>`<a href="tel:${esc(String(v).replace(/\s/g,''))}"><span>${esc(n)}</span><span>${esc(v)}</span></a>`).join('')}</div>`+
      ((U.links||[]).length?`<div class="facts" style="margin-top:22px">${U.links.filter(([,u])=>safeUrl(u)).map(([n,u])=>`<a class="fact" style="text-decoration:none;color:inherit" href="${esc(u)}" target="_blank" rel="noopener"><h3>${esc(n)} ↗</h3></a>`).join('')}</div>`:'');
  } else if (t.custom==='sobre'){
    const Q=U.quemSomos||{}, H2=t=>`<h2 style="font-size:22px;color:var(--green);margin:30px 0 8px">${t}</h2>`, G='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(200px,100%),1fr));gap:10px;margin:14px 0';
    body = `${Q.missao?`${H2('Missão')}<p class="lead">${esc(Q.missao)}</p>`:''}
      ${Q.visao?`${H2('Visão')}<p>${esc(Q.visao)}</p>`:''}
      ${(Q.valores||[]).length?`${H2('Valores')}<div class="chips">${Q.valores.map(v=>`<span style="border:1px solid var(--line);background:#fff;border-radius:999px;padding:7px 14px;font-size:15px">${esc(v)}</span>`).join('')}</div>`:''}
      ${(Q.factos||[]).length?`${H2('A unidade')}<div style="${G}">${Q.factos.map(([k,v])=>`<div class="fact"><p class="mute" style="margin:0">${esc(k)}</p><h3 style="margin:2px 0 0">${esc(v)}</h3></div>`).join('')}</div>`:''}
      ${(Q.equipa||[]).length?`${H2('A nossa equipa')}<div style="${G}">${Q.equipa.map(([n,v])=>`<div class="fact" style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><span>${esc(n)}</span><span style="font-size:26px;font-weight:500;color:var(--green)">${esc(v)}</span></div>`).join('')}</div>${Q.fonte?`<p class="mute">${esc(Q.fonte)}</p>`:''}`:''}
      ${safeUrl(Q.link)?`<p style="margin-top:26px"><a class="btn" style="display:inline-flex;align-items:center;text-decoration:none" href="${esc(Q.link)}" target="_blank" rel="noopener">Ver a USF Almonda no BI dos Cuidados de Saúde Primários ↗</a></p>`:''}
      ${safeUrl(U.facebook)?`<p>Acompanhe também as novidades da USF no <a href="${esc(U.facebook)}" target="_blank" rel="noopener">Facebook</a>.</p>`:''}`;
  } else {
    body = `${t.texto?`<p class="lead">${esc(t.texto)}</p>`:''}
      ${t.cartoes?`<div class="facts">${t.cartoes.map(([a,b])=>`<div class="fact"><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('')}</div>`:''}
      ${t.itens?`<ul>${t.itens.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
      ${t.nota?`<p class="note">${esc(t.nota)}</p>`:''}`;
  }
  const others = TOPICS.filter(x=>x.id!==id);
  $('pubView').innerHTML = `<section class="sec view"><div class="wrap"><article class="article">
    <a class="crumb" href="#inicio">← Todos os temas</a>
    <h1>${esc(t.titulo)}</h1>${body}
    <div class="more"><h3>Outros temas</h3><div class="chips">${others.map(x=>`<a href="#${esc(x.id)}">${esc(x.titulo)}</a>`).join('')}</div></div>
  </article></div></section>`;
}

/* ================= ROUTING ================= */
function route(){
  const h = location.hash.slice(1);
  const area = h === 'area';
  $('pub').hidden = area; $('area').hidden = !area;
  $('lnkArea').hidden = area; $('lnkPub').hidden = !area; $('notice').hidden = area || !U.avisoTopo;
  if (area){ startArea(); window.scrollTo(0,0); return; }
  const isTopic = topicIds.has(h);
  $('pub').classList.toggle('topicmode', isTopic);
  if (isTopic) renderTopic(h); else renderPubHome();
  window.scrollTo(0,0);
}
window.addEventListener('hashchange', route);

/* ================= FERIADOS ================= */
const holCache = {};
function easter(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return Date.UTC(y,mo-1,da)}
function holidays(y){
  if (holCache[y]) return holCache[y];
  const H = {}; const add=(t,n)=>{const d=new Date(t);H[`${y}-${pad(d.getUTCMonth()+1)}-${pad(d.getUTCDate())}`]=n};
  [['01-01','Ano Novo'],['04-25','25 de Abril'],['05-01','Dia do Trabalhador'],['06-10','Dia de Portugal'],['08-15','Assunção'],['10-05','Implantação da República'],['11-01','Todos os Santos'],['12-01','Restauração da Independência'],['12-08','Imaculada Conceição'],['12-25','Natal']].forEach(([md,n])=>H[`${y}-${md}`]=n);
  const E = easter(y), D = 864e5;
  add(E-2*D,'Sexta-feira Santa'); add(E,'Páscoa'); add(E+60*D,'Corpo de Deus');
  if (CFG.carnavalBloqueado) add(E-47*D,'Carnaval');
  for (const [n,off] of Object.entries(CFG.feriadosMoveis||{})) if (typeof off==='number') add(E+off*D,n);
  for (const [md,n] of Object.entries(CFG.feriadosExtra||{})) if (/^\d\d-\d\d$/.test(md)) H[`${y}-${md}`]=n;
  return holCache[y]=H;
}
const iso=(y,m,d)=>`${y}-${pad(m+1)}-${pad(d)}`;
const dim=(y,m)=>new Date(Date.UTC(y,m+1,0)).getUTCDate();
const dow=(y,m,d)=>(new Date(Date.UTC(y,m,d)).getUTCDay()+6)%7;
const isOff=(y,m,d)=>dow(y,m,d)>4||!!holidays(y)[iso(y,m,d)];

/* ================= ARMAZENAMENTO ================= */
const DEMO = !(CFG.firebase && CFG.firebase.apiKey);
function demoStore(){
  const K='usfDemo'; const load=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return {}}};
  let st=load(); const fix=()=>{st.users=st.users||{};st.profs=st.profs||{};st.config=st.config||{}}; fix();
  const L={auth:[],profs:[],cfg:{}};
  const persist=()=>{try{localStorage.setItem(K,JSON.stringify(st))}catch(e){}};
  const fire=()=>{L.profs.forEach(f=>f(JSON.parse(JSON.stringify(st.profs))));for(const n in L.cfg)L.cfg[n].forEach(f=>f(st.config[n]||null))};
  window.addEventListener('storage',e=>{if(e.key===K){st=load();fix();fire()}});
  const me=()=>st.session&&st.users[st.session]?{uid:st.users[st.session].uid,email:st.session}:null;
  const tick=f=>setTimeout(f,60);
  const enter=async e=>{e=e.toLowerCase();if(!st.users[e])st.users[e]={uid:'u'+Math.random().toString(36).slice(2,10)};st.session=e;persist();L.auth.forEach(f=>f(me()))};
  return {
    onAuth:cb=>{L.auth.push(cb);tick(()=>cb(me()))},
    login:enter, signup:enter, reset:async()=>{},
    logout:async()=>{st.session=null;persist();L.auth.forEach(f=>f(null))},
    watchProfs:cb=>{L.profs.push(cb);tick(()=>cb(JSON.parse(JSON.stringify(st.profs))));return()=>{L.profs=L.profs.filter(f=>f!==cb)}},
    saveProf:async(uid,data)=>{st.profs[uid]=JSON.parse(JSON.stringify(data));persist();tick(fire)},
    delProf:async uid=>{delete st.profs[uid];persist();tick(fire)},
    watchCfg:(n,cb)=>{(L.cfg[n]=L.cfg[n]||[]).push(cb);tick(()=>cb(st.config[n]||null));return()=>{L.cfg[n]=L.cfg[n].filter(f=>f!==cb)}},
    saveCfg:async(n,data)=>{st.config[n]=data;persist();tick(fire)},
    isAdmin:()=>true
  };
}
async function firebaseStore(){
  const base='https://www.gstatic.com/firebasejs/10.12.2/';
  const [{initializeApp},A,F]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);
  const app=initializeApp(CFG.firebase); const auth=A.getAuth(app); const db=F.getFirestore(app);
  try{auth.languageCode='pt'}catch(e){}
  return {
    onAuth:cb=>A.onAuthStateChanged(auth,u=>cb(u?{uid:u.uid,email:(u.email||'').toLowerCase()}:null)),
    login:(e,p)=>A.signInWithEmailAndPassword(auth,e,p),
    signup:(e,p)=>A.createUserWithEmailAndPassword(auth,e,p),
    reset:e=>A.sendPasswordResetEmail(auth,e),
    logout:()=>A.signOut(auth),
    watchProfs:(cb,err)=>F.onSnapshot(F.collection(db,'profissionais'),s=>{const o={};s.forEach(d=>o[d.id]=d.data());cb(o)},err),
    saveProf:(uid,data)=>F.setDoc(F.doc(db,'profissionais',uid),data),
    delProf:uid=>F.deleteDoc(F.doc(db,'profissionais',uid)),
    watchCfg:(n,cb,err)=>F.onSnapshot(F.doc(db,'config',n),s=>cb(s.exists()?s.data():null),err),
    saveCfg:(n,data)=>F.setDoc(F.doc(db,'config',n),data),
    isAdmin:email=>admins.includes(email)
  };
}

/* ================= ESTADO ================= */
let api=null, started=false, user=null, isAdmin=false;
let profs={};
let unsub=[];
let year=Math.max(new Date().getFullYear(), 2027);
let tab='ini';
let editUid=null, local=null, history=[], dirty=false, saving=false, saveTimer=null, paint=null, suppress=false;
let form={grupo:null,cor:null,editing:false};
let mapMonth=0, mapFilter='all', cntFilter='all', rmArmed=null, avisos=null, loaded=false;

function normProf(x){
  x=x||{}; const g=okGroup(x.grupo); if(!g) return null;
  const dias={}; if(x.dias&&typeof x.dias==='object') for(const [k,v] of Object.entries(x.dias)) if(/^\d{4}-\d\d-\d\d$/.test(k)&&(v==='F'||v==='T')) dias[k]=v;
  return {nome:String(x.nome||'Sem nome').slice(0,40),grupo:g,cor:okColor(x.cor),email:String(x.email||''),dias};
}

/* ======= ausências e limites ======= */
function groupSize(g){ if(EXCL.has(g)) return 0; const n=Object.values(profs).filter(p=>p.grupo===g).length; return Math.max((typeof EFE[g]==='number'&&EFE[g]>0)?EFE[g]:0, n); }
const alertFrom=(size,m)=>Math.ceil(size*limM(m)-1e-9)+1;
function teamSize(){ return GROUPS.filter(g=>!g.excl).reduce((s,g)=>s+groupSize(g.k),0); }
function dayStats(k, src){ // src: profs com possíveis alterações locais
  const r={all:{F:0,T:0}}; for(const g of GROUPS) r[g.k]={F:0,T:0};
  for(const p of Object.values(src)){ const v=p.dias[k]; if(v){ r[p.grupo][v]++; if(!EXCL.has(p.grupo)) r.all[v]++; } }
  return r;
}
const isOver=(n,size,m)=>size>0&&n>Math.ceil(size*limM(m)-1e-9);
function liveProfs(){ if(!local||!editUid) return profs; return {...profs,[editUid]:local}; }

/* ================= LOGIN ================= */
let lgMode='login';
function setLgMode(m){
  lgMode=m; $('lgErr').hidden=true; $('lgOk').hidden=true;
  $('lgTitle').textContent={login:'Entrar',first:'Criar acesso',reset:'Recuperar palavra-passe'}[m];
  $('lgSub').textContent={login:'Área reservada aos profissionais da USF. Entra com o teu email institucional.',first:'Só da primeira vez. Usa o teu email institucional — tem de ter sido autorizado pelo administrador.',reset:'Escreve o teu email institucional e recebes um link para escolher nova palavra-passe.'}[m];
  $('lgBtn').textContent={login:'Entrar',first:'Criar acesso e entrar',reset:'Enviar email'}[m];
  $('lgPass').hidden=$('lgPassL').hidden=m==='reset';
  $('lgPassHint').hidden=m!=='first';
  $('lgPass').autocomplete=m==='first'?'new-password':'current-password';
  $('lgFirst').hidden=$('lgForgot').hidden=m!=='login'; $('lgBack').hidden=m==='login';
}
$('lgFirst').onclick=()=>setLgMode('first'); $('lgForgot').onclick=()=>setLgMode('reset'); $('lgBack').onclick=()=>setLgMode('login');
const AUTHERR={'auth/invalid-credential':'Email ou palavra-passe errados. Se é a primeira vez, usa «Primeira vez? Criar acesso».','auth/wrong-password':'Palavra-passe errada.','auth/user-not-found':'Ainda não tens acesso criado. Usa «Primeira vez? Criar acesso».','auth/email-already-in-use':'Este email já tem acesso criado. Usa «Entrar» ou «Esqueci-me da palavra-passe».','auth/weak-password':'A palavra-passe tem de ter pelo menos 6 caracteres.','auth/invalid-email':'Este email não parece válido.','auth/too-many-requests':'Demasiadas tentativas. Espera uns minutos.','auth/network-request-failed':'Sem ligação à internet.'};
$('lgEmail').addEventListener('blur',()=>{const v=$('lgEmail').value.trim(); if(v&&!v.includes('@')&&DOM) $('lgEmail').value=v+'@'+DOM;});
$('lgForm').onsubmit=async e=>{
  e.preventDefault();
  let em=$('lgEmail').value.trim().toLowerCase(); if(em&&!em.includes('@')&&DOM){em+='@'+DOM;$('lgEmail').value=em}
  const pw=$('lgPass').value;
  $('lgErr').hidden=true; $('lgOk').hidden=true;
  if(!em) return showLgErr('Escreve o teu email institucional.');
  if(!okDomain(em)) return showLgErr(`Usa o teu email institucional (terminado em @${DOM}).`);
  if(lgMode!=='reset'&&!pw) return showLgErr('Escreve a palavra-passe.');
  $('lgBtn').disabled=true;
  try{
    if(lgMode==='login') await api.login(em,pw);
    else if(lgMode==='first') await api.signup(em,pw);
    else { await api.reset(em); $('lgOk').hidden=false; $('lgOk').textContent='Email enviado. Vê a caixa de correio (e o spam).'; }
  }catch(err){ showLgErr(AUTHERR[err&&err.code]||'Não foi possível. Tenta de novo.'); }
  $('lgBtn').disabled=false;
};
function showLgErr(t){$('lgErr').hidden=false;$('lgErr').textContent=t}
$('logout').onclick=()=>api.logout(); $('naOut').onclick=()=>api.logout();

/* ================= ARRANQUE ================= */
function show(id){for(const v of ['loading','vLogin','vNoAccess','vApp'])$(v).hidden=v!==id}
async function startArea(){
  if(started) return; started=true;
  $('demo').hidden=!DEMO;
  try{ api = DEMO ? demoStore() : await firebaseStore(); }
  catch(e){ $('loading').textContent='Não foi possível ligar ao servidor. Verifica a internet e recarrega a página.'; return; }
  api.onAuth(onUser);
}
function onUser(u){
  unsub.forEach(f=>{try{f()}catch(e){}}); unsub=[]; profs={}; loaded=false; avisos=null;
  user=u; editUid=null; local=null; history=[];
  if(!u){ show('vLogin'); setLgMode('login'); return; }
  if(!okDomain(u.email)){ api.logout(); show('vLogin'); setLgMode('login'); showLgErr(`Usa o teu email institucional (@${DOM}).`); return; }
  isAdmin=api.isAdmin(u.email);
  show('loading');
  unsub.push(api.watchProfs(o=>{
    const n={}; for(const[k,v] of Object.entries(o)){const p=normProf(v); if(p)n[k]=p}
    profs=n;
    if(!loaded){loaded=true; show('vApp'); setupApp();}
    syncLocal(); renderAll();
  },err=>{ if(err&&err.code==='permission-denied'){ $('naEmail').textContent=u.email; show('vNoAccess'); } else { $('loading').textContent='Erro ao carregar. Recarrega a página.'; } }));
  unsub.push(api.watchCfg('avisos',d=>{avisos=d;renderAvisos()},()=>{}));
  if(isAdmin) unsub.push(api.watchCfg('acesso',d=>{if(document.activeElement!==$('admEmails'))$('admEmails').value=((d&&d.emails)||[]).join('\n')},()=>{}));
}
function setupApp(){
  $('meEmail').textContent=user.email;
  $('tabAdm').hidden=!isAdmin;
  editUid=user.uid;
  if(!profs[user.uid]) openProfile(false); else showTab('ini');
}

/* ================= TABS ================= */
$('tabs').onclick=e=>{const b=e.target.closest('.tab');if(b)showTab(b.dataset.t)};
const PANES={ini:'pIni',cal:'pCal',map:'pMap',cnt:'pCnt',nuv:'pNuv',adm:'pAdm'};
function showTab(t){
  tab=t;
  if(!profs[user.uid]&&t!=='nuv'&&t!=='adm'){openProfile(false);return}
  $('pProfile').hidden=true;
  for(const b of document.querySelectorAll('.tab'))b.setAttribute('aria-selected',b.dataset.t===t);
  for(const[k,id] of Object.entries(PANES)){ const el=$(id); const vis=k===t; if(vis&&el.hidden){el.hidden=false;el.classList.remove('view');void el.offsetWidth;el.classList.add('view')} else if(!vis) el.hidden=true; }
  renderAll();
}
function renderAll(){
  if($('vApp').hidden) return;
  const me=profs[user.uid];
  $('hello').textContent='Olá'+(me?', '+me.nome.split(' ')[0]:'');
  for(const el of document.querySelectorAll('.yearLbl')) el.textContent=year;
  if(!$('pIni').hidden) renderHome();
  if(!$('pCal').hidden) renderCal();
  if(!$('pMap').hidden) renderMap();
  if(!$('pCnt').hidden) renderCnt();
  if(!$('pNuv').hidden) renderNuvem();
  if(!$('pAdm').hidden) renderAdm();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-y]');if(!b)return;year+=+b.dataset.y;renderAll()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;e.preventDefault();showTab(b.dataset.go)});
function renderAvisos(){
  const l=((avisos&&avisos.lista)||[]).filter(Boolean);
  $('avisos').hidden=!l.length; $('avisosList').innerHTML=l.map(t=>`<li>${esc(t)}</li>`).join('');
  if(isAdmin&&document.activeElement!==$('admAvisos')) $('admAvisos').value=l.join('\n');
}

/* ================= INÍCIO (profissionais) ================= */
function renderHome(){
  const me=profs[user.uid]; const c=me?counts(me.dias,year):{F:0,T:0};
  const cards=[
    ['cal','O meu calendário',`Marcar férias e formação. Em ${year}: ${c.F} dias de férias, ${c.T} de formação.`],
    ['map','Mapa da equipa','Quem está ausente em cada dia, por grupo profissional.'],
    ['cnt','Contagens','Totais de férias e formação por pessoa, grupo e mês.'],
    ['nuv','Nuvem da USF','Atas, procedimentos, formulários e outros documentos da unidade.']
  ];
  if(isAdmin) cards.push(['adm','Administração','Emails autorizados, avisos e profissionais registados.']);
  $('homeCards').innerHTML=cards.map(([k,t,d])=>`<a class="topic" href="#area" data-go="${k}"><span class="t">${esc(t)}</span><span class="d">${esc(d)}</span></a>`).join('');
}

/* ================= NUVEM ================= */
function renderNuvem(){
  const N=CFG.nuvem||{}; const main=safeUrl(N.principal);
  $('nuvMain').hidden=!main; if(main) $('nuvMain').href=main;
  $('folders').innerHTML=(N.pastas||[]).map(([n,u])=>{const url=safeUrl(u);
    return url?`<a class="folder" href="${esc(url)}" target="_blank" rel="noopener">${folderSvg}<span>${esc(n)}</span></a>`
              :`<div class="folder off" title="Link ainda não disponível">${folderSvg}<span>${esc(n)}<small>Brevemente</small></span></div>`}).join('');
}

/* ================= PERFIL ================= */
function usedColors(g){return new Set(Object.entries(profs).filter(([id,p])=>id!==user.uid&&p.grupo===g).map(([,p])=>p.cor))}
function openProfile(editing){
  const me=profs[user.uid];
  form={grupo:me?me.grupo:null,cor:me?me.cor:null,editing};
  $('pfNome').value=me?me.nome:'';
  $('pfTitle').textContent=editing?'Os teus dados':'Quem és?';
  $('pfCancel').hidden=!editing;
  for(const id of Object.values(PANES)) $(id).hidden=true;
  $('pProfile').hidden=false; renderProfile();
}
function renderProfile(){
  $('gbtns').innerHTML=GROUPS.map(g=>`<button type="button" class="gbtn" data-g="${g.k}" aria-pressed="${form.grupo===g.k}"><i></i>${g.l}</button>`).join('');
  const used=form.grupo?usedColors(form.grupo):new Set();
  if(!form.cor||used.has(form.cor)) form.cor=COLORS.find(c=>!used.has(c))||COLORS[0];
  $('colors').innerHTML=COLORS.map(c=>`<button type="button" class="sw" data-c="${c}" style="background:${c}" aria-label="Cor" aria-pressed="${form.cor===c}" ${used.has(c)?'disabled title="Já usada por um colega do mesmo grupo"':''}></button>`).join('');
  $('pfGo').disabled=!(form.grupo&&$('pfNome').value.trim().length>=2);
}
$('gbtns').onclick=e=>{const b=e.target.closest('.gbtn');if(!b)return;form.grupo=b.dataset.g;renderProfile()};
$('colors').onclick=e=>{const b=e.target.closest('.sw');if(!b||b.disabled)return;form.cor=b.dataset.c;renderProfile()};
$('pfNome').oninput=renderProfile;
$('pfCancel').onclick=()=>showTab('cal');
$('editProf').onclick=()=>openProfile(true);
$('pfGo').onclick=async()=>{
  const me=profs[user.uid]||{dias:{}};
  const data={nome:$('pfNome').value.trim().slice(0,40),grupo:form.grupo,cor:form.cor,email:user.email,dias:(editUid===user.uid&&local)?local.dias:me.dias,atualizado:Date.now()};
  $('pfGo').disabled=true; $('pfErr').hidden=true;
  try{ await api.saveProf(user.uid,data); profs[user.uid]=normProf(data); editUid=user.uid; local=null; syncLocal(); showTab(form.editing?'cal':'ini'); }
  catch(err){ $('pfErr').hidden=false; $('pfErr').textContent=err&&err.code==='permission-denied'?'O teu email ainda não está autorizado. Fala com o administrador.':'Não foi possível guardar. Tenta de novo.'; $('pfGo').disabled=false; }
};

/* ================= CALENDÁRIO ================= */
function syncLocal(){
  if(!editUid||!profs[editUid]) return;
  if(dirty||saving||saveTimer||paint) return;
  local=JSON.parse(JSON.stringify(profs[editUid]));
}
function counts(dias,y){ let F=0,T=0; const pre=y+'-'; for(const[k,v] of Object.entries(dias)) if(k.startsWith(pre)){ if(v==='F')F++; else if(v==='T')T++; } return {F,T,A:F+T}; }
function renderAdmPick(){
  $('admPick').hidden=!isAdmin; if(!isAdmin) return;
  const opts=Object.entries(profs).sort((a,b)=>a[1].nome.localeCompare(b[1].nome,'pt'));
  $('editWho').innerHTML=opts.map(([id,p])=>`<option value="${esc(id)}" ${id===editUid?'selected':''}>${esc(p.nome)}${id===user.uid?' (eu)':''}</option>`).join('');
}
$('editWho').onchange=async()=>{ await flushSave(); editUid=$('editWho').value; history=[]; local=null; syncLocal(); renderCal(); };
function renderCal(){
  if(!local) syncLocal(); renderAdmPick();
  if(!local){ $('months').innerHTML='<div class="empty">A carregar…</div>'; return; }
  const p=local, g=GROUPS.find(x=>x.k===p.grupo), live=liveProfs(), gsize=groupSize(p.grupo);
  $('cDot').style.background=p.cor; $('hF').style.background=p.cor; $('hT').style.cssText=`border:3px solid ${p.cor};background:#fff`;
  $('cName').textContent=p.nome+(editUid!==user.uid?' — a editar':''); $('cGroup').textContent=g?g.l:'';
  $('editProf').hidden=editUid!==user.uid;
  const c=counts(p.dias,year); $('nF').textContent=c.F; $('nT').textContent=c.T; $('nA').textContent=c.A;
  $('undo').disabled=!history.length;
  const others={};
  for(const[id,q] of Object.entries(profs)){ if(id===editUid||q.grupo!==p.grupo) continue; for(const[d,v] of Object.entries(q.dias)) (others[d]=others[d]||[]).push(q.nome+' ('+TYPES[v].toLowerCase()+')'); }
  const H=holidays(year); let h='';
  for(let m=0;m<12;m++){
    let f=0,t=0,cells=WD.map(w=>`<div class="wd">${w}</div>`).join('');
    for(let i=0;i<dow(year,m,1);i++) cells+='<div></div>';
    for(let d=1;d<=dim(year,m);d++){
      const k=iso(year,m,d), off=isOff(year,m,d), v=p.dias[k], o=others[k]||[];
      if(v==='F')f++; if(v==='T')t++;
      let over=false;
      if(!off){ const s=dayStats(k,live)[p.grupo]; over=isOver(s.F+s.T,gsize,m); }
      const tip=H[k]?H[k]:[o.length?'Ausentes: '+o.join(', '):'',over?`Atenção: ausências acima do limite de ${Math.round(limM(m)*100)}% dos ${g.p.toLowerCase()}`:''].filter(Boolean).join(' — ');
      const st=v==='F'?`style="background:${p.cor}"`:v==='T'?`style="border-color:${p.cor};color:${p.cor}"`:'';
      cells+=`<button type="button" class="day${v?' '+v:''}${H[k]?' hol':''}${over?' over':''}" data-d="${k}" ${off?'disabled':''} ${st} ${tip?`title="${esc(tip)}"`:''} aria-label="${d} de ${MESES[m]}${v?', '+TYPES[v]:''}${over?', acima do limite':''}">${d}${v==='T'?'<span class="t">FORM</span>':''}${o.length&&!off?`<span class="n">${o.length}</span>`:''}</button>`;
    }
    const lab=[f?f+' fér.':'',t?t+' form.':''].filter(Boolean).join(' · ');
    h+=`<div class="month"><h3>${MESES[m]}<small>${lab}</small></h3><div class="grid">${cells}</div></div>`;
  }
  $('months').innerHTML=h;
}
const NEXT=v=>v===undefined?'F':v==='F'?'T':undefined;
function setDay(k,v){ if(v) local.dias[k]=v; else delete local.dias[k]; }
function commit(prev){ history.push(prev); if(history.length>60)history.shift(); dirty=true; scheduleSave(); renderCal(); }
$('months').addEventListener('pointerdown',e=>{
  const b=e.target.closest('.day'); if(!b||b.disabled||e.pointerType!=='mouse'||!local) return;
  e.preventDefault(); const prev=JSON.stringify(local.dias); const v=NEXT(local.dias[b.dataset.d]);
  paint={v,prev}; setDay(b.dataset.d,v); suppress=true; renderCal();
});
$('months').addEventListener('pointerover',e=>{
  if(!paint) return; const b=e.target.closest('.day'); if(!b||b.disabled) return;
  if(local.dias[b.dataset.d]!==paint.v){ setDay(b.dataset.d,paint.v); renderCal(); }
});
window.addEventListener('pointerup',()=>{ if(paint){ const p=paint.prev; paint=null; commit(JSON.parse(p)); setTimeout(()=>{suppress=false},0); } });
$('months').addEventListener('click',e=>{
  if(suppress){suppress=false;return}
  const b=e.target.closest('.day'); if(!b||b.disabled||!local) return;
  const prev=JSON.parse(JSON.stringify(local.dias)); setDay(b.dataset.d,NEXT(local.dias[b.dataset.d])); commit(prev);
});
$('undo').onclick=()=>{ if(!history.length||!local) return; local.dias=history.pop(); dirty=true; scheduleSave(); renderCal(); };

function setStatus(t,c){const s=$('status');s.textContent=t;s.className='status'+(c?' '+c:'')}
function scheduleSave(){ setStatus('A guardar…','wait'); clearTimeout(saveTimer); saveTimer=setTimeout(()=>{saveTimer=null;save()},700); }
async function flushSave(){ if(saveTimer){clearTimeout(saveTimer);saveTimer=null;await save();} }
async function save(){
  if(!local||!editUid) return;
  if(saving){ dirty=true; return; }
  saving=true; dirty=false; setStatus('A guardar…','wait');
  const uid=editUid, base=profs[uid]||local;
  const data={nome:base.nome,grupo:base.grupo,cor:base.cor,email:base.email||'',dias:{...local.dias},atualizado:Date.now()};
  try{ await api.saveProf(uid,data); setStatus('Guardado ✓'); }
  catch(err){ setStatus(err&&err.code==='permission-denied'?'Sem permissão para gravar':'Não gravou — tenta de novo','bad'); }
  saving=false;
  if(dirty) scheduleSave();
}
window.addEventListener('beforeunload',e=>{ if(saveTimer||saving){ e.preventDefault(); e.returnValue=''; } });

/* ================= MAPA ================= */
const FILTERS=[['all','Tudo'],['F','Férias'],['T','Formação']];
function filterBtns(cur,attr){return FILTERS.map(([k,l])=>`<button class="ghost${cur===k?' on':''}" data-${attr}="${k}">${l}</button>`).join(' ')}
$('mapFilter').onclick=e=>{const b=e.target.closest('[data-mf]');if(b){mapFilter=b.dataset.mf;renderMap()}};
$('mchips').onclick=e=>{const b=e.target.closest('[data-m]');if(b){mapMonth=+b.dataset.m;renderMap()}};
const match=(v,f)=>v&&(f==='all'||v===f);
function sortedGroup(g){return Object.entries(profs).filter(([,p])=>p.grupo===g).sort((a,b)=>a[1].nome.localeCompare(b[1].nome,'pt'))}
function renderMap(){
  $('limTxt').textContent=`ausências acima do limite de ${Math.round(limM(mapMonth)*100)}% do grupo em ${MESES[mapMonth].toLowerCase()} (a coluna fica a vermelho)`; { const sw=$('limTxt').parentElement.querySelector('i'); if(sw) sw.style.cssText='width:16px;height:20px;border-radius:3px;background:var(--red-l);box-shadow:inset 0 3px 0 var(--red);display:inline-block'; }
  $('mapFilter').innerHTML=filterBtns(mapFilter,'mf');
  $('mchips').innerHTML=`<button class="ghost" data-m="${(mapMonth+11)%12}" aria-label="Mês anterior">←</button>`+MS.map((s,i)=>`<button type="button" class="mchip" data-m="${i}" aria-pressed="${i===mapMonth}">${s}</button>`).join('')+`<button class="ghost" data-m="${(mapMonth+1)%12}" aria-label="Mês seguinte">→</button>`;
  const m=mapMonth, n=dim(year,m), H=holidays(year), days=Array.from({length:n},(_,i)=>i+1);
  const cls=d=>H[iso(year,m,d)]?'hl':dow(year,m,d)>4?'we':'';
  const stats=days.map(d=>isOff(year,m,d)?null:dayStats(iso(year,m,d),profs));
  const head=(label,overFn)=>`<thead><tr><th class="nm">${label}</th>${days.map((d,i)=>`<th class="${cls(d)}${overFn&&overFn(i)?' over':''}" title="${esc(H[iso(year,m,d)]||'')}">${WD[dow(year,m,d)]}<br>${d}</th>`).join('')}</tr></thead>`;
  const sumRows=(key,size)=>{
    const tot=i=>stats[i]?stats[i][key].F+stats[i][key].T:0;
    const row=(lab,fn,c,overable)=>`<tr class="${c}"><td class="nm">${lab}</td>${days.map((d,i)=>{const v=stats[i]?fn(i):'';const ov=stats[i]&&isOver(tot(i),size,m);return `<td class="${cls(d)}${ov?' over':''}">${v||''}</td>`}).join('')}</tr>`;
    return row('Ausentes — total',tot,'tot',true)+row('· férias',i=>stats[i][key].F,'sub')+row('· formação',i=>stats[i][key].T,'sub');
  };
  // toda a equipa
  const TS=teamSize();
  let h=`<div class="grp"><h2>Toda a equipa <small>${TS} ${TS===1?'profissional':'profissionais'} · alerta a partir de ${alertFrom(TS,m)} ausentes</small></h2>`+
    (TS?`<div class="scroll"><table>${head(`${MESES[m]} ${year}`,i=>stats[i]&&isOver(stats[i].all.F+stats[i].all.T,TS,m))}<tfoot>${sumRows('all',TS)}</tfoot></table></div>`:`<div class="empty">Ainda ninguém se registou.</div>`)+`</div>`;
  for(const g of GROUPS){
    const list=sortedGroup(g.k), size=groupSize(g.k);
    h+=`<div class="grp"><h2>${g.p} <small>${g.excl?`${list.length} ${list.length===1?'registado':'registados'} · não contam para os limites nem para o total da equipa`:`${size} no grupo${size!==list.length?` (${list.length} ${list.length===1?'registado':'registados'} no site)`:''} · alerta a partir de ${alertFrom(size,m)} ausentes`}</small></h2>`;
    if(!list.length){h+=`<div class="empty">Ainda ninguém deste grupo se registou.</div></div>`;continue}
    const rows=list.map(([id,p])=>{
      const c=counts(p.dias,year);
      const cells=days.map((d,i)=>{const v=p.dias[iso(year,m,d)]; const ov=stats[i]&&isOver(stats[i][g.k].F+stats[i][g.k].T,size,m)?' over':''; return match(v,mapFilter)?`<td class="c ${cls(d)}${ov}" title="${TYPES[v]}"><span style="${v==='F'?`background:${p.cor}`:`border:3px solid ${p.cor};background:#fff`}"></span></td>`:`<td class="c ${cls(d)}${ov}"></td>`}).join('');
      return `<tr><td class="nm" title="${esc(p.nome)}"><span class="dot" style="background:${p.cor}"></span>${esc(p.nome)} <span class="mute">${c.F} · ${c.T}</span></td>${cells}</tr>`;
    }).join('');
    h+=`<div class="scroll"><table>${head(`${MESES[m]} ${year}`,i=>stats[i]&&isOver(stats[i][g.k].F+stats[i][g.k].T,size,m))}<tbody>${rows}</tbody><tfoot>${sumRows(g.k,size)}</tfoot></table></div></div>`;
  }
  $('mapBody').innerHTML=h;
}

/* ================= CONTAGENS ================= */
$('cntFilter').onclick=e=>{const b=e.target.closest('[data-cf]');if(b){cntFilter=b.dataset.cf;renderCnt()}};
function monthCounts(dias,y){const r=Array.from({length:12},()=>({F:0,T:0}));for(const[k,v] of Object.entries(dias)){if(!k.startsWith(y+'-'))continue;r[+k.slice(5,7)-1][v]++}return r}
let cntRows=[];
function overDays(){ // dias do ano acima do limite, por grupo e equipa
  const r={all:0}; GROUPS.forEach(g=>r[g.k]=0); const TS=teamSize();
  for(let m=0;m<12;m++) for(let d=1;d<=dim(year,m);d++){ if(isOff(year,m,d)) continue; const s=dayStats(iso(year,m,d),profs);
    let any=false; for(const g of GROUPS) if(isOver(s[g.k].F+s[g.k].T,groupSize(g.k),m)){r[g.k]++;any=true}
    if(isOver(s.all.F+s.all.T,TS,m)) r.all++; }
  return r;
}
function renderCnt(){
  $('cntFilter').innerHTML=filterBtns(cntFilter,'cf');
  const pick=o=>cntFilter==='F'?o.F:cntFilter==='T'?o.T:o.F+o.T;
  const all={F:0,T:0,m:Array.from({length:12},()=>({F:0,T:0})),n:0};
  let h=''; cntRows=[['Grupo','Profissional',...MS,'Férias','Formação','Total']];
  const head=`<thead><tr><th>Profissional</th>${MS.map(s=>`<th>${s}</th>`).join('')}<th>Férias</th><th>Formação</th><th>Total</th></tr></thead>`;
  for(const g of GROUPS){
    const list=sortedGroup(g.k); if(!list.length) continue;
    const sub={F:0,T:0,m:Array.from({length:12},()=>({F:0,T:0}))};
    const rows=list.map(([id,p])=>{
      const mc=monthCounts(p.dias,year), c=counts(p.dias,year);
      mc.forEach((x,i)=>{sub.m[i].F+=x.F;sub.m[i].T+=x.T}); sub.F+=c.F; sub.T+=c.T; if(!g.excl) all.n++;
      cntRows.push([g.p,p.nome,...mc.map(pick),c.F,c.T,c.A]);
      return `<tr><td><span class="dot" style="background:${p.cor};width:11px;height:11px;vertical-align:-1px;margin-right:6px"></span>${esc(p.nome)}</td>${mc.map(x=>`<td>${pick(x)||''}</td>`).join('')}<td>${c.F}</td><td>${c.T}</td><td>${c.A}</td></tr>`;
    }).join('');
    if(!g.excl){ sub.m.forEach((x,i)=>{all.m[i].F+=x.F;all.m[i].T+=x.T}); all.F+=sub.F; all.T+=sub.T; }
    cntRows.push([g.p,'Subtotal',...sub.m.map(pick),sub.F,sub.T,sub.F+sub.T]);
    h+=`<div class="grp"><h2>${g.p}${g.excl?' <small>não entram no total da USF</small>':''}</h2><div class="scroll"><table class="counts">${head}<tbody>${rows}<tr class="sub"><td>Subtotal</td>${sub.m.map(x=>`<td>${pick(x)}</td>`).join('')}<td>${sub.F}</td><td>${sub.T}</td><td>${sub.F+sub.T}</td></tr></tbody></table></div></div>`;
  }
  if(!all.n){ $('cntBody').innerHTML='<div class="empty">Ainda não há marcações.</div>'; $('kpis').innerHTML=''; return; }
  cntRows.push(['Equipa','TOTAL',...all.m.map(pick),all.F,all.T,all.F+all.T]);
  h+=`<div class="grp"><h2>Toda a equipa${EXCL.size?' <small>sem médicos internos</small>':''}</h2><div class="scroll"><table class="counts">${head}<tbody><tr class="all"><td>Total da USF</td>${all.m.map(x=>`<td>${pick(x)}</td>`).join('')}<td>${all.F}</td><td>${all.T}</td><td>${all.F+all.T}</td></tr></tbody></table></div></div>`;
  $('cntBody').innerHTML=h;
  const od=overDays(); const GC=GROUPS.filter(g=>!g.excl); const odTot=GC.reduce((s,g)=>s+od[g.k],0);
  $('kpis').innerHTML=[[all.F,'dias de férias',''],[all.T,'dias de formação',''],[all.F+all.T,'dias de ausência no total',''],
    [odTot,`dias acima do limite (${GC.map(g=>g.p.split(' ')[0].slice(0,3)+'. '+od[g.k]).join(' · ')})`,odTot?'bad':'']]
    .map(([v,l,c])=>`<div class="kpi ${c}"><strong>${v}</strong><span>${l} — ${year}</span></div>`).join('');
}
$('copyCnt').onclick=async()=>{
  const tsv=cntRows.map(r=>r.join('\t')).join('\n');
  try{ await navigator.clipboard.writeText(tsv); $('copyCnt').textContent='Copiado ✓'; }
  catch(e){ $('copyCnt').textContent='Não foi possível copiar'; }
  setTimeout(()=>{$('copyCnt').textContent='Copiar para Excel'},2500);
};

/* ================= ADMINISTRAÇÃO ================= */
function flash(id){$(id).hidden=false;setTimeout(()=>{$(id).hidden=true},2500)}
$('admSaveEmails').onclick=async()=>{
  const raw=$('admEmails').value.split(/[\s,;]+/).map(s=>s.trim().toLowerCase()).filter(Boolean).map(s=>s.includes('@')||!DOM?s:s+'@'+DOM);
  const bad=raw.filter(s=>!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s)||!okDomain(s));
  const emails=[...new Set(raw.filter(s=>!bad.includes(s)))];
  $('admErr1').hidden=!bad.length; if(bad.length) $('admErr1').textContent='Ignorados (não são @'+DOM+'): '+bad.join(', ');
  try{ await api.saveCfg('acesso',{emails}); $('admEmails').value=emails.join('\n'); flash('admOk1'); }
  catch(e){ $('admErr1').hidden=false; $('admErr1').textContent='Não foi possível guardar — confirma que o teu email está nas regras do Firebase.'; }
};
$('admSaveAvisos').onclick=async()=>{
  const lista=$('admAvisos').value.split('\n').map(s=>s.trim()).filter(Boolean).slice(0,20);
  try{ await api.saveCfg('avisos',{lista}); flash('admOk2'); }catch(e){}
};
function renderAdm(){
  const list=Object.entries(profs).sort((a,b)=>a[1].nome.localeCompare(b[1].nome,'pt'));
  $('admPeople').innerHTML=list.length?list.map(([id,p])=>`<div class="kv"><span><span class="dot" style="background:${p.cor};width:11px;height:11px;margin-right:6px;vertical-align:-1px"></span>${esc(p.nome)}<br><span class="mute">${esc(GROUPS.find(g=>g.k===p.grupo).l)} · ${esc(p.email)}</span></span><span style="display:flex;flex-direction:column;align-items:flex-end"><button class="linkbtn" data-edit="${esc(id)}" style="padding:2px 0">editar calendário</button>${id!==user.uid?`<button class="rm" data-rm="${esc(id)}">${rmArmed===id?'confirmar remoção?':'remover'}</button>`:''}</span></div>`).join(''):'<p class="mute">Ainda ninguém se registou.</p>';
}
$('admPeople').onclick=async e=>{
  const ed=e.target.closest('[data-edit]');
  if(ed){ await flushSave(); editUid=ed.dataset.edit; history=[]; local=null; syncLocal(); showTab('cal'); return; }
  const b=e.target.closest('[data-rm]'); if(!b) return; const id=b.dataset.rm;
  if(rmArmed!==id){rmArmed=id;renderAdm();return}
  rmArmed=null; try{ await api.delProf(id); }catch(err){}
};

/* ================= INÍCIO ================= */
renderShell(); route();

/* ================= APP (PWA) ================= */
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
let installEvt=null;
window.addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); installEvt=e; $('btnInstall').hidden=false; });
$('btnInstall').onclick=async()=>{ if(!installEvt) return; installEvt.prompt(); try{ await installEvt.userChoice; }catch(e){} installEvt=null; $('btnInstall').hidden=true; };
window.addEventListener('appinstalled',()=>{ $('btnInstall').hidden=true; });
