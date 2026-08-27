"use client"

import type { RefObject } from "react"
import { useState } from "react"
import Link from "next/link"
import { latestCareerResult, totalCredits } from "@/lib/progress"
import { useDados } from "@/lib/store"
import type { Sessao } from "@/lib/types"
import { useNotificacoes } from "@/lib/notificacoes"
import { Icone } from "./icone"
import { Logo } from "./logo"
import { PainelAcessibilidade } from "./painel-acessibilidade"
import { PainelNotificacoes } from "./painel-notificacoes"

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
  const { naoLidas } = useNotificacoes(dados)

  const [acessAberto, setAcessAberto] = useState(false)
  const [notifsAberto, setNotifsAberto] = useState(false)

  return (
    <>
      {/* `.fio-base` é o fio de luz por dentro da base mais a sombra curta por
          fora. É o que faz o conteúdo passar POR BAIXO da barra: o
          `backdrop-blur` sozinho embaça sem separar. */}
      <header className="fio-base sticky top-0 z-30 flex h-16 items-center gap-1 border-b border-hairline bg-canvas/80 px-4 backdrop-blur-md sm:gap-2 sm:px-6 lg:h-[76px] lg:px-8">
        {/* A marca some junto com a coluna fixa no celular, e volta aqui. No
            celular a navegação já é a barra de abas embaixo. */}
        <Link href="/app" className="realce-marca flex min-w-0 items-center rounded-ds transition-opacity hover:opacity-80 pointer-coarse:min-h-11 lg:hidden">
          <Logo />
        </Link>

        <div className="ml-auto flex items-center gap-1 lg:hidden">
          <BotaoIcone rotulo="Language and accessibility" onClick={() => setAcessAberto(true)}>
            <Icone nome="globo" className="size-6 text-ink" />
          </BotaoIcone>

          <BotaoIcone rotulo="Notifications" onClick={() => setNotifsAberto(true)} contagem={naoLidas}>
            <Icone nome="sino" className="size-6 text-ink" />
          </BotaoIcone>

          <Link href="/app/progress" className="flex h-9 items-center gap-1.5 rounded-full bg-elevated px-3">
            <Icone nome="dinheiro" className="size-[18px] text-ink" />
            <span className="text-[15px] font-semibold text-ink">{creditos}</span>
          </Link>
        </div>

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
          <BotaoIcone rotulo="Language and accessibility" onClick={() => setAcessAberto(true)} tamanho={44}>
            <Icone nome="globo" className="size-6 text-ink" />
          </BotaoIcone>

          <BotaoIcone rotulo="Notifications" onClick={() => setNotifsAberto(true)} tamanho={44} contagem={naoLidas}>
            <Icone nome="sino" className="size-6 text-ink" />
          </BotaoIcone>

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

      <PainelAcessibilidade aberto={acessAberto} aoFechar={() => setAcessAberto(false)} />
      <PainelNotificacoes aberto={notifsAberto} aoFechar={() => setNotifsAberto(false)} />
    </>
  )
}

function BotaoIcone({
  rotulo,
  onClick,
  children,
  contagem = 0,
  tamanho = 40,
}: {
  rotulo: string
  onClick: () => void
  children: React.ReactNode
  contagem?: number
  tamanho?: number
}) {
  return (
    <button
      type="button"
      aria-label={rotulo}
      onClick={onClick}
      className="relative flex shrink-0 items-center justify-center rounded-full hover:bg-elevated"
      style={{ width: tamanho, height: tamanho }}
    >
      {children}
      {contagem > 0 && (
        <span className="absolute top-1 right-1 flex min-w-[18px] items-center justify-center rounded-full bg-ink px-1 text-[11px] font-bold text-canvas">
          {contagem}
        </span>
      )}
    </button>
  )
}
