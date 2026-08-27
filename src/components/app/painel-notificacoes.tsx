"use client"

import Link from "next/link"
import { Icone } from "@/components/app/icone"
import { Button, Drawer, EstadoVazio } from "@/components/ui"
import { useNotificacoes } from "@/lib/notificacoes"
import { useDados } from "@/lib/store"

type Props = { aberto: boolean; aoFechar: () => void }

export function PainelNotificacoes({ aberto, aoFechar }: Props) {
  const { dados } = useDados()
  const { notificacoes, marcarTodasComoLidas } = useNotificacoes(dados)

  return (
    <Drawer
      aberto={aberto}
      aoFechar={aoFechar}
      titulo="Notifications"
      largura="sm"
      rodape={
        notificacoes.length > 0 ? (
          <Button variante="secundaria" onClick={marcarTodasComoLidas}>
            Mark all as read
          </Button>
        ) : undefined
      }
    >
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
                onClick={aoFechar}
                className="flex items-start gap-2.5 rounded-ds px-2 py-2.5 text-sm text-ink transition-colors hover:bg-elevated"
              >
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-primary" />
                <span className="leading-relaxed">{n.texto}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  )
}
