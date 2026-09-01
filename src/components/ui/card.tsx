import type { ComponentPropsWithRef } from "react"
import { cn } from "@/lib/cn"

/**
 * Superfície padrão do produto. O espaçamento interno é sempre 20px (`p-5`), e
 * cabeçalho, conteúdo e rodapé se encaixam sem que você precise pensar nisso.
 *
 * Fundo branco chapado, cantos bem arredondados (`rounded-ds-card`, o token de
 * raio de cartão) e uma sombra
 * suave em duas camadas — sem borda. É a MESMA receita que Home, Wallet e
 * Events já usam ("port pixel-exato do protótipo"): esta era a única peça
 * ainda no recibo antigo (`.superficie` + fio de 1px), o que fazia Quizzes,
 * Learn, Blog e o resultado do Career Quiz lerem como um app diferente do
 * resto. Trocar aqui, num lugar só, resolve nas ~19 telas que usam `<Card>`.
 */

export type CardProps = ComponentPropsWithRef<"div"> & {
  /** Sinaliza que o card inteiro é clicável (item de lista, card de navegação). */
  interativo?: boolean
}

export function Card({ interativo = false, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-ds-card bg-surface text-ink shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]",
        interativo &&
          "cursor-pointer transition-shadow duration-150 hover:shadow-[0_2px_4px_rgba(16,24,40,.06),0_14px_32px_rgba(16,24,40,.11)]",
        className
      )}
      {...props}
    />
  )
}

export function CardCabecalho({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div className={cn("flex flex-col gap-1.5 p-5 pb-0", className)} {...props} />
}

export type CardTituloProps = ComponentPropsWithRef<"h3"> & {
  /** Ajuste a hierarquia conforme a página. Nunca pule níveis de título. */
  como?: "h2" | "h3" | "h4"
}

export function CardTitulo({ como: Tag = "h3", className, ...props }: CardTituloProps) {
  return <Tag className={cn("font-display text-base text-ink", className)} {...props} />
}

export function CardDescricao({ className, ...props }: ComponentPropsWithRef<"p">) {
  return <p className={cn("text-sm leading-relaxed text-muted", className)} {...props} />
}

export function CardConteudo({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div className={cn("p-5", className)} {...props} />
}

export type CardRodapeProps = ComponentPropsWithRef<"div"> & {
  /** Linha separando o rodapé do conteúdo. Útil quando o rodapé tem ações. */
  divisor?: boolean
}

export function CardRodape({ divisor = false, className, ...props }: CardRodapeProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2 px-5 pb-5",
        divisor ? "mt-1 border-t border-ink pt-4" : "pt-0",
        className
      )}
      {...props}
    />
  )
}
