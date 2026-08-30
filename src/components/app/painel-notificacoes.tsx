"use client"

import Link from "next/link"
import { Icone } from "@/components/app/icone"
import { EstadoVazio, FolhaInferior } from "@/components/ui"
import { useSite } from "@/content/site"
import { marcarNotificacaoLida, useNotificacoes } from "@/lib/notificacoes"
import { useDados } from "@/lib/store"

type Props = { aberto: boolean; aoFechar: () => void }

export function PainelNotificacoes({ aberto, aoFechar }: Props) {
  const { dados } = useDados()
  const { sistema } = useSite()
  const { notificacoes, marcarTodasComoLidas } = useNotificacoes(dados, sistema.notificacoes)
  const painel = sistema.home.painel.notificacoes
  // Lida = some da lista, não só perde o negrito. "Mark all as read" some
  // com tudo na hora; um item marcado ao abrir seu link só some quando a
  // pessoa voltar pra este painel, porque `lidas` é lido de novo então.
  const visiveis = notificacoes.filter((n) => !n.lida)

  return (
    <FolhaInferior aberto={aberto} aoFechar={aoFechar} titulo={painel.titulo} alturaMaximaPct={78} espacoPx={14}>
      {visiveis.length > 0 && (
        <button type="button" onClick={marcarTodasComoLidas} className="flex h-11 w-fit items-center text-[15px] font-semibold text-ink">
          {painel.marcarTodasLidas}
        </button>
      )}

      {visiveis.length === 0 ? (
        <EstadoVazio
          icone={<Icone nome="check" />}
          titulo={painel.semNotificacoes}
        />
      ) : (
        <ul className="flex flex-col gap-1">
          {visiveis.map((n) => (
            <li key={n.id}>
              <Link
                href={n.href}
                onClick={() => {
                  marcarNotificacaoLida(n.id)
                  aoFechar()
                }}
                className="flex items-start gap-3 rounded-xl bg-elevated px-3.5 py-3 transition-colors hover:bg-elevated/70"
              >
                <span
                  aria-hidden="true"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full"
                  style={{ background: n.tint }}
                >
                  <Icone nome={n.icone} className="size-5" style={{ color: "#000000" }} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-[16px] leading-6 font-semibold text-ink">{n.texto}</span>
                  <span className="text-[13px] font-medium text-muted">{n.quando}</span>
                </span>
                <span aria-hidden="true" className="mt-2 size-2.5 shrink-0 rounded-full bg-ink" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </FolhaInferior>
  )
}
