"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSite } from "@/content/site"
import { PainelMais } from "./painel-mais"
import { Icone, type NomeIcone } from "./icone"

type Aba = {
  rotulo: string
  href: string
  icone: NomeIcone
  /** Prefixos de rota que contam como "esta aba está ativa". */
  grupo: string[]
}

/** Rotas que a folha "More" cobre — usado só pra saber quando a aba acende. */
const GRUPO_MAIS = [
  "/app/settings",
  "/app/progress",
  "/app/blog",
  "/app/career-quiz",
  "/app/game",
  "/app/challenge",
  "/app/events",
  "/app/wallet",
]

/**
 * Barra de abas do celular, como no protótipo original (5 abas, rótulo
 * embaixo do ícone). No desktop a navegação já é a barra lateral, então isto
 * só existe abaixo do `lg`.
 *
 * A quinta aba ("More") abre uma folha (`PainelMais`) em vez de navegar —
 * antes ela apontava direto pra `/app/settings`, que foi esvaziada, e Blog e
 * Events não tinham NENHUMA outra porta de entrada no celular.
 */
export function BarraInferior() {
  const pathname = usePathname()
  const [maisAberto, setMaisAberto] = useState(false)
  const { sistema } = useSite()
  const ABAS: Aba[] = [
    { rotulo: sistema.casca.abas.home, href: "/app", icone: "home", grupo: ["/app"] },
    { rotulo: sistema.casca.abas.learn, href: "/app/learn", icone: "brain", grupo: ["/app/learn"] },
    {
      rotulo: sistema.casca.abas.quizzes,
      href: "/app/quizzes",
      icone: "quebra-cabeca",
      grupo: ["/app/quizzes"],
    },
    {
      rotulo: sistema.casca.abas.mentors,
      href: "/app/mentoring",
      icone: "users",
      grupo: ["/app/mentoring"],
    },
  ]

  // "/app" (Home) é prefixo de toda outra rota do app — sem a exceção abaixo,
  // `startsWith` acendia a aba Home junto com qualquer outra aba ativa.
  const ativa = (aba: Aba) =>
    aba.grupo.some((prefixo) => pathname === prefixo || (prefixo !== "/app" && pathname.startsWith(`${prefixo}/`)))
  const maisAtivo = GRUPO_MAIS.some((prefixo) => pathname === prefixo || pathname.startsWith(`${prefixo}/`))

  return (
    <>
      <nav
        aria-label={sistema.casca.navegacao}
        className="fixed inset-x-0 bottom-0 z-30 border-t border-ink bg-canvas pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <div className="flex justify-between px-2 pt-1">
          {ABAS.map((aba) => {
            const emUso = ativa(aba)
            return (
              <Link
                key={aba.href}
                href={aba.href}
                aria-current={emUso ? "page" : undefined}
                className="flex h-14 w-[70px] flex-col items-center justify-center gap-0.5"
              >
                <Icone
                  nome={aba.icone}
                  className="size-[22px]"
                  style={{ color: emUso ? "var(--ds-ink)" : "var(--ds-ink-muted)" }}
                  strokeWidth={emUso ? 2 : 1.75}
                />
                <span
                  className="text-[13px]"
                  style={{
                    color: emUso ? "var(--ds-ink)" : "var(--ds-ink-muted)",
                    fontWeight: emUso ? 600 : 500,
                  }}
                >
                  {aba.rotulo}
                </span>
              </Link>
            )
          })}

          <button
            type="button"
            aria-current={maisAtivo ? "page" : undefined}
            onClick={() => setMaisAberto(true)}
            className="flex h-14 w-[70px] flex-col items-center justify-center gap-0.5"
          >
            <Icone
              nome="mais-horizontal"
              className="size-[22px]"
              style={{ color: maisAtivo ? "var(--ds-ink)" : "var(--ds-ink-muted)" }}
              strokeWidth={maisAtivo ? 2 : 1.75}
            />
            <span
              className="text-[13px]"
              style={{
                color: maisAtivo ? "var(--ds-ink)" : "var(--ds-ink-muted)",
                fontWeight: maisAtivo ? 600 : 500,
              }}
            >
              {sistema.casca.abaMais}
            </span>
          </button>
        </div>
      </nav>

      <PainelMais aberto={maisAberto} aoFechar={() => setMaisAberto(false)} />
    </>
  )
}
