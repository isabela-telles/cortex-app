/**
 * Traducción al español (neutro / Latinoamérica) de `site.en.ts`. Misma
 * forma, mismas claves, mismos placeholders — solo cambia el texto. Ver
 * `site.ts` para el selector por idioma.
 */

export const marca = {
  nome: "Cortex",
  tagline: "Quince minutos al día hacia la carrera que realmente quieres",
  descricaoCurta: "La herramienta del equipo para aprender un área nueva, una sesión corta a la vez.",
}

export const landing = {
  cabecalho: {
    navegacao: "Navegación de la página",
    irParaInicio: "Ir a la página principal",
    entrar: "Iniciar sesión",
    comoUsar: "Cómo usar",
    links: [
      { rotulo: "Qué hace", href: "#beneficios" },
      { rotulo: "Cómo funciona", href: "#como-funciona" },
    ],
  },

  hero: {
    eyebrow: "Hecho para nuestro equipo",
    titulo: "Una forma tranquila de empezar de nuevo, quince minutos a la vez",
    subtitulo:
      "Cortex es la herramienta del equipo para explorar un nuevo campo profesional sin tener que sacar horas que no tienes. Un quiz de carrera para orientarte, un tema corto al día, y un quiz semanal para comprobar lo que quedó.",
    ctaPrimario: "Iniciar sesión",
    ctaSecundario: "Ver cómo funciona",
  },

  mockup: {
    descricao:
      "Vista previa de la pantalla de inicio de Cortex: el tema de hoy, el quiz de esta semana, y un breve indicador de progreso.",
    endereco: "app.cortex.internal",
    titulo: "Inicio",
    periodo: "Hoy",
    metricas: [
      { rotulo: "Racha de días", valor: "6", variacao: "+1 hoy" },
      { rotulo: "Temas aprendidos", valor: "3", variacao: "de 8" },
      { rotulo: "Créditos", valor: "70", variacao: "+15 esta semana" },
    ],
    grafico: {
      titulo: "Actividad de esta semana",
      variacao: "+3 días",
    },
    lista: {
      titulo: "A continuación",
      itens: [
        { titulo: "Quiz semanal: Wireframes y Prototipos", pessoa: "UX y Diseño de Producto", quando: "Vence hoy" },
        { titulo: "Tema: Cómo Aprenden Realmente los Adultos", pessoa: "Diseño Instruccional", quando: "Sin iniciar" },
        { titulo: "Ronda del modo juego", pessoa: "vs. un compañero de equipo", quando: "Juega cuando quieras" },
      ],
    },
  },

  beneficios: {
    titulo: "Un cambio de carrera que cabe en un descanso de quince minutos",
    itens: [
      {
        icone: "compass",
        titulo: "Encuentra tu dirección",
        texto:
          "Un quiz de carrera examina tus fortalezas y debilidades con honestidad, y te entrega una lista corta de áreas que vale la pena explorar, no una abrumadora.",
      },
      {
        icone: "brain",
        titulo: "Aprende un poco, cada día",
        texto:
          "Un tema corto y, una vez a la semana, un quiz. ¿Te cuesta algo? Vuelve como video, foto, flashcard o un escenario del mundo real, no el mismo párrafo dos veces.",
      },
      {
        icone: "trophy",
        titulo: "Míralo sumar",
        texto:
          "Una racha simple y un conteo de créditos, nada más complicado que eso. Juega solo o desafía a un compañero de equipo, y usa los créditos en el programa de mentoría cuando estés listo.",
      },
    ],
  },

  comoFunciona: {
    titulo: "Cómo encaja Cortex en tu día",
    subtitulo: "Ninguna app nueva que revisar todo el tiempo. Sin notificaciones. Solo un lugar al que volver.",
    passos: [
      {
        numero: "01",
        titulo: "Haz el quiz de carrera una vez",
        texto: "Algunas preguntas honestas sobre cómo trabajas, y una lista corta de áreas para considerar.",
      },
      {
        numero: "02",
        titulo: "Aprende un tema en tu descanso",
        texto: "Cinco minutos, la mayoría de los días. Videos, fotos, flashcards, o un escenario real, lo que se ajuste al tema.",
      },
      {
        numero: "03",
        titulo: "Haz el quiz semanal y mira tu progreso",
        texto: "Un chequeo corto, un lugar para decir cómo te sentiste, y una racha que muestra los días acumulándose.",
      },
    ],
  },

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
    texto: "Hecho para quienes se dan tiempo para aprender, incluso en un descanso corto.",
    navegacao: "Enlaces del pie de página",
    links: [{ rotulo: "Cómo usar", href: "/how-to-use" }],
  },
}

export const sistema = {
  nav: {
    home: "Inicio",
    learn: "Aprender",
    quizzes: "Quizzes",
    mentoring: "Mentoría",
    blog: "Blog",
    events: "Eventos",
    credits: "Créditos",
    careerQuiz: "Quiz de Carrera",
    game: "Juego",
    progress: "Progreso",
  },

  casca: {
    navegacao: "Navegación principal",
    abrirMenu: "Abrir menú",
    fecharMenu: "Cerrar menú",
    pularParaConteudo: "Saltar al contenido",
    carregando: "Cargando Cortex",
    sair: "Cerrar sesión",
    creditosLinha: "{n} créditos",
    creditosTexto: "Los créditos se usan en sesiones de mentoría y reintentos de quiz.",
    adicionarCreditos: "Agregar créditos",
    abas: {
      home: "Inicio",
      learn: "Aprender",
      quizzes: "Quizzes",
      mentors: "Mentores",
    },
    abaMais: "Más",
    acessibilidadeBotao: "Idioma y accesibilidad",
    notificacoes: "Notificaciones",
    buscarPlaceholder: "Buscar temas, mentores, artículos",
    semResultadosBusca: 'Sin resultados para "{q}".',
    tipoBusca: { topic: "Tema", mentor: "Mentor", article: "Artículo" },
  },

  vazio: {
    titulo: "Todavía no hay nada aquí.",
  },

  home: {
    saudacao: {
      manha: "Buenos días",
      tarde: "Buenas tardes",
      noite: "Buenas noches",
      comNome: "{saudacao}, {nome}",
    },
    streak: {
      rotulo: "días seguidos",
      credits: "créditos",
      diaSingular: "día",
      diaPlural: "días",
    },
    semCaminho: {
      titulo: "Comienza con el quiz de carrera",
      texto: "Algunas preguntas honestas sobre cómo trabajas, y te orientaremos hacia un área que vale la pena explorar.",
      acao: "Hacer el quiz de carrera",
    },
    painel: {
      banners: {
        registrado: "Estás inscrito",
        verEvento: "Ver evento",
        novoEstaSemana: "Nuevo esta semana",
        doBlog: "Del blog",
        minLeitura: "{n} min de lectura",
        lerArtigo: "Leer artículo",
        quizFeitoTag: "Bien hecho",
        quizPendenteTag: "Esta semana",
        quizFeitoTitulo: "Quiz hecho esta semana",
        quizPendenteTitulo: "Tu quiz semanal está listo",
        quizFeitoSub: "Vuelve el lunes para uno nuevo.",
        quizPendenteSub: "Unos minutos, y cuenta para tus créditos.",
        verResultados: "Ver resultados",
        comecarQuiz: "Comenzar quiz",
        anterior: "Ver destacado anterior",
        proximo: "Ver siguiente destacado",
        mostrar: "Ver destacado {n}",
      },
      progressoLinha: "Aprendiste {aprendidos} de {total} temas.",
      progressoLinhaLonga: "{aprendidos} de {total} temas terminados",
      continuarOnde: "Continúa donde lo dejaste",
      diaStreak: "{n} días seguidos",
      anelRotulo: "completado",
      tudoEmDia: {
        titulo: "Todo al día",
        texto: "No hay nada que retomar ahora.",
      },
      recomendado: "Recomendado para ti",
      contagemDe: "{n} de {total}",
      ladrilhos: {
        aprendizado: "Temas de aprendizaje",
        aprendizadoMeta: "{aprendidos} de {total} hechos",
        quizzes: "Quizzes",
        quizzesMetaFeito: "Hecho esta semana",
        quizzesMetaPendente: "Gana créditos",
        mentoria: "Mentoría",
        mentoriaMeta: "Reserva una sesión",
        creditos: "Créditos",
        creditosMeta: "{n} disponibles",
        quizDeCarreira: "Quiz de carrera",
        quizDeCarreiraMeta: "5 minutos · comienza aquí",
        bloqueadoMeta: "Se desbloquea después de tu quiz",
      },
      proximaSessao: {
        titulo: "Próxima sesión",
        entrar: "Unirse a la llamada",
        semSessoes: "Todavía no tienes sesiones reservadas.",
        verMentores: "Ver mentores",
      },
      notificacoes: {
        titulo: "Notificaciones",
        semNotificacoes: "Estás al día.",
        marcarTodasLidas: "Marcar todas como leídas",
      },
      semTrilhaLinha: "Un quiz y tu plan está listo.",
      progressoSemana: {
        comLicoes: "Buen trabajo — completaste {n} {licoes} esta semana.",
        semLicoes: "Terminemos una lección esta semana.",
        licaoSingular: "lección",
        licaoPlural: "lecciones",
      },
    },
    topicoDoDia: {
      titulo: "Tema de hoy",
      tudoAprendido: "Aprendiste todo en esta trayectoria por ahora. Buen trabajo.",
      verOutro: "Ver todos los temas",
      acao: "Empezar este tema",
      feito: "Aprendido",
    },
    quizDaSemana: {
      titulo: "Quiz de esta semana",
      pendente: "Aún no lo has hecho esta semana.",
      feito: "Hecho por esta semana. Buen trabajo.",
      acao: "Hacer el quiz semanal",
      verOutro: "Ver todos los quizzes",
    },
    jogo: {
      titulo: "¿Te sientes competitivo?",
      texto: "Juega una ronda rápida solo, o desafía a un compañero de equipo.",
      acao: "Jugar una ronda",
    },
    revisar: {
      titulo: "Un tema para repasar",
      texto: "Este no quedó del todo claro la última vez. Vale la pena revisarlo de nuevo.",
      acao: "Repasar",
    },
    mentoria: {
      titulo: "¿Listo para el siguiente paso?",
      texto: "Usa tus créditos en una sesión con un mentor o reclutador.",
      acao: "Ver el programa de mentoría",
    },
  },

  careerQuiz: {
    titulo: "Quiz de Carrera",
    descricao: "Algunas preguntas honestas sobre cómo trabajas. No hay respuestas incorrectas.",
    intro: {
      titulo: "Encontremos tu dirección",
      texto:
        "Esto toma unos tres minutos. Responde con honestidad, no como crees que deberías. Al final recibirás una lista corta de áreas que vale la pena explorar, y puedes elegir una para enfocarte.",
      acao: "Comenzar el quiz",
    },
    progresso: "Pregunta {atual} de {total}",
    analisando: {
      titulo: "Analizando tus respuestas…",
      texto: "Emparejándote con cuatro direcciones de carrera.",
    },
    campos: {
      nome: "Tu nombre",
      ajudaNome: "Para que los resultados se sientan hechos para ti. Opcional.",
    },
    perguntas: [
      {
        id: "p1",
        prompt: "Cuando algo se rompe, lo más probable es que tú:",
        opcoes: [
          "Investigues por qué se rompió y cómo evitar que vuelva a pasar",
          "Notes cómo hizo sentir a las personas alrededor, y les preguntes cómo están",
          "Esbozes una forma más clara en que podría haber funcionado desde el principio",
          "Mires primero los números para ver qué tan grande es realmente el problema",
        ],
      },
      {
        id: "p2",
        prompt: "Aparece una herramienta nueva en el trabajo. Tu primer impulso suele ser:",
        opcoes: [
          "Leer qué hace e intentar romperla a propósito",
          "Pensar a quién va a confundir y por qué",
          "Rediseñar las partes que se sienten torpes",
          "Verificar si en verdad le está ahorrando tiempo a alguien",
        ],
      },
      {
        id: "p3",
        prompt: "Te sientes más orgulloso de un trabajo que:",
        opcoes: [
          "Funciona correctamente, siempre, sin que nadie lo note",
          "Ayudó a alguien a entender algo en lo que estaba atascado",
          "Se ve y se siente mejor que lo que había antes",
          "Cambió una decisión porque la evidencia era clara",
        ],
      },
      {
        id: "p4",
        prompt: "En un proyecto grupal, naturalmente terminas:",
        opcoes: [
          "Probando la parte de todos los demás antes de lanzarlo",
          "Explicando cosas a quien esté confundido",
          "Asegurándote de que todo se vea y fluya como una sola cosa",
          "Siguiendo qué está funcionando en realidad y qué no",
        ],
      },
      {
        id: "p5",
        prompt: "Un sábado libre, y sientes curiosidad genuina por:",
        opcoes: [
          "Cómo está construida en realidad una app que usas todos los días",
          "Por qué la gente cree lo que cree",
          "Reorganizar una habitación hasta que finalmente se sienta bien",
          "Una hoja de cálculo que nadie ha revisado de cerca todavía",
        ],
      },
    ],
    resultado: {
      titulo: "Esto es lo que se destacó",
      pontosFortes: "Donde ya eres fuerte",
      pontosFracos: "Vale la pena desarrollar",
      caminhosRecomendados: "Áreas que vale la pena explorar",
      escolherCaminho: "Enfocarme en esta",
      caminhoEscolhido: "Actualmente estás enfocado en",
      trocarCaminho: "Enfocarme en otra trayectoria",
      refazer: "Repetir el quiz",
      concluir: "Ir a Inicio",
    },
  },

  learn: {
    titulo: "Temas de aprendizaje",
    descricao: "Un tema corto a la vez. Márcalo como aprendido una vez que lo hayas revisado.",
    creditos: "Tus créditos: {n}",
    buscarPlaceholder: "Buscar temas",
    filtros: { todos: "Todos", emAndamento: "En progreso", naoIniciado: "Sin iniciar" },
    status: { completo: "Completado", emAndamento: "En progreso", naoIniciado: "Sin iniciar" },
    semResultados: {
      titulo: "Nada coincide con eso todavía",
      texto: "Prueba con otra palabra, o borra tus filtros para ver los {n} temas.",
      limpar: "Borrar filtros",
    },
    limparBusca: "Borrar búsqueda",
    contagemTopicos: { singular: "tema", plural: "temas" },
    licoesTitulo: "Lecciones",
    licoesFeitasLinha: "{feitas} de {total} lecciones hechas",
    topicoContador: "Tema {n} de {total}",
    licaoContador: "Lección {n} de {total}",
    ouvirEmVozAlta: "Leyendo en voz alta — toca el altavoz de nuevo para detener.",
    marcarCompleto: "Marcar como completado",
    jaCompleto: "Ya completado",
    licaoStatusFeito: "Completado",
    licaoStatusPendente: "Todavía no completado",
    proximaLicao: "Siguiente: {licao}",
    ultimaLicao: "Última lección de este tema",
    detalhe: {
      voltar: "Volver a Aprender",
      video: "Video",
      foto: "Foto",
      flashcards: "Flashcards",
      cenario: "Escenario del mundo real",
      virarCartao: "Voltear",
      dicaVirar: "Toca para voltear",
      irParaQuiz: "Hacer el quiz de este tema",
      lerEmVozAlta: "Leer en voz alta",
      legendasAtivas: "Subtítulos activados",
      transcricao: "Transcripción",
      duracaoFormato: "{n} min de {formato}",
    },
  },

  quizzes: {
    titulo: "Quizzes",
    descricao: "Gana créditos y comprueba lo que quedó.",
    creditos: "Tus créditos: {n}",
    nivel: {
      easy: "Fácil",
      medium: "Medio",
      advanced: "Avanzado",
    },
    perguntas: "{n} preguntas",
    comecar: "Comenzar quiz",
    semResultados: "Todavía no hay quizzes en este nivel.",
    tentar: {
      progresso: "Pregunta {atual} de {total}",
      sair: "Salir del quiz",
      confirmarSaidaTitulo: "¿Salir de este quiz?",
      confirmarSaidaTexto: "Tus respuestas hasta ahora no se guardarán.",
      confirmarSaidaAcao: "Salir",
    },
    resultado: {
      tituloCompleto: "Quiz completado",
      acertou: "{certas} de {total} correctas",
      limpo: "Una ronda limpia. Bien hecho.",
      solido: "Buen trabajo — vale la pena repasar lo que fallaste.",
      creditosGanhos: "Créditos ganados",
      precisao: "Precisión",
      saldoLinha: "Tu saldo ahora es de {n} créditos.",
      autoavaliacao: "¿Cómo se sintió eso?",
      easy: "Se sintió fácil",
      okay: "Se sintió bien",
      tough: "Se sintió difícil",
      revisarAviso: "Como este fue difícil, el tema ahora está en tu lista de repaso.",
      jogarDeNovo: "Jugar de nuevo",
      voltar: "Volver a Quizzes",
      verProgresso: "Ver tu progreso",
    },
  },

  game: {
    titulo: "Juego",
    descricao: "Los mismos quizzes, créditos extra. Juega solo o desafía a un compañero de equipo.",
    modo: {
      titulo: "Elige cómo vas a jugar",
      solo: "Jugar solo",
      soloTexto: "Solo tú y el reloj. Bueno para un descanso rápido.",
      desafio: "Desafiar a un compañero de equipo",
      desafioTexto: "Pon su nombre y mira quién saca más puntos.",
    },
    campoOponente: {
      rotulo: "Nombre del compañero de equipo",
      placeholder: "p. ej., Priya",
      ajuda: "Esto solo identifica el resultado. No necesita cuenta.",
    },
    escolherQuiz: "Elige un quiz para jugar",
    resultado: {
      soloTitulo: "Ronda completada",
      desafioTitulo: "Así te fue",
      contra: "Tú vs. {nome}",
      creditos: "+{n} créditos, bono de juego incluido",
    },
  },

  progress: {
    titulo: "Progreso",
    descricao: "Una mirada simple a cómo van las cosas. Sin números complicados.",
    streak: {
      rotulo: "Racha de días",
      dica: "Días consecutivos con un tema aprendido o un quiz realizado",
    },
    topicos: {
      rotulo: "Temas aprendidos",
      dica: "De todo lo disponible en este momento",
    },
    quizzes: {
      rotulo: "Quizzes realizados",
      dica: "Práctica, semanales y rondas de juego combinados",
    },
    creditos: {
      rotulo: "Créditos ganados",
      dica: "Úsalos en el programa de mentoría",
    },
    revisar: {
      titulo: "Temas que vale la pena repasar",
      descricao: "Estos resultaron difíciles en un quiz. Una segunda mirada suele ayudar.",
      acao: "Repasar",
    },
    historico: {
      titulo: "Actividad reciente",
      quiz: "Quiz",
      pratica: "Práctica",
      semanal: "Semanal",
      jogo: "Juego",
    },
  },

  blog: {
    titulo: "Blog",
    descricao: "Trayectorias profesionales, entrevistas con personas que hicieron el cambio, e historias del equipo.",
    categorias: {
      path: "Trayectoria profesional",
      interview: "Entrevista",
      story: "Historia",
    },
    filtroTodos: "Todos",
    salvarArtigo: "Guardar artículo",
    removerSalvo: "Quitar de guardados",
    detalhe: {
      voltar: "Volver al Blog",
      ctaTitulo: "¿Listo para empezar la tuya?",
      ctaTexto: "Quince minutos al día es todo el método. Elige un tema y mira cómo se siente.",
      ctaBotao: "Ver temas de aprendizaje",
    },
  },

  mentoring: {
    titulo: "Mentoría",
    descricao: "Reserva una sesión individual. Paga con créditos o con tarjeta.",
    creditos: "Tus créditos: {n}",
    bookThisMentor: "Reservar con este mentor",
    whatsIncludedTitulo: "Qué incluye",
    whatsIncluded: "45 minutos por video, un resumen escrito después, y un mensaje de seguimiento.",
    schedule: {
      titulo: "Elige un horario",
      semana: "Esta semana",
      horarios: "Horarios",
      horariosNota: "Horarios mostrados en tu zona horaria. Cámbiala en configuración.",
      continuar: "Continuar",
      escolherHorario: "Elige un horario para continuar",
    },
    pay: {
      titulo: "Revisar y pagar",
      mentor: "Mentor",
      quando: "Cuándo",
      duracao: "Duración",
      total: "Total",
      comoPagar: "Cómo te gustaría pagar",
      pagarComCreditos: "Pagar con créditos",
      pagarComCartao: "Pagar con tarjeta",
      cartaoFinal: "Visa terminada en 4242",
      confirmar: "Confirmar y pagar",
      confirmando: "Confirmando",
      saldoDepois: "Saldo después: {n} créditos",
      saldoInsuficiente: "No alcanza — agrega {n} créditos",
    },
    booked: {
      titulo: "Tu reserva está confirmada",
      corpo: "{mentor}, {when}. Te enviamos el enlace del video por correo y te recordaremos 24 horas y 15 minutos antes.",
      calendario: "Agregar al calendario",
      pronto: "Listo",
    },
  },

  acoes: {
    fechar: "Cerrar",
    cancelar: "Cancelar",
    confirmar: "Confirmar",
    limpar: "Borrar",
    buscar: "Buscar",
    selecione: "Selecciona…",
    lendoEmVozAlta: "Leyendo en voz alta — toca el altavoz de nuevo para detener.",
    voltar: "Atrás",
  },

  configuracoes: {
    titulo: "Configuración",
    descricao:
      "La apariencia, los datos de ejemplo, y tu perfil. Todo lo que cambia la app sin escribir una línea de código.",

    tema: {
      titulo: "Sistema de diseño",
      descricao:
        "71 identidades listas para usar, tomadas de productos reales. Haz clic en una y toda la app se repinta al instante.",
      rotuloBusca: "Buscar sistema de diseño",
      placeholderBusca: "Buscar por nombre…",
      sufixoContagem: "sistemas",
      rotuloGrade: "Sistemas de diseño disponibles",
      selo: { claro: "Claro", escuro: "Oscuro" },
      emUso: "En uso",
      previaAtual: "Vista previa aplicada:",
      previaPadrao: "Estás viendo la apariencia predeterminada del proyecto.",
      voltarPadrao: "Volver al predeterminado",
      vazio: {
        titulo: "Ningún sistema con ese nombre",
        texto: "Prueba solo con una parte: “stri” encuentra Stripe, “ver” encuentra Vercel y The Verge.",
      },
      aviso: {
        titulo: "Esto es solo una vista previa",
        texto:
          "El cambio solo se aplica en este navegador y desaparece si borras los datos del sitio. Para aplicarlo a todo el proyecto (sitio, app y Storybook), pega el JSON de abajo en el design-system.json de la raíz.",
      },
      json: {
        titulo: "El JSON de este sistema",
        texto:
          "Reemplaza el contenido del design-system.json en la raíz del proyecto con este. Los colores que faltan en el catálogo ya están calculados.",
        rotuloBloco: "Contenido de design-system.json",
        copiar: "Copiar JSON",
        copiado: "¡Copiado!",
        erro: "No se pudo copiar. Selecciona el texto y usa Ctrl+C.",
      },
    },

    dados: {
      titulo: "Datos de ejemplo",
      descricao: "La app guarda todo en tu navegador, sin servidor. Estos dos botones afectan todo a la vez.",
      restaurar: "Restaurar ejemplos",
      limpar: "Borrar todo",
      dicaVazios:
        "Borrar todo deja la app vacía. Así es como ves el estado vacío de cada pantalla, que suele ser la parte más pasada por alto de un producto, y la más interesante de rediseñar.",
      confirmarRestaurar: {
        titulo: "¿Restaurar los datos de ejemplo?",
        texto: "Todo lo que hiciste en la app desaparece, y vuelven los ejemplos originales.",
        confirmar: "Restaurar",
      },
      confirmarLimpar: {
        titulo: "¿Borrar todo?",
        texto: "Todas las listas quedan vacías. Puedes traer los ejemplos de vuelta después, pero lo que hiciste no volverá.",
        confirmar: "Borrar todo",
      },
      contagens: {
        topics: "temas",
        quizzes: "quizzes",
        quizAttempts: "intentos de quiz",
        articles: "artículos",
        mentors: "mentores",
      },
    },

    perfil: {
      titulo: "Perfil",
      descricao: "El nombre que aparece en la parte superior de la app. No hay cuenta ni servidor detrás de esto: es una sesión guardada en tu navegador.",
      nome: "Nombre",
      email: "Correo electrónico",
      ajudaEmail: "Se queda solo en tu navegador. No se envía a ningún lado.",
      salvar: "Guardar cambios",
      salvo: "Perfil actualizado.",
      sair: "Cerrar sesión",
      erros: {
        nome: "Escribe al menos dos letras.",
        email: "Escribe un correo válido, como tu@ejemplo.com.",
      },
    },

    acessibilidade: {
      titulo: "Idioma y accesibilidad",
      idiomaSecao: "Idioma",
      idiomaNota: "Cambiar aquí traduce toda la app — menú, botones, formularios y estados vacíos — no solo la pronunciación del lector de pantalla.",
      idiomas: {
        en: "English",
        pt: "Português",
        es: "Español",
      },
      tamanhoTextoSecao: "Tamaño del texto",
      tamanhos: {
        sm: "Pequeño",
        md: "Predeterminado",
        lg: "Grande",
        xl: "Extra",
      },
      vendoEMovendo: "Visión y movimiento",
      altoContraste: {
        titulo: "Alto contraste",
        texto: "Funciona en tema claro u oscuro.",
      },
      reduzirMovimento: {
        titulo: "Reducir movimiento",
        texto: "Detiene transiciones y animaciones, independientemente de la configuración de tu dispositivo.",
      },
      legendas: {
        titulo: "Subtítulos activados por defecto",
        texto: "En todo video; el audio tiene transcripción.",
      },
      lerEmVozAlta: {
        titulo: "Leer en voz alta",
        texto: "Muestra un altavoz en lecciones y artículos.",
      },
      rodape:
        "Todo ícono, botón e imagen lleva una etiqueta real, y toda la app funciona con el teclado con un contorno de foco visible.",
    },
  },

  challenge: {
    titulo: "Desafío de UX",
  },

  notificacoes: {
    quizSemanalTexto: "Tu quiz semanal está listo.",
    quizSemanalQuando: "Esta semana",
    sessaoConfirmada: "{mentor} confirmó {when}.",
    revisarTopico: "{topico} merece una segunda mirada.",
    topicoConcluido: "Terminaste {topico}.",
    quando: {
      agora: "Justo ahora",
      minutosAtras: "hace {n} minutos",
      umaHoraAtras: "hace 1 hora",
      horasAtras: "hace {n} horas",
      ontem: "Ayer",
      diasAtras: "hace {n} días",
      umaSemanaAtras: "hace 1 semana",
      semanasAtras: "hace {n} semanas",
    },
  },

  events: {
    titulo: "Eventos",
    descricao: "Sesiones en vivo con mentores y personas que ya hicieron el cambio.",
    vagasCheias: "Completo",
    vagasRestantes: "{n} cupos restantes",
    vagasRestantesDeTotal: "{n} de {total} cupos restantes",
    anfitriaoTime: "Equipo de Cortex",
    hostedBy: "Con {nome}",
    dataHora: "Fecha y hora",
    local: "Ubicación",
    sobre: "Acerca de",
    acao: {
      registrado: "Estás inscrito",
      registrando: "Inscribiendo",
      registrar: "Inscribirse",
    },
    registrado: {
      titulo: "Estás inscrito",
      texto: "Se enviarán recordatorios 24 horas y 30 minutos antes del inicio.",
      calendario: "Agregar al calendario",
      pronto: "Listo",
    },
  },

  carteira: {
    saldoRotulo: "Saldo",
    avisoCompra:
      "Simulado como el resto de este demo: elegir un paquete abre un paso de pago falso, y ninguna tarjeta es cobrada de verdad.",
    historicoTitulo: "Historial",
    quizPadrao: "Quiz",
    creditosComprados: "{n} créditos comprados",
    pagamento: {
      titulo: "Pago",
      concluido: "Pago completado",
      resumo: "{n} créditos añadidos. Tu saldo ahora es de {saldo} créditos.",
      concluir: "Listo",
      nomeCartao: "Nombre en la tarjeta",
      numeroCartao: "Número de tarjeta",
      validade: "Vencimiento",
      cvc: "CVC",
      aviso: "Simulado como el resto de este demo: ninguna tarjeta es cobrada, y nada de lo que escribas aquí se guarda ni se envía a ningún lado.",
      processando: "Procesando…",
      pagar: "Pagar {preco}",
    },
  },
}

export const entrada = {
  voltar: "Volver al sitio",

  titulo: "Una forma tranquila de empezar de nuevo, quince minutos a la vez",
  subtitulo:
    "CORTEX ayuda a los adultos a cambiar de carrera con confianza — descubre en qué eres bueno, aprende a tu propio ritmo, y cuenta con el apoyo de mentores reales.",

  erroEntrada: "Ese correo o contraseña no coinciden. Intenta de nuevo, o restablece tu contraseña.",

  google: {
    botao: "Continuar con Google",
    botaoWeb: "Iniciar sesión con Google",
    ajuda: "Aún no está conectado. El botón muestra los pasos de configuración.",
    ajudaLigado: "Irás a Google para elegir una cuenta, y volverás enseguida a la app.",

    avisos: {
      cancelado: "Cerraste la pantalla de Google antes de elegir una cuenta. Puedes intentarlo de nuevo.",
      expirado: "El intento tardó demasiado y expiró por seguridad. Haz clic en el botón de nuevo.",
      incompleto: "Google devolvió una respuesta incompleta. Inténtalo una vez más.",
      falhou:
        "Google rechazó las credenciales de esta app. Revisa el Client ID, el Client Secret, y la dirección de redirección registrada.",
      indisponivel: "El inicio de sesión con Google todavía no está configurado en esta app. Usa la entrada sin contraseña de abajo por ahora.",
    },
  },

  separador: "o",
  separadorWeb: "o continúa con",

  campos: {
    email: {
      rotulo: "Dirección de correo electrónico",
      placeholder: "tu@ejemplo.com",
      erro: "Ese correo parece incompleto. Revisa el @ y el dominio.",
    },
    password: {
      rotulo: "Contraseña",
      placeholder: "Ingresa tu contraseña",
      ajuda: "Se queda solo en este navegador. Nunca se envía ni se guarda en ningún lado.",
      erro: "Necesita al menos 4 caracteres.",
    },
  },

  entrarDireto: "Iniciar sesión",
  entrando: "Iniciando sesión",
  aviso: "Esto no es autenticación real: la sesión se guarda en tu navegador y desaparece si borras los datos del sitio. La contraseña de arriba no se verifica ni se almacena en ningún lado.",

  senha: {
    mostrar: "Mostrar contraseña",
    ocultar: "Ocultar contraseña",
  },

  esqueciSenha: "¿Olvidaste tu contraseña?",
  novoAqui: "¿Nuevo por aquí?",
  criarConta: "Crear una cuenta",

  web: {
    heroTitulo: "Una forma tranquila de empezar de nuevo, quince minutos a la vez",
    heroTexto:
      "Un tema corto al día, un quiz para comprobar lo que quedó, y un mentor cuando estés listo para el siguiente paso.",
    copyright: "© 2026 Cortex Labs. Todos los derechos reservados.",
    titulo: "Iniciar sesión",
    subtitulo: "Ingresa tus credenciales para acceder a tu panel.",
    erroEntrada: "Esa contraseña no funcionó. Intenta de nuevo, o restablécela abajo.",
    naoTemConta: "¿No tienes una cuenta?",
  },

  recuperar: {
    voltar: "Volver a iniciar sesión",
    titulo: "Restablece tu contraseña",
    subtitulo: "Dinos el correo con el que te registraste y te enviaremos un enlace para establecer una nueva contraseña.",
    rotuloEmail: "Dirección de correo electrónico",
    placeholderEmail: "tu@ejemplo.com",
    erroEmail: "Ese correo parece incompleto. Revisa el @ y el dominio.",
    enviar: "Enviar enlace de restablecimiento",
    enviando: "Enviando",
    enviado: {
      titulo: "Revisa tu correo",
      texto: "Si existe una cuenta para {{email}}, un enlace de restablecimiento está en camino.",
    },
    reenviar: "Reenviar correo",
    contagemPrefixo: "Reenviar en ",
  },

  modalGoogle: {
    titulo: "Cómo conectar Google de verdad",
    descricao:
      "Son siete pasos en Google Cloud Console. Hazlo una vez, guarda las dos claves en el proyecto, y el botón empieza a funcionar.",

    passos: [
      {
        titulo: "Abre Google Cloud Console",
        texto: "Ahí es donde Google guarda las credenciales de tu proyecto. Inicia sesión con la cuenta que ya usas todos los días.",
        link: { rotulo: "Abrir Google Console", href: "https://console.cloud.google.com/apis/credentials" },
        codigo: "https://console.cloud.google.com/apis/credentials",
        codigoRotulo: "Dirección",
      },
      {
        titulo: "Crea un proyecto",
        texto: "En el selector de proyectos de arriba, elige \"Nuevo proyecto.\" El nombre es solo para que lo reconozcas después, así que el nombre de tu app funciona bien.",
        codigo: "Cortex workshop",
        codigoRotulo: "Nombre sugerido",
      },
      {
        titulo: "Crea un ID de cliente de OAuth",
        texto: "En el menú lateral, sigue la ruta de abajo. Si Google te pide configurar primero la pantalla de consentimiento, elige \"Externo\" y completa solo el nombre de la app y tu correo de contacto.",
        codigo: "Credenciales → Crear credenciales → ID de cliente de OAuth",
        codigoRotulo: "Ruta del menú",
      },
      {
        titulo: "Elige el tipo de aplicación",
        texto: "En el campo \"Tipo de aplicación\", selecciona la opción de abajo. Eso habilita los dos campos de los siguientes pasos.",
        codigo: "Aplicación web",
        codigoRotulo: "Tipo de aplicación",
      },
      {
        titulo: "Autoriza la dirección de tu app",
        texto: "En \"Orígenes de JavaScript autorizados,\" haz clic en \"Agregar URI\" y pega la dirección de abajo. Es tu app corriendo en tu máquina.",
        codigo: "http://localhost:3000",
        codigoRotulo: "Orígenes de JavaScript autorizados",
      },
      {
        titulo: "Autoriza la dirección de retorno",
        texto: "En \"URI de redirección autorizados,\" haz clic en \"Agregar URI\" y pega la dirección de abajo. Es a donde Google envía a la persona de vuelta después de iniciar sesión, y tiene que coincidir carácter por carácter.",
        codigo: "http://localhost:3000/api/auth/callback/google",
        codigoRotulo: "URI de redirección autorizados",
      },
      {
        titulo: "Guarda ambas claves en el proyecto",
        texto: "Al guardar, Google te muestra el Client ID y el Client Secret. Crea un archivo llamado .env.local en la raíz del proyecto y pega las tres líneas de abajo, reemplazando el texto después de cada \"=\" con los valores que obtuviste. La tercera línea es tuya, no de Google: es el secreto que firma tu sesión, y puede ser cualquier texto aleatorio de 32 caracteres o más (en una terminal, openssl rand -base64 32 genera uno). Luego detén el servidor y ejecuta npm run dev de nuevo.",
        codigo: "GOOGLE_CLIENT_ID=pega-tu-client-id-aqui\nGOOGLE_CLIENT_SECRET=pega-tu-client-secret-aqui\nAUTH_SECRET=pega-una-cadena-aleatoria-larga-aqui",
        codigoRotulo: ".env.local",
      },
    ],

    nota: "El archivo .env.local no va al Git, y no debería. El Client Secret es una contraseña: si se filtra, genera una nueva en el mismo lugar donde la creaste.",

    aviso: "En cuanto esas tres líneas estén en .env.local, este botón empieza a autenticar personas de verdad, sin ninguna línea de código que escribir. Hasta entonces, usa el botón de abajo para iniciar sesión sin contraseña.",

    fechar: "Entendido",
    copiar: "Copiar",
    copiado: "¡Copiado!",
    falhaCopia: "No se pudo copiar automáticamente. Selecciona el texto de arriba y usa Ctrl+C (o Cmd+C).",
  },
}

export const naoEncontrada = {
  titulo: "Esta página todavía no existe.",
  texto: "Revisa la dirección, o regresa — nada está roto, esta simplemente no está aquí.",
  acao: "Volver a Cortex",
}

export const comoUsar = {
  titulo: "Cómo usar Cortex",
  subtitulo: "Lo que ya funciona, lo que aún falta conectar, y dónde está esperando cada pieza.",

  bloco1: {
    titulo: "Lo que esta app ya hace hoy",
    itens: [
      { titulo: "Un sitio público", texto: "Explica qué es Cortex a cualquiera que se una al equipo, en la dirección raíz." },
      { titulo: "Inicio de sesión", texto: "Una entrada sin contraseña, más un botón de Google que guía por la configuración real cuando estés listo." },
      { titulo: "Quiz de carrera", texto: "Un conjunto corto de preguntas que recomienda áreas para explorar y permite elegir un enfoque." },
      { titulo: "Aprender", texto: "Un tema a la vez, con material de repaso en video, foto, flashcard y escenario real donde exista." },
      { titulo: "Quizzes", texto: "Niveles fácil, medio y avanzado, con una autoevaluación después de cada uno." },
      { titulo: "Modo juego", texto: "Rondas solo o un desafío nombrado contra un compañero de equipo, ambos ganando créditos." },
      { titulo: "Progreso", texto: "Una racha simple, temas aprendidos, quizzes realizados y créditos ganados. Sin gráficos complicados." },
      { titulo: "Blog", texto: "Artículos sobre trayectorias profesionales, una entrevista, y una historia de usuario." },
      { titulo: "Mentoría", texto: "Perfiles de mentores y un formulario de solicitud, con créditos que reducen el costo del programa." },
      { titulo: "Datos de ejemplo", texto: "Cada pantalla viene con ejemplos realistas, y Configuración puede borrarlos o restaurarlos." },
      { titulo: "Funciona en tu teléfono", texto: "Cada pantalla se construyó y se revisó en un ancho angosto, no solo en una laptop." },
      { titulo: "Un solo lenguaje visual", texto: "Un único archivo de tokens del sistema de diseño pinta toda la app, el sitio, y el catálogo de componentes." },
    ],
  },

  bloco2: {
    titulo: "Lo que aún falta conectar, y dónde encaja cada cosa",
    itens: [
      {
        titulo: "Envío de correo",
        texto: "Confirmaciones y recordatorios. La clave ya tiene un lugar reservado en .env.example (RESEND_API_KEY).",
      },
      {
        titulo: "Backend y base de datos",
        texto: "Hoy los datos viven en tu navegador. El camino hacia Neon Postgres ya está escrito y probado: pega DATABASE_URL en .env.local, y la misma app empieza a escribir en Postgres. Cero líneas de código, ningún cambio de pantalla. Ver src/lib/banco.ts.",
      },
      {
        titulo: "Inicio de sesión con Google",
        texto: "Todo el flujo está construido y apagado: el botón en la pantalla de inicio de sesión, la guía paso a paso dentro de él, y las rutas en src/app/api/auth. Pega GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, y AUTH_SECRET en .env.local, y queda conectado.",
      },
      {
        titulo: "La API de OpenAI",
        texto: "Para escribir, resumir, o responder preguntas dentro de la app. La clave tiene su propio grupo en .env.example (OPENAI_API_KEY), y la ruta nace en src/app/api, en el servidor, nunca en el navegador.",
      },
      {
        titulo: "WhatsApp",
        texto: "Avisar a quien use la app por un canal que la gente realmente revisa.",
      },
      {
        titulo: "Automatizaciones",
        texto: "n8n ya está en el proyecto, con el archivo listo para levantar (n8n/docker-compose.yml) y una guía con dos ejemplos resueltos en n8n/README.md.",
      },
      {
        titulo: "Storybook",
        texto: "El catálogo de componentes de esta app, ya configurado, con los tokens aplicados y auditoría de accesibilidad en cada componente.",
      },
    ],
  },

  bloco3: {
    titulo: "Dónde se enseña todo esto",
    texto: "Todo en la sección de arriba se enseña en el workshop. No es investigación suelta en internet, no es ensayo y error. Es en vivo, paso a paso, sobre este mismo proyecto, que ya vino con todas las conexiones listas exactamente para esto.",
    linkRotulo: "Unirme al workshop",
    link: "https://www.designengineer.com.br/primeiroapp",
  },

  bloco4: {
    titulo: "Los dos caminos después de eso",
    cartoes: [
      {
        titulo: "Posgrado y MBA",
        texto: "Para quienes ya son diseñadores y quieren liderazgo con IA: IA en procesos, en research ops, y en design ops.",
        linkRotulo: "Saber más",
        link: "https://leandrorezende.unifast.com.br/mba-em-inovacao-orientada-a-ia-e-ux-vc/",
      },
      {
        titulo: "Programa AI/UX Designer",
        texto: "Para quienes ya son diseñadores pero todavía no aplican IA en el día a día, y quieren empezar a usarla.",
        linkRotulo: "Saber más",
        link: "https://www.designengineer.com.br/matriculas",
      },
    ],
  },

  bloco5: {
    titulo: "Mis próximos pasos",
    itens: [
      "Usar la app con datos reales durante una semana y anotar lo que me moleste.",
      "Escribir el caso para mi portafolio, contando el problema y la decisión.",
      "Unirme al workshop para conectar el backend, el inicio de sesión, y el envío.",
      "Publicar el caso en la lista de portafolios de UX Unicórnio.",
    ],
  },
}
