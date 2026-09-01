import config from "../../design-system.json"

/**
 * Ponte entre o `design-system.json` e o CSS.
 *
 * O layout injeta essas variáveis no `<html>`, então trocar o JSON troca o
 * visual inteiro (landing, sistema e Storybook) sem tocar em nenhum componente.
 */

export type DesignTokens = {
  canvas: string
  surface: string
  surfaceElevated: string
  ink: string
  inkMuted: string
  inkSubtle: string
  primary: string
  primaryInk: string
  primaryHover: string
  hairline: string
  success: string
  danger: string
  warning: string
  focusRing: string
  lavender: string
  sky: string
  mint: string
  lavenderSoft: string
  skySoft: string
  mintSoft: string
}

export type DesignSystem = {
  id: string
  name: string
  mode: "dark" | "light"
  tokens: DesignTokens
  type: {
    display: string
    body: string
    displayWeight: number
    tracking: string
  }
  radius: string
  radiusSurface: string
  radiusFine: string
  radiusCard: string
}

export const designSystem = config as DesignSystem

/** Converte os tokens nas custom properties que o `globals.css` consome. */
export function toCssVars(ds: DesignSystem): Record<string, string> {
  return {
    "--ds-canvas": ds.tokens.canvas,
    "--ds-surface": ds.tokens.surface,
    "--ds-surface-elevated": ds.tokens.surfaceElevated,
    "--ds-ink": ds.tokens.ink,
    "--ds-ink-muted": ds.tokens.inkMuted,
    "--ds-ink-subtle": ds.tokens.inkSubtle,
    "--ds-primary": ds.tokens.primary,
    "--ds-primary-ink": ds.tokens.primaryInk,
    "--ds-primary-hover": ds.tokens.primaryHover,
    "--ds-hairline": ds.tokens.hairline,
    "--ds-success": ds.tokens.success,
    "--ds-danger": ds.tokens.danger,
    "--ds-warning": ds.tokens.warning,
    "--ds-focus-ring": ds.tokens.focusRing,
    "--ds-lavender": ds.tokens.lavender,
    "--ds-sky": ds.tokens.sky,
    "--ds-mint": ds.tokens.mint,
    "--ds-lavender-soft": ds.tokens.lavenderSoft,
    "--ds-sky-soft": ds.tokens.skySoft,
    "--ds-mint-soft": ds.tokens.mintSoft,
    "--ds-font-display": ds.type.display,
    "--ds-font-body": ds.type.body,
    "--ds-display-weight": String(ds.type.displayWeight),
    "--ds-tracking": ds.type.tracking,
    "--ds-radius": ds.radius,
    "--ds-radius-surface": ds.radiusSurface,
    "--ds-radius-fine": ds.radiusFine,
    "--ds-radius-card": ds.radiusCard,
  }
}
