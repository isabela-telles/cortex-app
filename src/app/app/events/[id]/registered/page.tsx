"use client"

import { useParams, notFound } from "next/navigation"
import Link from "next/link"
import { Icone } from "@/components/app/icone"
import { useDados } from "@/lib/store"

export default function PaginaEventoRegistrado() {
  const { id } = useParams<{ id: string }>()
  const { dados } = useDados()

  const evento = dados.events.find((e) => e.id === id)
  if (!evento) notFound()

  const anfitriao = dados.mentors.find((m) => m.id === evento.hostMentorId)

  const quando = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(new Date(evento.startsAt))

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center gap-5 px-4 text-center">
      <div
        className="flex size-[104px] items-center justify-center rounded-full shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]"
        style={{ background: "var(--ds-mint)" }}
      >
        <Icone nome="check-circulo" className="size-[52px]" style={{ color: "#0F5C43" }} />
      </div>
      <h1 className="text-[28px] leading-9 font-semibold text-ink">You&apos;re registered</h1>
      <p className="text-[17px] leading-[26px] text-muted">
        Reminders will be sent 24 hours and 30 minutes before the start.
      </p>

      <div className="flex w-full flex-col gap-2 rounded-3xl bg-elevated p-4 text-left">
        <span className="text-[17px] leading-6 font-semibold text-ink">{evento.title}</span>
        <span className="text-[15px] text-muted">{quando}</span>
        {anfitriao && <span className="text-[15px] text-muted">Hosted by {anfitriao.name}</span>}
      </div>

      <div className="flex w-full flex-col gap-2.5">
        <Link
          href="/app/events"
          className="flex h-[52px] w-full items-center justify-center rounded-full bg-ink text-[15px] font-semibold text-canvas"
        >
          Add to calendar
        </Link>
        <Link
          href="/app/events"
          className="flex h-[52px] w-full items-center justify-center rounded-full bg-surface text-[15px] font-semibold text-ink shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]"
        >
          Done
        </Link>
      </div>
    </div>
  )
}
