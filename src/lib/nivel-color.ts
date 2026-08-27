import type { Level } from "./types"

/**
 * Mesmo trio de tintas do resto do app (`#A5FFDD`, `#B4E0FF`, `#E0AFFF`) em
 * vez do `Badge` cinza padrão: a etiqueta de nível era o último cartão de
 * Quizzes ainda sem cor. Não é semântico (fácil não "significa" verde, é só
 * a cor que calhou de vir primeiro) — é decorativo, do mesmo jeito que as
 * tintas de Home, Beneficios e Learn já são.
 */
const CORES: Record<Level, { background: string; color: string }> = {
  easy: { background: "#A5FFDD", color: "#0F5C43" },
  medium: { background: "#B4E0FF", color: "#1E4F8C" },
  advanced: { background: "#E0AFFF", color: "#581C87" },
}

export function corDoNivel(nivel: Level) {
  return CORES[nivel]
}
