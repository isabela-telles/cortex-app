"use client"

import { useParams, useSearchParams, notFound } from "next/navigation"
import Link from "next/link"
import { Icone } from "@/components/app/icone"
import { useSite } from "@/content/site"
import { resumoCurto } from "@/lib/mentoring"
import { useDados } from "@/lib/store"

export default function PaginaReservado() {
  const { id } = useParams<{ id: string }>()
  const searchParams = useSearchParams()
  const { dados } = useDados()
  const { sistema } = useSite()
  const copy = sistema.mentoring.booked

  const mentor = dados.mentors.find((m) => m.id === id)
  if (!mentor) notFound()

  const data = searchParams.get("data")
  const horario = searchParams.get("horario")
  if (!data || !horario) notFound()

  const bookingWhen = resumoCurto(data, horario)
  const corpo = copy.corpo.replace("{mentor}", mentor.name).replace("{when}", bookingWhen)

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center gap-5 px-4 text-center">
      <div
        className="flex size-[104px] items-center justify-center rounded-full shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]"
        style={{ background: "var(--ds-mint)" }}
      >
        <Icone nome="check-circulo" className="size-[52px]" style={{ color: "#0F5C43" }} />
      </div>
      <h1 className="text-[28px] leading-9 font-semibold text-ink">{copy.titulo}</h1>
      <p className="text-[17px] leading-[26px] text-muted">{corpo}</p>

      <div className="flex w-full flex-col gap-2.5">
        <Link
          href="/app"
          className="flex h-[52px] w-full items-center justify-center rounded-full bg-ink text-[15px] font-semibold text-canvas"
        >
          {copy.calendario}
        </Link>
        <Link
          href="/app"
          className="flex h-[52px] w-full items-center justify-center rounded-full bg-surface text-[15px] font-semibold text-ink shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]"
        >
          {copy.pronto}
        </Link>
      </div>
    </div>
  )
}
