"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { sistema } from "@/content/site"
import { cn } from "@/lib/cn"
import { totalCredits } from "@/lib/progress"
import { useDados } from "@/lib/store"
import { Icone, type NomeIcone } from "./icone"
import { Logo } from "./logo"

type PropsBarraLateral = {
  aberta: boolean
  aoFechar: () => void
}

type ItemNav = { rotulo: string; href: string; icone: NomeIcone; grupo: string[] }

/**
 * Os sete itens do protótipo original (`webNav`), na mesma ordem. "Events"
 * ainda não é uma funcionalidade real deste app — aponta para o Blog até
 * existir uma página própria.
 */
const NAV: ItemNav[] = [
  { rotulo: "Home", href: "/app", icone: "home", grupo: ["/app"] },
  { rotulo: "Learn", href: "/app/learn", icone: "brain", grupo: ["/app/learn"] },
  { rotulo: "Quizzes", href: "/app/quizzes", icone: "quebra-cabeca", grupo: ["/app/quizzes"] },
  { rotulo: "Mentoring", href: "/app/mentoring", icone: "users", grupo: ["/app/mentoring"] },
  { rotulo: "Blog", href: "/app/blog", icone: "newspaper", grupo: ["/app/blog"] },
  { rotulo: "Events", href: "/app/blog", icone: "calendar", grupo: [] },
  { rotulo: "Credits", href: "/app/progress", icone: "dinheiro", grupo: ["/app/progress"] },
]

function ehAtivo(atual: string, grupo: string[]) {
  return grupo.some((href) => atual === href || atual.startsWith(`${href}/`))
}

export function BarraLateral({ aberta, aoFechar }: PropsBarraLateral) {
  const atual = usePathname()
  const refFechar = useRef<HTMLButtonElement>(null)
  const { dados } = useDados()
  const creditos = totalCredits(dados)

  // No celular, chegar na rota é o fim da tarefa: o menu sai da frente sozinho.
  useEffect(() => {
    aoFechar()
  }, [atual, aoFechar])

  // Voltar para o desktop com o menu aberto deixaria o body travado sem nada na
  // tela explicando o porquê.
  useEffect(() => {
    const consulta = window.matchMedia("(min-width: 1024px)")
    const aoMudar = () => {
      if (consulta.matches) aoFechar()
    }
    consulta.addEventListener("change", aoMudar)
    return () => consulta.removeEventListener("change", aoMudar)
  }, [aoFechar])

  useEffect(() => {
    if (!aberta) return

    // O menu fechado é `invisible`, e elemento invisível não recebe foco. Só no
    // quadro seguinte o navegador já aplicou a classe nova, e aí o foco pega.
    const quadro = requestAnimationFrame(() => refFechar.current?.focus())

    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") aoFechar()
    }
    document.addEventListener("keydown", aoTeclar)

    const overflowAnterior = document.body.style.overflow
    document.body.style.overflow = "hidden"

    return () => {
      cancelAnimationFrame(quadro)
      document.removeEventListener("keydown", aoTeclar)
      document.body.style.overflow = overflowAnterior
    }
  }, [aberta, aoFechar])

  return (
    <>
      {/* Área de toque para fechar. Fica fora da árvore de acessibilidade porque
          o botão "fechar" e a tecla Esc já cobrem quem não usa mouse. */}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={aoFechar}
        className={cn(
          "fixed inset-0 z-40 bg-canvas/70 backdrop-blur-[2px] transition-opacity duration-200 lg:hidden",
          aberta ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />

      {/* 260px é a largura do protótipo; o mesmo número aparece no `lg:pl-[260px]`
          do layout, que é o que abre espaço para ela no desktop. */}
      <aside
        id="barra-lateral"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[260px] max-w-[86vw] flex-col gap-7 border-r border-hairline bg-canvas p-4",
          "transition-[transform,visibility] duration-200 ease-out",
          // `invisible` tira o menu fechado do foco e do leitor de tela sem
          // precisar de um segundo bloco de markup só para o desktop.
          aberta ? "visible translate-x-0" : "invisible -translate-x-full",
          "lg:visible lg:translate-x-0"
        )}
      >
        <div className="flex shrink-0 items-center justify-between gap-2 px-1">
          <Logo className="[&_img]:size-[42px] [&_span]:text-[26px]" />

          <Button
            ref={refFechar}
            variante="fantasma"
            tamanho="sm"
            onClick={aoFechar}
            aria-label={sistema.casca.fecharMenu}
            iconeEsquerda={<Icone nome="fechar" />}
            className="shrink-0 lg:hidden"
          />
        </div>

        <nav
          // O tour de boas-vindas aponta pra este bloco. Ver src/content/tour.ts.
          data-tour="menu"
          aria-label={sistema.casca.navegacao}
          className="flex flex-1 flex-col gap-0.5 overflow-y-auto"
        >
          {NAV.map((item) => {
            const ativo = ehAtivo(atual, item.grupo)

            return (
              <Link
                key={item.rotulo}
                href={item.href}
                aria-current={ativo ? "page" : undefined}
                className={cn(
                  "relative flex h-12 items-center gap-3 rounded-xl px-3.5 transition-colors",
                  ativo ? "bg-elevated" : "hover:bg-elevated"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-3.5 left-0 h-5 w-1 rounded-full bg-ink transition-opacity",
                    ativo ? "opacity-100" : "opacity-0"
                  )}
                />
                <Icone nome={item.icone} className="size-[23px] shrink-0 text-ink" />
                <span className={cn("flex-1 text-[15px] text-ink", ativo ? "font-semibold" : "font-medium")}>
                  {item.rotulo}
                </span>
              </Link>
            )
          })}
        </nav>

        <div className="mt-auto flex flex-col gap-3 rounded-3xl p-4" style={{ background: "#FDFDFF" }}>
          <div className="flex items-center gap-2">
            <Icone nome="dinheiro" className="size-[22px] text-ink" />
            <span className="text-lg font-semibold text-ink">{creditos} credits</span>
          </div>
          <span className="text-base text-muted">Credits go toward mentoring sessions and quiz retries.</span>
          <Link
            href="/app/progress"
            className="flex h-11 items-center justify-center rounded-xl bg-ink text-[15px] font-semibold text-canvas"
          >
            Add credits
          </Link>
        </div>
      </aside>
    </>
  )
}
