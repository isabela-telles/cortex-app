"use client"

import { useState } from "react"
import Link from "next/link"
import { Icone } from "@/components/app/icone"
import { sistema } from "@/content/site"
import { dayStreak, latestCareerResult, learnedTopicIds, totalCredits, weeklyQuizDoneThisWeek } from "@/lib/progress"
import { useDados, useSessao } from "@/lib/store"

const copy = sistema.home

export default function PaginaInicial() {
  const { dados } = useDados()
  const sessao = useSessao()
  const [agora] = useState(() => new Date())

  const resultado = latestCareerResult(dados)
  const caminho = resultado ? dados.careerPaths.find((c) => c.id === resultado.chosenPathId) : null

  const primeiroNome = sessao?.nome.trim().split(/\s+/)[0] ?? ""
  const saudacao = saudacaoPara(agora.getHours())
  const streak = dayStreak(dados)
  const creditos = totalCredits(dados)

  const aprendidos = learnedTopicIds(dados)
  const totalTopicos = dados.topics.length
  const topicosDoCaminho = caminho ? dados.topics.filter((t) => t.careerPathId === caminho.id) : []
  const proximoTopico = topicosDoCaminho.find((t) => !aprendidos.has(t.id)) ?? null
  const doneNoCaminho = topicosDoCaminho.filter((t) => aprendidos.has(t.id)).length
  const donePct = totalTopicos > 0 ? Math.round((aprendidos.size / totalTopicos) * 100) : 0
  const lessonPct = topicosDoCaminho.length > 0 ? Math.round((doneNoCaminho / topicosDoCaminho.length) * 100) : 0

  const quizDaSemanaFeito = weeklyQuizDoneThisWeek(dados)

  const titulo = primeiroNome
    ? copy.saudacao.comNome.replace("{saudacao}", saudacao).replace("{nome}", primeiroNome)
    : saudacao
  const pathLine = caminho ? caminho.name : "One quiz and your plan is ready."

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-0.5">
        <h1 className="text-[28px] leading-9 font-semibold text-ink">{titulo}</h1>
        <p className="text-base text-muted">{pathLine}</p>
      </div>

      {!caminho ? (
        <div className="flex flex-col gap-3.5 rounded-3xl bg-[#E0AFFF] p-5">
          <span className="max-w-[280px] text-[22px] leading-tight font-semibold text-ink">
            {copy.semCaminho.titulo}
          </span>
          <span className="max-w-[320px] text-base" style={{ color: "#3D4250" }}>
            {copy.semCaminho.texto}
          </span>
          <Link
            href="/app/career-quiz"
            className="flex h-[52px] w-fit items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-semibold text-canvas"
          >
            {copy.semCaminho.acao}
            <Icone nome="seta-direita" className="size-5" />
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <Link
            href={quizDaSemanaFeito ? "/app/progress" : "/app/quizzes"}
            className="flex flex-col gap-2.5 rounded-3xl bg-[#E0AFFF] p-[18px]"
          >
            <span className="w-fit rounded-lg bg-white/80 px-2.5 py-1 text-[13px] font-semibold text-ink">
              This week
            </span>
            <span className="max-w-[270px] text-lg leading-snug font-semibold text-ink">
              {quizDaSemanaFeito ? "Nice work — quiz done for this week" : "Your weekly quiz is ready"}
            </span>
            <span className="text-base" style={{ color: "#3D4250" }}>
              {quizDaSemanaFeito ? "Come back Monday for a fresh one." : "A few minutes, and it counts toward your credits."}
            </span>
          </Link>

          <div className="flex items-center gap-4 rounded-3xl bg-surface p-4 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]">
            <div
              className="flex size-[84px] shrink-0 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(var(--ds-ink) 0 ${donePct}%, var(--ds-hairline) ${donePct}% 100%)`,
              }}
            >
              <div className="flex size-16 flex-col items-center justify-center rounded-full bg-surface">
                <span className="text-[22px] leading-none font-bold text-ink">{donePct}%</span>
                <span className="text-[13px] font-medium text-muted">done</span>
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <span className="text-base text-ink">You&apos;ve learned {aprendidos.size} of {totalTopicos} topics.</span>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                <span className="flex items-center gap-1.5 text-[13px] font-semibold text-muted">
                  <Icone nome="brain" className="size-4" />
                  {aprendidos.size} of {totalTopicos}
                </span>
                <span className="flex items-center gap-1.5 text-[13px] font-semibold text-muted">
                  <Icone nome="flame" className="size-4" />
                  {streak} days
                </span>
                <span className="flex items-center gap-1.5 text-[13px] font-semibold text-muted">
                  <Icone nome="dinheiro" className="size-4" />
                  {creditos} credits
                </span>
              </div>
            </div>
          </div>

          {proximoTopico && (
            <Link
              href={`/app/learn/${proximoTopico.id}`}
              className="flex flex-col gap-2.5 rounded-3xl p-4"
              style={{ background: "#FDFDFF" }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-semibold text-ink">Continue where you left off</span>
                <Icone nome="seta-direita" className="size-5 text-ink" />
              </div>
              <span className="text-base text-muted">{proximoTopico.title}</span>
              <div className="h-2 overflow-hidden rounded-full bg-[color:var(--ds-hairline)]">
                <div className="h-2 rounded-full bg-ink" style={{ width: `${lessonPct}%` }} />
              </div>
            </Link>
          )}
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        {caminho ? (
          <>
            <Ladrilho
              icone="brain"
              tint="#E0AFFF"
              titulo="Learning topics"
              meta={`${aprendidos.size} of ${totalTopicos} done`}
              href="/app/learn"
            />
            <Ladrilho
              icone="quebra-cabeca"
              tint="#B4E0FF"
              titulo="Quizzes"
              meta={quizDaSemanaFeito ? "Done this week" : "Earn credits"}
              href="/app/quizzes"
            />
            <Ladrilho
              icone="users"
              tint="#A5FFDD"
              titulo="Mentoring"
              meta="Book a session"
              href="/app/mentoring"
            />
            <Ladrilho
              icone="dinheiro"
              tint="#EDE3FF"
              titulo="Credits"
              meta={`${creditos} available`}
              href="/app/progress"
            />
          </>
        ) : (
          <>
            <Ladrilho
              icone="compass"
              tint="#E0AFFF"
              titulo="Career path quiz"
              meta="5 minutes · start here"
              href="/app/career-quiz"
            />
            <Ladrilho icone="brain" titulo="Learning topics" meta="Unlocks after your quiz" bloqueado />
            <Ladrilho icone="quebra-cabeca" titulo="Quizzes" meta="Unlocks after your quiz" bloqueado />
            <Ladrilho icone="users" titulo="Mentoring" meta="Unlocks after your quiz" bloqueado />
          </>
        )}
      </div>
    </div>
  )
}

function saudacaoPara(hora: number) {
  if (hora < 12) return copy.saudacao.manha
  if (hora < 18) return copy.saudacao.tarde
  return copy.saudacao.noite
}

function Ladrilho({
  icone,
  tint,
  titulo,
  meta,
  href,
  bloqueado = false,
}: {
  icone: string
  tint?: string
  titulo: string
  meta: string
  href?: string
  bloqueado?: boolean
}) {
  const conteudo = (
    <div className="flex min-h-[104px] flex-col gap-2 rounded-3xl bg-surface p-3.5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]">
      <div className="flex items-center justify-between">
        <span
          className="flex size-9 items-center justify-center rounded-[10px]"
          style={{ background: bloqueado ? "#F3F5FA" : tint }}
        >
          <Icone
            nome={icone}
            className="size-[22px]"
            style={{ color: bloqueado ? "#4A4F5C" : "#000000" }}
          />
        </span>
        <Icone nome={bloqueado ? "cadeado" : "seta-direita"} className="size-5 text-ink" />
      </div>
      <span className="text-[15px] font-semibold text-ink">{titulo}</span>
      <span className="text-[13px] font-medium text-muted">{meta}</span>
    </div>
  )

  if (bloqueado || !href) {
    return conteudo
  }

  return <Link href={href}>{conteudo}</Link>
}
