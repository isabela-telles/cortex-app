"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Icone, type NomeIcone } from "@/components/app/icone"
import { FolhaInferior } from "@/components/ui"
import { useSite } from "@/content/site"
import { sair } from "@/lib/store"

type Props = { aberto: boolean; aoFechar: () => void }

type ItemMais = { rotulo: string; href: string; icone: NomeIcone; tint: string }

/**
 * A aba "More" do celular apontava direto pra `/app/settings`, que foi
 * esvaziada ("Nothing to configure here yet.") — sem menu nenhum ali, Blog e
 * Events ficaram inalcançáveis no celular, porque nunca tiveram aba própria
 * entre as cinco (Home, Learn, Quizzes, Mentors, More). Esta folha é o painel
 * de verdade que a aba deveria ter aberto desde o início: os atalhos que não
 * couberam na barra, nas mesmas tintas de Home.
 */
export function PainelMais({ aberto, aoFechar }: Props) {
  const router = useRouter()
  const { sistema } = useSite()

  const ITENS: ItemMais[] = [
    { rotulo: sistema.blog.titulo, href: "/app/blog", icone: "newspaper", tint: "var(--ds-lavender)" },
    { rotulo: sistema.nav.events, href: "/app/events", icone: "calendar", tint: "var(--ds-sky)" },
    { rotulo: sistema.progress.titulo, href: "/app/progress", icone: "trending-up", tint: "var(--ds-mint)" },
    { rotulo: sistema.careerQuiz.titulo, href: "/app/career-quiz", icone: "compass", tint: "#EDE3FF" },
    { rotulo: sistema.game.titulo, href: "/app/game", icone: "trophy", tint: "var(--ds-lavender)" },
    { rotulo: sistema.nav.credits, href: "/app/wallet", icone: "dinheiro", tint: "var(--ds-mint)" },
    { rotulo: sistema.challenge.titulo, href: "/app/challenge", icone: "sparkles", tint: "var(--ds-sky)" },
  ]

  function sairDaConta() {
    sair()
    aoFechar()
    router.replace("/login")
  }

  return (
    <FolhaInferior aberto={aberto} aoFechar={aoFechar} titulo={sistema.casca.abaMais} alturaMaximaPct={78} espacoPx={14}>
      <div className="grid grid-cols-2 gap-3">
        {ITENS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={aoFechar}
            className="flex flex-col gap-2.5 rounded-2xl bg-elevated p-4"
          >
            <span
              className="flex size-10 items-center justify-center rounded-xl"
              style={{ background: item.tint }}
            >
              <Icone nome={item.icone} className="size-5" style={{ color: "#000000" }} />
            </span>
            <span className="text-[15px] font-semibold text-ink">{item.rotulo}</span>
          </Link>
        ))}
      </div>

      <button
        type="button"
        onClick={sairDaConta}
        className="flex h-12 items-center gap-2.5 rounded-2xl px-4 text-[15px] font-semibold text-danger"
      >
        <Icone nome="sair" className="size-5" />
        {sistema.casca.sair}
      </button>
    </FolhaInferior>
  )
}
