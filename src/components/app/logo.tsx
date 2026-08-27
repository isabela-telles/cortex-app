import { Brain } from "lucide-react"
import { marca } from "@/content/site"
import { cn } from "@/lib/cn"

type PropsLogo = {
  className?: string
  /** Só o símbolo, sem o nome ao lado (o nome continua no leitor de tela). */
  somenteSimbolo?: boolean
}

/**
 * O ícone (um cérebro, o mesmo do protótipo original) é pintado com
 * `currentColor` e herda `text-ink`; o nome ao lado sempre sai em Syne 700,
 * a única letra da marca que usa essa fonte — o resto do app é Hanken Grotesk.
 */
export function Logo({ className, somenteSimbolo = false }: PropsLogo) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Brain className="size-7 shrink-0 text-ink" strokeWidth={1.6} aria-hidden="true" />

      {somenteSimbolo ? (
        <span className="sr-only">{marca.nome}</span>
      ) : (
        <span
          className="truncate text-base text-ink"
          style={{
            fontFamily: "var(--font-syne), var(--font-inter), sans-serif",
            fontWeight: 700,
            letterSpacing: "-0.02em",
          }}
        >
          {marca.nome}
        </span>
      )}
    </span>
  )
}
