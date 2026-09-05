"use client"

import { useCallback, useMemo, useSyncExternalStore } from "react"
import {
  SEED,
  SEED_ARTICLES,
  SEED_CAREER_PATHS,
  SEED_TOPICS,
  localizarArticle,
  localizarCareerPath,
  localizarTopic,
} from "./seed"
import { CREDITS_BY_MODE } from "./model"
import { limparCareerQuizConcluido } from "./career-quiz-gate"
import { usePreferenciasDeAcessibilidade, type Idioma } from "./acessibilidade"
import type {
  Article,
  CareerPath,
  CareerQuizResult,
  CreditPurchase,
  Data,
  EventRegistration,
  Mentor,
  MentorBooking,
  Quiz,
  QuizAttempt,
  QuizMode,
  Sessao,
  SelfRating,
  Topic,
  TopicProgress,
} from "./types"

/**
 * A ÚNICA porta de dados do app. Nenhuma tela lê ou grava por fora daqui.
 *
 * Ela tem dois lados, e escolhe sozinha qual usar:
 *
 *   NAVEGADOR, o padrão. Sem configurar nada, tudo mora no localStorage. É o
 *   que faz `npm install && npm run dev` bastar: sem banco, sem conta em
 *   serviço nenhum, sem variável de ambiente.
 *
 *   BANCO. Quando a `DATABASE_URL` do Neon está no `.env.local`, a mesma porta
 *   passa a falar com o Postgres pela rota `/api/dados`. Os dados sobrevivem a
 *   trocar de computador e ficam iguais em todo lugar que abrir o app.
 *
 * Quem decide é o servidor, não um interruptor no código: na primeira carga o
 * app pergunta pra `/api/dados` se tem banco ligado e segue por ali. Ligar o
 * banco é colar uma linha no `.env.local`, e mais nada.
 *
 * O QUE AS TELAS VEEM disso tudo: nada. `useDados()` devolve os mesmos dados e
 * as mesmas funções nos dois modos. É por isso que a regra de nunca ler ou
 * gravar fora deste arquivo vale tanto: ela é o que transforma "ligar o banco"
 * numa linha de configuração em vez de uma reforma em vinte telas.
 */

const CHAVE_DADOS = "cortex:data:v1"
const CHAVE_SESSAO = "cortex:sessao:v1"

const VAZIO: Data = {
  careerPaths: [],
  topics: [],
  quizzes: [],
  quizAttempts: [],
  careerQuizResults: [],
  topicProgress: [],
  articles: [],
  mentors: [],
  events: [],
  eventRegistrations: [],
  creditPurchases: [],
  mentorBookings: [],
}

type Modo = "descobrindo" | "navegador" | "banco"

/** O que as telas recebem. Um objeto só, com identidade estável. */
export type EstadoDosDados = { dados: Data; carregando: boolean }

// --- núcleo reativo -------------------------------------------------------

type Ouvinte = () => void
const ouvintes = new Set<Ouvinte>()

let modo: Modo = "descobrindo"

/**
 * O instantâneo atual. `useSyncExternalStore` compara por identidade, então
 * este objeto só pode ser trocado quando alguma coisa realmente mudou: montar
 * um novo a cada leitura faria o React re-renderizar em laço infinito.
 */
let instantaneo: EstadoDosDados = { dados: VAZIO, carregando: true }

/** Resposta do servidor durante a renderização. Constante, pelo mesmo motivo. */
const NO_SERVIDOR: EstadoDosDados = { dados: VAZIO, carregando: true }

function publicar(dados: Data, carregando = false) {
  instantaneo = { dados, carregando }
  for (const o of ouvintes) o()
}

function lerInstantaneo(): EstadoDosDados {
  return instantaneo
}

// --- lado do navegador ----------------------------------------------------

function lerDoNavegador(): Data {
  try {
    const bruto = window.localStorage.getItem(CHAVE_DADOS)
    if (!bruto) return SEED
    const salvo = JSON.parse(bruto) as Partial<Data>
    // As coleções de CONTEÚDO (careerPaths, topics, quizzes, articles, mentors,
    // events) são somente-leitura por design (ver DECISIONS.md): ninguém as
    // edita pelo app, então elas nunca devem vir do localStorage. Um registro
    // salvo antes de um campo novo existir (ex.: `imageUrl`, `avatarUrl`)
    // ficaria preso para sempre nesse formato antigo, escondendo a imagem ou o
    // avatar sem nenhum erro visível. Só as coleções que o usuário de fato
    // produz (tentativas de quiz, inscrições, compras...) persistem daqui.
    return {
      careerPaths: SEED.careerPaths,
      topics: SEED.topics,
      quizzes: SEED.quizzes,
      quizAttempts: Array.isArray(salvo.quizAttempts) ? salvo.quizAttempts : SEED.quizAttempts,
      careerQuizResults: Array.isArray(salvo.careerQuizResults)
        ? salvo.careerQuizResults
        : SEED.careerQuizResults,
      topicProgress: Array.isArray(salvo.topicProgress) ? salvo.topicProgress : SEED.topicProgress,
      articles: SEED.articles,
      mentors: SEED.mentors,
      events: SEED.events,
      eventRegistrations: Array.isArray(salvo.eventRegistrations)
        ? salvo.eventRegistrations
        : SEED.eventRegistrations,
      creditPurchases: Array.isArray(salvo.creditPurchases) ? salvo.creditPurchases : SEED.creditPurchases,
      mentorBookings: Array.isArray(salvo.mentorBookings) ? salvo.mentorBookings : SEED.mentorBookings,
    }
  } catch {
    return SEED
  }
}

function gravarNoNavegador(dados: Data) {
  try {
    window.localStorage.setItem(CHAVE_DADOS, JSON.stringify(dados))
  } catch {
    // Cota estourada ou modo privado: seguimos com o estado em memória.
  }
}

// --- lado do banco --------------------------------------------------------

async function pedir(metodo: string, corpo: unknown) {
  const resposta = await fetch("/api/dados", {
    method: metodo,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(corpo),
  })
  if (!resposta.ok) throw new Error(`/api/dados respondeu ${resposta.status}`)
}

/**
 * Manda a mudança pro banco depois de a tela já ter mudado.
 *
 * A tela não espera a rede: quem completou um quiz vê o resultado na hora. Se
 * o banco recusar, a gente recarrega de lá e a tela volta pra verdade, em vez
 * de ficar mostrando uma mudança que não aconteceu.
 */
function enviar(metodo: string, corpo: unknown) {
  pedir(metodo, corpo).catch((erro) => {
    console.error("[dados] gravação falhou, recarregando do banco", erro)
    void recarregarDoBanco()
  })
}

async function recarregarDoBanco() {
  try {
    const resposta = await fetch("/api/dados", { cache: "no-store" })
    const corpo = (await resposta.json()) as { ligado: boolean; dados: Data | null }
    if (corpo.ligado && corpo.dados) publicar(corpo.dados)
  } catch (erro) {
    console.error("[dados] leitura falhou", erro)
  }
}

// --- descoberta do modo ---------------------------------------------------

let descoberta: Promise<void> | null = null

/**
 * Pergunta uma vez, no primeiro componente que monta, se existe banco ligado.
 *
 * Enquanto a resposta não chega, `carregando` fica ligado e a casca do app
 * mostra o esqueleto. É de propósito: mostrar os dados de exemplo primeiro e
 * trocar depois pelos de verdade seria piscar conteúdo falso na cara de quem
 * está usando.
 */
function descobrirModo() {
  if (descoberta) return descoberta

  descoberta = (async () => {
    try {
      const resposta = await fetch("/api/dados", { cache: "no-store" })
      const corpo = (await resposta.json()) as { ligado: boolean; dados: Data | null }
      if (corpo.ligado && corpo.dados) {
        modo = "banco"
        publicar(corpo.dados)
        return
      }
    } catch {
      // Rota fora do ar ou resposta estranha: o navegador dá conta sozinho.
    }
    modo = "navegador"
    publicar(lerDoNavegador())
  })()

  return descoberta
}

function inscrever(o: Ouvinte) {
  ouvintes.add(o)
  void descobrirModo()
  return () => {
    ouvintes.delete(o)
  }
}

/**
 * Aplica a mudança nos dois lados: primeiro na tela, depois onde ela mora.
 *
 * `local` grava no navegador e `remoto` fala com o banco. Cada operação escreve
 * as duas versões da mesma intenção, lado a lado, porque a alternativa (traduzir
 * uma na outra) é onde os dois lados começam a divergir sem ninguém perceber.
 */
function aplicar(proximo: (atual: Data) => Data, remoto: () => void) {
  const dados = proximo(instantaneo.dados)
  publicar(dados)
  if (modo === "banco") remoto()
  else gravarNoNavegador(dados)
}

export function newId(prefixo: string) {
  return `${prefixo}-${Math.random().toString(36).slice(2, 9)}`
}

// --- idioma dos tópicos, artigos e trilhas de carreira ---------------------
//
// `topics`, `articles` e `careerPaths` são conteúdo pronto (ver DECISIONS.md),
// então nunca vêm do navegador ou do banco em mais de um idioma: o que está lá
// é sempre o mesmo conjunto de registros de
// `SEED_TOPICS`/`SEED_ARTICLES`/`SEED_CAREER_PATHS` (definidos em `seed.ts`).
// Achar o registro-fonte pelo `id` e trocar só o texto pro idioma atual é o
// que transforma esse conteúdo único em três.

const TOPICS_POR_ID = new Map(SEED_TOPICS.map((t) => [t.id, t]))
const ARTICLES_POR_ID = new Map(SEED_ARTICLES.map((a) => [a.id, a]))
const CAREER_PATHS_POR_ID = new Map(SEED_CAREER_PATHS.map((c) => [c.id, c]))

function localizarTopics(topics: Topic[], idioma: Idioma): Topic[] {
  return topics.map((t) => {
    const fonte = TOPICS_POR_ID.get(t.id)
    return fonte ? localizarTopic(fonte, idioma) : t
  })
}

function localizarArticles(articles: Article[], idioma: Idioma): Article[] {
  return articles.map((a) => {
    const fonte = ARTICLES_POR_ID.get(a.id)
    return fonte ? localizarArticle(fonte, idioma) : a
  })
}

function localizarCareerPaths(careerPaths: CareerPath[], idioma: Idioma): CareerPath[] {
  return careerPaths.map((c) => {
    const fonte = CAREER_PATHS_POR_ID.get(c.id)
    return fonte ? localizarCareerPath(fonte, idioma) : c
  })
}

// --- hook público ---------------------------------------------------------

export function useDados() {
  const { dados: brutos, carregando } = useSyncExternalStore(
    inscrever,
    lerInstantaneo,
    () => NO_SERVIDOR
  )
  const { prefs } = usePreferenciasDeAcessibilidade()

  /**
   * `topics`, `articles` e `careerPaths` no idioma ativo. Recalcular aqui (não
   * guardar o idioma no próprio `Data`) é o que faz a troca de idioma
   * instantânea: como `usePreferenciasDeAcessibilidade` já é reativo (ver
   * acessibilidade.ts), trocar `prefs.idioma` já refaz este `useMemo` e
   * reflete na tela, sem outro mecanismo de aviso por cima.
   */
  const dados: Data = useMemo(
    () => ({
      ...brutos,
      topics: localizarTopics(brutos.topics, prefs.idioma),
      articles: localizarArticles(brutos.articles, prefs.idioma),
      careerPaths: localizarCareerPaths(brutos.careerPaths, prefs.idioma),
    }),
    [brutos, prefs.idioma]
  )

  /** Registra um quiz (ou uma rodada de jogo) terminado, e credita os pontos. */
  const submitQuizAttempt = useCallback(
    (input: {
      quizId: string
      mode: QuizMode
      score: number
      selfRating: SelfRating | null
      opponentName?: string
    }) => {
      const novo: QuizAttempt = {
        id: newId("qa"),
        quizId: input.quizId,
        mode: input.mode,
        score: input.score,
        selfRating: input.selfRating,
        opponentName: input.opponentName ?? "",
        creditsEarned: CREDITS_BY_MODE[input.mode],
        completedAt: new Date().toISOString(),
      }
      aplicar(
        (d) => ({ ...d, quizAttempts: [novo, ...d.quizAttempts] }),
        () => enviar("POST", { colecao: "quizAttempts", item: novo })
      )
      return novo
    },
    []
  )

  /** Registra o resultado da avaliação de carreira. Refazer cria um novo, não substitui. */
  const submitCareerQuizResult = useCallback(
    (input: {
      strengths: string[]
      weaknesses: string[]
      recommendedPathIds: string[]
      chosenPathId: string
    }) => {
      const novo: CareerQuizResult = {
        id: newId("cqr"),
        strengths: input.strengths,
        weaknesses: input.weaknesses,
        recommendedPathIds: input.recommendedPathIds,
        chosenPathId: input.chosenPathId,
        completedAt: new Date().toISOString(),
      }
      aplicar(
        (d) => ({ ...d, careerQuizResults: [novo, ...d.careerQuizResults] }),
        () => enviar("POST", { colecao: "careerQuizResults", item: novo })
      )
      return novo
    },
    []
  )

  /** Marca um tópico como aprendido. Idempotente: marcar de novo não duplica. */
  const markTopicLearned = useCallback((topicId: string) => {
    const jaMarcado = instantaneo.dados.topicProgress.some((p) => p.topicId === topicId)
    if (jaMarcado) return

    const novo: TopicProgress = { id: newId("tp"), topicId, completedAt: new Date().toISOString() }
    aplicar(
      (d) => ({ ...d, topicProgress: [novo, ...d.topicProgress] }),
      () => enviar("POST", { colecao: "topicProgress", item: novo })
    )
  }, [])

  /** Inscreve em um evento. Idempotente: inscrever de novo não duplica. */
  const registerForEvent = useCallback((eventId: string) => {
    const jaInscrito = instantaneo.dados.eventRegistrations.some((r) => r.eventId === eventId)
    if (jaInscrito) return

    const novo: EventRegistration = { id: newId("evr"), eventId, registeredAt: new Date().toISOString() }
    aplicar(
      (d) => ({ ...d, eventRegistrations: [novo, ...d.eventRegistrations] }),
      () => enviar("POST", { colecao: "eventRegistrations", item: novo })
    )
  }, [])

  /** Compra de créditos simulada: sem gateway por trás, como o resto deste demo. */
  const buyCreditPack = useCallback((amount: number, price: string) => {
    const novo: CreditPurchase = { id: newId("cp"), amount, price, purchasedAt: new Date().toISOString() }
    aplicar(
      (d) => ({ ...d, creditPurchases: [novo, ...d.creditPurchases] }),
      () => enviar("POST", { colecao: "creditPurchases", item: novo })
    )
    return novo
  }, [])

  /** Confirma o agendamento de uma sessão com mentor. Cada clique cria uma reserva nova. */
  const bookMentorSession = useCallback(
    (input: { mentorId: string; dateISO: string; timeLabel: string; paymentMethod: "credits" | "card"; amountSpent: number }) => {
      const novo: MentorBooking = {
        id: newId("mb"),
        mentorId: input.mentorId,
        dateISO: input.dateISO,
        timeLabel: input.timeLabel,
        paymentMethod: input.paymentMethod,
        amountSpent: input.amountSpent,
        bookedAt: new Date().toISOString(),
      }
      aplicar(
        (d) => ({ ...d, mentorBookings: [novo, ...d.mentorBookings] }),
        () => enviar("POST", { colecao: "mentorBookings", item: novo })
      )
      return novo
    },
    []
  )

  const trocarTudo = useCallback((novos: Data) => {
    aplicar(
      () => novos,
      () => enviar("PUT", { dados: novos })
    )
  }, [])

  const restaurarExemplos = useCallback(() => trocarTudo(SEED), [trocarTudo])
  const limparTudo = useCallback(() => trocarTudo(VAZIO), [trocarTudo])

  return {
    dados,
    /** Ligado até saber onde os dados moram. A casca do app espera nele. */
    carregando,
    submitQuizAttempt,
    submitCareerQuizResult,
    markTopicLearned,
    registerForEvent,
    buyCreditPack,
    bookMentorSession,
    restaurarExemplos,
    limparTudo,
  }
}

// --- sessão ---------------------------------------------------------------

/**
 * A sessão também tem dois lados, pelo mesmo motivo dos dados.
 *
 * SEM GOOGLE CONFIGURADO, o `entrar()` aqui embaixo só guarda um nome no
 * navegador. Isso NÃO é autenticação: não protege nada, e some quando a pessoa
 * limpa os dados do site. É simulação, pras telas terem estado de logado.
 *
 * COM GOOGLE CONFIGURADO (as duas chaves e o AUTH_SECRET no `.env.local`), quem
 * manda é o cookie assinado que o servidor gravou depois do login de verdade.
 * Na primeira carga o app pergunta pro servidor quem está logado, e a resposta
 * ganha da simulação. Ver `src/lib/google.ts` e `src/lib/sessao-servidor.ts`.
 */

const ouvintesDaSessao = new Set<Ouvinte>()

/** Cache do valor cru do localStorage: o snapshot precisa de identidade estável. */
let sessaoCrua: string | null = null
let sessaoLida = false

function avisarSessao() {
  for (const o of ouvintesDaSessao) o()
}

function gravarSessaoLocal(sessao: Sessao | null) {
  try {
    if (sessao) window.localStorage.setItem(CHAVE_SESSAO, JSON.stringify(sessao))
    else window.localStorage.removeItem(CHAVE_SESSAO)
  } catch {
    // Modo privado: a sessão vale só enquanto a aba estiver aberta.
  }
  sessaoCrua = sessao ? JSON.stringify(sessao) : null
  sessaoLida = true
  avisarSessao()
}

let perguntaDeSessao: Promise<void> | null = null

/**
 * Pergunta uma vez ao servidor se tem sessão assinada.
 *
 * Se tiver, ela substitui o que estiver guardado no navegador: o login de
 * verdade ganha da simulação, sempre.
 *
 * Se NÃO tiver, a sessão local fica onde está. Apagar ela aqui seria o
 * caminho "mais seguro" que quebra a tela: enquanto a entrada sem senha existir
 * como botão em `/login`, quem clica nela tem que continuar dentro do app na
 * próxima carga. Segurança de verdade não vem de derrubar essa sessão, vem de
 * cada rota de servidor exigir a sessão assinada antes de entregar dado, que é
 * o passo do workshop.
 */
function perguntarSessaoAoServidor() {
  if (perguntaDeSessao) return perguntaDeSessao

  perguntaDeSessao = (async () => {
    try {
      const resposta = await fetch("/api/auth/sessao", { cache: "no-store" })
      const corpo = (await resposta.json()) as { sessao: Sessao | null }
      if (corpo.sessao) gravarSessaoLocal(corpo.sessao)
    } catch {
      // Sem resposta do servidor, fica valendo o que o navegador tem.
    }
  })()

  return perguntaDeSessao
}

export function lerSessao(): Sessao | null {
  if (typeof window === "undefined") return null
  try {
    const bruto = window.localStorage.getItem(CHAVE_SESSAO)
    return bruto ? (JSON.parse(bruto) as Sessao) : null
  } catch {
    return null
  }
}

/** A entrada sem senha, que continua existindo enquanto o Google não estiver ligado. */
export function entrar(nome = "Visitor", email = "you@example.com"): Sessao {
  const s: Sessao = { nome, email, entrouEm: new Date().toISOString() }
  if (typeof window !== "undefined") {
    limparCareerQuizConcluido()
    gravarSessaoLocal(s)
  }
  return s
}

export function sair() {
  if (typeof window === "undefined") return
  gravarSessaoLocal(null)
  // O cookie do servidor precisa cair junto: sem isso, a próxima carga
  // perguntaria ao servidor, ele responderia a sessão antiga, e a pessoa
  // voltaria logada depois de clicar em sair.
  void fetch("/api/auth/sessao", { method: "DELETE" }).catch(() => {})
}

function inscreverSessao(o: Ouvinte) {
  ouvintesDaSessao.add(o)
  // Outra aba do mesmo app fez login ou logout.
  window.addEventListener("storage", avisarSessao)
  void perguntarSessaoAoServidor()
  return () => {
    ouvintesDaSessao.delete(o)
    window.removeEventListener("storage", avisarSessao)
  }
}

function lerSessaoCrua() {
  if (!sessaoLida) {
    try {
      sessaoCrua = window.localStorage.getItem(CHAVE_SESSAO)
    } catch {
      sessaoCrua = null
    }
    sessaoLida = true
  }
  return sessaoCrua
}

/** Lê a sessão só depois da hidratação, evitando divergência com o SSR. */
export function useSessao() {
  const sessao = useSyncExternalStore(inscreverSessao, lerSessaoCrua, () => null)

  try {
    return sessao ? (JSON.parse(sessao) as Sessao) : null
  } catch {
    return null
  }
}
