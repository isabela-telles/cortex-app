import { marca } from "@/content/site"
import { cn } from "@/lib/cn"

type PropsLogo = {
  className?: string
  /** Só o símbolo, sem o nome ao lado (o nome continua no leitor de tela). */
  somenteSimbolo?: boolean
}

/**
 * A marca é o desenho de contorno do cérebro do protótipo original
 * (`brain-mark.svg`, a variante de 4 contornos para uso até 80px), sempre
 * preto puro — nunca filtrada ou tingida — com o nome ao lado em Syne 700,
 * a única letra da marca que usa essa fonte; o resto do app é Hanken Grotesk.
 */
export function Logo({ className, somenteSimbolo = false }: PropsLogo) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <img src="/brand/brain-mark.svg" alt="" className="size-7 shrink-0" />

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
