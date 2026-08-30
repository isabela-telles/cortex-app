"use client"

import { useState } from "react"
import { useParams, notFound } from "next/navigation"
import Link from "next/link"
import { Icone } from "@/components/app/icone"
import { useSite } from "@/content/site"
import { diasDaAgenda, TIME_SLOTS } from "@/lib/mentoring"
import { useDados } from "@/lib/store"

const DIAS = diasDaAgenda()

export default function PaginaAgendar() {
  const { id } = useParams<{ id: string }>()
  const { dados } = useDados()
  const { sistema } = useSite()
  const copy = sistema.mentoring.schedule
  const mentor = dados.mentors.find((m) => m.id === id)
  if (!mentor) notFound()

  const [dia, setDia] = useState(0)
  const [horario, setHorario] = useState<string | null>(null)

  const podeContinuar = horario !== null
  const hrefPagamento = `/app/mentoring/${mentor.id}/pay?data=${DIAS[dia].iso}&horario=${encodeURIComponent(horario ?? "")}`

  return (
    <div className="mx-auto flex max-w-2xl flex-col">
      <div className="mb-4 flex items-center gap-1">
        <Link
          href={`/app/mentoring/${mentor.id}`}
          aria-label={sistema.acoes.voltar}
          className="-ml-2 flex size-11 shrink-0 items-center justify-center rounded-ds text-muted transition-colors hover:text-ink"
        >
          <Icone nome="seta-esquerda" className="size-5" />
        </Link>
        <h1 className="text-[18px] font-semibold text-ink">{copy.titulo}</h1>
      </div>

      <div className="flex flex-col gap-5 py-1">
        <div className="flex flex-col gap-2">
          <span className="text-[15px] font-semibold tracking-[0.04em] text-muted uppercase">{copy.semana}</span>
          <div className="flex gap-2">
            {DIAS.map((d, indice) => {
              const selecionado = dia === indice
              return (
                <button
                  key={d.iso}
                  type="button"
                  disabled={!d.aberto}
                  onClick={() => {
                    setDia(indice)
                    setHorario(null)
                  }}
                  className={`flex h-[72px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl border disabled:cursor-not-allowed ${
                    !d.aberto
                      ? "border-hairline bg-elevated"
                      : selecionado
                        ? "border-transparent bg-ink"
                        : "border-hairline bg-surface"
                  }`}
                >
                  <span className={`text-[13px] font-semibold ${selecionado && d.aberto ? "text-canvas/85" : "text-muted"}`}>
                    {d.dow}
                  </span>
                  <span
                    className={`text-[18px] font-bold ${
                      !d.aberto ? "text-muted" : selecionado ? "text-canvas" : "text-ink"
                    }`}
                  >
                    {d.num}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[15px] font-semibold tracking-[0.04em] text-muted uppercase">
            {copy.horarios} · GMT−3
          </span>
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-3">
            {TIME_SLOTS.map((slot) => {
              const selecionado = horario === slot
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setHorario(slot)}
                  className={`flex h-[52px] items-center justify-center rounded-xl border text-base font-semibold ${
                    selecionado ? "border-transparent bg-ink text-canvas" : "border-hairline bg-surface text-ink"
                  }`}
                >
                  {slot}
                </button>
              )
            })}
          </div>
          <span className="text-[13px] font-medium text-muted">{copy.horariosNota}</span>
        </div>
      </div>

      <div className="sticky bottom-0 py-3 lg:static lg:pt-0">
        {podeContinuar ? (
          <Link
            href={hrefPagamento}
            className="flex h-[52px] w-full items-center justify-center rounded-full bg-ink text-[15px] font-semibold text-canvas"
          >
            {copy.continuar}
          </Link>
        ) : (
          <button
            type="button"
            disabled
            className="flex h-[52px] w-full items-center justify-center rounded-full bg-elevated text-[15px] font-semibold text-muted"
          >
            {copy.escolherHorario}
          </button>
        )}
      </div>
    </div>
  )
}
