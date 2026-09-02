/**
 * Tradução em português (Brasil) de `site.en.ts`. Mesma forma, mesmas chaves,
 * mesmos placeholders — só o texto muda. Ver `site.ts` para o seletor por
 * idioma.
 */

export const marca = {
  nome: "Cortex",
  tagline: "Quinze minutos por dia rumo à carreira que você realmente quer",
  descricaoCurta: "A ferramenta do time para aprender uma nova área, uma sessão curta por vez.",
}

export const landing = {
  /** Barra fixa do topo da landing. Os `href` com `#` apontam para as dobras. */
  cabecalho: {
    navegacao: "Navegação da página",
    irParaInicio: "Ir para a página inicial",
    entrar: "Entrar",
    comoUsar: "Como usar",
    links: [
      { rotulo: "O que faz", href: "#beneficios" },
      { rotulo: "Como funciona", href: "#como-funciona" },
    ],
  },

  /** Dobra 1: herói */
  hero: {
    eyebrow: "Feito para o nosso time",
    titulo: "Um jeito tranquilo de recomeçar, quinze minutos de cada vez",
    subtitulo:
      "O Cortex é a ferramenta do time para explorar uma nova área de carreira sem precisar tirar horas que você não tem. Um quiz de carreira para te apontar um caminho, um tópico curto por dia, e um quiz semanal para checar o que ficou.",
    ctaPrimario: "Entrar",
    ctaSecundario: "Ver como funciona",
  },

  mockup: {
    descricao:
      "Prévia da tela inicial do Cortex: o tópico de hoje, o quiz da semana e um marcador de progresso curto.",
    endereco: "app.cortex.internal",
    titulo: "Início",
    periodo: "Hoje",
    metricas: [
      { rotulo: "Dias seguidos", valor: "6", variacao: "+1 hoje" },
      { rotulo: "Tópicos aprendidos", valor: "3", variacao: "de 8" },
      { rotulo: "Créditos", valor: "70", variacao: "+15 esta semana" },
    ],
    grafico: {
      titulo: "Atividade desta semana",
      variacao: "+3 dias",
    },
    lista: {
      titulo: "A seguir",
      itens: [
        { titulo: "Quiz semanal: Wireframes e Protótipos", pessoa: "UX & Design de Produto", quando: "Vence hoje" },
        { titulo: "Tópico: Como Adultos Realmente Aprendem", pessoa: "Design Instrucional", quando: "Não iniciado" },
        { titulo: "Rodada do modo jogo", pessoa: "vs. um colega de time", quando: "Jogue quando quiser" },
      ],
    },
  },

  /** Dobra 2: os três maiores benefícios */
  beneficios: {
    titulo: "Uma mudança de carreira que cabe numa pausa de quinze minutos",
    itens: [
      {
        icone: "compass",
        titulo: "Encontre sua direção",
        texto:
          "Um quiz de carreira olha para seus pontos fortes e fracos com honestidade, e te entrega uma lista curta de áreas que vale a pena explorar, não uma lista enorme.",
      },
      {
        icone: "brain",
        titulo: "Aprenda um pouco, todo dia",
        texto:
          "Um tópico curto e, uma vez por semana, um quiz. Está com dificuldade em algo? Ele volta como vídeo, foto, flashcard ou um cenário do mundo real, não apenas o mesmo parágrafo de novo.",
      },
      {
        icone: "trophy",
        titulo: "Veja isso se somar",
        texto:
          "Uma sequência simples e uma contagem de créditos, nada mais complicado que isso. Jogue sozinho ou desafie um colega de time, e gaste créditos no programa de mentoria quando estiver pronto para isso.",
      },
    ],
  },

  /** Dobra 3: como funciona */
  comoFunciona: {
    titulo: "Como o Cortex se encaixa no seu dia",
    subtitulo: "Nenhum app novo para checar o tempo todo. Nenhuma notificação. Só um lugar para voltar.",
    passos: [
      {
        numero: "01",
        titulo: "Faça o quiz de carreira uma vez",
        texto: "Algumas perguntas honestas sobre como você trabalha, e uma lista curta de áreas para considerar.",
      },
      {
        numero: "02",
        titulo: "Aprenda um tópico na sua pausa",
        texto: "Cinco minutos, na maioria dos dias. Vídeos, fotos, flashcards ou um cenário real, o que couber no tópico.",
      },
      {
        numero: "03",
        titulo: "Faça o quiz semanal e veja seu progresso",
        texto: "Um check-in curto, um lugar para dizer como foi, e uma sequência que mostra os dias se somando.",
      },
    ],
  },

  /**
   * Dobra 4: planos. Fica sem uso: este app é interno, sem preço nem plano,
   * então esta dobra fica de fora de `page.tsx` de propósito. O arquivo e a
   * chave continuam aqui porque `planos.tsx` ainda existe e o TypeScript ainda
   * o confere, mesmo sem ninguém importar o componente.
   */
  precos: {
    titulo: "",
    subtitulo: "",
    selo: "",
    planos: [] as Array<{
      nome: string
      preco: string
      periodo: string
      descricao: string
      recursos: string[]
      cta: string
      destaque: boolean
    }>,
  },

  time: {
    titulo: "",
    subtitulo: "",
    pessoas: [] as Array<{ nome: string; cargo: string; bio: string; iniciais: string }>,
  },

  rodape: {
    texto: "Feito para quem arranja tempo para aprender, mesmo numa pausa curta.",
    navegacao: "Links do rodapé",
    links: [{ rotulo: "Como usar", href: "/how-to-use" }],
  },
}

export const sistema = {
  nav: {
    home: "Início",
    learn: "Aprender",
    quizzes: "Quizzes",
    mentoring: "Mentoria",
    blog: "Blog",
    events: "Eventos",
    credits: "Créditos",
    careerQuiz: "Quiz de Carreira",
    game: "Jogo",
    progress: "Progresso",
  },

  casca: {
    navegacao: "Navegação principal",
    abrirMenu: "Abrir menu",
    fecharMenu: "Fechar menu",
    pularParaConteudo: "Pular para o conteúdo",
    carregando: "Carregando o Cortex",
    sair: "Sair",
    creditosLinha: "{n} créditos",
    creditosTexto: "Créditos valem para sessões de mentoria e novas tentativas de quiz.",
    adicionarCreditos: "Adicionar créditos",
    abas: {
      home: "Início",
      learn: "Aprender",
      quizzes: "Quizzes",
      mentors: "Mentores",
    },
    abaMais: "Mais",
    acessibilidadeBotao: "Idioma e acessibilidade",
    notificacoes: "Notificações",
    buscarPlaceholder: "Buscar tópicos, mentores, artigos",
    semResultadosBusca: 'Nenhum resultado para "{q}".',
    tipoBusca: { topic: "Tópico", mentor: "Mentor", article: "Artigo" },
  },

  vazio: {
    titulo: "Ainda não há nada aqui.",
  },

  home: {
    saudacao: {
      manha: "Bom dia",
      tarde: "Boa tarde",
      noite: "Boa noite",
      comNome: "{saudacao}, {nome}",
    },
    streak: {
      rotulo: "dias seguidos",
      credits: "créditos",
      diaSingular: "dia",
      diaPlural: "dias",
    },
    semCaminho: {
      titulo: "Comece pelo quiz de carreira",
      texto: "Algumas perguntas honestas sobre como você trabalha, e vamos te apontar para uma área que vale a pena explorar.",
      acao: "Fazer o quiz de carreira",
    },
    painel: {
      banners: {
        registrado: "Você está inscrito",
        verEvento: "Ver evento",
        novoEstaSemana: "Novo esta semana",
        doBlog: "Do blog",
        minLeitura: "{n} min de leitura",
        lerArtigo: "Ler artigo",
        quizFeitoTag: "Muito bem",
        quizPendenteTag: "Esta semana",
        quizFeitoTitulo: "Quiz feito nesta semana",
        quizPendenteTitulo: "Seu quiz semanal está pronto",
        quizFeitoSub: "Volte na segunda-feira para um novo.",
        quizPendenteSub: "Alguns minutos, e conta para seus créditos.",
        verResultados: "Ver resultados",
        comecarQuiz: "Começar quiz",
        anterior: "Ver destaque anterior",
        proximo: "Ver próximo destaque",
        mostrar: "Ver destaque {n}",
      },
      progressoLinha: "Você aprendeu {aprendidos} de {total} tópicos.",
      progressoLinhaLonga: "{aprendidos} de {total} tópicos concluídos",
      continuarOnde: "Continue de onde parou",
      diaStreak: "{n} dias seguidos",
      anelRotulo: "concluído",
      tudoEmDia: {
        titulo: "Tudo em dia",
        texto: "Nada para retomar agora.",
      },
      recomendado: "Recomendado para você",
      contagemDe: "{n} de {total}",
      ladrilhos: {
        aprendizado: "Tópicos de aprendizado",
        aprendizadoMeta: "{aprendidos} de {total} feitos",
        quizzes: "Quizzes",
        quizzesMetaFeito: "Feito esta semana",
        quizzesMetaPendente: "Ganhe créditos",
        mentoria: "Mentoria",
        mentoriaMeta: "Agende uma sessão",
        creditos: "Créditos",
        creditosMeta: "{n} disponíveis",
        quizDeCarreira: "Quiz de carreira",
        quizDeCarreiraMeta: "5 minutos · comece aqui",
        bloqueadoMeta: "Libera depois do seu quiz",
      },
      proximaSessao: {
        titulo: "Próxima sessão",
        entrar: "Entrar na chamada",
        semSessoes: "Nenhuma sessão agendada ainda.",
        verMentores: "Ver mentores",
      },
      notificacoes: {
        titulo: "Notificações",
        semNotificacoes: "Você está em dia.",
        marcarTodasLidas: "Marcar todas como lidas",
      },
      semTrilhaLinha: "Um quiz e seu plano está pronto.",
      progressoSemana: {
        comLicoes: "Muito bem — você concluiu {n} {licoes} esta semana.",
        semLicoes: "Vamos terminar uma lição esta semana.",
        licaoSingular: "lição",
        licaoPlural: "lições",
      },
    },
    topicoDoDia: {
      titulo: "Tópico de hoje",
      tudoAprendido: "Você aprendeu tudo nesta trilha por enquanto. Muito bem.",
      verOutro: "Ver todos os tópicos",
      acao: "Começar este tópico",
      feito: "Aprendido",
    },
    quizDaSemana: {
      titulo: "Quiz desta semana",
      pendente: "Ainda não feito esta semana.",
      feito: "Feito nesta semana. Muito bem.",
      acao: "Fazer o quiz semanal",
      verOutro: "Ver todos os quizzes",
    },
    jogo: {
      titulo: "Sentindo-se competitivo?",
      texto: "Jogue uma rodada rápida sozinho, ou desafie um colega de time.",
      acao: "Jogar uma rodada",
    },
    revisar: {
      titulo: "Um tópico para revisitar",
      texto: "Este não ficou muito claro da última vez. Vale uma segunda olhada.",
      acao: "Revisar",
    },
    mentoria: {
      titulo: "Pronto para o próximo passo?",
      texto: "Gaste seus créditos numa sessão com um mentor ou recrutador.",
      acao: "Ver o programa de mentoria",
    },
  },

  careerQuiz: {
    titulo: "Quiz de Carreira",
    descricao: "Algumas perguntas honestas sobre como você trabalha. Não há respostas erradas.",
    intro: {
      titulo: "Vamos encontrar sua direção",
      texto:
        "Isso leva cerca de três minutos. Responda com honestidade, não do jeito que você acha que deveria. No final você vai receber uma lista curta de áreas que vale a pena explorar, e pode escolher uma para focar.",
      acao: "Começar o quiz",
    },
    progresso: "Pergunta {atual} de {total}",
    analisando: {
      titulo: "Analisando suas respostas…",
      texto: "Combinando você com quatro direções de carreira.",
    },
    campos: {
      nome: "Seu nome",
      ajudaNome: "Para os resultados parecerem feitos para você. Opcional.",
    },
    perguntas: [
      {
        id: "p1",
        prompt: "Quando algo quebra, você provavelmente:",
        opcoes: [
          "Investiga por que quebrou e como evitar que aconteça de novo",
          "Percebe como isso fez as pessoas ao redor se sentirem, e vê como elas estão",
          "Esboça um jeito mais claro de como aquilo poderia ter funcionado desde o início",
          "Olha os números primeiro para ver o quão grande é o problema de verdade",
        ],
      },
      {
        id: "p2",
        prompt: "Uma ferramenta nova aparece no trabalho. Sua primeira reação costuma ser:",
        opcoes: [
          "Ler o que ela faz e tentar quebrá-la de propósito",
          "Pensar em quem ela vai confundir e por quê",
          "Redesenhar as partes que parecem estranhas",
          "Checar se ela realmente está economizando tempo de alguém",
        ],
      },
      {
        id: "p3",
        prompt: "Você tem mais orgulho de um trabalho que:",
        opcoes: [
          "Funciona corretamente, sempre, sem ninguém perceber",
          "Ajudou alguém a entender algo em que estava travado",
          "Parece e funciona melhor do que o que veio antes",
          "Mudou uma decisão porque a evidência era clara",
        ],
      },
      {
        id: "p4",
        prompt: "Num projeto em grupo, você naturalmente acaba:",
        opcoes: [
          "Testando a parte de todo mundo antes de lançar",
          "Explicando as coisas para quem está confuso",
          "Garantindo que tudo pareça e flua como uma coisa só",
          "Acompanhando o que está funcionando e o que não está",
        ],
      },
      {
        id: "p5",
        prompt: "Um sábado livre, e você fica genuinamente curioso sobre:",
        opcoes: [
          "Como um app que você usa todo dia é realmente construído",
          "Por que as pessoas acreditam no que acreditam",
          "Reorganizar um cômodo até que finalmente pareça certo",
          "Uma planilha que ninguém olhou de perto ainda",
        ],
      },
    ],
    resultado: {
      titulo: "Aqui está o que se destacou",
      pontosFortes: "Onde você já é forte",
      pontosFracos: "Vale a pena desenvolver",
      caminhosRecomendados: "Áreas que vale a pena explorar",
      escolherCaminho: "Focar nesta",
      caminhoEscolhido: "Você está focado atualmente em",
      trocarCaminho: "Focar em outra trilha",
      refazer: "Refazer o quiz",
      concluir: "Ir para o Início",
    },
  },

  learn: {
    titulo: "Tópicos de aprendizado",
    descricao: "Um tópico curto de cada vez. Marque como aprendido depois de concluir.",
    creditos: "Seus créditos: {n}",
    buscarPlaceholder: "Buscar tópicos",
    filtros: { todos: "Todos", emAndamento: "Em andamento", naoIniciado: "Não iniciado" },
    status: { completo: "Concluído", emAndamento: "Em andamento", naoIniciado: "Não iniciado" },
    semResultados: {
      titulo: "Nada corresponde a isso ainda",
      texto: "Tente outra palavra, ou limpe os filtros para ver todos os {n} tópicos.",
      limpar: "Limpar filtros",
    },
    limparBusca: "Limpar busca",
    contagemTopicos: { singular: "tópico", plural: "tópicos" },
    licoesTitulo: "Lições",
    licoesFeitasLinha: "{feitas} de {total} lições feitas",
    topicoContador: "Tópico {n} de {total}",
    licaoContador: "Lição {n} de {total}",
    ouvirEmVozAlta: "Lendo em voz alta — toque no alto-falante de novo para parar.",
    marcarCompleto: "Marcar como concluído",
    jaCompleto: "Já concluído",
    licaoStatusFeito: "Concluído",
    licaoStatusPendente: "Ainda não concluído",
    proximaLicao: "Próxima: {licao}",
    ultimaLicao: "Última lição deste tópico",
    detalhe: {
      voltar: "Voltar para Aprender",
      video: "Vídeo",
      foto: "Foto",
      flashcards: "Flashcards",
      cenario: "Cenário do mundo real",
      virarCartao: "Virar",
      dicaVirar: "Toque para virar",
      irParaQuiz: "Fazer o quiz deste tópico",
      lerEmVozAlta: "Ler em voz alta",
      legendasAtivas: "Legendas ativadas",
      transcricao: "Transcrição",
      duracaoFormato: "{n} min de {formato}",
    },
  },

  quizzes: {
    titulo: "Quizzes",
    descricao: "Ganhe créditos e cheque o que ficou.",
    creditos: "Seus créditos: {n}",
    nivel: {
      easy: "Fácil",
      medium: "Médio",
      advanced: "Avançado",
    },
    perguntas: "{n} perguntas",
    comecar: "Começar quiz",
    semResultados: "Ainda não há quizzes neste nível.",
    tentar: {
      progresso: "Pergunta {atual} de {total}",
      sair: "Sair do quiz",
      confirmarSaidaTitulo: "Sair deste quiz?",
      confirmarSaidaTexto: "Suas respostas até agora não serão salvas.",
      confirmarSaidaAcao: "Sair",
    },
    resultado: {
      tituloCompleto: "Quiz concluído",
      acertou: "{certas} de {total} corretas",
      limpo: "Uma rodada limpa. Muito bem.",
      solido: "Bom trabalho — vale a pena revisar o que errou.",
      creditosGanhos: "Créditos ganhos",
      precisao: "Precisão",
      saldoLinha: "Seu saldo agora é de {n} créditos.",
      autoavaliacao: "Como foi isso?",
      easy: "Achei fácil",
      okay: "Achei ok",
      tough: "Achei difícil",
      revisarAviso: "Como este foi difícil, o tópico agora está na sua lista de revisão.",
      jogarDeNovo: "Jogar de novo",
      voltar: "Voltar para Quizzes",
      verProgresso: "Ver seu progresso",
    },
  },

  game: {
    titulo: "Jogo",
    descricao: "Os mesmos quizzes, créditos extras. Jogue sozinho ou desafie um colega de time.",
    modo: {
      titulo: "Escolha como você vai jogar",
      solo: "Jogar sozinho",
      soloTexto: "Só você e o relógio. Bom para uma pausa rápida.",
      desafio: "Desafiar um colega de time",
      desafioTexto: "Coloque o nome dele e veja quem pontua mais.",
    },
    campoOponente: {
      rotulo: "Nome do colega de time",
      placeholder: "ex.: Priya",
      ajuda: "Isso só identifica o resultado. Ele não precisa de conta.",
    },
    escolherQuiz: "Escolha um quiz para jogar",
    resultado: {
      soloTitulo: "Rodada concluída",
      desafioTitulo: "Veja como foi",
      contra: "Você vs. {nome}",
      creditos: "+{n} créditos, bônus de jogo incluído",
    },
  },

  progress: {
    titulo: "Progresso",
    descricao: "Uma visão simples de como as coisas estão indo. Sem números complicados.",
    streak: {
      rotulo: "Dias seguidos",
      dica: "Dias consecutivos com um tópico aprendido ou um quiz feito",
    },
    topicos: {
      rotulo: "Tópicos aprendidos",
      dica: "De tudo o que está disponível agora",
    },
    quizzes: {
      rotulo: "Quizzes feitos",
      dica: "Prática, semanais e rodadas de jogo combinados",
    },
    creditos: {
      rotulo: "Créditos ganhos",
      dica: "Gaste eles no programa de mentoria",
    },
    revisar: {
      titulo: "Tópicos que vale a pena revisitar",
      descricao: "Estes voltaram difíceis num quiz. Uma segunda olhada costuma ajudar.",
      acao: "Revisar",
    },
    historico: {
      titulo: "Atividade recente",
      quiz: "Quiz",
      pratica: "Prática",
      semanal: "Semanal",
      jogo: "Jogo",
    },
  },

  blog: {
    titulo: "Blog",
    descricao: "Trilhas de carreira, entrevistas com pessoas que fizeram a mudança, e histórias do time.",
    categorias: {
      path: "Trilha de carreira",
      interview: "Entrevista",
      story: "História",
    },
    filtroTodos: "Todos",
    salvarArtigo: "Salvar artigo",
    removerSalvo: "Remover dos salvos",
    detalhe: {
      voltar: "Voltar para o Blog",
      ctaTitulo: "Pronto para começar a sua?",
      ctaTexto: "Quinze minutos por dia é o método inteiro. Escolha um tópico e veja como se sente.",
      ctaBotao: "Ver tópicos de aprendizado",
    },
  },

  mentoring: {
    titulo: "Mentoria",
    descricao: "Agende uma sessão individual. Pague com créditos ou cartão.",
    creditos: "Seus créditos: {n}",
    bookThisMentor: "Agendar com este mentor",
    whatsIncludedTitulo: "O que está incluído",
    whatsIncluded: "45 minutos em vídeo, um resumo escrito depois, e uma mensagem de acompanhamento.",
    schedule: {
      titulo: "Escolha um horário",
      semana: "Esta semana",
      horarios: "Horários",
      horariosNota: "Horários mostrados no seu fuso horário. Altere isso nas configurações.",
      continuar: "Continuar",
      escolherHorario: "Escolha um horário para continuar",
    },
    pay: {
      titulo: "Revisar e pagar",
      mentor: "Mentor",
      quando: "Quando",
      duracao: "Duração",
      total: "Total",
      comoPagar: "Como você quer pagar",
      pagarComCreditos: "Pagar com créditos",
      pagarComCartao: "Pagar com cartão",
      cartaoFinal: "Visa terminado em 4242",
      confirmar: "Confirmar e pagar",
      confirmando: "Confirmando",
      saldoDepois: "Saldo depois: {n} créditos",
      saldoInsuficiente: "Insuficiente — adicione {n} créditos",
    },
    booked: {
      titulo: "Você está agendado",
      corpo: "{mentor}, {when}. Enviamos o link do vídeo por e-mail e vamos te lembrar 24 horas e 15 minutos antes.",
      calendario: "Adicionar ao calendário",
      pronto: "Concluído",
    },
  },

  acoes: {
    fechar: "Fechar",
    cancelar: "Cancelar",
    confirmar: "Confirmar",
    limpar: "Limpar",
    buscar: "Buscar",
    selecione: "Selecione…",
    lendoEmVozAlta: "Lendo em voz alta — toque no alto-falante de novo para parar.",
    voltar: "Voltar",
  },

  configuracoes: {
    titulo: "Configurações",
    descricao:
      "A aparência, os dados de exemplo, e seu perfil. Tudo que muda o app sem escrever uma linha de código.",

    tema: {
      titulo: "Sistema de design",
      descricao:
        "71 identidades prontas, extraídas de produtos reais. Clique em uma e o app inteiro repinta na hora.",
      rotuloBusca: "Buscar sistema de design",
      placeholderBusca: "Buscar por nome…",
      sufixoContagem: "sistemas",
      rotuloGrade: "Sistemas de design disponíveis",
      selo: { claro: "Claro", escuro: "Escuro" },
      emUso: "Em uso",
      previaAtual: "Prévia aplicada:",
      previaPadrao: "Você está vendo a aparência padrão do projeto.",
      voltarPadrao: "Voltar ao padrão",
      vazio: {
        titulo: "Nenhum sistema com esse nome",
        texto: "Tente só um pedaço: “stri” encontra Stripe, “ver” encontra Vercel e The Verge.",
      },
      aviso: {
        titulo: "Isto é apenas uma prévia",
        texto:
          "A troca só se aplica neste navegador e desaparece se você limpar os dados do site. Para aplicar ao projeto inteiro (site, app e Storybook), cole o JSON abaixo no design-system.json da raiz.",
      },
      json: {
        titulo: "O JSON deste sistema",
        texto:
          "Substitua o conteúdo do design-system.json na raiz do projeto por este. Cores que faltam no catálogo já foram calculadas.",
        rotuloBloco: "Conteúdo do design-system.json",
        copiar: "Copiar JSON",
        copiado: "Copiado!",
        erro: "Não foi possível copiar. Selecione o texto e use Ctrl+C.",
      },
    },

    dados: {
      titulo: "Dados de exemplo",
      descricao: "O app guarda tudo no seu navegador, sem servidor. Estes dois botões mexem em tudo de uma vez.",
      restaurar: "Restaurar exemplos",
      limpar: "Limpar tudo",
      dicaVazios:
        "Limpar tudo deixa o app vazio. É assim que você vê o estado vazio de cada tela, que costuma ser a parte mais esquecida de um produto, e a mais interessante de redesenhar.",
      confirmarRestaurar: {
        titulo: "Restaurar os dados de exemplo?",
        texto: "Tudo que você fez no app desaparece, e os exemplos originais voltam.",
        confirmar: "Restaurar",
      },
      confirmarLimpar: {
        titulo: "Limpar tudo?",
        texto: "Toda lista fica vazia. Você pode trazer os exemplos de volta depois, mas o que você fez não vai voltar.",
        confirmar: "Limpar tudo",
      },
      contagens: {
        topics: "tópicos",
        quizzes: "quizzes",
        quizAttempts: "tentativas de quiz",
        articles: "artigos",
        mentors: "mentores",
      },
    },

    perfil: {
      titulo: "Perfil",
      descricao: "O nome que aparece no topo do app. Não há conta nem servidor por trás disso: é uma sessão salva no seu navegador.",
      nome: "Nome",
      email: "E-mail",
      ajudaEmail: "Fica só no seu navegador. Nada é enviado para lugar nenhum.",
      salvar: "Salvar alterações",
      salvo: "Perfil atualizado.",
      sair: "Sair",
      erros: {
        nome: "Escreva pelo menos duas letras.",
        email: "Escreva um e-mail válido, como voce@exemplo.com.",
      },
    },

    acessibilidade: {
      titulo: "Idioma e acessibilidade",
      idiomaSecao: "Idioma",
      idiomaNota: "Trocar aqui traduz o app inteiro — menu, botões, formulários e estados vazios — não só a pronúncia do leitor de tela.",
      idiomas: {
        en: "English",
        pt: "Português",
        es: "Español",
      },
      tamanhoTextoSecao: "Tamanho do texto",
      tamanhos: {
        sm: "Pequeno",
        md: "Padrão",
        lg: "Grande",
        xl: "Extra",
      },
      vendoEMovendo: "Visão e movimento",
      altoContraste: {
        titulo: "Alto contraste",
        texto: "Funciona no tema claro ou escuro.",
      },
      reduzirMovimento: {
        titulo: "Reduzir movimento",
        texto: "Interrompe transições e animações, independente da configuração do seu aparelho.",
      },
      legendas: {
        titulo: "Legendas ativadas por padrão",
        texto: "Em todo vídeo; áudio tem transcrição.",
      },
      lerEmVozAlta: {
        titulo: "Ler em voz alta",
        texto: "Mostra um alto-falante em lições e artigos.",
      },
      rodape:
        "Todo ícone, botão e imagem carrega um rótulo de verdade, e o app inteiro funciona pelo teclado com um contorno de foco visível.",
    },
  },

  challenge: {
    titulo: "Desafio de UX",
  },

  notificacoes: {
    quizSemanalTexto: "Seu quiz semanal está pronto.",
    quizSemanalQuando: "Esta semana",
    sessaoConfirmada: "{mentor} confirmou {when}.",
    revisarTopico: "{topico} merece uma segunda olhada.",
    topicoConcluido: "Você concluiu {topico}.",
    quando: {
      agora: "Agora mesmo",
      minutosAtras: "há {n} minutos",
      umaHoraAtras: "há 1 hora",
      horasAtras: "há {n} horas",
      ontem: "Ontem",
      diasAtras: "há {n} dias",
      umaSemanaAtras: "há 1 semana",
      semanasAtras: "há {n} semanas",
    },
  },

  events: {
    titulo: "Eventos",
    descricao: "Sessões ao vivo com mentores e pessoas que já fizeram a mudança.",
    vagasCheias: "Lotado",
    vagasRestantes: "{n} vagas restantes",
    vagasRestantesDeTotal: "{n} de {total} vagas restantes",
    anfitriaoTime: "Time do Cortex",
    hostedBy: "Com {nome}",
    dataHora: "Data e horário",
    local: "Local",
    sobre: "Sobre",
    acao: {
      registrado: "Você está inscrito",
      registrando: "Inscrevendo",
      registrar: "Inscrever-se",
    },
    registrado: {
      titulo: "Você está inscrito",
      texto: "Lembretes serão enviados 24 horas e 30 minutos antes do início.",
      calendario: "Adicionar ao calendário",
      pronto: "Concluído",
    },
  },

  carteira: {
    saldoRotulo: "Saldo",
    avisoCompra:
      "Simulado como o resto deste demo: escolher um pacote abre uma etapa de pagamento falsa, e nenhum cartão é cobrado de verdade.",
    historicoTitulo: "Histórico",
    quizPadrao: "Quiz",
    creditosComprados: "{n} créditos comprados",
    pagamento: {
      titulo: "Pagamento",
      concluido: "Pagamento concluído",
      resumo: "{n} créditos adicionados. Seu saldo agora é de {saldo} créditos.",
      concluir: "Concluído",
      nomeCartao: "Nome no cartão",
      numeroCartao: "Número do cartão",
      validade: "Validade",
      cvc: "CVC",
      aviso: "Simulado como o resto deste demo: nenhum cartão é cobrado, e nada que você digitar aqui é salvo ou enviado a lugar nenhum.",
      processando: "Processando…",
      pagar: "Pagar {preco}",
    },
  },
}

export const entrada = {
  voltar: "Voltar para o site",

  titulo: "Um jeito tranquilo de recomeçar, quinze minutos de cada vez",
  subtitulo:
    "O CORTEX ajuda adultos a mudarem de carreira com confiança — descubra no que você é bom, aprenda no seu ritmo, e conte com o apoio de mentores reais.",

  erroEntrada: "Esse e-mail ou senha não combinam. Tente de novo, ou redefina sua senha.",

  google: {
    botao: "Continuar com o Google",
    botaoWeb: "Entrar com o Google",
    ajuda: "Ainda não conectado. O botão mostra os passos de configuração.",
    ajudaLigado: "Você vai ao Google para escolher uma conta, e volta direto para o app.",

    avisos: {
      cancelado: "Você fechou a tela do Google antes de escolher uma conta. Pode tentar de novo.",
      expirado: "A tentativa demorou demais e expirou por segurança. Clique no botão de novo.",
      incompleto: "O Google devolveu uma resposta incompleta. Tente mais uma vez.",
      falhou:
        "O Google recusou as credenciais deste app. Confira o Client ID, o Client Secret, e o endereço de redirecionamento cadastrado.",
      indisponivel: "O login com Google ainda não está configurado neste app. Use a entrada sem senha abaixo por enquanto.",
    },
  },

  separador: "ou",
  separadorWeb: "ou continue com",

  campos: {
    email: {
      rotulo: "Endereço de e-mail",
      placeholder: "voce@exemplo.com",
      erro: "Esse e-mail parece incompleto. Confira o @ e o domínio.",
    },
    password: {
      rotulo: "Senha",
      placeholder: "Digite sua senha",
      ajuda: "Fica só neste navegador. Nunca é enviada nem salva em lugar nenhum.",
      erro: "Precisa ter pelo menos 4 caracteres.",
    },
  },

  entrarDireto: "Entrar",
  entrando: "Entrando",
  aviso: "Isto não é autenticação de verdade: a sessão é salva no seu navegador e desaparece se você limpar os dados do site. A senha acima não é conferida nem armazenada em lugar nenhum.",

  senha: {
    mostrar: "Mostrar senha",
    ocultar: "Ocultar senha",
  },

  esqueciSenha: "Esqueceu sua senha?",
  novoAqui: "Novo por aqui?",
  criarConta: "Criar uma conta",

  web: {
    heroTitulo: "Um jeito tranquilo de recomeçar, quinze minutos de cada vez",
    heroTexto:
      "Um tópico curto por dia, um quiz para checar o que ficou, e um mentor quando você estiver pronto para o próximo passo.",
    copyright: "© 2026 Cortex Labs. Todos os direitos reservados.",
    titulo: "Entrar",
    subtitulo: "Digite suas credenciais para acessar seu painel.",
    erroEntrada: "Essa senha não funcionou. Tente de novo, ou redefina abaixo.",
    naoTemConta: "Não tem uma conta?",
  },

  recuperar: {
    voltar: "Voltar para o login",
    titulo: "Redefina sua senha",
    subtitulo: "Diga o e-mail com o qual você se cadastrou e vamos enviar um link para definir uma nova senha.",
    rotuloEmail: "Endereço de e-mail",
    placeholderEmail: "voce@exemplo.com",
    erroEmail: "Esse e-mail parece incompleto. Confira o @ e o domínio.",
    enviar: "Enviar link de redefinição",
    enviando: "Enviando",
    enviado: {
      titulo: "Confira seu e-mail",
      texto: "Se existir uma conta para {{email}}, um link de redefinição está a caminho.",
    },
    reenviar: "Reenviar e-mail",
    contagemPrefixo: "Reenviar em ",
  },

  modalGoogle: {
    titulo: "Como conectar o Google de verdade",
    descricao:
      "São sete passos no Google Cloud Console. Faça isso uma vez, guarde as duas chaves no projeto, e o botão começa a funcionar.",

    passos: [
      {
        titulo: "Abra o Google Cloud Console",
        texto: "É onde o Google guarda as credenciais do seu projeto. Entre com a conta que você já usa no dia a dia.",
        link: { rotulo: "Abrir o Google Console", href: "https://console.cloud.google.com/apis/credentials" },
        codigo: "https://console.cloud.google.com/apis/credentials",
        codigoRotulo: "Endereço",
      },
      {
        titulo: "Crie um projeto",
        texto: "No seletor de projetos no topo, escolha \"Novo projeto.\" O nome é só para você reconhecer depois, então o nome do seu app funciona bem.",
        codigo: "Cortex workshop",
        codigoRotulo: "Nome sugerido",
      },
      {
        titulo: "Crie um ID de cliente OAuth",
        texto: "No menu lateral, siga o caminho abaixo. Se o Google pedir para configurar a tela de consentimento primeiro, escolha \"Externo\" e preencha só o nome do app e seu e-mail de contato.",
        codigo: "Credenciais → Criar credenciais → ID do cliente OAuth",
        codigoRotulo: "Caminho no menu",
      },
      {
        titulo: "Escolha o tipo de aplicativo",
        texto: "No campo \"Tipo de aplicativo\", selecione a opção abaixo. Isso libera os dois campos dos próximos passos.",
        codigo: "Aplicativo da Web",
        codigoRotulo: "Tipo de aplicativo",
      },
      {
        titulo: "Autorize o endereço do seu app",
        texto: "Em \"Origens JavaScript autorizadas,\" clique em \"Adicionar URI\" e cole o endereço abaixo. É o seu app rodando na sua máquina.",
        codigo: "http://localhost:3000",
        codigoRotulo: "Origens JavaScript autorizadas",
      },
      {
        titulo: "Autorize o endereço de retorno",
        texto: "Em \"URIs de redirecionamento autorizados,\" clique em \"Adicionar URI\" e cole o endereço abaixo. É para onde o Google manda a pessoa de volta depois de entrar, e tem que bater caractere por caractere.",
        codigo: "http://localhost:3000/api/auth/callback/google",
        codigoRotulo: "URIs de redirecionamento autorizados",
      },
      {
        titulo: "Salve as duas chaves no projeto",
        texto: "Ao salvar, o Google mostra o Client ID e o Client Secret. Crie um arquivo chamado .env.local na raiz do projeto e cole as três linhas abaixo, substituindo o texto depois de cada \"=\" pelos valores que você recebeu. A terceira linha é sua, não do Google: é o segredo que assina sua sessão, e pode ser qualquer texto embaralhado com 32 caracteres ou mais (num terminal, openssl rand -base64 32 gera um). Depois pare o servidor e rode npm run dev de novo.",
        codigo: "GOOGLE_CLIENT_ID=cole-seu-client-id-aqui\nGOOGLE_CLIENT_SECRET=cole-seu-client-secret-aqui\nAUTH_SECRET=cole-uma-string-aleatoria-longa-aqui",
        codigoRotulo: ".env.local",
      },
    ],

    nota: "O arquivo .env.local não vai para o Git, e não deveria. O Client Secret é uma senha: se vazar, gere um novo no mesmo lugar onde você criou.",

    aviso: "Assim que essas três linhas estiverem no .env.local, este botão começa a autenticar pessoas de verdade, sem nenhuma linha de código para escrever. Até lá, use o botão abaixo para entrar sem senha.",

    fechar: "Entendi",
    copiar: "Copiar",
    copiado: "Copiado!",
    falhaCopia: "Não foi possível copiar automaticamente. Selecione o texto acima e use Ctrl+C (ou Cmd+C).",
  },
}

export const naoEncontrada = {
  titulo: "Esta página ainda não existe.",
  texto: "Confira o endereço, ou volte — nada está quebrado, essa aqui só não existe.",
  acao: "Voltar para o Cortex",
}

export const comoUsar = {
  titulo: "Como usar o Cortex",
  subtitulo: "O que já está funcionando, o que ainda falta conectar, e onde cada peça está esperando.",

  bloco1: {
    titulo: "O que este app já faz hoje",
    itens: [
      { titulo: "Um site público", texto: "Explica o que é o Cortex para quem entra no time, no endereço raiz." },
      { titulo: "Login", texto: "Uma entrada sem senha, mais um botão do Google que guia pela configuração de verdade quando você estiver pronto." },
      { titulo: "Quiz de carreira", texto: "Um conjunto curto de perguntas que recomenda áreas para explorar e permite escolher um foco." },
      { titulo: "Aprender", texto: "Um tópico de cada vez, com material de revisão em vídeo, foto, flashcard e cenário real onde existir." },
      { titulo: "Quizzes", texto: "Níveis fácil, médio e avançado, com uma autoavaliação depois de cada um." },
      { titulo: "Modo jogo", texto: "Rodadas solo ou um desafio nomeado contra um colega de time, ambos rendendo créditos." },
      { titulo: "Progresso", texto: "Uma sequência simples, tópicos aprendidos, quizzes feitos e créditos ganhos. Sem gráficos complicados." },
      { titulo: "Blog", texto: "Artigos sobre trilhas de carreira, uma entrevista e uma história de usuário." },
      { titulo: "Mentoria", texto: "Perfis de mentores e um formulário de pedido, com créditos reduzindo o custo do programa." },
      { titulo: "Dados de exemplo", texto: "Toda tela vem com exemplos realistas, e as Configurações podem limpar ou restaurar eles." },
      { titulo: "Funciona no seu celular", texto: "Toda tela foi construída e conferida numa largura estreita, não só num notebook." },
      { titulo: "Uma linguagem visual só", texto: "Um único arquivo de tokens do sistema de design pinta o app inteiro, o site, e o catálogo de componentes." },
    ],
  },

  bloco2: {
    titulo: "O que ainda falta conectar, e onde cada coisa se encaixa",
    itens: [
      {
        titulo: "Envio de e-mail",
        texto: "Confirmações e lembretes. A chave já tem um lugar reservado no .env.example (RESEND_API_KEY).",
      },
      {
        titulo: "Backend e banco de dados",
        texto: "Hoje os dados moram no seu navegador. O caminho para o Neon Postgres já está escrito e testado: cole DATABASE_URL no .env.local, e o mesmo app começa a gravar no Postgres. Zero linhas de código, nenhuma mudança de tela. Veja src/lib/banco.ts.",
      },
      {
        titulo: "Login com Google",
        texto: "O fluxo inteiro está pronto e desligado: o botão na tela de entrada, o guia passo a passo dentro dele, e as rotas em src/app/api/auth. Cole GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, e AUTH_SECRET no .env.local, e está conectado.",
      },
      {
        titulo: "A API da OpenAI",
        texto: "Para escrever, resumir, ou responder perguntas dentro do app. A chave tem seu próprio grupo no .env.example (OPENAI_API_KEY), e a rota nasce em src/app/api, no servidor, nunca no navegador.",
      },
      {
        titulo: "WhatsApp",
        texto: "Avisar quem usa o app por um canal que as pessoas realmente conferem.",
      },
      {
        titulo: "Automações",
        texto: "O n8n já está no projeto, com o arquivo pronto para subir (n8n/docker-compose.yml) e um guia com dois exemplos prontos em n8n/README.md.",
      },
      {
        titulo: "Storybook",
        texto: "O catálogo de componentes deste app, já configurado, com os tokens aplicados e auditoria de acessibilidade em cada componente.",
      },
    ],
  },

  bloco3: {
    titulo: "Onde tudo isso é ensinado",
    texto: "Tudo na seção acima é ensinado no workshop. Não é pesquisa solta na internet, não é tentativa e erro. É ao vivo, passo a passo, em cima deste mesmo projeto, que já veio com todas as tomadas prontas exatamente para isso.",
    linkRotulo: "Participar do workshop",
    link: "https://www.designengineer.com.br/primeiroapp",
  },

  bloco4: {
    titulo: "Os dois caminhos depois disso",
    cartoes: [
      {
        titulo: "Pós-graduação e MBA",
        texto: "Para quem já é designer e quer liderança com IA: IA em processos, em research ops, e em design ops.",
        linkRotulo: "Saiba mais",
        link: "https://leandrorezende.unifast.com.br/mba-em-inovacao-orientada-a-ia-e-ux-vc/",
      },
      {
        titulo: "Programa AI/UX Designer",
        texto: "Para quem já é designer mas ainda não aplica IA no dia a dia, e quer começar a usar.",
        linkRotulo: "Saiba mais",
        link: "https://www.designengineer.com.br/matriculas",
      },
    ],
  },

  bloco5: {
    titulo: "Meus próximos passos",
    itens: [
      "Usar o app com dados reais por uma semana e anotar o que me incomoda.",
      "Escrever o case para o meu portfólio, contando o problema e a decisão.",
      "Participar do workshop para conectar o backend, o login, e o envio.",
      "Publicar o case na lista de portfólios do UX Unicórnio.",
    ],
  },
}
