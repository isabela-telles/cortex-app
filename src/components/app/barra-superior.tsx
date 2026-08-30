"use client"

import type { RefObject } from "react"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useSite } from "@/content/site"
import { buscarGlobal } from "@/lib/busca"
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

const TIPO_CHAVE = { Topic: "topic", Mentor: "mentor", Article: "article" } as const

export function BarraSuperior({ sessao }: PropsBarraSuperior) {
  const { dados } = useDados()
  const { sistema } = useSite()
  const creditos = totalCredits(dados)
  const resultado = latestCareerResult(dados)
  const caminho = resultado ? dados.careerPaths.find((c) => c.id === resultado.chosenPathId) : null
  const pathLine = caminho ? caminho.name : sistema.home.painel.semTrilhaLinha
  const { naoLidas } = useNotificacoes(dados, sistema.notificacoes)

  const [acessAberto, setAcessAberto] = useState(false)
  const [notifsAberto, setNotifsAberto] = useState(false)

  const [busca, setBusca] = useState("")
  const [buscaAberta, setBuscaAberta] = useState(false)
  const refBusca = useRef<HTMLDivElement>(null)
  const resultadosBusca = buscarGlobal(dados, busca)

  useEffect(() => {
    function aoClicarFora(evento: MouseEvent) {
      if (refBusca.current && !refBusca.current.contains(evento.target as Node)) {
        setBuscaAberta(false)
      }
    }
    document.addEventListener("mousedown", aoClicarFora)
    return () => document.removeEventListener("mousedown", aoClicarFora)
  }, [])

  return (
    <>
      {/* `.fio-base` é o fio de luz por dentro da base mais a sombra curta por
          fora. É o que faz o conteúdo passar POR BAIXO da barra: o
          `backdrop-blur` sozinho embaça sem separar. */}
      <header className="fio-base sticky top-0 z-30 flex h-16 items-center gap-1 bg-canvas/55 px-4 backdrop-blur-md sm:gap-2 sm:px-6 lg:h-[76px] lg:px-8">
        {/* A marca some junto com a coluna fixa no celular, e volta aqui. No
            celular a navegação já é a barra de abas embaixo. */}
        <Link href="/app" className="realce-marca flex min-w-0 items-center rounded-ds transition-opacity hover:opacity-80 pointer-coarse:min-h-11 lg:hidden">
          <Logo />
        </Link>

        <div className="ml-auto flex items-center gap-1 lg:hidden">
          <BotaoIcone rotulo={sistema.casca.acessibilidadeBotao} onClick={() => setAcessAberto(true)}>
            <Icone nome="globo" className="size-6 text-ink" />
          </BotaoIcone>

          <BotaoIcone rotulo={sistema.casca.notificacoes} onClick={() => setNotifsAberto(true)} contagem={naoLidas}>
            <Icone nome="sino" className="size-6 text-ink" />
          </BotaoIcone>

          <Link
            href="/app/wallet"
            className="flex h-9 items-center gap-1.5 rounded-full bg-elevated px-3 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]"
          >
            <Icone nome="dinheiro" className="size-[18px] text-ink" />
            <span className="text-[15px] font-semibold text-ink">{creditos}</span>
          </Link>
        </div>

        {/* Desktop: busca à esquerda, ícones e perfil à direita — como no
            painel web do protótipo. Filtra tópicos, mentores e artigos de
            verdade (ver `src/lib/busca.ts`); escolher um resultado navega e
            fecha o campo. */}
        <div ref={refBusca} className="relative hidden w-full max-w-[380px] lg:block">
          <div
            className="flex h-11 w-full items-center gap-2.5 rounded-2xl border border-hairline px-3.5"
            style={{ background: "#FDFDFF" }}
          >
            <Icone nome="busca" className="size-[22px] shrink-0 text-ink" />
            <input
              value={busca}
              onChange={(evento) => {
                setBusca(evento.target.value)
                setBuscaAberta(true)
              }}
              onFocus={() => setBuscaAberta(true)}
              onKeyDown={(evento) => {
                if (evento.key === "Escape") setBuscaAberta(false)
              }}
              placeholder={sistema.casca.buscarPlaceholder}
              className="w-full bg-transparent text-base text-ink placeholder:text-muted focus:outline-none"
            />
          </div>

          {buscaAberta && busca.trim().length > 0 && (
            <div className="superficie-elevada absolute top-[calc(100%+8px)] left-0 z-40 w-full overflow-hidden rounded-2xl border border-hairline py-2 shadow-lg">
              {resultadosBusca.length === 0 ? (
                <p className="px-4 py-3 text-sm text-muted">
                  {sistema.casca.semResultadosBusca.replace("{q}", busca)}
                </p>
              ) : (
                <ul>
                  {resultadosBusca.map((r) => (
                    <li key={r.id}>
                      <Link
                        href={r.href}
                        onClick={() => {
                          setBusca("")
                          setBuscaAberta(false)
                        }}
                        className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-elevated"
                      >
                        <span className="min-w-0">
                          <span className="block truncate font-medium text-ink">{r.titulo}</span>
                          <span className="block truncate text-[13px] text-muted">{r.subtitulo}</span>
                        </span>
                        <span className="shrink-0 text-[11px] text-muted">
                          {sistema.casca.tipoBusca[TIPO_CHAVE[r.tipo]]}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <div className="ml-auto hidden min-w-0 items-center gap-2 lg:flex">
          <BotaoIcone rotulo={sistema.casca.acessibilidadeBotao} onClick={() => setAcessAberto(true)} tamanho={44}>
            <Icone nome="globo" className="size-6 text-ink" />
          </BotaoIcone>

          <BotaoIcone rotulo={sistema.casca.notificacoes} onClick={() => setNotifsAberto(true)} tamanho={44} contagem={naoLidas}>
            <Icone nome="sino" className="size-6 text-ink" />
          </BotaoIcone>

          <Link
            href="/app/wallet"
            className="flex h-11 items-center gap-1.5 rounded-full px-3.5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]"
            style={{ background: "var(--ds-mint)" }}
          >
            <Icone nome="dinheiro" className="size-[22px] text-ink" />
            <span className="text-[15px] font-semibold text-ink">{creditos}</span>
          </Link>

          {/* Não é link: a página de configurações foi esvaziada (sem seletor
              de tema, sem troca de trilha), então o avatar/nome só mostra
              quem está logado — não leva a lugar nenhum. */}
          <div className="flex h-11 items-center gap-2.5 rounded-full pl-2">
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-lavender text-[15px] font-bold text-ink shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]"
              style={{ fontFamily: "var(--font-syne), var(--font-inter), sans-serif" }}
            >
              {iniciaisDe(sessao.nome)}
            </span>
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-[15px] font-semibold text-ink">{sessao.nome}</span>
              <span className="truncate text-[13px] font-medium text-muted">{pathLine}</span>
            </span>
          </div>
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
