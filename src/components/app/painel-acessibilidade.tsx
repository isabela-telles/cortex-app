"use client"

import { Icone } from "@/components/app/icone"
import { FolhaInferior } from "@/components/ui"
import { useSite } from "@/content/site"
import {
  usePreferenciasDeAcessibilidade,
  type Idioma,
  type TamanhoTexto,
} from "@/lib/acessibilidade"

type Props = { aberto: boolean; aoFechar: () => void }

const ORDEM_IDIOMAS: Idioma[] = ["en", "pt", "es"]
const ORDEM_TAMANHOS: { valor: TamanhoTexto; amostra: string }[] = [
  { valor: "sm", amostra: "text-sm" },
  { valor: "md", amostra: "text-base" },
  { valor: "lg", amostra: "text-lg" },
  { valor: "xl", amostra: "text-xl" },
]

export function PainelAcessibilidade({ aberto, aoFechar }: Props) {
  const { prefs, atualizar } = usePreferenciasDeAcessibilidade()
  const { sistema } = useSite()
  const copy = sistema.configuracoes.acessibilidade

  return (
    <FolhaInferior
      aberto={aberto}
      aoFechar={aoFechar}
      titulo={copy.titulo}
      alturaMaximaPct={88}
      espacoPx={16}
    >
      <Secao rotulo={copy.idiomaSecao}>
        {/* Trocar o idioma aqui traduz o app inteiro (ver src/content/site.ts),
            não só a pronúncia do leitor de tela — esta linha existe pra deixar
            isso explícito. */}
        <p className="-mt-1 text-[13px] leading-relaxed text-muted">{copy.idiomaNota}</p>
        <div className="overflow-hidden rounded-2xl border border-hairline">
          {ORDEM_IDIOMAS.map((valor, i) => {
            const selecionado = prefs.idioma === valor
            return (
              <button
                key={valor}
                type="button"
                onClick={() => atualizar({ idioma: valor })}
                aria-pressed={selecionado}
                className={
                  "flex min-h-14 w-full items-center gap-3 px-4 py-2 text-left transition-colors " +
                  (i > 0 ? "border-t border-hairline " : "") +
                  (selecionado ? "bg-elevated" : "hover:bg-elevated/60")
                }
              >
                <span className={"flex-1 text-base text-ink " + (selecionado ? "font-semibold" : "font-normal")}>
                  {copy.idiomas[valor]}
                </span>
                {selecionado && <Icone nome="check" className="size-6 shrink-0 text-ink" />}
              </button>
            )
          })}
        </div>
      </Secao>

      <Secao rotulo={copy.tamanhoTextoSecao}>
        <div className="flex gap-2">
          {ORDEM_TAMANHOS.map((t) => {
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
                {selecionado && (
                  <span className="text-[13px] leading-4 font-semibold text-ink">{copy.tamanhos[t.valor]}</span>
                )}
              </button>
            )
          })}
        </div>
      </Secao>

      <Secao rotulo={copy.vendoEMovendo}>
        <div className="flex flex-col overflow-hidden rounded-2xl border border-hairline">
          <LinhaToggle
            titulo={copy.altoContraste.titulo}
            texto={copy.altoContraste.texto}
            ligado={prefs.altoContraste}
            aoMudar={(v) => atualizar({ altoContraste: v })}
          />
          <LinhaToggle
            comBorda
            titulo={copy.reduzirMovimento.titulo}
            texto={copy.reduzirMovimento.texto}
            ligado={prefs.reduzirMovimento}
            aoMudar={(v) => atualizar({ reduzirMovimento: v })}
          />
          <LinhaToggle
            comBorda
            titulo={copy.legendas.titulo}
            texto={copy.legendas.texto}
            ligado={prefs.legendas}
            aoMudar={(v) => atualizar({ legendas: v })}
          />
          <LinhaToggle
            comBorda
            titulo={copy.lerEmVozAlta.titulo}
            texto={copy.lerEmVozAlta.texto}
            ligado={prefs.lerEmVozAlta}
            aoMudar={(v) => atualizar({ lerEmVozAlta: v })}
          />
        </div>
      </Secao>

      <p className="text-base leading-relaxed text-muted">{copy.rodape}</p>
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
