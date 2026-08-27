"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Icone, type NomeIcone } from "./icone"

type Aba = {
  rotulo: string
  href: string
  icone: NomeIcone
  /** Prefixos de rota que contam como "esta aba está ativa". */
  grupo: string[]
}

const ABAS: Aba[] = [
  { rotulo: "Home", href: "/app", icone: "home", grupo: ["/app"] },
  { rotulo: "Learn", href: "/app/learn", icone: "brain", grupo: ["/app/learn"] },
  {
    rotulo: "Quizzes",
    href: "/app/quizzes",
    icone: "quebra-cabeca",
    grupo: ["/app/quizzes"],
  },
  {
    rotulo: "Mentors",
    href: "/app/mentoring",
    icone: "users",
    grupo: ["/app/mentoring"],
  },
  {
    rotulo: "More",
    href: "/app/settings",
    icone: "mais-horizontal",
    grupo: [
      "/app/settings",
      "/app/progress",
      "/app/blog",
      "/app/career-quiz",
      "/app/game",
      "/app/challenge",
      "/app/events",
      "/app/wallet",
    ],
  },
]

/**
 * Barra de abas do celular, como no protótipo original (5 abas, rótulo
 * embaixo do ícone). No desktop a navegação já é a barra lateral, então isto
 * só existe abaixo do `lg`.
 */
export function BarraInferior() {
  const pathname = usePathname()

  const ativa = (aba: Aba) =>
    aba.grupo.some((prefixo) => pathname === prefixo || pathname.startsWith(`${prefixo}/`))

  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-canvas pb-[env(safe-area-inset-bottom)] lg:hidden"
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
      </div>
    </nav>
  )
}
