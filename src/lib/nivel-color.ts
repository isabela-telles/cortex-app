import type { Level } from "./types"

/**
 * Mesmo trio de tintas do resto do app (`mint`, `sky`, `lavender`) em
 * vez do `Badge` cinza padrão: a etiqueta de nível era o último cartão de
 * Quizzes ainda sem cor. Não é semântico (fácil não "significa" verde, é só
 * a cor que calhou de vir primeiro) — é decorativo, do mesmo jeito que as
 * tintas de Home, Beneficios e Learn já são.
 */
const CORES: Record<Level, { background: string; color: string }> = {
  easy: { background: "var(--ds-mint)", color: "#0F5C43" },
  medium: { background: "var(--ds-sky)", color: "#1E4F8C" },
  advanced: { background: "var(--ds-lavender)", color: "#581C87" },
}

export function corDoNivel(nivel: Level) {
  return CORES[nivel]
}
