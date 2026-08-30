"use client"

import { useParams, useRouter, notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Icone } from "@/components/app/icone"
import { useSite } from "@/content/site"
import { useDados } from "@/lib/store"

export default function PaginaEvento() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const { dados, registerForEvent } = useDados()
  const { sistema } = useSite()
  const copy = sistema.events
  const [inscrevendo, setInscrevendo] = useState(false)

  const evento = dados.events.find((e) => e.id === id)
  if (!evento) notFound()

  const anfitriao = dados.mentors.find((m) => m.id === evento.hostMentorId)
  const inscrito = dados.eventRegistrations.some((r) => r.eventId === evento.id)
  const vagas = evento.seats - dados.eventRegistrations.filter((r) => r.eventId === evento.id).length

  const quando = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(new Date(evento.startsAt))

  function inscrever() {
    if (!evento || inscrito || vagas <= 0 || inscrevendo) return
    setInscrevendo(true)
    window.setTimeout(() => {
      registerForEvent(evento.id)
      router.push(`/app/events/${evento.id}/registered`)
    }, 700)
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col">
      <Link
        href="/app/events"
        className="-mx-2 mb-4 inline-flex w-fit items-center gap-1.5 rounded-ds px-2 py-2 text-[13px] text-muted transition-colors hover:text-ink pointer-coarse:min-h-11"
      >
        <Icone nome="seta-esquerda" className="size-4" />
        {copy.titulo}
      </Link>

      <div className="flex h-[240px] items-center justify-center overflow-hidden rounded-3xl bg-elevated">
        <Image src={evento.imageUrl} alt="" width={672} height={240} className="h-full w-full object-contain" />
      </div>

      <div className="flex flex-col gap-5 py-5">
        <div className="flex flex-col items-start gap-2">
          <h1 className="text-[22px] leading-tight font-semibold text-ink">{evento.title}</h1>
          <span
            className="rounded-full px-2.5 py-1 text-[13px] font-semibold shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]"
            style={vagas <= 0 ? { background: "#FFE2E2", color: "#8E1F1F" } : { background: "var(--ds-mint)", color: "#0F5C43" }}
          >
            {vagas <= 0
              ? copy.vagasCheias
              : copy.vagasRestantesDeTotal.replace("{n}", String(vagas)).replace("{total}", String(evento.seats))}
          </span>
        </div>

        {anfitriao && (
          <div className="flex items-center gap-3 rounded-2xl p-3" style={{ background: "#FDFDFF" }}>
            <Image
              src={anfitriao.avatarUrl}
              alt=""
              width={44}
              height={44}
              className="size-11 shrink-0 rounded-full border border-hairline bg-white object-cover"
            />
            <div className="flex-1">
              <p className="text-base font-semibold text-ink">{anfitriao.name}</p>
              <p className="text-[15px] text-muted">{anfitriao.role}</p>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-2">
          <span className="text-[15px] font-semibold text-ink">{copy.dataHora}</span>
          <span className="text-base text-muted">{quando}</span>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[15px] font-semibold text-ink">{copy.local}</span>
          <span className="text-base text-muted">{evento.location}</span>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[15px] font-semibold text-ink">{copy.sobre}</span>
          <p className="text-base leading-relaxed text-muted">{evento.description}</p>
        </div>
      </div>

      <div className="sticky bottom-0 py-3 lg:static lg:pt-0">
        <button
          type="button"
          onClick={inscrever}
          disabled={inscrito || vagas <= 0 || inscrevendo}
          className="flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-ink text-[15px] font-semibold text-canvas disabled:opacity-50"
        >
          {inscrevendo && <span className="size-5 animate-spin rounded-full border-2 border-canvas/45 border-t-canvas" />}
          {inscrito
            ? copy.acao.registrado
            : vagas <= 0
              ? copy.vagasCheias
              : inscrevendo
                ? copy.acao.registrando
                : copy.acao.registrar}
        </button>
      </div>
    </div>
  )
}
