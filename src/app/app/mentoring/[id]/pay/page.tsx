"use client"

import { useState } from "react"
import { useParams, useRouter, useSearchParams, notFound } from "next/navigation"
import Link from "next/link"
import { Icone } from "@/components/app/icone"
import { useSite } from "@/content/site"
import { resumoCurto, SESSION_LENGTH } from "@/lib/mentoring"
import { totalCredits } from "@/lib/progress"
import { useDados } from "@/lib/store"

export default function PaginaPagamento() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const searchParams = useSearchParams()
  const { dados, bookMentorSession } = useDados()
  const { sistema } = useSite()
  const copy = sistema.mentoring.pay

  const mentor = dados.mentors.find((m) => m.id === id)
  if (!mentor) notFound()

  const data = searchParams.get("data")
  const horario = searchParams.get("horario")
  if (!data || !horario) notFound()

  const creditos = totalCredits(dados)
  const creditosSuficientes = creditos >= mentor.credits

  const [metodo, setMetodo] = useState<"credits" | "card">(creditosSuficientes ? "credits" : "card")
  const [pagando, setPagando] = useState(false)

  const bookingWhen = resumoCurto(data, horario)
  const total = metodo === "credits" ? sistema.casca.creditosLinha.replace("{n}", String(mentor.credits)) : mentor.price
  const saldoDepois = creditosSuficientes
    ? copy.saldoDepois.replace("{n}", String(creditos - mentor.credits))
    : copy.saldoInsuficiente.replace("{n}", String(mentor.credits - creditos))

  const confirmar = () => {
    if (pagando) return
    setPagando(true)
    window.setTimeout(() => {
      bookMentorSession({
        mentorId: mentor.id,
        dateISO: data,
        timeLabel: horario,
        paymentMethod: metodo,
        amountSpent: metodo === "credits" ? mentor.credits : 0,
      })
      router.push(`/app/mentoring/${mentor.id}/booked?data=${data}&horario=${encodeURIComponent(horario)}`)
    }, 1200)
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col">
      <div className="mb-4 flex items-center gap-1">
        <Link
          href={`/app/mentoring/${mentor.id}/schedule`}
          aria-label={sistema.acoes.voltar}
          className="-ml-2 flex size-11 shrink-0 items-center justify-center rounded-ds text-muted transition-colors hover:text-ink"
        >
          <Icone nome="seta-esquerda" className="size-5" />
        </Link>
        <h1 className="text-[18px] font-semibold text-ink">{copy.titulo}</h1>
      </div>

      <div className="flex flex-col gap-4 py-1">
        <div className="flex flex-col gap-2.5 rounded-3xl bg-elevated p-4">
          <div className="flex justify-between">
            <span className="text-base text-muted">{copy.mentor}</span>
            <span className="text-base font-semibold text-ink">{mentor.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-base text-muted">{copy.quando}</span>
            <span className="text-base font-semibold text-ink">{bookingWhen}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-base text-muted">{copy.duracao}</span>
            <span className="text-base font-semibold text-ink">{SESSION_LENGTH}</span>
          </div>
          <div className="h-px bg-ink" />
          <div className="flex justify-between">
            <span className="text-[18px] font-semibold text-ink">{copy.total}</span>
            <span className="text-[18px] font-bold text-ink">{total}</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[15px] font-semibold tracking-[0.04em] text-muted uppercase">{copy.comoPagar}</span>

          <button
            type="button"
            disabled={!creditosSuficientes}
            onClick={() => setMetodo("credits")}
            className={`flex w-full items-center gap-3 rounded-xl border p-3.5 disabled:cursor-not-allowed disabled:opacity-60 ${
              metodo === "credits" ? "border-2 border-ink bg-elevated" : "border-hairline bg-surface"
            }`}
          >
            <Icone nome="dinheiro" className="size-6 shrink-0 text-ink" />
            <div className="min-w-0 flex-1 text-left">
              <p className="text-base font-semibold text-ink">{copy.pagarComCreditos}</p>
              <p className="text-[13px] font-medium text-muted">{saldoDepois}</p>
            </div>
            <Icone
              nome={metodo === "credits" ? "check-circulo" : "circulo-vazio"}
              className="size-[22px] shrink-0 text-ink"
            />
          </button>

          <button
            type="button"
            onClick={() => setMetodo("card")}
            className={`flex w-full items-center gap-3 rounded-xl border p-3.5 ${
              metodo === "card" ? "border-2 border-ink bg-elevated" : "border-hairline bg-surface"
            }`}
          >
            <Icone nome="cartao" className="size-6 shrink-0 text-ink" />
            <div className="min-w-0 flex-1 text-left">
              <p className="text-base font-semibold text-ink">{copy.pagarComCartao}</p>
              <p className="text-[13px] font-medium text-muted">{copy.cartaoFinal}</p>
            </div>
            <Icone
              nome={metodo === "card" ? "check-circulo" : "circulo-vazio"}
              className="size-[22px] shrink-0 text-ink"
            />
          </button>
        </div>
      </div>

      <div className="sticky bottom-0 py-3 lg:static lg:pt-0">
        <button
          type="button"
          onClick={confirmar}
          disabled={pagando}
          className="flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-ink text-[15px] font-semibold text-canvas disabled:opacity-70"
        >
          {pagando && (
            <span className="size-5 animate-spin rounded-full border-2 border-canvas/45 border-t-canvas" />
          )}
          {pagando ? copy.confirmando : copy.confirmar}
        </button>
      </div>
    </div>
  )
}
