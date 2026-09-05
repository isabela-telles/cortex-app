import type { Idioma } from "./acessibilidade"
import type { Article, ArticleSeed, CareerPath, CareerPathSeed, Data, Topic, TopicSeed } from "./types"

/**
 * Dados de exemplo carregados no primeiro acesso.
 *
 * Existe por um motivo de UX: um app vazio na primeira abertura parece quebrado.
 * Com dados dentro, dá pra ver as telas funcionando de verdade. E dá pra
 * testar com uma pessoa, que é o que o briefing vai pedir.
 *
 * Há um botão em Configurações para limpar tudo e ver os estados vazios.
 */

/**
 * Vira um `TopicSeed` (autor escreveu uma vez, em três idiomas) num `Topic`
 * (o que a tela recebe: campos de texto já resolvidos para um idioma só).
 * `src/lib/store.ts` é quem decide QUAL idioma passar aqui — este arquivo só
 * sabe como fazer a troca.
 */
export function localizarTopic(seed: TopicSeed, idioma: Idioma): Topic {
  return {
    id: seed.id,
    title: seed.title[idioma],
    careerPathId: seed.careerPathId,
    level: seed.level,
    summary: seed.summary[idioma],
    content: seed.content[idioma],
    reviewFormats: seed.reviewFormats,
    videoNote: seed.videoNote[idioma],
    photoNote: seed.photoNote[idioma],
    photoUrl: seed.photoUrl,
    videoUrl: seed.videoUrl,
    flashcards: seed.flashcards.map((f) => ({ front: f.front[idioma], back: f.back[idioma] })),
    scenario: seed.scenario[idioma],
  }
}

/** Mesma ideia de `localizarTopic`, para `Article`. */
export function localizarArticle(seed: ArticleSeed, idioma: Idioma): Article {
  return {
    id: seed.id,
    title: seed.title[idioma],
    category: seed.category,
    excerpt: seed.excerpt[idioma],
    body: seed.body[idioma],
    author: seed.author,
    publishedAt: seed.publishedAt,
    imageUrl: seed.imageUrl,
  }
}

/** Mesma ideia de `localizarTopic`, para `CareerPath`. */
export function localizarCareerPath(seed: CareerPathSeed, idioma: Idioma): CareerPath {
  return {
    id: seed.id,
    name: seed.name[idioma],
    summary: seed.summary[idioma],
    whatYoullLearn: seed.whatYoullLearn[idioma],
  }
}

export const SEED_TOPICS: TopicSeed[] = [
  {
    id: "top-ux-research",
    careerPathId: "cp-ux",
    level: "easy",
    reviewFormats: ["video", "flashcard", "scenario"],
    videoUrl: "/videos/learn/top-ux-research.mp4",
    title: {
      en: "What User Research Actually Looks Like",
      pt: "Como a Pesquisa com Usuários Realmente Funciona",
      es: "Cómo Es Realmente la Investigación con Usuarios",
    },
    summary: {
      en: "Talking to five people teaches you more than guessing ever will.",
      pt: "Conversar com cinco pessoas ensina mais do que qualquer chute.",
      es: "Hablar con cinco personas te enseña más de lo que cualquier suposición podría.",
    },
    content: {
      en: "User research is not a survey blasted to a thousand strangers. Most of it is watching five to eight real people try to use something, and writing down where they get stuck. A twenty-minute conversation, done well, can save a team months of building the wrong thing. The skill isn't asking clever questions. It's staying quiet long enough for the honest answer to show up.",
      pt: "Pesquisa com usuários não é uma pesquisa de opinião disparada para mil desconhecidos. Na maior parte das vezes, é observar de cinco a oito pessoas reais tentando usar algo, anotando onde elas travam. Uma conversa de vinte minutos, bem conduzida, pode poupar meses de trabalho construindo a coisa errada. A habilidade não é fazer perguntas espertas. É ficar em silêncio tempo suficiente para a resposta honesta aparecer.",
      es: "La investigación con usuarios no es una encuesta enviada a mil desconocidos. En su mayor parte, es observar de cinco a ocho personas reales tratando de usar algo, y anotar dónde se traban. Una conversación de veinte minutos, bien hecha, puede ahorrarle a un equipo meses construyendo lo que no era. La habilidad no está en hacer preguntas inteligentes. Está en quedarte callado el tiempo suficiente para que aparezca la respuesta honesta.",
    },
    videoNote: {
      en: "A 4-minute walkthrough of a real usability test, narrated so you can follow along without sound.",
      pt: "Um vídeo de 4 minutos mostrando um teste de usabilidade real, narrado para você acompanhar mesmo sem som.",
      es: "Un recorrido de 4 minutos por una prueba de usabilidad real, narrado para que puedas seguirlo incluso sin sonido.",
    },
    photoNote: { en: "", pt: "", es: "" },
    flashcards: [
      {
        front: {
          en: "How many people do you need for a useful usability test?",
          pt: "Quantas pessoas você precisa para um teste de usabilidade útil?",
          es: "¿Cuántas personas necesitas para una prueba de usabilidad útil?",
        },
        back: {
          en: "5 to 8. More than that mostly repeats what you already learned.",
          pt: "De 5 a 8. Mais do que isso, na maior parte das vezes só repete o que você já aprendeu.",
          es: "De 5 a 8. Más que eso, en general solo repite lo que ya aprendiste.",
        },
      },
      {
        front: {
          en: "What's the researcher's main job during the session?",
          pt: "Qual é o principal trabalho do pesquisador durante a sessão?",
          es: "¿Cuál es el trabajo principal del investigador durante la sesión?",
        },
        back: {
          en: "Stay quiet and let the person struggle a little. Jumping in to help hides the real problem.",
          pt: "Ficar em silêncio e deixar a pessoa se atrapalhar um pouco. Ajudar antes da hora esconde o problema real.",
          es: "Quedarse callado y dejar que la persona se trabe un poco. Ayudar antes de tiempo esconde el problema real.",
        },
      },
    ],
    scenario: {
      en: 'A colleague hands you a new sign-up form and asks, "does this make sense?" Instead of answering, you ask them to fill it out while thinking out loud. Where do they pause? That pause is the finding.',
      pt: 'Um colega te entrega um novo formulário de cadastro e pergunta: "isso faz sentido?" Em vez de responder, você pede para ele preencher pensando em voz alta. Onde ele hesita? Essa hesitação é o achado.',
      es: 'Un colega te entrega un nuevo formulario de registro y te pregunta: "¿esto tiene sentido?" En lugar de responder, le pides que lo complete pensando en voz alta. ¿Dónde se detiene? Esa pausa es el hallazgo.',
    },
  },
  {
    id: "top-ux-wireframes",
    careerPathId: "cp-ux",
    level: "medium",
    reviewFormats: ["photo", "flashcard"],
    photoUrl: "/images/learn/top-ux-wireframes.jpg",
    title: {
      en: "Wireframes vs. Prototypes",
      pt: "Wireframes vs. Protótipos",
      es: "Wireframes vs. Prototipos",
    },
    summary: {
      en: "One is a sketch of the idea. The other is something you can click through.",
      pt: "Um é um esboço da ideia. O outro é algo que dá para clicar de verdade.",
      es: "Uno es un boceto de la idea. El otro es algo que puedes recorrer haciendo clic.",
    },
    content: {
      en: "A wireframe is a rough box-and-line sketch: it shows what goes where, not what it looks like. A prototype is further along, sometimes clickable, built to test whether a flow actually works before anyone writes real code. Teams skip straight to polished screens all the time, and it costs them: a wireframe takes ten minutes to change, a finished screen takes an afternoon.",
      pt: "Um wireframe é um esboço bruto de caixas e linhas: mostra o que vai onde, não como vai ficar. Um protótipo está mais avançado, às vezes clicável, feito para testar se um fluxo realmente funciona antes de alguém escrever código de verdade. Times pulam direto para telas prontas o tempo todo, e isso custa caro: um wireframe leva dez minutos para mudar, uma tela pronta leva a tarde inteira.",
      es: "Un wireframe es un boceto tosco de cajas y líneas: muestra qué va dónde, no cómo se ve. Un prototipo está más avanzado, a veces interactivo, hecho para probar si un flujo realmente funciona antes de que alguien escriba código de verdad. Los equipos saltan directo a pantallas pulidas todo el tiempo, y eso les cuesta caro: un wireframe tarda diez minutos en cambiarse, una pantalla terminada tarda una tarde entera.",
    },
    videoNote: { en: "", pt: "", es: "" },
    photoNote: {
      en: "Side-by-side photo of a paper wireframe next to the finished screen it became.",
      pt: "Foto lado a lado de um wireframe em papel ao lado da tela finalizada em que ele virou.",
      es: "Foto lado a lado de un wireframe en papel junto a la pantalla terminada en la que se convirtió.",
    },
    flashcards: [
      {
        front: {
          en: "Which comes first, the wireframe or the prototype?",
          pt: "O que vem primeiro, o wireframe ou o protótipo?",
          es: "¿Qué va primero, el wireframe o el prototipo?",
        },
        back: {
          en: "The wireframe. It's the cheap, rough pass before anything gets built out.",
          pt: "O wireframe. É a versão barata e bruta antes de qualquer coisa ser construída de verdade.",
          es: "El wireframe. Es el primer paso, barato y tosco, antes de construir algo de verdad.",
        },
      },
      {
        front: {
          en: "What's the point of a prototype?",
          pt: "Qual é o objetivo de um protótipo?",
          es: "¿Para qué sirve un prototipo?",
        },
        back: {
          en: "To test whether a flow works, before real code gets written for it.",
          pt: "Testar se um fluxo funciona, antes de o código de verdade ser escrito para ele.",
          es: "Para probar si un flujo funciona, antes de que se escriba el código real.",
        },
      },
    ],
    scenario: {
      en: "Your team is arguing about whether the checkout button should be at the top or bottom of the page. Instead of debating, you sketch both as wireframes in five minutes and show three people. The argument ends fast.",
      pt: "Seu time está discutindo se o botão de finalizar compra deve ficar no topo ou no rodapé da página. Em vez de debater, você esboça as duas opções como wireframes em cinco minutos e mostra para três pessoas. A discussão acaba rápido.",
      es: "Tu equipo está discutiendo si el botón de pago debería estar arriba o abajo de la página. En lugar de debatir, bocetas ambas opciones como wireframes en cinco minutos y se las muestras a tres personas. La discusión termina rápido.",
    },
  },
  {
    id: "top-data-reading",
    careerPathId: "cp-data",
    level: "easy",
    reviewFormats: ["video", "flashcard"],
    videoUrl: "/videos/learn/top-data-reading.mp4",
    title: {
      en: "Reading a Dataset Without Fear",
      pt: "Lendo uma Planilha Sem Medo",
      es: "Leer un Conjunto de Datos Sin Miedo",
    },
    summary: {
      en: "Rows are things. Columns are facts about those things. That's most of it.",
      pt: "Linhas são coisas. Colunas são fatos sobre essas coisas. É basicamente isso.",
      es: "Las filas son cosas. Las columnas son datos sobre esas cosas. Eso es casi todo.",
    },
    content: {
      en: "A spreadsheet looks intimidating until you name what you're looking at: each row is one thing (a student, a sale, a visit), and each column is one fact about it. Once you can say that sentence out loud about any dataset, you can start asking real questions of it: which rows are highest, which are missing, which don't match the others.",
      pt: "Uma planilha parece intimidadora até você nomear o que está vendo: cada linha é uma coisa (um aluno, uma venda, uma visita), e cada coluna é um fato sobre ela. Assim que você consegue dizer essa frase em voz alta sobre qualquer conjunto de dados, já pode começar a fazer perguntas de verdade a ele: quais linhas são as maiores, quais estão faltando, quais não batem com as outras.",
      es: "Una hoja de cálculo parece intimidante hasta que nombras lo que estás viendo: cada fila es una cosa (un estudiante, una venta, una visita), y cada columna es un dato sobre ella. En cuanto puedas decir esa frase en voz alta sobre cualquier conjunto de datos, ya puedes empezar a hacerle preguntas de verdad: qué filas son las más altas, cuáles faltan, cuáles no coinciden con las demás.",
    },
    videoNote: {
      en: "A 3-minute tour of one real spreadsheet, pointing out what each row and column actually means.",
      pt: "Um tour de 3 minutos por uma planilha real, mostrando o que cada linha e coluna realmente significa.",
      es: "Un recorrido de 3 minutos por una hoja de cálculo real, señalando qué significa realmente cada fila y columna.",
    },
    photoNote: { en: "", pt: "", es: "" },
    flashcards: [
      {
        front: {
          en: "What does a row usually represent in a dataset?",
          pt: "O que uma linha geralmente representa em uma planilha?",
          es: "¿Qué suele representar una fila en un conjunto de datos?",
        },
        back: {
          en: "One single thing: one person, one order, one event.",
          pt: "Uma única coisa: uma pessoa, um pedido, um evento.",
          es: "Una sola cosa: una persona, un pedido, un evento.",
        },
      },
      {
        front: {
          en: "What does a column represent?",
          pt: "O que uma coluna representa?",
          es: "¿Qué representa una columna?",
        },
        back: {
          en: "One fact that's true about every row: a name, a date, a score.",
          pt: "Um fato verdadeiro sobre cada linha: um nome, uma data, uma nota.",
          es: "Un dato que es cierto para cada fila: un nombre, una fecha, un puntaje.",
        },
      },
    ],
    scenario: {
      en: "You're handed a spreadsheet of quiz scores with no explanation. Before touching a formula, you find the row and column that answer: who took it, and when.",
      pt: "Te entregam uma planilha de notas de quiz sem nenhuma explicação. Antes de mexer em qualquer fórmula, você encontra a linha e a coluna que respondem: quem fez, e quando.",
      es: "Te entregan una hoja de cálculo con puntajes de quiz sin ninguna explicación. Antes de tocar una fórmula, buscas la fila y la columna que responden: quién lo hizo, y cuándo.",
    },
  },
  {
    id: "top-data-dashboards",
    careerPathId: "cp-data",
    level: "medium",
    reviewFormats: ["flashcard", "scenario"],
    title: {
      en: "What a Dashboard Is For",
      pt: "Para Que Serve um Dashboard",
      es: "Para Qué Sirve un Dashboard",
    },
    summary: {
      en: "A good dashboard answers one question. A bad one shows off.",
      pt: "Um bom dashboard responde uma pergunta. Um ruim só quer se exibir.",
      es: "Un buen dashboard responde una pregunta. Uno malo solo presume.",
    },
    content: {
      en: "The point of a dashboard isn't to display every number you have. It's to answer one specific question fast, for someone who has thirty seconds to look at it. Before building one, the real work is asking: what decision will this number change? If nobody can answer that, the number is decoration, not data.",
      pt: "O objetivo de um dashboard não é mostrar todos os números que você tem. É responder uma pergunta específica rápido, para alguém que tem trinta segundos para olhar. Antes de construir um, o trabalho de verdade é perguntar: que decisão esse número muda? Se ninguém consegue responder isso, o número é decoração, não dado.",
      es: "El objetivo de un dashboard no es mostrar todos los números que tienes. Es responder una pregunta específica, rápido, para alguien que tiene treinta segundos para mirarlo. Antes de construir uno, el trabajo real es preguntar: ¿qué decisión cambia este número? Si nadie puede responder eso, el número es decoración, no dato.",
    },
    videoNote: { en: "", pt: "", es: "" },
    photoNote: { en: "", pt: "", es: "" },
    flashcards: [
      {
        front: {
          en: "Before building a dashboard number, what should you ask first?",
          pt: "Antes de colocar um número em um dashboard, o que você deve perguntar primeiro?",
          es: "Antes de agregar un número a un dashboard, ¿qué deberías preguntar primero?",
        },
        back: {
          en: '"What decision does this number change?" If there\'s no answer, leave it out.',
          pt: '"Que decisão esse número muda?" Se não tiver resposta, deixa de fora.',
          es: '"¿Qué decisión cambia este número?" Si no hay respuesta, no lo incluyas.',
        },
      },
      {
        front: {
          en: "Who is a dashboard usually built for?",
          pt: "Para quem um dashboard costuma ser feito?",
          es: "¿Para quién suele hacerse un dashboard?",
        },
        back: {
          en: "Someone with very little time, who needs the answer fast, not a full report.",
          pt: "Para alguém com muito pouco tempo, que precisa da resposta rápido, não de um relatório completo.",
          es: "Para alguien con muy poco tiempo, que necesita la respuesta rápido, no un informe completo.",
        },
      },
    ],
    scenario: {
      en: 'Your manager asks for "a dashboard with everything." You ask back: what\'s the one question you need answered every Monday morning? That question becomes the whole dashboard.',
      pt: 'Seu gestor pede "um dashboard com tudo". Você devolve a pergunta: qual é a única pergunta que você precisa responder toda segunda de manhã? Essa pergunta vira o dashboard inteiro.',
      es: 'Tu jefe pide "un dashboard con todo". Tú le devuelves la pregunta: ¿cuál es la única pregunta que necesitas responder cada lunes por la mañana? Esa pregunta se convierte en todo el dashboard.',
    },
  },
  {
    id: "top-instr-adults",
    careerPathId: "cp-instructional",
    level: "easy",
    reviewFormats: ["video", "flashcard"],
    videoUrl: "/videos/learn/top-instr-adults.mp4",
    title: {
      en: "How Adults Actually Learn",
      pt: "Como os Adultos Realmente Aprendem",
      es: "Cómo Aprenden Realmente los Adultos",
    },
    summary: {
      en: "Adults learn what they can immediately use. Everything else slides off.",
      pt: "Adultos aprendem o que conseguem usar na hora. O resto escorrega.",
      es: "Los adultos aprenden lo que pueden usar de inmediato. Todo lo demás se les escapa.",
    },
    content: {
      en: "Adult learners are different from kids in one big way: they need to know why something matters before they'll invest attention in it. Training that opens with theory loses the room. Training that opens with a real problem the learner already has keeps it. This is the whole idea behind andragogy, and it's the reason a good workshop starts with a scenario, not a definition.",
      pt: "Aprendizes adultos são diferentes de crianças em um ponto grande: precisam entender por que algo importa antes de investir atenção nisso. Um treinamento que começa com teoria perde a sala. Um treinamento que começa com um problema real que o aprendiz já tem, prende. Essa é toda a ideia por trás da andragogia, e é o motivo de uma boa oficina começar com um cenário, não com uma definição.",
      es: "Los adultos que aprenden son diferentes de los niños en un aspecto importante: necesitan saber por qué algo importa antes de invertir atención en ello. Una capacitación que empieza con teoría pierde a la sala. Una que empieza con un problema real que la persona ya tiene, la mantiene enganchada. Esa es toda la idea detrás de la andragogía, y es la razón por la que un buen taller empieza con un escenario, no con una definición.",
    },
    videoNote: {
      en: "A 5-minute explainer on andragogy versus how kids are taught in school.",
      pt: "Uma explicação de 5 minutos sobre andragogia comparada a como as crianças são ensinadas na escola.",
      es: "Una explicación de 5 minutos sobre la andragogía comparada con cómo se enseña a los niños en la escuela.",
    },
    photoNote: { en: "", pt: "", es: "" },
    flashcards: [
      {
        front: {
          en: "What do adult learners need before they'll engage with new material?",
          pt: "Do que os aprendizes adultos precisam antes de se engajar com um conteúdo novo?",
          es: "¿Qué necesitan los adultos antes de comprometerse con material nuevo?",
        },
        back: {
          en: "A clear reason it matters to a problem they already have.",
          pt: "Um motivo claro de que aquilo importa para um problema que eles já têm.",
          es: "Una razón clara de por qué eso importa para un problema que ya tienen.",
        },
      },
      {
        front: {
          en: "What's the word for the study of how adults learn?",
          pt: "Qual é a palavra para o estudo de como os adultos aprendem?",
          es: "¿Cómo se llama el estudio de cómo aprenden los adultos?",
        },
        back: { en: "Andragogy.", pt: "Andragogia.", es: "Andragogía." },
      },
    ],
    scenario: {
      en: 'You\'re designing a training on a new tool. Instead of starting with "here are the menus," you open with the exact task people are struggling with today, then show the tool solving it.',
      pt: 'Você está criando um treinamento sobre uma ferramenta nova. Em vez de começar com "aqui estão os menus", você abre com a tarefa exata que as pessoas estão tendo dificuldade hoje, e depois mostra a ferramenta resolvendo isso.',
      es: 'Estás diseñando una capacitación sobre una herramienta nueva. En lugar de empezar con "estos son los menús", abres con la tarea exacta con la que la gente tiene dificultades hoy, y luego muestras cómo la herramienta la resuelve.',
    },
  },
  {
    id: "top-instr-storyboard",
    careerPathId: "cp-instructional",
    level: "medium",
    reviewFormats: ["photo", "flashcard"],
    photoUrl: "/images/learn/top-instr-storyboard.jpg",
    title: {
      en: "Storyboarding a Lesson",
      pt: "Criando o Storyboard de uma Lição",
      es: "Creando el Storyboard de una Lección",
    },
    summary: {
      en: "Plan the lesson on paper before you build a single slide.",
      pt: "Planeje a lição no papel antes de montar um único slide.",
      es: "Planea la lección en papel antes de armar una sola diapositiva.",
    },
    content: {
      en: "A storyboard is a scene-by-scene sketch of a lesson: what the learner sees, what they do, and what happens next, laid out before any slide or video gets built. It catches pacing problems early, when fixing them costs nothing. Skipping straight to slides is how you end up with forty minutes of lecture and two minutes of practice.",
      pt: "Um storyboard é um esboço cena a cena de uma lição: o que o aprendiz vê, o que ele faz, e o que acontece em seguida, tudo organizado antes de qualquer slide ou vídeo ser produzido. Ele pega problemas de ritmo cedo, quando corrigir não custa nada. Pular direto para os slides é como você acaba com quarenta minutos de exposição e dois minutos de prática.",
      es: "Un storyboard es un boceto escena por escena de una lección: qué ve el estudiante, qué hace, y qué pasa después, todo definido antes de crear ninguna diapositiva o video. Detecta problemas de ritmo temprano, cuando corregirlos no cuesta nada. Saltar directo a las diapositivas es cómo terminas con cuarenta minutos de exposición y dos minutos de práctica.",
    },
    videoNote: { en: "", pt: "", es: "" },
    photoNote: {
      en: "Photo of a real storyboard, sticky notes on a wall, scene by scene.",
      pt: "Foto de um storyboard real, post-its em uma parede, cena a cena.",
      es: "Foto de un storyboard real, notas adhesivas en una pared, escena por escena.",
    },
    flashcards: [
      {
        front: {
          en: "What does a storyboard catch early that's expensive to fix later?",
          pt: "O que um storyboard pega cedo, que fica caro para corrigir depois?",
          es: "¿Qué detecta temprano un storyboard que resulta caro corregir después?",
        },
        back: {
          en: "Pacing problems, like too much lecture and not enough practice.",
          pt: "Problemas de ritmo, como exposição demais e pouca prática.",
          es: "Problemas de ritmo, como demasiada exposición y poca práctica.",
        },
      },
      {
        front: {
          en: "What should you build first: the storyboard or the slides?",
          pt: "O que você deve construir primeiro: o storyboard ou os slides?",
          es: "¿Qué deberías construir primero: el storyboard o las diapositivas?",
        },
        back: {
          en: "The storyboard, always.",
          pt: "O storyboard, sempre.",
          es: "El storyboard, siempre.",
        },
      },
    ],
    scenario: {
      en: "Halfway through building slides, you realize the lesson has no practice activity. A ten-minute storyboard at the start would have caught that before you built anything.",
      pt: "No meio da montagem dos slides, você percebe que a lição não tem nenhuma atividade prática. Um storyboard de dez minutos no início teria pego isso antes de você construir qualquer coisa.",
      es: "A mitad de camino armando las diapositivas, te das cuenta de que la lección no tiene ninguna actividad práctica. Un storyboard de diez minutos al principio habría detectado eso antes de construir nada.",
    },
  },
  {
    id: "top-swe-web",
    careerPathId: "cp-swe",
    level: "easy",
    reviewFormats: ["video", "flashcard"],
    videoUrl: "/videos/learn/top-swe-web.mp4",
    title: {
      en: "How the Web Actually Works",
      pt: "Como a Web Realmente Funciona",
      es: "Cómo Funciona Realmente la Web",
    },
    summary: {
      en: "Your browser asks a server for a page. That's most of the internet.",
      pt: "Seu navegador pede uma página para um servidor. Isso é a internet, no fundo.",
      es: "Tu navegador le pide una página a un servidor. Eso es la mayor parte de internet.",
    },
    content: {
      en: "Type an address, and your browser sends a request to a server somewhere, asking for a page. The server sends back the ingredients (HTML, CSS, JavaScript), and your browser assembles them into what you see. Nearly everything else in web development is a variation on that one exchange: request, response, render.",
      pt: "Você digita um endereço, e seu navegador manda um pedido para um servidor em algum lugar, pedindo uma página. O servidor devolve os ingredientes (HTML, CSS, JavaScript), e seu navegador monta tudo isso no que você vê. Quase todo o resto do desenvolvimento web é uma variação dessa mesma troca: pedido, resposta, renderização.",
      es: "Escribes una dirección, y tu navegador envía una solicitud a un servidor en algún lugar, pidiendo una página. El servidor devuelve los ingredientes (HTML, CSS, JavaScript), y tu navegador los ensambla en lo que ves. Casi todo lo demás en el desarrollo web es una variación de ese mismo intercambio: solicitud, respuesta, renderizado.",
    },
    videoNote: {
      en: "A 4-minute animated diagram of a request leaving your browser and a response coming back.",
      pt: "Um diagrama animado de 4 minutos mostrando um pedido saindo do seu navegador e uma resposta voltando.",
      es: "Un diagrama animado de 4 minutos de una solicitud saliendo de tu navegador y una respuesta regresando.",
    },
    photoNote: { en: "", pt: "", es: "" },
    flashcards: [
      {
        front: {
          en: "What does your browser send when you type a web address?",
          pt: "O que seu navegador envia quando você digita um endereço da web?",
          es: "¿Qué envía tu navegador cuando escribes una dirección web?",
        },
        back: {
          en: "A request, asking a server for a page.",
          pt: "Um pedido, solicitando uma página a um servidor.",
          es: "Una solicitud, pidiéndole una página a un servidor.",
        },
      },
      {
        front: {
          en: "What three ingredients does the server usually send back?",
          pt: "Quais são os três ingredientes que o servidor costuma devolver?",
          es: "¿Qué tres ingredientes suele devolver el servidor?",
        },
        back: {
          en: "HTML, CSS, and JavaScript.",
          pt: "HTML, CSS e JavaScript.",
          es: "HTML, CSS y JavaScript.",
        },
      },
    ],
    scenario: {
      en: "A page loads slowly. Before assuming your computer is broken, you check: is the delay in the request going out, or the response coming back?",
      pt: "Uma página carrega devagar. Antes de assumir que seu computador quebrou, você verifica: a demora está no pedido saindo, ou na resposta voltando?",
      es: "Una página carga lento. Antes de asumir que tu computadora está fallando, revisas: ¿el retraso está en la solicitud que sale, o en la respuesta que regresa?",
    },
  },
  {
    id: "top-swe-qa",
    careerPathId: "cp-swe",
    level: "medium",
    reviewFormats: ["flashcard", "scenario"],
    title: {
      en: "What QA Testers Do All Day",
      pt: "O Que os Testadores de QA Fazem o Dia Todo",
      es: "Qué Hacen los Testers de QA Todo el Día",
    },
    summary: {
      en: "Breaking things on purpose, before a customer breaks them by accident.",
      pt: "Quebrar coisas de propósito, antes que um cliente quebre por acidente.",
      es: "Romper cosas a propósito, antes de que un cliente las rompa por accidente.",
    },
    content: {
      en: "A QA tester's job is to try the paths a developer didn't think of: the wrong button order, the empty form, the huge input, the slow connection. Good testers write down exactly how to reproduce what went wrong, because a bug nobody can reproduce is a bug nobody can fix. It's a role built on curiosity and patience, not on knowing how to code.",
      pt: "O trabalho de um testador de QA é tentar os caminhos que um desenvolvedor não pensou: a ordem errada de botões, o formulário vazio, a entrada enorme, a conexão lenta. Bons testadores anotam exatamente como reproduzir o que deu errado, porque um bug que ninguém consegue reproduzir é um bug que ninguém consegue corrigir. É uma função construída em cima de curiosidade e paciência, não de saber programar.",
      es: "El trabajo de un tester de QA es probar los caminos que un desarrollador no pensó: el orden equivocado de botones, el formulario vacío, la entrada enorme, la conexión lenta. Los buenos testers anotan exactamente cómo reproducir lo que salió mal, porque un bug que nadie puede reproducir es un bug que nadie puede arreglar. Es un rol construido sobre curiosidad y paciencia, no sobre saber programar.",
    },
    videoNote: { en: "", pt: "", es: "" },
    photoNote: { en: "", pt: "", es: "" },
    flashcards: [
      {
        front: {
          en: "What's the most useful thing a tester can write down about a bug?",
          pt: "Qual é a coisa mais útil que um testador pode anotar sobre um bug?",
          es: "¿Cuál es lo más útil que un tester puede anotar sobre un bug?",
        },
        back: {
          en: "The exact steps to make it happen again.",
          pt: "Os passos exatos para fazer acontecer de novo.",
          es: "Los pasos exactos para que vuelva a pasar.",
        },
      },
      {
        front: {
          en: "Does QA testing require knowing how to code?",
          pt: "Testar QA exige saber programar?",
          es: "¿Hacer QA requiere saber programar?",
        },
        back: {
          en: "No. Curiosity and patience matter more than programming skill.",
          pt: "Não. Curiosidade e paciência importam mais do que habilidade de programação.",
          es: "No. La curiosidad y la paciencia importan más que la habilidad para programar.",
        },
      },
    ],
    scenario: {
      en: "You're testing a sign-up form. Instead of filling it out normally, you try submitting it empty, then with a name a thousand characters long. One of those breaks the page.",
      pt: "Você está testando um formulário de cadastro. Em vez de preenchê-lo normalmente, você tenta enviá-lo vazio, depois com um nome de mil caracteres. Um desses quebra a página.",
      es: "Estás probando un formulario de registro. En lugar de completarlo normalmente, intentas enviarlo vacío, y luego con un nombre de mil caracteres. Uno de esos rompe la página.",
    },
  },
]

export const SEED_ARTICLES: ArticleSeed[] = [
  {
    id: "art-1",
    category: "path",
    author: "Cortex Team",
    publishedAt: "2026-07-28T09:00:00.000Z",
    imageUrl: "/images/blog-hero.png",
    title: {
      en: "Four Career Paths You Can Start Exploring This Month",
      pt: "Quatro Trilhas de Carreira Que Você Pode Começar a Explorar Este Mês",
      es: "Cuatro Carreras Que Puedes Empezar a Explorar Este Mes",
    },
    excerpt: {
      en: "You don't need a new degree to find out if a field is for you. You need a month and a little curiosity.",
      pt: "Você não precisa de uma nova graduação para descobrir se uma área é para você. Precisa de um mês e um pouco de curiosidade.",
      es: "No necesitas un nuevo título para descubrir si un campo es para ti. Necesitas un mes y un poco de curiosidad.",
    },
    body: {
      en: "Switching fields feels like it requires going back to school. Most of the time, it doesn't. What it requires is a month of honest exploring: reading what the work actually involves, trying a small version of the tasks, and talking to one person who already does it. UX design, data analytics, instructional design, and software testing all have low-cost ways in: a free wireframing tool, a public dataset, a lesson you storyboard for fun, a bug you find and write up properly. None of that needs tuition. It needs the month.",
      pt: "Mudar de área parece que exige voltar para a faculdade. Na maior parte das vezes, não exige. O que exige é um mês de exploração honesta: ler o que o trabalho realmente envolve, experimentar uma versão pequena das tarefas, e conversar com uma pessoa que já faz isso. Design de UX, análise de dados, design instrucional e testes de software têm todos formas de entrada baratas: uma ferramenta gratuita de wireframe, um conjunto de dados público, uma lição que você monta o storyboard por diversão, um bug que você encontra e documenta direito. Nada disso precisa de mensalidade. Precisa do mês.",
      es: "Cambiar de área parece que exige volver a estudiar. La mayoría de las veces, no es así. Lo que exige es un mes de exploración honesta: leer en qué consiste realmente el trabajo, probar una versión pequeña de las tareas, y hablar con una persona que ya lo hace. El diseño UX, el análisis de datos, el diseño instruccional y las pruebas de software tienen formas de entrada de bajo costo: una herramienta gratuita de wireframes, un conjunto de datos público, una lección a la que le haces un storyboard por diversión, un bug que encuentras y documentas correctamente. Nada de eso necesita matrícula. Necesita el mes.",
    },
  },
  {
    id: "art-2",
    category: "interview",
    author: "Cortex Team",
    publishedAt: "2026-08-02T09:00:00.000Z",
    imageUrl: "/images/blog-1.png",
    title: {
      en: "From Classroom to Product Team: An Interview",
      pt: "Da Sala de Aula para o Time de Produto: Uma Entrevista",
      es: "Del Salón de Clases al Equipo de Producto: Una Entrevista",
    },
    excerpt: {
      en: '"The thing nobody tells you is that explaining a confusing concept to a room of teenagers is basically UX writing."',
      pt: '"O que ninguém te conta é que explicar um conceito confuso para uma sala cheia de adolescentes é basicamente UX writing."',
      es: '"Lo que nadie te cuenta es que explicar un concepto confuso a un salón lleno de adolescentes es básicamente UX writing."',
    },
    body: {
      en: 'We spoke with a former high school teacher, now two years into a UX role, about what actually transferred. "Classroom management is stakeholder management with worse snacks," she said. "You\'re reading a room, adjusting your plan in real time, and explaining the same idea four different ways until it lands. That\'s the whole job, just with a Figma file instead of a whiteboard." Her advice for anyone starting out: keep a small portfolio of practice projects, even unpaid ones, and stop waiting to feel ready before applying.',
      pt: 'Conversamos com uma ex-professora de ensino médio, hoje há dois anos em um cargo de UX, sobre o que realmente se aproveitou dessa mudança. "Gerenciar uma sala de aula é gerenciar stakeholders com lanches piores", ela disse. "Você está lendo o ambiente, ajustando seu plano em tempo real, e explicando a mesma ideia de quatro jeitos diferentes até ela fazer sentido. É basicamente o mesmo trabalho, só que com um arquivo do Figma no lugar do quadro branco." O conselho dela para quem está começando: manter um portfólio pequeno de projetos de prática, mesmo sem pagamento, e parar de esperar se sentir pronto para começar a se candidatar.',
      es: 'Hablamos con una exprofesora de secundaria, hoy con dos años en un puesto de UX, sobre qué se aprovechó realmente de ese cambio. "Manejar un salón de clases es manejar a los interesados, pero con peores meriendas", dijo. "Estás leyendo el ambiente, ajustando tu plan en tiempo real, y explicando la misma idea de cuatro maneras distintas hasta que se entiende. Es básicamente el mismo trabajo, solo que con un archivo de Figma en vez de un pizarrón." Su consejo para quien está empezando: mantener un portafolio pequeño de proyectos de práctica, aunque no sean pagados, y dejar de esperar sentirse listo antes de postularse.',
    },
  },
  {
    id: "art-3",
    category: "story",
    author: "A Cortex user",
    publishedAt: "2026-08-14T09:00:00.000Z",
    imageUrl: "/images/blog-2.png",
    title: {
      en: "I Used My Fifteen-Minute Breaks for Three Months. Here's What Changed.",
      pt: "Usei Minhas Pausas de Quinze Minutos Por Três Meses. Veja o Que Mudou.",
      es: "Usé Mis Descansos de Quince Minutos Durante Tres Meses. Esto Es Lo Que Cambió.",
    },
    excerpt: {
      en: "I didn't have evenings free. I had the gap between fourth and fifth period.",
      pt: "Eu não tinha noites livres. Eu tinha o intervalo entre a quarta e a quinta aula.",
      es: "No tenía noches libres. Tenía el espacio entre la cuarta y la quinta clase.",
    },
    body: {
      en: "I'm a full-time teacher, and I was not going to find two free hours a night to study something new. What I had was the ten or fifteen minutes between classes, and I decided that was enough if I stopped wasting it. One topic, one quiz, most days. Three months in, I'd finished a career assessment, learned the basics of two different fields, and actually enjoyed the weekly quiz more than I expected to. I still don't know exactly where I'm headed. But I know a lot more about what I don't want, and that turned out to be just as useful.",
      pt: "Sou professora em tempo integral, e não ia conseguir arranjar duas horas livres por noite para estudar algo novo. O que eu tinha eram os dez ou quinze minutos entre as aulas, e decidi que isso era suficiente se eu parasse de desperdiçar. Um tópico, um quiz, na maioria dos dias. Depois de três meses, eu tinha terminado uma avaliação de carreira, aprendido o básico de duas áreas diferentes, e gostado do quiz semanal mais do que eu esperava. Ainda não sei exatamente para onde estou indo. Mas sei muito mais sobre o que eu não quero, e isso acabou sendo igualmente útil.",
      es: "Soy maestra de tiempo completo, y no iba a encontrar dos horas libres cada noche para estudiar algo nuevo. Lo que tenía eran los diez o quince minutos entre clases, y decidí que eso era suficiente si dejaba de desperdiciarlos. Un tema, un quiz, la mayoría de los días. A los tres meses, había terminado una evaluación de carrera, aprendido lo básico de dos campos distintos, y disfrutado el quiz semanal más de lo que esperaba. Todavía no sé exactamente hacia dónde voy. Pero sé mucho más sobre lo que no quiero, y eso resultó ser igual de útil.",
    },
  },
  {
    id: "art-4",
    category: "path",
    author: "Cortex Team",
    publishedAt: "2026-08-18T09:00:00.000Z",
    imageUrl: "/images/blog-hero.png",
    title: {
      en: "What a Junior Data Analyst Actually Does in Their First Month",
      pt: "O Que um Analista de Dados Júnior Realmente Faz no Primeiro Mês",
      es: "Lo Que Realmente Hace un Analista de Datos Junior en Su Primer Mes",
    },
    excerpt: {
      en: 'Less machine learning than you\'d think. More "can you double check this number" than you\'d think.',
      pt: 'Menos machine learning do que você imagina. Mais "você pode confirmar esse número" do que você imagina.',
      es: 'Menos machine learning de lo que crees. Más "¿puedes confirmar este número?" de lo que crees.',
    },
    body: {
      en: 'The job postings mention Python and machine learning. The first month usually looks like: cleaning up a messy spreadsheet, checking why two reports disagree, and building one dashboard nobody asked for twice. It\'s less glamorous and more useful than the postings suggest. If you can already read a dataset without panicking and ask "what decision does this number change," you\'re closer to ready than you think.',
      pt: 'As vagas mencionam Python e machine learning. O primeiro mês costuma parecer com: arrumar uma planilha bagunçada, verificar por que dois relatórios não batem, e construir um dashboard que ninguém pediu duas vezes. É menos glamoroso e mais útil do que as vagas sugerem. Se você já consegue ler uma planilha sem entrar em pânico e perguntar "que decisão esse número muda", você está mais perto de estar pronto do que imagina.',
      es: 'Las publicaciones de empleo mencionan Python y machine learning. El primer mes suele verse así: ordenar una hoja de cálculo desordenada, revisar por qué dos informes no coinciden, y construir un dashboard que nadie volvió a pedir. Es menos glamoroso y más útil de lo que sugieren las publicaciones. Si ya puedes leer un conjunto de datos sin entrar en pánico y preguntar "qué decisión cambia este número", estás más cerca de estar listo de lo que crees.',
    },
  },
]

export const SEED_CAREER_PATHS: CareerPathSeed[] = [
  {
    id: "cp-ux",
    name: {
      en: "UX & Product Design",
      pt: "UX & Design de Produto",
      es: "UX & Diseño de Producto",
    },
    summary: {
      en: "Shaping how digital products look, feel, and work for the people who use them.",
      pt: "Moldar a aparência, a sensação e o funcionamento de produtos digitais para quem os usa.",
      es: "Dar forma a cómo se ven, se sienten y funcionan los productos digitales para las personas que los usan.",
    },
    whatYoullLearn: {
      en: "User research, wireframing, prototyping, and how design decisions get made on a real team.",
      pt: "Pesquisa com usuários, wireframes, prototipagem, e como decisões de design são tomadas em um time de verdade.",
      es: "Investigación de usuarios, wireframes, prototipado, y cómo se toman las decisiones de diseño en un equipo real.",
    },
  },
  {
    id: "cp-data",
    name: {
      en: "Data Analytics",
      pt: "Análise de Dados",
      es: "Análisis de Datos",
    },
    summary: {
      en: "Turning raw numbers into decisions a team can act on.",
      pt: "Transformar números brutos em decisões que um time pode colocar em prática.",
      es: "Convertir números en bruto en decisiones que un equipo pueda poner en práctica.",
    },
    whatYoullLearn: {
      en: "Reading datasets, building simple dashboards, and telling a clear story with evidence.",
      pt: "Ler conjuntos de dados, construir dashboards simples, e contar uma história clara com evidências.",
      es: "Leer conjuntos de datos, construir dashboards simples, y contar una historia clara con evidencia.",
    },
  },
  {
    id: "cp-instructional",
    name: {
      en: "Instructional Design",
      pt: "Design Instrucional",
      es: "Diseño Instruccional",
    },
    summary: {
      en: "Designing learning experiences for adults, in classrooms and outside them.",
      pt: "Projetar experiências de aprendizagem para adultos, dentro e fora da sala de aula.",
      es: "Diseñar experiencias de aprendizaje para adultos, dentro y fuera del aula.",
    },
    whatYoullLearn: {
      en: "How adults actually learn, storyboarding a lesson, and measuring whether training worked.",
      pt: "Como adultos realmente aprendem, como estruturar uma aula, e como medir se um treinamento funcionou.",
      es: "Cómo aprenden realmente los adultos, cómo estructurar una lección, y cómo medir si una capacitación funcionó.",
    },
  },
  {
    id: "cp-swe",
    name: {
      en: "Software Engineering",
      pt: "Engenharia de Software",
      es: "Ingeniería de Software",
    },
    summary: {
      en: "Building and testing the software other people rely on every day.",
      pt: "Construir e testar o software que outras pessoas usam todos os dias.",
      es: "Construir y probar el software del que otras personas dependen todos los días.",
    },
    whatYoullLearn: {
      en: "How the web works under the hood, and what a junior developer or QA tester does day to day.",
      pt: "Como a web funciona por baixo dos panos, e o que um desenvolvedor júnior ou testador de QA faz no dia a dia.",
      es: "Cómo funciona la web por debajo, y qué hace un desarrollador junior o un tester de QA en su día a día.",
    },
  },
]

export const SEED: Data = {
  careerPaths: SEED_CAREER_PATHS.map((c) => localizarCareerPath(c, "en")),

  topics: SEED_TOPICS.map((t) => localizarTopic(t, "en")),

  quizzes: [
    {
      id: "qz-ux-research",
      title: "User Research Basics",
      topicId: "top-ux-research",
      level: "easy",
      questions: [
        {
          id: "q1",
          prompt: "How many people do you usually need for a useful usability test?",
          choices: ["1 to 2", "5 to 8", "50 or more", "It doesn't matter"],
          correctIndex: 1,
        },
        {
          id: "q2",
          prompt: "During a usability test, the researcher should mostly:",
          choices: ["Explain how to use the product", "Stay quiet and observe", "Fix problems as they appear", "Take a survey instead"],
          correctIndex: 1,
        },
        {
          id: "q3",
          prompt: "What's the biggest risk of skipping user research?",
          choices: ["It takes too long", "You build the wrong thing", "It costs money", "Nothing, it's optional"],
          correctIndex: 1,
        },
      ],
    },
    {
      id: "qz-ux-wireframes",
      title: "Wireframes and Prototypes",
      topicId: "top-ux-wireframes",
      level: "medium",
      questions: [
        {
          id: "q1",
          prompt: "A wireframe is best described as:",
          choices: ["A finished screen", "A rough box-and-line sketch", "A written report", "A user interview"],
          correctIndex: 1,
        },
        {
          id: "q2",
          prompt: "What's the main advantage of a wireframe over a finished screen?",
          choices: ["It looks more professional", "It's cheap and fast to change", "It requires no explanation", "It replaces user research"],
          correctIndex: 1,
        },
        {
          id: "q3",
          prompt: "A prototype is typically used to:",
          choices: ["Decide on brand colors", "Test whether a flow works", "Replace the whole design team", "Write the final code"],
          correctIndex: 1,
        },
      ],
    },
    {
      id: "qz-data-reading",
      title: "Reading Data Basics",
      topicId: "top-data-reading",
      level: "easy",
      questions: [
        {
          id: "q1",
          prompt: "In a spreadsheet, what does a single row usually represent?",
          choices: ["A formula", "One single thing, like a person or order", "A column header", "A chart"],
          correctIndex: 1,
        },
        {
          id: "q2",
          prompt: "What does a column usually represent?",
          choices: ["A random number", "One fact true of every row", "A different dataset", "A chart title"],
          correctIndex: 1,
        },
        {
          id: "q3",
          prompt: "Before analyzing an unfamiliar dataset, it helps most to first:",
          choices: ["Delete empty rows", "Understand what each row and column means", "Build a chart immediately", "Sort it alphabetically"],
          correctIndex: 1,
        },
      ],
    },
    {
      id: "qz-data-dashboards",
      title: "Dashboards That Work",
      topicId: "top-data-dashboards",
      level: "medium",
      questions: [
        {
          id: "q1",
          prompt: "Before adding a number to a dashboard, the most useful question is:",
          choices: ["Does it look impressive?", "What decision does it change?", "Is it a big number?", "Will it fit on one screen?"],
          correctIndex: 1,
        },
        {
          id: "q2",
          prompt: "A dashboard is usually built for someone who:",
          choices: ["Has an hour to read a full report", "Has thirty seconds and needs the answer fast", "Wants to see raw data only", "Never checks it"],
          correctIndex: 1,
        },
      ],
    },
    {
      id: "qz-instr-adults",
      title: "How Adults Learn",
      topicId: "top-instr-adults",
      level: "easy",
      questions: [
        {
          id: "q1",
          prompt: "Adult learners engage most when training:",
          choices: ["Opens with theory first", "Opens with a problem they already have", "Has no practice activities", "Is as long as possible"],
          correctIndex: 1,
        },
        {
          id: "q2",
          prompt: "The study of how adults learn is called:",
          choices: ["Pedagogy", "Andragogy", "Ergonomics", "Sociology"],
          correctIndex: 1,
        },
      ],
    },
    {
      id: "qz-instr-storyboard",
      title: "Storyboarding a Lesson",
      topicId: "top-instr-storyboard",
      level: "medium",
      questions: [
        {
          id: "q1",
          prompt: "A storyboard should usually be built:",
          choices: ["After the slides are finished", "Before any slide gets built", "Only for video training", "Never, it wastes time"],
          correctIndex: 1,
        },
        {
          id: "q2",
          prompt: "One thing a storyboard catches early is:",
          choices: ["Font choices", "Pacing problems, like too much lecture", "Server costs", "Room booking conflicts"],
          correctIndex: 1,
        },
      ],
    },
    {
      id: "qz-swe-web",
      title: "How the Web Works",
      topicId: "top-swe-web",
      level: "easy",
      questions: [
        {
          id: "q1",
          prompt: "When you type a web address, your browser first:",
          choices: ["Downloads an app", "Sends a request to a server", "Deletes your cache", "Asks for a password"],
          correctIndex: 1,
        },
        {
          id: "q2",
          prompt: "Which three things does a server typically send back?",
          choices: ["HTML, CSS, and JavaScript", "A phone number", "Only images", "A PDF file"],
          correctIndex: 0,
        },
      ],
    },
    {
      id: "qz-swe-qa",
      title: "What QA Testers Do",
      topicId: "top-swe-qa",
      level: "advanced",
      questions: [
        {
          id: "q1",
          prompt: "The most useful thing a tester can record about a bug is:",
          choices: ["A guess at the cause", "The exact steps to reproduce it", "A screenshot only", "Nothing, developers will find it"],
          correctIndex: 1,
        },
        {
          id: "q2",
          prompt: "Does QA testing require knowing how to write code?",
          choices: ["Yes, always", "No, curiosity and patience matter more", "Only for mobile apps", "Only on weekends"],
          correctIndex: 1,
        },
        {
          id: "q3",
          prompt: "A good habit when testing a form is to try:",
          choices: ["Only the happy path", "Empty fields and huge inputs, on purpose", "Filling it out once and moving on", "Skipping it if it looks fine"],
          correctIndex: 1,
        },
      ],
    },
  ],

  quizAttempts: [
    { id: "qa-1", quizId: "qz-ux-research", mode: "weekly", score: 100, selfRating: "easy", opponentName: "", creditsEarned: 15, completedAt: "2026-08-10T07:45:00.000Z" },
    { id: "qa-2", quizId: "qz-data-reading", mode: "practice", score: 67, selfRating: "okay", opponentName: "", creditsEarned: 10, completedAt: "2026-08-13T12:05:00.000Z" },
    { id: "qa-3", quizId: "qz-instr-adults", mode: "practice", score: 100, selfRating: "easy", opponentName: "", creditsEarned: 10, completedAt: "2026-08-16T06:50:00.000Z" },
    { id: "qa-4", quizId: "qz-swe-qa", mode: "game", score: 33, selfRating: "tough", opponentName: "Priya", creditsEarned: 20, completedAt: "2026-08-19T13:20:00.000Z" },
    { id: "qa-5", quizId: "qz-ux-wireframes", mode: "weekly", score: 67, selfRating: "okay", opponentName: "", creditsEarned: 15, completedAt: "2026-08-20T07:10:00.000Z" },
  ],

  // Vazio de propósito: com um resultado já aqui, ninguém nunca via o quiz de
  // carreira ao entrar, porque `latestCareerResult` nunca voltava nulo. O
  // fluxo Login > quiz > opções de carreira > dashboard depende de a pessoa
  // chegar sem plano nenhum.
  careerQuizResults: [],

  topicProgress: [
    { id: "tp-1", topicId: "top-ux-research", completedAt: "2026-08-09T07:15:00.000Z" },
    { id: "tp-2", topicId: "top-data-reading", completedAt: "2026-08-12T18:40:00.000Z" },
    { id: "tp-3", topicId: "top-instr-adults", completedAt: "2026-08-15T07:05:00.000Z" },
  ],

  articles: SEED_ARTICLES.map((a) => localizarArticle(a, "en")),

  mentors: [
    {
      id: "men-1",
      name: "Renata Souza",
      role: "Senior Product Designer & Career Mentor",
      bio: "\"I switched from marketing into product design eight years ago. We'll build a first portfolio that doesn't need a design degree behind it.\"",
      rating: "4.9 · 112 reviews",
      price: "$80",
      credits: 800,
      focusPathIds: ["cp-ux"],
      avatarUrl: "/images/mentor-renata.png",
    },
    {
      id: "men-2",
      name: "Marcus Webb",
      role: "Technical Recruiter",
      bio: "\"I review resumes and LinkedIn profiles for a living. We'll translate your teaching or service experience into language hiring managers actually recognize.\"",
      rating: "4.8 · 94 reviews",
      price: "$70",
      credits: 700,
      focusPathIds: ["cp-swe", "cp-data"],
      avatarUrl: "/images/mentor-marcus.png",
    },
    {
      id: "men-3",
      name: "Ana Beatriz Lima",
      role: "Learning & Development Lead",
      bio: "\"I made this exact transition from teaching six years ago. Now I run instructional design for a mid-size company, and I'll coach you through the same jump.\"",
      rating: "5.0 · 58 reviews",
      price: "$75",
      credits: 750,
      focusPathIds: ["cp-instructional"],
      avatarUrl: "/images/mentor-ana.png",
    },
  ],

  events: [
    {
      id: "ev-1",
      title: "Portfolio Reviews Live",
      description:
        "Bring one project — a wireframe, a dataset writeup, a lesson storyboard, anything from your learning topics — and get it looked at live by a mentor. No polish required; half-finished is normal here.",
      location: "Online · Zoom link sent on registration",
      startsAt: "2026-09-12T15:00:00.000Z",
      seats: 40,
      imageUrl: "/images/event-1.png",
      hostMentorId: "men-1",
    },
    {
      id: "ev-2",
      title: "Ask a Recruiter: Office Hours",
      description:
        "Marcus takes questions for an hour, unscripted: how to read a job posting, what actually gets a resume looked at, what to say about a career change in an interview.",
      location: "Online · Zoom link sent on registration",
      startsAt: "2026-09-19T17:30:00.000Z",
      seats: 30,
      imageUrl: "/images/event-2.png",
      hostMentorId: "men-2",
    },
    {
      id: "ev-3",
      title: "Career-Change Meetup",
      description:
        "An informal call for anyone mid-transition: what's working, what isn't, and a chance to hear from a couple of people who made the jump a year or two ago.",
      location: "Online · Zoom link sent on registration",
      startsAt: "2026-09-26T23:00:00.000Z",
      seats: 60,
      imageUrl: "/images/event-3.png",
      hostMentorId: "men-3",
    },
  ],

  eventRegistrations: [],

  creditPurchases: [],

  mentorBookings: [],
}
