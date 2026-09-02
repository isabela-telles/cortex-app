/**
 * TODA a copy do produto mora aqui.
 *
 * É o arquivo que a IA reescreve quando você personaliza o app pro seu
 * segmento. Nenhum texto fica solto dentro de componente. Assim a
 * personalização custa 1 arquivo em vez de uma varredura no projeto inteiro
 * (isso economiza tokens de verdade).
 *
 * Junto com o `design-system.json`, estes são os dois únicos arquivos que
 * precisam mudar para o app virar outra coisa.
 */

export const marca = {
  nome: "Cortex",
  tagline: "Fifteen minutes a day toward the career you actually want",
  descricaoCurta: "The team's tool for learning a new field, one short session at a time.",
}

export const landing = {
  /** Barra fixa do topo da landing. Os `href` com `#` apontam para as dobras. */
  cabecalho: {
    navegacao: "Page navigation",
    irParaInicio: "Go to homepage",
    entrar: "Sign in",
    comoUsar: "How to use",
    links: [
      { rotulo: "What it does", href: "#beneficios" },
      { rotulo: "How it works", href: "#como-funciona" },
    ],
  },

  /** Dobra 1: herói */
  hero: {
    eyebrow: "Built for our team",
    titulo: "A quiet way to start over, fifteen minutes at a time",
    subtitulo:
      "Cortex is the team's tool for exploring a new career field without carving out hours you don't have. A career quiz to point you somewhere, one short topic a day, and a weekly quiz to check what stuck.",
    ctaPrimario: "Sign in",
    ctaSecundario: "See how it works",
  },

  /**
   * A "foto do produto" do herói. É um painel falso montado em HTML e CSS, sem
   * nenhum arquivo de imagem. Os rótulos vivem aqui porque personalizar o app
   * pra outro segmento tem que mudar também o que aparece na prévia.
   *
   * A `descricao` é o texto alternativo: a prévia inteira é anunciada como uma
   * imagem só, então é a única frase que o leitor de tela vai ouvir dela.
   */
  mockup: {
    descricao:
      "Preview of Cortex's home screen: today's topic, this week's quiz, and a short progress marker.",
    endereco: "app.cortex.internal",
    titulo: "Home",
    periodo: "Today",
    metricas: [
      { rotulo: "Day streak", valor: "6", variacao: "+1 today" },
      { rotulo: "Topics learned", valor: "3", variacao: "of 8" },
      { rotulo: "Credits", valor: "70", variacao: "+15 this week" },
    ],
    grafico: {
      titulo: "This week's activity",
      variacao: "+3 days",
    },
    lista: {
      titulo: "Up next",
      itens: [
        { titulo: "Weekly quiz: Wireframes and Prototypes", pessoa: "UX & Product Design", quando: "Due today" },
        { titulo: "Topic: How Adults Actually Learn", pessoa: "Instructional Design", quando: "Not started" },
        { titulo: "Game mode round", pessoa: "vs. a teammate", quando: "Play anytime" },
      ],
    },
  },

  /** Dobra 2: os três maiores benefícios */
  beneficios: {
    titulo: "A career change that fits inside a fifteen-minute break",
    itens: [
      {
        icone: "compass",
        titulo: "Find your direction",
        texto:
          "A career quiz looks at your strengths and weaknesses honestly, then hands you a short list of fields worth exploring, not an overwhelming one.",
      },
      {
        icone: "brain",
        titulo: "Learn a little, every day",
        texto:
          "One short topic and, once a week, one quiz. Struggling with something? It comes back as a video, a photo, a flashcard, or a real-world scenario, not just the same paragraph twice.",
      },
      {
        icone: "trophy",
        titulo: "See it add up",
        texto:
          "A simple streak and a credits count, nothing more complicated than that. Play solo or challenge a teammate, and spend credits toward the mentoring program when you're ready for it.",
      },
    ],
  },

  /** Dobra 3: como funciona */
  comoFunciona: {
    titulo: "How Cortex fits into your day",
    subtitulo: "No new app to check constantly. No notifications. Just a place to come back to.",
    passos: [
      {
        numero: "01",
        titulo: "Take the career quiz once",
        texto: "A handful of honest questions about how you work, and a short list of fields to consider.",
      },
      {
        numero: "02",
        titulo: "Learn one topic on your break",
        texto: "Five minutes, most days. Videos, photos, flashcards, or a real scenario, whatever fits the topic.",
      },
      {
        numero: "03",
        titulo: "Take the weekly quiz and see your progress",
        texto: "A short check-in, a place to say how it felt, and a streak that shows the days adding up.",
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

  /**
   * Dobra 5: time. Mesmo caso da dobra de planos: este app não mostra um time
   * de fundadores, então `time.tsx` continua no projeto sem ser importado.
   */
  time: {
    titulo: "",
    subtitulo: "",
    pessoas: [] as Array<{ nome: string; cargo: string; bio: string; iniciais: string }>,
  },

  rodape: {
    texto: "Built for the people who make time to learn, even on a short break.",
    navegacao: "Footer links",
    links: [{ rotulo: "How to use", href: "/how-to-use" }],
  },
}

/** Rótulos do sistema. Renomeie aqui e o menu, os títulos e os vazios acompanham. */
export const sistema = {
  /** Rótulos do menu principal. A lista em si (href, ícone, grupo) mora em `src/lib/nav.ts`. */
  nav: {
    home: "Home",
    learn: "Learn",
    quizzes: "Quizzes",
    mentoring: "Mentoring",
    blog: "Blog",
    events: "Events",
    credits: "Credits",
    careerQuiz: "Career Quiz",
    game: "Game",
    progress: "Progress",
  },

  /**
   * Textos da casca da área logada (menu, topo, estados de carregamento).
   * A maioria vira nome acessível de botão só-ícone. Se apagar, o leitor de
   * tela fica sem saber o que o botão faz.
   */
  casca: {
    navegacao: "Main navigation",
    abrirMenu: "Open menu",
    fecharMenu: "Close menu",
    pularParaConteudo: "Skip to content",
    carregando: "Loading Cortex",
    sair: "Sign out",
    creditosLinha: "{n} credits",
    creditosTexto: "Credits go toward mentoring sessions and quiz retries.",
    adicionarCreditos: "Add credits",
    abas: {
      home: "Home",
      learn: "Learn",
      quizzes: "Quizzes",
      mentors: "Mentors",
    },
    abaMais: "More",
    acessibilidadeBotao: "Language and accessibility",
    notificacoes: "Notifications",
    buscarPlaceholder: "Search topics, mentors, articles",
    semResultadosBusca: 'No results for "{q}".',
    tipoBusca: { topic: "Topic", mentor: "Mentor", article: "Article" },
  },

  /** Texto genérico de lista vazia, igual em todo o produto de propósito. */
  vazio: {
    titulo: "Nothing here yet.",
  },

  /**
   * Home (`/app`), a primeira tela depois do login.
   */
  home: {
    saudacao: {
      manha: "Good morning",
      tarde: "Good afternoon",
      noite: "Good evening",
      comNome: "{saudacao}, {nome}",
    },
    streak: {
      rotulo: "day streak",
      credits: "credits",
      diaSingular: "day",
      diaPlural: "days",
    },
    semCaminho: {
      titulo: "Start with the career quiz",
      texto: "A few honest questions about how you work, and we'll point you toward a field worth exploring.",
      acao: "Take the career quiz",
    },
    /** O painel de verdade da Home hoje: banners rotativos, resumo de progresso, ladrilhos, próxima sessão, notificações. */
    painel: {
      banners: {
        registrado: "You're registered",
        verEvento: "View event",
        novoEstaSemana: "New this week",
        doBlog: "From the blog",
        minLeitura: "{n} min read",
        lerArtigo: "Read article",
        quizFeitoTag: "Nice work",
        quizPendenteTag: "This week",
        quizFeitoTitulo: "Quiz done for this week",
        quizPendenteTitulo: "Your weekly quiz is ready",
        quizFeitoSub: "Come back Monday for a fresh one.",
        quizPendenteSub: "A few minutes, and it counts toward your credits.",
        verResultados: "See results",
        comecarQuiz: "Start quiz",
        anterior: "Show previous highlight",
        proximo: "Show next highlight",
        mostrar: "Show highlight {n}",
      },
      progressoLinha: "You've learned {aprendidos} of {total} topics.",
      progressoLinhaLonga: "{aprendidos} of {total} topics finished",
      continuarOnde: "Continue where you left off",
      diaStreak: "{n}-day streak",
      anelRotulo: "done",
      tudoEmDia: {
        titulo: "All caught up",
        texto: "Nothing left to resume right now.",
      },
      recomendado: "Recommended for you",
      contagemDe: "{n} of {total}",
      ladrilhos: {
        aprendizado: "Learning topics",
        aprendizadoMeta: "{aprendidos} of {total} done",
        quizzes: "Quizzes",
        quizzesMetaFeito: "Done this week",
        quizzesMetaPendente: "Earn credits",
        mentoria: "Mentoring",
        mentoriaMeta: "Book a session",
        creditos: "Credits",
        creditosMeta: "{n} available",
        quizDeCarreira: "Career path quiz",
        quizDeCarreiraMeta: "5 minutes · start here",
        bloqueadoMeta: "Unlocks after your quiz",
      },
      proximaSessao: {
        titulo: "Next session",
        entrar: "Join call",
        semSessoes: "No sessions booked yet.",
        verMentores: "Browse mentors",
      },
      notificacoes: {
        titulo: "Notifications",
        semNotificacoes: "You're all caught up.",
        marcarTodasLidas: "Mark all as read",
      },
      semTrilhaLinha: "One quiz and your plan is ready.",
      progressoSemana: {
        comLicoes: "Nice work — you finished {n} {licoes} this week.",
        semLicoes: "Let's finish a lesson this week.",
        licaoSingular: "lesson",
        licaoPlural: "lessons",
      },
    },
    topicoDoDia: {
      titulo: "Today's topic",
      tudoAprendido: "You've learned everything in this path for now. Nice work.",
      verOutro: "Browse all topics",
      acao: "Start this topic",
      feito: "Learned",
    },
    quizDaSemana: {
      titulo: "This week's quiz",
      pendente: "Not taken yet this week.",
      feito: "Done for this week. Nice work.",
      acao: "Take the weekly quiz",
      verOutro: "Browse all quizzes",
    },
    jogo: {
      titulo: "Feeling competitive?",
      texto: "Play a quick round solo, or challenge a teammate.",
      acao: "Play a game round",
    },
    revisar: {
      titulo: "A topic to revisit",
      texto: "This one didn't quite land last time. Worth a second look.",
      acao: "Review it",
    },
    mentoria: {
      titulo: "Ready for a next step?",
      texto: "Spend your credits toward a session with a mentor or recruiter.",
      acao: "See the mentoring program",
    },
  },

  careerQuiz: {
    titulo: "Career Quiz",
    descricao: "A handful of honest questions about how you work. No wrong answers.",
    intro: {
      titulo: "Let's find your direction",
      texto:
        "This takes about three minutes. Answer honestly, not the way you think you're supposed to. At the end you'll get a short list of fields worth exploring, and you can pick one to focus on.",
      acao: "Start the quiz",
    },
    progresso: "Question {atual} of {total}",
    analisando: {
      titulo: "Analyzing your answers…",
      texto: "Matching you to four career directions.",
    },
    campos: {
      nome: "Your name",
      ajudaNome: "So the results feel like they're for you. Optional.",
    },
    perguntas: [
      {
        id: "p1",
        prompt: "When something breaks, you're most likely to:",
        opcoes: [
          "Dig into why it broke and how to stop it happening again",
          "Notice how it made the people around you feel, and check in",
          "Sketch out a clearer way it could have worked in the first place",
          "Look at the numbers first to see how big the problem really is",
        ],
      },
      {
        id: "p2",
        prompt: "A new tool shows up at work. Your first move is usually to:",
        opcoes: [
          "Read what it does and try breaking it on purpose",
          "Think about who it'll confuse and why",
          "Redesign the parts that feel clunky",
          "Check whether it's actually saving anyone time",
        ],
      },
      {
        id: "p3",
        prompt: "You're proudest of work that:",
        opcoes: [
          "Runs correctly, every time, without anyone noticing it",
          "Helped someone understand something they were stuck on",
          "Looks and feels better than what came before it",
          "Changed a decision because the evidence was clear",
        ],
      },
      {
        id: "p4",
        prompt: "In a group project, you naturally end up:",
        opcoes: [
          "Testing everyone else's part before it ships",
          "Explaining things to whoever's confused",
          "Making sure it all looks and flows like one thing",
          "Tracking what's actually working and what isn't",
        ],
      },
      {
        id: "p5",
        prompt: "A free Saturday, and you're genuinely curious about:",
        opcoes: [
          "How an app you use every day is actually built",
          "Why people believe what they believe",
          "Rearranging a room until it finally feels right",
          "A spreadsheet nobody's looked at closely yet",
        ],
      },
    ],
    resultado: {
      titulo: "Here's what stood out",
      pontosFortes: "Where you're already strong",
      pontosFracos: "Worth building up",
      caminhosRecomendados: "Fields worth exploring",
      escolherCaminho: "Focus on this one",
      caminhoEscolhido: "You're currently focused on",
      trocarCaminho: "Focus on a different path instead",
      refazer: "Retake the quiz",
      concluir: "Go to Home",
    },
  },

  learn: {
    titulo: "Learning topics",
    descricao: "One short topic at a time. Mark it learned once you've been through it.",
    creditos: "Your credits: {n}",
    buscarPlaceholder: "Search topics",
    filtros: { todos: "All", emAndamento: "In progress", naoIniciado: "Not started" },
    status: { completo: "Completed", emAndamento: "In progress", naoIniciado: "Not started" },
    semResultados: {
      titulo: "Nothing matches that yet",
      texto: "Try a different word, or clear your filters to see all {n} topics.",
      limpar: "Clear filters",
    },
    limparBusca: "Clear search",
    contagemTopicos: { singular: "topic", plural: "topics" },
    licoesTitulo: "Lessons",
    licoesFeitasLinha: "{feitas} of {total} lessons done",
    topicoContador: "Topic {n} of {total}",
    licaoContador: "Lesson {n} of {total}",
    ouvirEmVozAlta: "Reading aloud — tap the speaker again to stop.",
    marcarCompleto: "Mark as complete",
    jaCompleto: "Already complete",
    licaoStatusFeito: "Done",
    licaoStatusPendente: "Not done yet",
    proximaLicao: "Next: {licao}",
    ultimaLicao: "Last lesson in this topic",
    detalhe: {
      voltar: "Back to Learn",
      video: "Video",
      foto: "Photo",
      flashcards: "Flashcards",
      cenario: "Real-world scenario",
      virarCartao: "Flip",
      dicaVirar: "Tap to flip",
      irParaQuiz: "Take the quiz on this topic",
      lerEmVozAlta: "Read aloud",
      legendasAtivas: "Captions on",
      transcricao: "Transcript",
      duracaoFormato: "{n} min {formato}",
    },
  },

  quizzes: {
    titulo: "Quizzes",
    descricao: "Earn credits and check what stuck.",
    creditos: "Your credits: {n}",
    nivel: {
      easy: "Easy",
      medium: "Medium",
      advanced: "Advanced",
    },
    perguntas: "{n} questions",
    comecar: "Start quiz",
    semResultados: "No quizzes at this level yet.",
    tentar: {
      progresso: "Question {atual} of {total}",
      sair: "Leave quiz",
      confirmarSaidaTitulo: "Leave this quiz?",
      confirmarSaidaTexto: "Your answers so far won't be saved.",
      confirmarSaidaAcao: "Leave",
    },
    resultado: {
      tituloCompleto: "Quiz complete",
      acertou: "{certas} of {total} correct",
      limpo: "A clean run. Nicely done.",
      solido: "Solid work — the misses are worth one more pass.",
      creditosGanhos: "Credits earned",
      precisao: "Accuracy",
      saldoLinha: "Your balance is now {n} credits.",
      autoavaliacao: "How did that feel?",
      easy: "Felt easy",
      okay: "Felt okay",
      tough: "Felt tough",
      revisarAviso: "Since this one was tough, the topic is now on your review list.",
      jogarDeNovo: "Play again",
      voltar: "Back to Quizzes",
      verProgresso: "See your progress",
    },
  },

  game: {
    titulo: "Game",
    descricao: "Same quizzes, extra credits. Play solo or challenge a teammate.",
    modo: {
      titulo: "Choose how you're playing",
      solo: "Play solo",
      soloTexto: "Just you and the clock. Good for a quick break.",
      desafio: "Challenge a teammate",
      desafioTexto: "Put in their name and see who scores higher.",
    },
    campoOponente: {
      rotulo: "Teammate's name",
      placeholder: "e.g. Priya",
      ajuda: "This just labels the result. No account needed for them.",
    },
    escolherQuiz: "Pick a quiz to play",
    resultado: {
      soloTitulo: "Round complete",
      desafioTitulo: "Here's how it went",
      contra: "You vs. {nome}",
      creditos: "+{n} credits, game bonus included",
    },
  },

  progress: {
    titulo: "Progress",
    descricao: "A simple look at how things are going. No complicated numbers.",
    streak: {
      rotulo: "Day streak",
      dica: "Consecutive days with a topic learned or a quiz taken",
    },
    topicos: {
      rotulo: "Topics learned",
      dica: "Out of everything available right now",
    },
    quizzes: {
      rotulo: "Quizzes taken",
      dica: "Practice, weekly, and game rounds combined",
    },
    creditos: {
      rotulo: "Credits earned",
      dica: "Spend these toward the mentoring program",
    },
    revisar: {
      titulo: "Topics worth revisiting",
      descricao: "These came back tough on a quiz. A second look tends to help.",
      acao: "Review",
    },
    historico: {
      titulo: "Recent activity",
      quiz: "Quiz",
      pratica: "Practice",
      semanal: "Weekly",
      jogo: "Game",
    },
  },

  blog: {
    titulo: "Blog",
    descricao: "Career paths, interviews with people who made the switch, and stories from the team.",
    categorias: {
      path: "Career path",
      interview: "Interview",
      story: "Story",
    },
    filtroTodos: "All",
    salvarArtigo: "Save article",
    removerSalvo: "Remove bookmark",
    detalhe: {
      voltar: "Back to Blog",
      ctaTitulo: "Ready to start your own?",
      ctaTexto: "Fifteen minutes a day is the whole method. Pick a topic and see how it feels.",
      ctaBotao: "Browse Learning topics",
    },
  },

  mentoring: {
    titulo: "Mentoring",
    descricao: "Book a one-to-one session. Pay with credits or a card.",
    creditos: "Your credits: {n}",
    bookThisMentor: "Book this mentor",
    whatsIncludedTitulo: "What's included",
    whatsIncluded: "45 minutes on video, a written summary afterwards, and one follow-up message.",
    schedule: {
      titulo: "Pick a time",
      semana: "This week",
      horarios: "Times",
      horariosNota: "Times shown in your time zone. Change it in settings.",
      continuar: "Continue",
      escolherHorario: "Pick a time to continue",
    },
    pay: {
      titulo: "Review and pay",
      mentor: "Mentor",
      quando: "When",
      duracao: "Length",
      total: "Total",
      comoPagar: "How you'd like to pay",
      pagarComCreditos: "Pay with credits",
      pagarComCartao: "Pay by card",
      cartaoFinal: "Visa ending 4242",
      confirmar: "Confirm and pay",
      confirmando: "Confirming",
      saldoDepois: "Balance after: {n} credits",
      saldoInsuficiente: "Not enough — top up {n} credits",
    },
    booked: {
      titulo: "You're booked",
      corpo: "{mentor}, {when}. We've emailed the video link and we'll remind you 24 hours and 15 minutes before.",
      calendario: "Add to calendar",
      pronto: "Done",
    },
  },

  /**
   * Microcopy dos primitivos de UI (botão fechar, busca, confirmação…).
   */
  acoes: {
    fechar: "Close",
    cancelar: "Cancel",
    confirmar: "Confirm",
    limpar: "Clear",
    buscar: "Search",
    selecione: "Select…",
    lendoEmVozAlta: "Reading aloud — tap the speaker again to stop.",
    voltar: "Back",
  },

  /**
   * Tela de configurações.
   */
  configuracoes: {
    titulo: "Settings",
    descricao:
      "The look, the sample data, and your profile. Everything that changes the app without writing a line of code.",

    tema: {
      titulo: "Design system",
      descricao:
        "71 ready-made identities, pulled from real products. Click one and the whole app repaints instantly.",
      rotuloBusca: "Search design system",
      placeholderBusca: "Search by name…",
      sufixoContagem: "systems",
      rotuloGrade: "Available design systems",
      selo: { claro: "Light", escuro: "Dark" },
      emUso: "In use",
      previaAtual: "Preview applied:",
      previaPadrao: "You're looking at the project's default look.",
      voltarPadrao: "Back to default",
      vazio: {
        titulo: "No system with that name",
        texto: "Try just a piece: “stri” finds Stripe, “ver” finds Vercel and The Verge.",
      },
      aviso: {
        titulo: "This is only a preview",
        texto:
          "The swap only applies in this browser and disappears if you clear the site's data. For it to apply to the whole project (site, app, and Storybook), paste the JSON below into the root's design-system.json.",
      },
      json: {
        titulo: "This system's JSON",
        texto:
          "Replace the content of the project root's design-system.json with this. Colors missing from the catalog are already calculated.",
        rotuloBloco: "Content of design-system.json",
        copiar: "Copy JSON",
        copiado: "Copied!",
        erro: "Couldn't copy. Select the text and use Ctrl+C.",
      },
    },

    dados: {
      titulo: "Sample data",
      descricao: "The app keeps everything in your browser, with no server. These two buttons touch it all at once.",
      restaurar: "Restore samples",
      limpar: "Clear everything",
      dicaVazios:
        "Clearing everything leaves the app empty. It's how you see each screen's empty state, which tends to be the most overlooked part of a product, and the most interesting to redesign.",
      confirmarRestaurar: {
        titulo: "Restore the sample data?",
        texto: "Anything you've done in the app goes away, and the original samples come back.",
        confirmar: "Restore",
      },
      confirmarLimpar: {
        titulo: "Clear everything?",
        texto: "Every list goes empty. You can bring the samples back later, but anything you did won't return.",
        confirmar: "Clear everything",
      },
      contagens: {
        topics: "topics",
        quizzes: "quizzes",
        quizAttempts: "quiz attempts",
        articles: "articles",
        mentors: "mentors",
      },
    },

    perfil: {
      titulo: "Profile",
      descricao: "The name that appears at the top of the app. There's no account or server behind this: it's a session saved in your browser.",
      nome: "Name",
      email: "Email",
      ajudaEmail: "Stays in your browser only. Nothing is sent anywhere.",
      salvar: "Save changes",
      salvo: "Profile updated.",
      sair: "Sign out",
      erros: {
        nome: "Write at least two letters.",
        email: "Write a valid email, like you@example.com.",
      },
    },

    acessibilidade: {
      titulo: "Language & accessibility",
      idiomaSecao: "Language",
      idiomaNota: "Switching this translates the whole app — nav, buttons, forms, and empty states — not just screen-reader pronunciation.",
      idiomas: {
        en: "English",
        pt: "Português",
        es: "Español",
      },
      tamanhoTextoSecao: "Text size",
      tamanhos: {
        sm: "Small",
        md: "Default",
        lg: "Large",
        xl: "Extra",
      },
      vendoEMovendo: "Seeing and moving",
      altoContraste: {
        titulo: "High contrast",
        texto: "Works with light or dark.",
      },
      reduzirMovimento: {
        titulo: "Reduce motion",
        texto: "Stops transitions and animation, independent of your device setting.",
      },
      legendas: {
        titulo: "Captions on by default",
        texto: "Every video; audio has a transcript.",
      },
      lerEmVozAlta: {
        titulo: "Read aloud",
        texto: "Shows a speaker on lessons and articles.",
      },
      rodape:
        "Every icon, button and image carries a real label, and the whole app works from a keyboard with a visible focus outline.",
    },
  },

  challenge: {
    titulo: "UX Challenge",
  },

  notificacoes: {
    quizSemanalTexto: "Your weekly quiz is ready.",
    quizSemanalQuando: "This week",
    sessaoConfirmada: "{mentor} confirmed {when}.",
    revisarTopico: "{topico} could use a second look.",
    topicoConcluido: "You finished {topico}.",
    quando: {
      agora: "Just now",
      minutosAtras: "{n} minutes ago",
      umaHoraAtras: "1 hour ago",
      horasAtras: "{n} hours ago",
      ontem: "Yesterday",
      diasAtras: "{n} days ago",
      umaSemanaAtras: "1 week ago",
      semanasAtras: "{n} weeks ago",
    },
  },

  events: {
    titulo: "Events",
    descricao: "Live sessions with mentors and people who've made the switch.",
    vagasCheias: "Full",
    vagasRestantes: "{n} seats left",
    vagasRestantesDeTotal: "{n} of {total} seats left",
    anfitriaoTime: "Cortex Team",
    hostedBy: "Hosted by {nome}",
    dataHora: "Date and time",
    local: "Location",
    sobre: "About",
    acao: {
      registrado: "You're registered",
      registrando: "Registering",
      registrar: "Register",
    },
    registrado: {
      titulo: "You're registered",
      texto: "Reminders will be sent 24 hours and 30 minutes before the start.",
      calendario: "Add to calendar",
      pronto: "Done",
    },
  },

  carteira: {
    saldoRotulo: "Balance",
    avisoCompra:
      "Simulated like the rest of this demo: picking a pack opens a fake payment step, and no card is ever actually charged.",
    historicoTitulo: "History",
    quizPadrao: "Quiz",
    creditosComprados: "{n} credits purchased",
    pagamento: {
      titulo: "Payment",
      concluido: "Payment complete",
      resumo: "{n} credits added. Your balance is now {saldo} credits.",
      concluir: "Done",
      nomeCartao: "Name on card",
      numeroCartao: "Card number",
      validade: "Expiry",
      cvc: "CVC",
      aviso: "Simulated like the rest of this demo: no card is charged, and nothing you type here is saved or sent anywhere.",
      processando: "Processing…",
      pagar: "Pay {preco}",
    },
  },
}

/**
 * A porta de entrada (`/login`).
 */
export const entrada = {
  voltar: "Back to the site",

  titulo: "A quiet way to start over, fifteen minutes at a time",
  subtitulo:
    "CORTEX helps adults change careers with confidence — find what you're good at, learn at your own pace, and get support from real mentors.",

  erroEntrada: "That email or password doesn't match. Try again, or reset your password.",

  google: {
    botao: "Continue with Google",
    botaoWeb: "Sign in with Google",
    ajuda: "Not connected yet. The button shows the setup steps.",
    ajudaLigado: "You'll go to Google to choose an account, then come right back into the app.",

    avisos: {
      cancelado: "You closed the Google screen before choosing an account. You can try again.",
      expirado: "The attempt took too long and expired for safety. Click the button again.",
      incompleto: "Google sent back an incomplete response. Please try once more.",
      falhou:
        "Google declined this app's credentials. Check the Client ID, Client Secret, and the registered redirect address.",
      indisponivel: "Google sign-in isn't configured on this app yet. Use the password-free entry below for now.",
    },
  },

  separador: "or",
  separadorWeb: "or continue with",

  campos: {
    email: {
      rotulo: "Email address",
      placeholder: "you@example.com",
      erro: "That email looks incomplete. Check the @ and the domain.",
    },
    password: {
      rotulo: "Password",
      placeholder: "Enter your password",
      ajuda: "Stays in this browser only. It's never sent anywhere or saved.",
      erro: "Needs at least 4 characters.",
    },
  },

  entrarDireto: "Sign in",
  entrando: "Signing you in",
  aviso: "This isn't real authentication: the session is saved in your browser and disappears if you clear the site's data. The password above isn't checked or stored anywhere.",

  senha: {
    mostrar: "Show password",
    ocultar: "Hide password",
  },

  esqueciSenha: "Forgot your password?",
  novoAqui: "New here?",
  criarConta: "Create an account",

  web: {
    heroTitulo: "A quiet way to start over, fifteen minutes at a time",
    heroTexto:
      "One short topic a day, a quiz to check what stuck, and a mentor when you're ready for the next step.",
    copyright: "© 2026 Cortex Labs. All rights reserved.",
    titulo: "Sign in",
    subtitulo: "Enter your credentials to access your dashboard.",
    erroEntrada: "That password didn't work. Try again, or reset it below.",
    naoTemConta: "Don't have an account?",
  },

  recuperar: {
    voltar: "Back to sign in",
    titulo: "Reset your password",
    subtitulo: "Tell us the email you signed up with and we'll send a link to set a new password.",
    rotuloEmail: "Email address",
    placeholderEmail: "you@example.com",
    erroEmail: "That email looks incomplete. Check the @ and the domain.",
    enviar: "Send reset link",
    enviando: "Sending",
    enviado: {
      titulo: "Check your email",
      texto: "If an account exists for {{email}}, a reset link is on its way.",
    },
    reenviar: "Resend email",
    contagemPrefixo: "Resend in ",
  },

  modalGoogle: {
    titulo: "How to connect Google for real",
    descricao:
      "It's seven steps in the Google Cloud Console. Do it once, keep the two keys in the project, and the button starts working.",

    passos: [
      {
        titulo: "Open the Google Cloud Console",
        texto: "This is where Google keeps your project credentials. Sign in with the account you already use day to day.",
        link: { rotulo: "Open the Google Console", href: "https://console.cloud.google.com/apis/credentials" },
        codigo: "https://console.cloud.google.com/apis/credentials",
        codigoRotulo: "Address",
      },
      {
        titulo: "Create a project",
        texto: "In the project selector at the top, choose \"New project.\" The name is just for you to recognize it later, so your app's name works fine.",
        codigo: "Cortex workshop",
        codigoRotulo: "Suggested name",
      },
      {
        titulo: "Create an OAuth client ID",
        texto: "In the side menu, follow the path below. If Google asks you to set up the consent screen first, choose \"External\" and fill in just the app name and your contact email.",
        codigo: "Credentials → Create credentials → OAuth client ID",
        codigoRotulo: "Menu path",
      },
      {
        titulo: "Choose the application type",
        texto: "In the \"Application type\" field, select the option below. It unlocks the two fields in the next steps.",
        codigo: "Web application",
        codigoRotulo: "Application type",
      },
      {
        titulo: "Authorize your app's address",
        texto: "Under \"Authorized JavaScript origins,\" click \"Add URI\" and paste the address below. It's your app running on your machine.",
        codigo: "http://localhost:3000",
        codigoRotulo: "Authorized JavaScript origins",
      },
      {
        titulo: "Authorize the return address",
        texto: "Under \"Authorized redirect URIs,\" click \"Add URI\" and paste the address below. It's where Google sends the person back after signing in, and it has to match character for character.",
        codigo: "http://localhost:3000/api/auth/callback/google",
        codigoRotulo: "Authorized redirect URIs",
      },
      {
        titulo: "Save both keys in the project",
        texto: "When you save, Google shows you the Client ID and Client Secret. Create a file named .env.local at the project root and paste the three lines below, replacing the text after each \"=\" with the values you got. The third line is yours, not Google's: it's the secret that signs your session, and can be any scrambled text 32 characters or longer (in a terminal, openssl rand -base64 32 makes one). Then stop the server and run npm run dev again.",
        codigo: "GOOGLE_CLIENT_ID=paste-your-client-id-here\nGOOGLE_CLIENT_SECRET=paste-your-client-secret-here\nAUTH_SECRET=paste-a-long-random-string-here",
        codigoRotulo: ".env.local",
      },
    ],

    nota: "The .env.local file doesn't go to Git, and it shouldn't. The Client Secret is a password: if it leaks, generate a new one in the same place you created it.",

    aviso: "As soon as those three lines are in .env.local, this button starts signing people in for real, with no code to write. Until then, use the button below to sign in without a password.",

    fechar: "Got it",
    copiar: "Copy",
    copiado: "Copied!",
    falhaCopia: "Couldn't copy automatically. Select the text above and use Ctrl+C (or Cmd+C).",
  },
}

/**
 * A tela de erro 404 (`not-found.tsx`), para qualquer endereço que não existe.
 */
export const naoEncontrada = {
  titulo: "This page doesn't exist yet.",
  texto: "Check the address, or head back — nothing's broken, this one just isn't here.",
  acao: "Back to Cortex",
}

/**
 * A página "Como usar" (`/how-to-use`). Escrita para mim, dona do app, e para
 * quem eu mostrar o app: o que já funciona, o que ainda falta ligar, e onde
 * cada peça está esperando.
 */
export const comoUsar = {
  titulo: "How to use Cortex",
  subtitulo: "What's already working, what's still left to connect, and where each piece is waiting.",

  bloco1: {
    titulo: "What this app already does today",
    itens: [
      { titulo: "A public site", texto: "Explains what Cortex is to anyone who joins the team, at the root address." },
      { titulo: "Sign-in", texto: "A password-free entry, plus a Google button that walks through real setup when you're ready for it." },
      { titulo: "Career quiz", texto: "A short set of questions that recommends fields to explore and lets you pick a focus." },
      { titulo: "Learn", texto: "One topic at a time, with video, photo, flashcard, and real-scenario review material where it exists." },
      { titulo: "Quizzes", texto: "Easy, medium, and advanced levels, with a self-check after each one." },
      { titulo: "Game mode", texto: "Solo rounds or a named challenge against a teammate, both earning credits." },
      { titulo: "Progress", texto: "A simple streak, topics learned, quizzes taken, and credits earned. No complicated charts." },
      { titulo: "Blog", texto: "Career-path articles, an interview, and a user story." },
      { titulo: "Mentoring", texto: "Mentor profiles and a request form, with credits reducing the program's cost." },
      { titulo: "Sample data", texto: "Every screen ships with realistic examples, and Settings can clear or restore them." },
      { titulo: "Works on your phone", texto: "Every screen was built and checked at a narrow width, not just on a laptop." },
      { titulo: "One visual language", texto: "A single design system token file paints the whole app, the site, and the component catalog." },
    ],
  },

  bloco2: {
    titulo: "What's still left to connect, and where each thing fits",
    itens: [
      {
        titulo: "Email sending",
        texto: "Confirmations and reminders. The key already has a reserved spot in .env.example (RESEND_API_KEY).",
      },
      {
        titulo: "Backend and database",
        texto: "Today the data lives in your browser. The path to Neon Postgres is already written and tested: paste DATABASE_URL into .env.local, and the same app starts writing to Postgres. Zero lines of code, no screen changes. See src/lib/banco.ts.",
      },
      {
        titulo: "Google login",
        texto: "The whole flow is built and switched off: the button on the sign-in screen, the step-by-step guide inside it, and the routes in src/app/api/auth. Paste GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, and AUTH_SECRET into .env.local, and it's connected.",
      },
      {
        titulo: "The OpenAI API",
        texto: "For writing, summarizing, or answering questions inside the app. The key has its own group in .env.example (OPENAI_API_KEY), and the route is born in src/app/api, on the server, never in the browser.",
      },
      {
        titulo: "WhatsApp",
        texto: "Notify whoever uses the app through a channel people actually check.",
      },
      {
        titulo: "Automations",
        texto: "n8n is already in the project, with the file ready to spin up (n8n/docker-compose.yml) and a guide with two worked examples in n8n/README.md.",
      },
      {
        titulo: "Storybook",
        texto: "This app's component catalog, already configured, with tokens applied and accessibility auditing on every component.",
      },
    ],
  },

  bloco3: {
    titulo: "Where all of this is learned",
    texto: "Everything in the section above is taught in the workshop. It's not loose research on the internet, it's not trial and error. It's live, step by step, on top of this very project, which already came with all the sockets ready exactly for this.",
    linkRotulo: "Join the workshop",
    link: "https://www.designengineer.com.br/primeiroapp",
  },

  bloco4: {
    titulo: "The two paths after that",
    cartoes: [
      {
        titulo: "Postgrad and MBA",
        texto: "For those who are already designers and want leadership with AI: AI in processes, in research ops, and in design ops.",
        linkRotulo: "Learn more",
        link: "https://leandrorezende.unifast.com.br/mba-em-inovacao-orientada-a-ia-e-ux-vc/",
      },
      {
        titulo: "AI/UX Designer Program",
        texto: "For those who are already designers but don't yet apply AI day to day, and want to start using it.",
        linkRotulo: "Learn more",
        link: "https://www.designengineer.com.br/matriculas",
      },
    ],
  },

  bloco5: {
    titulo: "My next steps",
    itens: [
      "Use the app with real data for a week and note what bugs me.",
      "Write the case for my portfolio, telling the problem and the decision.",
      "Join the workshop to connect the backend, login, and sending.",
      "Publish the case in the UX Unicórnio portfolio list.",
    ],
  },
}
