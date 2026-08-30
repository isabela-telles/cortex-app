"use client"

import Image from "next/image"
import Link from "next/link"
import { CabecalhoPagina } from "@/components/app/cabecalho-pagina"
import { Icone } from "@/components/app/icone"
import { useSite } from "@/content/site"
import { useDados } from "@/lib/store"

export default function PaginaEventos() {
  const { dados } = useDados()
  const { sistema } = useSite()
  const copy = sistema.events

  const eventosOrdenados = [...dados.events].sort(
    (a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime()
  )

  const formatarData = (iso: string) =>
    new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date(iso))

  return (
    <>
      <CabecalhoPagina titulo={copy.titulo} descricao={copy.descricao} />

      <div className="flex flex-col gap-3">
        {eventosOrdenados.map((evento) => {
          const inscrito = dados.eventRegistrations.some((r) => r.eventId === evento.id)
          const vagas = evento.seats - dados.eventRegistrations.filter((r) => r.eventId === evento.id).length
          const anfitriao = dados.mentors.find((m) => m.id === evento.hostMentorId)

          return (
            <Link
              key={evento.id}
              href={`/app/events/${evento.id}`}
              className={
                "flex items-center gap-3 rounded-3xl p-3 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)] " +
                (inscrito ? "" : "bg-surface")
              }
              style={inscrito ? { background: "#FDFDFF", border: "1.5px solid #000000" } : undefined}
            >
              <div className="relative size-[72px] shrink-0 overflow-hidden rounded-xl bg-elevated">
                <Image src={evento.imageUrl} alt="" fill sizes="72px" className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[13px] font-semibold text-muted">{formatarData(evento.startsAt)}</span>
                  <span
                    className="rounded-lg px-2 py-0.5 text-[13px] font-semibold"
                    style={vagas <= 0 ? { background: "#FFE2E2", color: "#8E1F1F" } : { background: "var(--ds-mint)", color: "#0F5C43" }}
                  >
                    {vagas <= 0 ? copy.vagasCheias : copy.vagasRestantes.replace("{n}", String(vagas))}
                  </span>
                </div>
                <p className="text-[17px] leading-6 font-semibold text-ink">{evento.title}</p>
                <p className="text-[15px] text-muted">
                  {anfitriao ? copy.hostedBy.replace("{nome}", anfitriao.name) : copy.anfitriaoTime}
                </p>
              </div>
              <Icone nome="seta-direita" className="size-[22px] shrink-0 text-ink" />
            </Link>
          )
        })}
      </div>
    </>
  )
}
