import { marca } from "@/content/site"
import { cn } from "@/lib/cn"

type PropsLogo = {
  className?: string
  /** Só o símbolo, sem o nome ao lado (o nome continua no leitor de tela). */
  somenteSimbolo?: boolean
}

/**
 * A marca é desenhada em SVG e pintada com `currentColor` para herdar o
 * `text-primary`. Trocar o design system no JSON repinta o logo junto.
 */
export function Logo({ className, somenteSimbolo = false }: PropsLogo) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 32 32"
        className="size-7 shrink-0 text-primary"
        aria-hidden="true"
        focusable="false"
      >
        {/* Um caminho que sobe em degraus: o progresso de quem aprende um
            pouco a cada dia, não um símbolo abstrato de marca. */}
        <circle
          cx="16"
          cy="16"
          r="12.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeOpacity="0.3"
        />
        <path
          d="M9 19.5 13.5 15 17 17.5 23 10.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="23" cy="10.5" r="2.25" fill="currentColor" />
        <circle cx="9" cy="19.5" r="1.75" fill="currentColor" fillOpacity="0.45" />
      </svg>

      {somenteSimbolo ? (
        <span className="sr-only">{marca.nome}</span>
      ) : (
        <span
          className="truncate font-display text-base text-ink"
          style={{ fontWeight: "var(--ds-display-weight)", letterSpacing: "var(--ds-tracking)" }}
        >
          {marca.nome}
        </span>
      )}
    </span>
  )
}
