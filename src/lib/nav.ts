"use client"

import type { NomeIcone } from "@/components/app/icone"
import { useSite } from "@/content/site"

export type ItemNav = { rotulo: string; href: string; icone: NomeIcone; grupo: string[] }

/**
 * Os sete itens do menu principal do app, na mesma ordem em todo lugar.
 *
 * Fonte única de propósito: a `BarraLateral` (o menu real) e o `MockupProduto`
 * (a prévia falsa na landing) usavam duas listas separadas, e a da landing
 * ficou parada na versão antiga do menu (Career Quiz, Game, Progress...)
 * enquanto a real ganhava Blog, Events e Credits. Import de um lugar só evita
 * as duas voltarem a divergir.
 *
 * `href`, `icone` e `grupo` são fixos; só o `rotulo` muda com o idioma, então
 * `useNav()` monta a lista combinando os dois na hora da leitura.
 */
const ESTRUTURA: Array<Omit<ItemNav, "rotulo">> = [
  { href: "/app", icone: "home", grupo: ["/app"] },
  { href: "/app/learn", icone: "brain", grupo: ["/app/learn"] },
  { href: "/app/quizzes", icone: "quebra-cabeca", grupo: ["/app/quizzes"] },
  { href: "/app/mentoring", icone: "users", grupo: ["/app/mentoring"] },
  { href: "/app/blog", icone: "newspaper", grupo: ["/app/blog"] },
  { href: "/app/events", icone: "calendar", grupo: ["/app/events"] },
  { href: "/app/wallet", icone: "dinheiro", grupo: ["/app/wallet"] },
]

const CHAVES = ["home", "learn", "quizzes", "mentoring", "blog", "events", "credits"] as const

export function useNav(): ItemNav[] {
  const { sistema } = useSite()
  return ESTRUTURA.map((item, indice) => ({ ...item, rotulo: sistema.nav[CHAVES[indice]] }))
}
