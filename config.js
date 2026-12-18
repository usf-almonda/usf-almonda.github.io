// =====================================================================
//  CONFIGURAÇÃO DO SITE DA USF ALMONDA
//  Este é o ÚNICO ficheiro que precisas de editar.
//  Texto para utentes retirado do Guia de Acolhimento (aprov. 03/2024)
//  e do folheto da Consulta Aberta (2023). Rever antes de publicar.
// =====================================================================

window.USF_CONFIG = {

  // 1) LIGAÇÃO AO FIREBASE (ver LEIA-ME.md, passo 1)
  //    Enquanto apiKey estiver vazio, o site funciona em MODO DEMONSTRAÇÃO
  //    (os dados ficam só no browser de quem está a ver).
  firebase: {
    apiKey: "AIzaSyBAkaGH720-Qf3sw3QpU385fmpNprR0kVU",
    authDomain: "usf-almonda.firebaseapp.com",
    projectId: "usf-almonda",
    storageBucket: "usf-almonda.firebasestorage.app",
    messagingSenderId: "929755236394",
    appId: "1:929755236394:web:2aff7080fb20e9f9489b53"
  },

  // 2) ADMINISTRADORES — gerem acessos e avisos e podem editar o calendário de qualquer pessoa.
  //    Tem de ser o MESMO email que puseres no ficheiro firestore.rules.
  admins: ["tiago.santos@ulsmt.min-saude.pt"],

  // Só se entra com o email institucional terminado neste domínio
  dominioEmail: "ulsmt.min-saude.pt",

  // 3) FERIADOS — os nacionais são calculados sozinhos para qualquer ano.
  //    Acrescenta o feriado municipal ou outros dias a bloquear, no formato "MM-DD".
  feriadosExtra: {
    // "MM-DD": "Nome",   (dias fixos)
  },
  // Feriados que mudam com a Páscoa: n.º de dias depois do Domingo de Páscoa
  feriadosMoveis: {
    "Quinta-feira da Ascensão (feriado municipal de Torres Novas)": 39
  },
  carnavalBloqueado: false,   // true = Terça-feira de Carnaval bloqueada como feriado

  // 4) REGRAS DE AUSÊNCIAS — o dia fica a VERMELHO quando ultrapassa o limite
  //    (deixa marcar na mesma). Conta férias + formação.
  regras: {
    limiteAusencia: 0.5,      // 0.5 = mais de metade ausente → vermelho
    // Limites diferentes em meses específicos (n.º do mês: fração). Ex.: dezembro só 20%.
    limitePorMes: { 12: 0.2 },
    // N.º de profissionais de cada grupo. Se ficar null, usa o n.º de pessoas registadas no site.
    efetivos: { med: 8, enf: 8, sec: 6 }
  },

  // 5) NUVEM DA USF (OneDrive da ULSMT) — cola o link de partilha de cada pasta quando existir
  nuvem: {
    principal: "",            // link da pasta principal
    pastas: [
      ["1. Atas", ""], ["2. Auditorias", ""], ["3. Avisos", ""], ["8. Literacia em Saúde", ""],
      ["9. Certificação", ""], ["10. Equipamento", ""], ["11. ERS", ""], ["12. Folhetos", ""],
      ["13. Formações", ""], ["14. Formulários Consentimento Informado", ""], ["15. Guia Acolhimento", ""],
      ["16. Ficheiros Excel", ""], ["17. Manuais de Acolhimento", ""], ["18. Manual Articulação", ""],
      ["20. Mapa de Riscos", ""], ["23. Indicadores", ""], ["24. Procedimentos", ""],
      ["28. Gestão Diário de Bordo", ""], ["29. Templates", ""], ["31. Relatórios", ""], ["32. CAICT", ""],
      ["33. Normas PPCIRA", ""], ["34. Farmácia", ""], ["35. Assiduidade", ""], ["36. Outros", ""]
    ]
  },
  // 6) INFORMAÇÃO PÚBLICA PARA UTENTES
  usf: {
    nome: "USF Almonda",
    uls: "ULS Médio Tejo",
    lema: "Saúde e Qualidade a pensar em si!",
    logo: "logo.png",
    avisoTopo: "Este sítio encontra-se em atualização, pelo que algumas informações poderão não estar atualizadas. Em caso de dúvida, contacte a USF Almonda.",   // faixa no topo da página dos utentes; "" para retirar
    facebook: "https://www.facebook.com/USFAlmonda/",

    locais: [
      { nome: "Sede — Torres Novas",
        morada: "Praceta Entre Águas, 2350-761 Torres Novas",
        telefone: "249 787 446",
        email: "usf.almonda@ulsmt.min-saude.pt",
        horario: [["Dias úteis", "8h00 – 20h00"]] },
      { nome: "Pólo da Olaia",
        morada: "Av. Dr. João Martins Azevedo, 2350-158 Lamarosa",
        telefone: "249 108 400",
        email: "polo.olaia@ulsmt.min-saude.pt",
        horario: [["2.ª a 5.ª feira", "8h30 – 18h00"], ["6.ª feira", "8h30 – 13h00"]] }
    ],

    // «Quem somos» — resumo da página da USF no BI dos CSP (confirmar periodicamente)
    quemSomos: {
      missao: "Prestar cuidados de saúde personalizados, globais, equitativos e de qualidade, em tempo útil, promovendo a participação e autonomia dos utentes e o desenvolvimento profissional e pessoal dos seus profissionais, de modo a contribuir para a melhoria do nível de saúde da população inscrita.",
      visao: "Ser um exemplo de trabalho de equipa e de excelência em Cuidados de Saúde Primários, reconhecida pela qualidade técnico-científica dos cuidados prestados. Consideramos as famílias como participantes ativas nos seus processos de saúde e doença, ajudando-as a geri-los da forma mais eficaz.",
      valores: ["Ética", "Inovação", "Respeito pelo indivíduo", "Solidariedade", "Autonomia", "Gestão participativa", "Conciliação", "Articulação", "Avaliação", "Cooperação"],
      factos: [["Modelo", "USF modelo B"], ["Em atividade desde", "9 de abril de 2012"], ["Integrada na", "ULS Médio Tejo"]],
      equipa: [["Médicos", "8"], ["Enfermeiros", "7"], ["Secretários clínicos", "6"], ["Médicos internos", "3"]],
      fonte: "Profissionais segundo o BI dos CSP (dados de 30/11/2026).",
      link: "https://bicsp.min-saude.pt/pt/biufs/3/939/30041/3141972/Pages/default.aspx"
    },

    // Cada secção: titulo, texto (opcional), cartoes [[título, descrição]] e/ou itens ["..."], nota (opcional), destaque (true = caixa amarela)
    seccoes: [
      { id: "servicos", resumo: "Consultas de vigilância para todas as idades, doença crónica, rastreios e vacinação.", titulo: "Vigilância e promoção da saúde",
        texto: "Consultas médicas e de enfermagem programadas:",
        cartoes: [
          ["Saúde Infantil e Juvenil", "Vigilância do crescimento e desenvolvimento, do nascimento à adolescência."],
          ["Saúde Materna", "Vigilância da gravidez e do pós-parto."],
          ["Planeamento Familiar", "Contraceção e aconselhamento pré-concecional."],
          ["Saúde do Adulto e do Idoso", "Acompanhamento ao longo da vida."],
          ["Doença crónica", "Acompanhamento da pessoa com doença crónica, nomeadamente Diabetes e Hipertensão."],
          ["Rastreio oncológico", "Programas de rastreio para deteção precoce de cancro."],
          ["Vacinação", "De preferência agendada em conjunto com a consulta de vigilância associada."],
          ["Visitas domiciliárias", "Para utentes que não se podem deslocar à USF. Mais informação na página «Visitas domiciliárias»."]
        ] },

      { id: "marcacao", resumo: "Como marcar ou desmarcar uma consulta: presencial, telefone, e-agenda ou SNS 24.", titulo: "Marcação de consultas",
        itens: [
          "Pode marcar presencialmente (pelo próprio ou através de outra pessoa), por telefone ou por e-agenda, em todo o horário de funcionamento.",
          "Também pode agendar na Área Pessoal do Portal SNS 24.",
          "Sempre que possível, agende a sua consulta: a consulta programada permite um serviço mais eficaz e personalizado.",
          "A pontualidade é essencial! Se não puder comparecer, desmarque com antecedência, para que outro utente possa usar esse horário."
        ] },

      { id: "programadas", resumo: "O que trazer e como fazer a inscrição quando chega à USF.", titulo: "No dia da consulta programada",
        itens: [
          "Chegue 10 minutos antes da hora marcada.",
          "Faça a sua inscrição no quiosque eletrónico, junto ao segurança, e aguarde a chamada na sala de espera da USF.",
          "Traga sempre a sua identificação: cartão de utente ou Cartão de Cidadão.",
          "Mantenha sempre atualizados os seus dados e contactos telefónicos junto do secretariado clínico."
        ] },

      { id: "aberta", resumo: "Atendimento no próprio dia para problemas de saúde agudos: quando usar e como pedir.", titulo: "Consulta aberta (doença aguda)", destaque: true,
        texto: "Consulta de iniciativa do utente, para atendimento rápido no próprio dia, devido ao aparecimento recente de um problema de saúde agudo. Tem a duração de 10 a 15 minutos. Todos os médicos e enfermeiros da USF têm vagas diárias, disponibilizadas só no próprio dia, de manhã e de tarde. São atendidos preferencialmente os utentes do respetivo médico/enfermeiro de família; quando essa capacidade é excedida, o utente é atendido por outro elemento em intersubstituição.",
        cartoes: [
          ["Destina-se a", "Sintomas agudos que surgiram nos últimos 5 dias e que precisam de avaliação médica (febre, tosse, diarreia, dor, queixas urinárias…); traumatismos ligeiros; agudização de doença crónica; tensão arterial descontrolada; contacto sexual de risco (gravidez indesejada, contraceção de emergência, risco de infeção sexualmente transmissível); encaminhamento pela Linha SNS 24 ou por outro profissional de saúde."],
          ["NÃO se destina a", "Renovação de receituário crónico; seguimento de doença crónica; consultas de vigilância; baixas até 3 dias, atestados, relatórios ou outros documentos; avaliação de exames (salvo indicação em contrário); cartas ou informações não urgentes de outros profissionais; pedidos de exames de outros médicos ou entidades."],
          ["Como pedir", "Sempre que possível, ligue primeiro para a Linha SNS 24 (808 24 24 24): um profissional de saúde avalia a situação e, se for o caso, encaminha-o para a sua USF, que o contacta. Pode também contactar a unidade, de preferência por telefone. Se vier presencialmente, dirija-se ao secretariado e resuma o problema na folha de pedido de consulta aberta. O pedido é apresentado à sua equipa de família, garantindo a sua privacidade, que decide se reúne critérios para consulta aberta."]
        ],
        nota: "Antes de pedir: doenças benignas de resolução espontânea, infeções virais autolimitadas e sintomas ligeiros que melhoram com analgésicos podem aguardar a evolução. A utilização incorreta desta consulta atrasa o tratamento de outros utentes com situações agudas, pode levar a exames e tratamentos desnecessários e prejudica a organização da unidade." },

      { id: "tratamentos", resumo: "Pensos, injetáveis e outros atos de enfermagem, com agendamento prévio.", titulo: "Tratamentos e administração de terapêutica",
        texto: "Os atos terapêuticos (pensos, administração de terapêutica, algaliações e outros) são efetuados, de preferência, mediante agendamento prévio." },

      { id: "domicilio", resumo: "Para quem não se pode deslocar à USF, puérperas e recém-nascidos.", titulo: "Visitas domiciliárias",
        texto: "Disponibilizadas ao utente dependente, incapaz de se deslocar à USF por limitações da sua situação clínica, ou para consulta de vigilância a grupos vulneráveis/de risco, segundo critérios clínicos, nomeadamente:",
        itens: [
          "Situação de dependência funcional, processo de convalescença, ou sempre que as condições socioeconómicas o justifiquem;",
          "Puérperas e recém-nascidos."
        ],
        nota: "São agendadas por iniciativa da equipa de saúde ou do utente/cuidador (sujeitas a avaliação prévia do médico ou enfermeiro)." },

      { id: "receituario", resumo: "Renovação da medicação habitual em até 3 dias úteis, também pela app SNS 24.", titulo: "Renovação de receituário crónico",
        texto: "Destina-se apenas à medicação habitual, isto é, aos medicamentos que já toma de forma continuada e que foram prescritos pelo seu médico de família. Medicamentos novos, alterações de dose ou medicação receitada por outro médico exigem avaliação em consulta. A renovação é feita até 3 dias úteis após o pedido.",
        itens: [
          "Na app SNS 24 ou no Portal SNS 24: Receitas e exames → Medicação habitual → Renovar medicamentos. Recebe a receita na app e por SMS.",
          "Presencialmente no secretariado clínico (pelo próprio ou através de outra pessoa).",
          "Por correio normal ou por correio eletrónico."
        ],
        nota: "A medicação crónica deve ser revista e atualizada periodicamente com o seu médico de família." },

      { id: "fora", resumo: "O que fazer fora do horário da USF ou numa situação urgente.", titulo: "Fora do horário da USF e urgências", destaque: true,
        itens: [
          "Contacte o SNS 24 — 808 24 24 24 (todos os dias, 24 horas, gratuito). É atendido por profissionais de saúde que o ajudam ou encaminham para o serviço mais adequado. Se for orientado para o Centro de Saúde, aguarde primeiro o contacto telefónico da sua unidade.",
          "Em situação de doença aguda/urgente, dirija-se ao Serviço de Urgência do Centro Hospitalar Médio Tejo — Hospital Rainha Santa Isabel: Rua Xanana Gusmão, n.º 45, 2350-754 Torres Novas. Telefone 249 810 100.",
          "Situações urgentes ou emergentes devem ser assistidas num serviço de urgência hospitalar. Se não se puder deslocar ou a gravidade o exigir, ligue 112."
        ] },

      { id: "naocompete", resumo: "Pedidos que não são da responsabilidade da USF.", titulo: "Não compete à USF",
        itens: [
          "Atendimento de situações urgentes e acidentes, que são preferencialmente de âmbito hospitalar;",
          "Transcrição de exames de instituições privadas ou hospitalares, de medicina do trabalho e de seguradoras;",
          "Atestados não prioritários."
        ],
        nota: "Atestados não prioritários são os que não se destinam a fins de saúde nem são exigidos por lei, como os pedidos por ginásios, atividades desportivas de lazer, campos de férias ou outras entidades privadas. A emissão destes documentos não é assegurada pela USF, para que o tempo de consulta fique disponível para os cuidados de saúde." },

      { id: "minimos", resumo: "O que fica sempre assegurado quando o seu médico ou enfermeiro de família está ausente.", titulo: "Cuidados sempre assegurados",
        texto: "Em situações de ausência prolongada do médico ou do enfermeiro da sua equipa de família, ou de ausência de vários profissionais da unidade, os restantes elementos da USF asseguram, em intersubstituição:",
        itens: [
          "Situações de doença aguda na unidade ou no domicílio (após avaliação pela equipa de família);",
          "Pedidos de IVG / contraceção de emergência;",
          "Diagnóstico precoce / 1.ª consulta de vida;",
          "Intercorrências agudas de Hipertensão Arterial e Diabetes;",
          "Renovação de receituário crónico, em caso de ausência superior a 2 dias úteis;",
          "Renovação de certificado de incapacidade temporária, em caso de ausência superior a 3 dias úteis;",
          "Consultas de saúde materna, se a ausência interferir com a vigilância normal da grávida;",
          "Vacinação;",
          "Cuidados curativos em sala de tratamentos e/ou visita domiciliária;",
          "Atendimento ao público e validação de documentos."
        ] },

      { id: "sugestoes", resumo: "Como apresentar sugestões, elogios ou reclamações.", titulo: "Sugestões e reclamações",
        itens: [
          "Sugestões, esclarecimentos ou reclamações devem ser apresentados por escrito.",
          "Para sugestões, opiniões e elogios, use a caixa que se encontra na sala de espera.",
          "O livro de reclamações está disponível sempre que solicitado.",
          "Tem a possibilidade de atendimento personalizado das suas sugestões e/ou reclamações.",
          "Todas as sugestões, elogios e reclamações são analisados pela coordenação e apresentados em reunião multidisciplinar da equipa, para identificar melhorias.",
          "O utente recebe sempre resposta por escrito, dentro dos prazos legais.",
          "Para mais informações consulte o placard de informações, o Regulamento Interno da unidade ou o secretariado clínico."
        ] }
    ],

    contactosUteis: [
      ["SNS 24", "808 24 24 24"],
      ["Emergência", "112"],
      ["Hospital de Torres Novas", "249 810 100"],
      ["Bombeiros V. de Torres Novas", "249 839 550"],
      ["GNR de Torres Novas", "249 839 340"]
    ],

    links: [
      ["Portal SNS 24 — Área Pessoal", "https://www.sns24.gov.pt"],
      ["USF Almonda no Facebook", "https://www.facebook.com/USFAlmonda/"]
    ]
  }
};
