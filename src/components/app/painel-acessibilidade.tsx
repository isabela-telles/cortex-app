"use client"

import { Icone } from "@/components/app/icone"
import { FolhaInferior } from "@/components/ui"
import {
  usePreferenciasDeAcessibilidade,
  type Idioma,
  type TamanhoTexto,
} from "@/lib/acessibilidade"

type Props = { aberto: boolean; aoFechar: () => void }

const IDIOMAS: { valor: Idioma; rotulo: string; nota?: string }[] = [
  { valor: "en", rotulo: "English", nota: "Base" },
  { valor: "pt", rotulo: "Português" },
  { valor: "es", rotulo: "Español" },
]

const TAMANHOS: { valor: TamanhoTexto; rotulo: string; amostra: string }[] = [
  { valor: "sm", rotulo: "Small", amostra: "text-sm" },
  { valor: "md", rotulo: "Default", amostra: "text-base" },
  { valor: "lg", rotulo: "Large", amostra: "text-lg" },
  { valor: "xl", rotulo: "Extra", amostra: "text-xl" },
]

export function PainelAcessibilidade({ aberto, aoFechar }: Props) {
  const { prefs, atualizar } = usePreferenciasDeAcessibilidade()

  return (
    <FolhaInferior
      aberto={aberto}
      aoFechar={aoFechar}
      titulo="Language & accessibility"
      alturaMaximaPct={88}
      espacoPx={16}
    >
      <Secao rotulo="Language">
        {/* Nenhuma tradução existe ainda (ver src/content/site.ts): trocar o
            idioma aqui só muda a pronúncia do leitor de tela (`<html lang>`),
            não o texto do app. Esta linha é pra ninguém achar o controle
            quebrado por esperar um app inteiro traduzido. */}
        <p className="-mt-1 text-[13px] leading-relaxed text-muted">
          Changes screen-reader pronunciation only — the app&rsquo;s own text isn&rsquo;t translated yet.
        </p>
        <div className="overflow-hidden rounded-2xl border border-hairline">
          {IDIOMAS.map((idioma, i) => {
            const selecionado = prefs.idioma === idioma.valor
            return (
              <button
                key={idioma.valor}
                type="button"
                onClick={() => atualizar({ idioma: idioma.valor })}
                aria-pressed={selecionado}
                className={
                  "flex min-h-14 w-full items-center gap-3 px-4 py-2 text-left transition-colors " +
                  (i > 0 ? "border-t border-hairline " : "") +
                  (selecionado ? "bg-elevated" : "hover:bg-elevated/60")
                }
              >
                <span className={"flex-1 text-base text-ink " + (selecionado ? "font-semibold" : "font-normal")}>
                  {idioma.rotulo}
                </span>
                {idioma.nota && <span className="text-[13px] font-medium text-muted">{idioma.nota}</span>}
                {selecionado && <Icone nome="check" className="size-6 shrink-0 text-ink" />}
              </button>
            )
          })}
        </div>
      </Secao>

      <Secao rotulo="Text size">
        <div className="flex gap-2">
          {TAMANHOS.map((t) => {
            const selecionado = prefs.tamanhoTexto === t.valor
            return (
              <button
                key={t.valor}
                type="button"
                onClick={() => atualizar({ tamanhoTexto: t.valor })}
                aria-pressed={selecionado}
                className={
                  "flex h-14 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl transition-colors " +
                  (selecionado ? "border-2 border-ink bg-elevated" : "border border-hairline hover:bg-elevated/60")
                }
              >
                <span className={"text-ink " + t.amostra}>Aa</span>
                {selecionado && <span className="text-[13px] leading-4 font-semibold text-ink">{t.rotulo}</span>}
              </button>
            )
          })}
        </div>
      </Secao>

      <Secao rotulo="Seeing and moving">
        <div className="flex flex-col overflow-hidden rounded-2xl border border-hairline">
          <LinhaToggle
            titulo="High contrast"
            texto="Works with light or dark."
            ligado={prefs.altoContraste}
            aoMudar={(v) => atualizar({ altoContraste: v })}
          />
          <LinhaToggle
            comBorda
            titulo="Reduce motion"
            texto="Stops transitions and animation, independent of your device setting."
            ligado={prefs.reduzirMovimento}
            aoMudar={(v) => atualizar({ reduzirMovimento: v })}
          />
          <LinhaToggle
            comBorda
            titulo="Captions on by default"
            texto="Every video; audio has a transcript."
            ligado={prefs.legendas}
            aoMudar={(v) => atualizar({ legendas: v })}
          />
          <LinhaToggle
            comBorda
            titulo="Read aloud"
            texto="Shows a speaker on lessons and articles."
            ligado={prefs.lerEmVozAlta}
            aoMudar={(v) => atualizar({ lerEmVozAlta: v })}
          />
        </div>
      </Secao>

      <p className="text-base leading-relaxed text-muted">
        Every icon, button and image carries a real label, and the whole app works from a keyboard
        with a visible focus outline.
      </p>
    </FolhaInferior>
  )
}

function Secao({ rotulo, children }: { rotulo: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[15px] font-semibold tracking-[0.04em] text-muted uppercase">{rotulo}</span>
      {children}
    </div>
  )
}

function LinhaToggle({
  titulo,
  texto,
  ligado,
  aoMudar,
  comBorda,
}: {
  titulo: string
  texto: string
  ligado: boolean
  aoMudar: (valor: boolean) => void
  comBorda?: boolean
}) {
  return (
    <div className={"flex min-h-16 items-center gap-3 px-4 py-2.5 " + (comBorda ? "border-t border-hairline" : "")}>
      <div className="min-w-0 flex-1">
        <p className="text-base font-semibold text-ink">{titulo}</p>
        <p className="mt-0.5 text-[13px] leading-relaxed text-muted">{texto}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={ligado}
        onClick={() => aoMudar(!ligado)}
        className={
          "flex h-8 w-14 shrink-0 items-center rounded-full p-1 transition-colors " +
          (ligado ? "bg-ink justify-end" : "bg-elevated justify-start")
        }
      >
        <span className="size-6 rounded-full bg-canvas shadow-sm" />
      </button>
    </div>
  )
}
