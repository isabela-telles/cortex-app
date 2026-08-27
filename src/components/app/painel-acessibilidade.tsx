"use client"

import { Icone } from "@/components/app/icone"
import { Drawer } from "@/components/ui"
import { usePreferenciasDeAcessibilidade, type TamanhoTexto } from "@/lib/acessibilidade"

type Props = { aberto: boolean; aoFechar: () => void }

const TAMANHOS: { valor: TamanhoTexto; rotulo: string }[] = [
  { valor: "sm", rotulo: "Small" },
  { valor: "md", rotulo: "Default" },
  { valor: "lg", rotulo: "Large" },
]

export function PainelAcessibilidade({ aberto, aoFechar }: Props) {
  const { prefs, atualizar } = usePreferenciasDeAcessibilidade()

  return (
    <Drawer
      aberto={aberto}
      aoFechar={aoFechar}
      titulo="Accessibility"
      descricao="These change how the app looks and moves, right now, in this browser."
      largura="sm"
    >
      <div className="flex flex-col gap-6">
        <LinhaToggle
          titulo="High contrast"
          texto="Stronger lines and secondary text."
          ligado={prefs.altoContraste}
          aoMudar={(v) => atualizar({ altoContraste: v })}
        />

        <LinhaToggle
          titulo="Reduce motion"
          texto="Turns off transitions and animation, independent of your device setting."
          ligado={prefs.reduzirMovimento}
          aoMudar={(v) => atualizar({ reduzirMovimento: v })}
        />

        <div className="flex flex-col gap-2.5">
          <div>
            <p className="text-sm font-medium text-ink">Text size</p>
            <p className="mt-0.5 text-[13px] leading-relaxed text-muted">Applies to the whole app.</p>
          </div>
          <div className="flex gap-2">
            {TAMANHOS.map((t) => (
              <button
                key={t.valor}
                type="button"
                onClick={() => atualizar({ tamanhoTexto: t.valor })}
                aria-pressed={prefs.tamanhoTexto === t.valor}
                className={
                  "h-10 flex-1 rounded-ds border text-[13px] font-medium transition-colors " +
                  (prefs.tamanhoTexto === t.valor
                    ? "border-transparent bg-primary text-primary-ink"
                    : "border-hairline text-ink hover:bg-elevated")
                }
              >
                {t.rotulo}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Drawer>
  )
}

function LinhaToggle({
  titulo,
  texto,
  ligado,
  aoMudar,
}: {
  titulo: string
  texto: string
  ligado: boolean
  aoMudar: (valor: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="min-w-0">
        <p className="text-sm font-medium text-ink">{titulo}</p>
        <p className="mt-0.5 text-[13px] leading-relaxed text-muted">{texto}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={ligado}
        onClick={() => aoMudar(!ligado)}
        className={
          "flex h-7 w-12 shrink-0 items-center rounded-full p-0.5 transition-colors " +
          (ligado ? "bg-ink justify-end" : "bg-elevated justify-start")
        }
      >
        <span className="flex size-6 items-center justify-center rounded-full bg-canvas shadow-sm">
          {ligado && <Icone nome="check" className="size-3.5 text-ink" />}
        </span>
      </button>
    </div>
  )
}
