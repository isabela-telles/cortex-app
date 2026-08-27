"use client"

import type { RefObject } from "react"
import Link from "next/link"
import { latestCareerResult, totalCredits } from "@/lib/progress"
import { useDados } from "@/lib/store"
import type { Sessao } from "@/lib/types"
import { Icone } from "./icone"
import { Logo } from "./logo"

type PropsBarraSuperior = {
  sessao: Sessao
  menuAberto: boolean
  aoAbrirMenu: () => void
  aoSair: () => void
  refBotaoMenu: RefObject<HTMLButtonElement | null>
}

/** Avatar sem imagem hospedada: duas letras do nome bastam e nunca quebram. */
function iniciaisDe(nome: string) {
  const partes = nome.trim().split(/\s+/).filter(Boolean)
  if (partes.length === 0) return "?"
  const primeira = partes[0].charAt(0)
  const ultima = partes.length > 1 ? partes[partes.length - 1].charAt(0) : ""
  return (primeira + ultima).toUpperCase()
}

export function BarraSuperior({ sessao }: PropsBarraSuperior) {
  const { dados } = useDados()
  const creditos = totalCredits(dados)
  const resultado = latestCareerResult(dados)
  const caminho = resultado ? dados.careerPaths.find((c) => c.id === resultado.chosenPathId) : null
  const pathLine = caminho ? caminho.name : "One quiz and your plan is ready."

  return (
    // `.fio-base` é o fio de luz por dentro da base mais a sombra curta por
    // fora. É o que faz o conteúdo passar POR BAIXO da barra: o `backdrop-blur`
    // sozinho embaça sem separar.
    <header className="fio-base sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-hairline bg-canvas/80 px-4 backdrop-blur-md sm:gap-3 sm:px-6 lg:h-[76px] lg:px-8">
      {/* A marca some junto com a coluna fixa no celular, e volta aqui. No
          celular a navegação já é a barra de abas embaixo, então aqui só o
          crédito acompanha, como no protótipo original. */}
      <Link href="/app" className="realce-marca flex min-w-0 items-center rounded-ds transition-opacity hover:opacity-80 pointer-coarse:min-h-11 lg:hidden">
        <Logo />
      </Link>

      <Link
        href="/app/progress"
        className="ml-auto flex h-9 items-center gap-1.5 rounded-full bg-elevated px-3 lg:hidden"
      >
        <Icone nome="dinheiro" className="size-[18px] text-ink" />
        <span className="text-[15px] font-semibold text-ink">{creditos}</span>
      </Link>

      {/* Desktop: busca à esquerda, ícones e perfil à direita — como no
          painel web do protótipo. Sem backend de busca ainda: o campo é
          real, mas não filtra nada por trás. */}
      <div
        className="hidden h-11 w-full max-w-[380px] items-center gap-2.5 rounded-2xl border border-hairline px-3.5 lg:flex"
        style={{ background: "#FDFDFF" }}
      >
        <Icone nome="busca" className="size-[22px] shrink-0 text-ink" />
        <input
          placeholder="Search topics, mentors, articles"
          className="w-full bg-transparent text-base text-ink placeholder:text-muted focus:outline-none"
        />
      </div>

      <div className="ml-auto hidden min-w-0 items-center gap-2 lg:flex">
        <button
          type="button"
          aria-label="Language and accessibility"
          className="flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-elevated"
        >
          <Icone nome="globo" className="size-6 text-ink" />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-elevated"
        >
          <Icone nome="sino" className="size-6 text-ink" />
        </button>

        <Link
          href="/app/progress"
          className="flex h-11 items-center gap-1.5 rounded-full px-3.5"
          style={{ background: "#A5FFDD" }}
        >
          <Icone nome="dinheiro" className="size-[22px] text-ink" />
          <span className="text-[15px] font-semibold text-ink">{creditos}</span>
        </Link>

        <Link href="/app/settings" className="flex h-11 items-center gap-2.5 rounded-full pl-2">
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-full bg-[#E0AFFF] text-[15px] font-bold text-ink"
            style={{ fontFamily: "var(--font-syne), var(--font-inter), sans-serif" }}
          >
            {iniciaisDe(sessao.nome)}
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-[15px] font-semibold text-ink">{sessao.nome}</span>
            <span className="truncate text-[13px] font-medium text-muted">{pathLine}</span>
          </span>
        </Link>
      </div>
    </header>
  )
}
