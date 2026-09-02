"use client"

import type { NomeIcone } from "@/components/app/icone"
import { useSite } from "@/content/site"

export type ItemNav = { rotulo: string; href: string; icone: NomeIcone; grupo: string[] }

/**
 * Os dez itens do menu principal do app, na mesma ordem em todo lugar.
 *
 * Fonte única de propósito: só a `BarraLateral` importa esta lista. Import de
 * um lugar só evita duas listas divergindo se algum dia aparecer um segundo
 * consumidor.
 *
 * Career Quiz, Game e Progress voltaram pra cá: existiam só dentro da folha
 * "More" do celular (`PainelMais`, aberta pela `BarraInferior`), sem nenhuma
 * porta de entrada no desktop — a barra lateral não tem equivalente à aba
 * "More", então os três ficavam inacessíveis em telas grandes. A folha
 * continua existindo no celular (redundante com estes itens agora, mas sem
 * problema).
 *
 * `href`, `icone` e `grupo` são fixos; só o `rotulo` muda com o idioma, então
 * `useNav()` monta a lista combinando os dois na hora da leitura.
 */
const ESTRUTURA: Array<Omit<ItemNav, "rotulo">> = [
  { href: "/app", icone: "home", grupo: ["/app"] },
  { href: "/app/career-quiz", icone: "compass", grupo: ["/app/career-quiz"] },
  { href: "/app/learn", icone: "brain", grupo: ["/app/learn"] },
  { href: "/app/quizzes", icone: "quebra-cabeca", grupo: ["/app/quizzes"] },
  { href: "/app/game", icone: "trophy", grupo: ["/app/game"] },
  { href: "/app/mentoring", icone: "users", grupo: ["/app/mentoring"] },
  { href: "/app/progress", icone: "trending-up", grupo: ["/app/progress"] },
  { href: "/app/blog", icone: "newspaper", grupo: ["/app/blog"] },
  { href: "/app/events", icone: "calendar", grupo: ["/app/events"] },
  { href: "/app/wallet", icone: "dinheiro", grupo: ["/app/wallet"] },
]

const CHAVES = [
  "home",
  "careerQuiz",
  "learn",
  "quizzes",
  "game",
  "mentoring",
  "progress",
  "blog",
  "events",
  "credits",
] as const

export function useNav(): ItemNav[] {
  const { sistema } = useSite()
  return ESTRUTURA.map((item, indice) => ({ ...item, rotulo: sistema.nav[CHAVES[indice]] }))
}
