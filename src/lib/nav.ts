import type { NomeIcone } from "@/components/app/icone"

export type ItemNav = { rotulo: string; href: string; icone: NomeIcone; grupo: string[] }

/**
 * Os sete itens do menu principal do app, na mesma ordem em todo lugar.
 *
 * Fonte única de propósito: a `BarraLateral` (o menu real) e o `MockupProduto`
 * (a prévia falsa na landing) usavam duas listas separadas, e a da landing
 * ficou parada na versão antiga do menu (Career Quiz, Game, Progress...)
 * enquanto a real ganhava Blog, Events e Credits. Import de um lugar só evita
 * as duas voltarem a divergir.
 */
export const NAV: ItemNav[] = [
  { rotulo: "Home", href: "/app", icone: "home", grupo: ["/app"] },
  { rotulo: "Learn", href: "/app/learn", icone: "brain", grupo: ["/app/learn"] },
  { rotulo: "Quizzes", href: "/app/quizzes", icone: "quebra-cabeca", grupo: ["/app/quizzes"] },
  { rotulo: "Mentoring", href: "/app/mentoring", icone: "users", grupo: ["/app/mentoring"] },
  { rotulo: "Blog", href: "/app/blog", icone: "newspaper", grupo: ["/app/blog"] },
  { rotulo: "Events", href: "/app/events", icone: "calendar", grupo: ["/app/events"] },
  { rotulo: "Credits", href: "/app/wallet", icone: "dinheiro", grupo: ["/app/wallet"] },
]
