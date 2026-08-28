"use client"

import { useState } from "react"
import Link from "next/link"
import { Icone } from "@/components/app/icone"
import { EstadoVazio, FolhaInferior } from "@/components/ui"
import { marcarNotificacaoLida, useNotificacoes } from "@/lib/notificacoes"
import { useDados } from "@/lib/store"

type Props = { aberto: boolean; aoFechar: () => void }

export function PainelNotificacoes({ aberto, aoFechar }: Props) {
  const { dados } = useDados()
  const { notificacoes, marcarTodasComoLidas } = useNotificacoes(dados)
  const [marcadoAgora, setMarcadoAgora] = useState(false)

  // O único sinal de antes era o peso do texto mudando de bold pra normal e
  // um pontinho sumindo — sutil o bastante pra parecer que o clique não fez
  // nada. Esta confirmação some sozinha depois de 2s.
  function aoMarcarTodas() {
    marcarTodasComoLidas()
    setMarcadoAgora(true)
    window.setTimeout(() => setMarcadoAgora(false), 2000)
  }

  return (
    <FolhaInferior aberto={aberto} aoFechar={aoFechar} titulo="Notifications" alturaMaximaPct={78} espacoPx={14}>
      {notificacoes.length > 0 && (
        <div className="flex h-11 items-center gap-2.5">
          <button type="button" onClick={aoMarcarTodas} className="text-[15px] font-semibold text-ink">
            Mark all as read
          </button>
          {marcadoAgora && (
            <span role="status" className="flex items-center gap-1 text-[13px] font-semibold text-success">
              <Icone nome="check" className="size-3.5" />
              Done
            </span>
          )}
        </div>
      )}

      {notificacoes.length === 0 ? (
        <EstadoVazio
          icone={<Icone nome="check" />}
          titulo="You're all caught up"
          texto="Nothing new since your last visit."
        />
      ) : (
        <ul className="flex flex-col gap-1">
          {notificacoes.map((n) => (
            <li key={n.id}>
              <Link
                href={n.href}
                onClick={() => {
                  marcarNotificacaoLida(n.id)
                  aoFechar()
                }}
                className={`flex items-start gap-3 rounded-xl px-3.5 py-3 transition-colors hover:bg-elevated ${n.lida ? "" : "bg-elevated"}`}
              >
                <span
                  aria-hidden="true"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full"
                  style={{ background: n.tint }}
                >
                  <Icone nome={n.icone} className="size-5" style={{ color: "#000000" }} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className={`text-[16px] leading-6 text-ink ${n.lida ? "font-normal" : "font-semibold"}`}>
                    {n.texto}
                  </span>
                  <span className="text-[13px] font-medium text-muted">{n.quando}</span>
                </span>
                {!n.lida && <span aria-hidden="true" className="mt-2 size-2.5 shrink-0 rounded-full bg-ink" />}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </FolhaInferior>
  )
}
