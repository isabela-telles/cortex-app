import type { Metadata } from "next"
import { Inter, Syne, Host_Grotesk } from "next/font/google"
import { designSystem, toCssVars } from "@/lib/design-system"
import { marca } from "@/content/site"
import "./globals.css"

// Fonte de fallback do projeto. O design-system.json aponta para --font-inter; se você
// trocar por outra família lá, o navegador cai no fallback sem quebrar o layout.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
})

// Tipografia do tema Cortex: Syne na marca, Host Grotesk no resto do app.
const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
})

const hostGrotesk = Host_Grotesk({
  variable: "--font-host-grotesk",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: `${marca.nome} · ${marca.tagline}`,
  description: marca.descricaoCurta,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Os tokens do design-system.json viram custom properties aqui, no servidor.
  // É isso que faz trocar o JSON repintar o app inteiro sem tocar em componente.
  //
  // Isto vai numa tag <style> em vez de `style` inline no <html> de propósito:
  // estilo inline vence QUALQUER regra de folha de estilo pela mesma
  // propriedade no mesmo elemento, sem exceção de especificidade. Com os
  // tokens inline, a regra de alto contraste em globals.css
  // (`html[data-alto-contraste="true"]`), que existe só pra sobrescrever
  // `--ds-hairline`/`--ds-ink-muted`, nunca teria efeito nenhum — o toggle
  // ficaria mudo. Como `:root { ... }` numa folha de estilo, a regra
  // qualificada por atributo vence normalmente pela cascata.
  const vars = toCssVars(designSystem)
  const varsCss = Object.entries(vars)
    .map(([chave, valor]) => `${chave}:${valor}`)
    .join(";")

  return (
    <html
      lang="en"
      className={`${inter.variable} ${syne.variable} ${hostGrotesk.variable} h-full`}
      data-ds={designSystem.id}
      data-mode={designSystem.mode}
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: `:root{${varsCss}}` }} />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  )
}
