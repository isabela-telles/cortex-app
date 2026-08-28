"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Icone } from "@/components/app/icone"
import { sistema } from "@/content/site"
import { careerQuizFoiAdiado } from "@/lib/career-quiz-gate"
import { paraISO, somarDias } from "@/lib/formato"
import { proximaSessao, resumoPorExtenso, SESSION_LENGTH } from "@/lib/mentoring"
import { dayStreak, latestCareerResult, learnedTopicIds, totalCredits, weeklyQuizDoneThisWeek } from "@/lib/progress"
import { useDados, useSessao } from "@/lib/store"

const copy = sistema.home

export default function PaginaInicial() {
  const router = useRouter()
  const { dados } = useDados()
  const sessao = useSessao()
  const [agora] = useState(() => new Date())

  const resultado = latestCareerResult(dados)
  const caminho = resultado ? dados.careerPaths.find((c) => c.id === resultado.chosenPathId) : null

  // Login > Career quiz > perguntas > opções de carreira > dashboard: quem
  // ainda não tem resultado e não disse "Maybe later" nesta sessão é mandado
  // pro quiz assim que a Home tenta montar, exatamente como no protótipo.
  useEffect(() => {
    if (!resultado && !careerQuizFoiAdiado()) {
      router.replace("/app/career-quiz")
    }
  }, [resultado, router])

  const primeiroNome = sessao?.nome.trim().split(/\s+/)[0] ?? ""
  const saudacao = saudacaoPara(agora.getHours())
  const streak = dayStreak(dados)
  const creditos = totalCredits(dados)
  const proxima = proximaSessao(dados)

  const aprendidos = learnedTopicIds(dados)
  const totalTopicos = dados.topics.length
  const topicosDoCaminho = caminho ? dados.topics.filter((t) => t.careerPathId === caminho.id) : []
  const proximoTopico = topicosDoCaminho.find((t) => !aprendidos.has(t.id)) ?? null
  const doneNoCaminho = topicosDoCaminho.filter((t) => aprendidos.has(t.id)).length
  const donePct = totalTopicos > 0 ? Math.round((aprendidos.size / totalTopicos) * 100) : 0
  const lessonPct = topicosDoCaminho.length > 0 ? Math.round((doneNoCaminho / topicosDoCaminho.length) * 100) : 0

  const quizDaSemanaFeito = weeklyQuizDoneThisWeek(dados)

  const seteDiasAtras = somarDias(paraISO(agora), -6)
  const licoesEstaSemana = dados.topicProgress.filter(
    (p) => paraISO(new Date(p.completedAt)) >= seteDiasAtras
  ).length

  const titulo = primeiroNome
    ? copy.saudacao.comNome.replace("{saudacao}", saudacao).replace("{nome}", primeiroNome)
    : saudacao
  const pathLine = caminho ? caminho.name : "One quiz and your plan is ready."
  const progressLine =
    licoesEstaSemana > 0
      ? `Nice work — you finished ${licoesEstaSemana} lesson${licoesEstaSemana === 1 ? "" : "s"} this week.`
      : "Let's finish a lesson this week."

  const tiles = caminho
    ? [
        {
          icone: "brain",
          tint: "#E0AFFF",
          titulo: "Learning topics",
          meta: `${aprendidos.size} of ${totalTopicos} done`,
          href: "/app/learn",
        },
        {
          icone: "quebra-cabeca",
          tint: "#B4E0FF",
          titulo: "Quizzes",
          meta: quizDaSemanaFeito ? "Done this week" : "Earn credits",
          href: "/app/quizzes",
        },
        {
          icone: "users",
          tint: "#A5FFDD",
          titulo: "Mentoring",
          meta: "Book a session",
          href: "/app/mentoring",
        },
        {
          icone: "dinheiro",
          tint: "#EDE3FF",
          titulo: "Credits",
          meta: `${creditos} available`,
          href: "/app/wallet",
        },
      ]
    : [
        {
          icone: "compass",
          tint: "#E0AFFF",
          titulo: "Career path quiz",
          meta: "5 minutes · start here",
          href: "/app/career-quiz",
        },
        { icone: "brain", titulo: "Learning topics", meta: "Unlocks after your quiz", bloqueado: true },
        { icone: "quebra-cabeca", titulo: "Quizzes", meta: "Unlocks after your quiz", bloqueado: true },
        { icone: "users", titulo: "Mentoring", meta: "Unlocks after your quiz", bloqueado: true },
      ]

  return (
    <>
      {/* ---------- Mobile (< lg): tudo empilhado, abas embaixo ---------- */}
      <div className="flex flex-col gap-4 lg:hidden">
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
              <span
                className="w-fit rounded-lg px-2.5 py-1 text-[13px] font-semibold"
                style={{ background: "#A5FFDD", color: "#0F5C43" }}
              >
                This week
              </span>
              <span className="max-w-[270px] text-lg leading-snug font-semibold text-ink">
                {quizDaSemanaFeito ? "Nice work — quiz done for this week" : "Your weekly quiz is ready"}
              </span>
              <span className="text-base" style={{ color: "#3D4250" }}>
                {quizDaSemanaFeito
                  ? "Come back Monday for a fresh one."
                  : "A few minutes, and it counts toward your credits."}
              </span>
            </Link>

            <div className="flex items-center gap-4 rounded-3xl bg-surface p-4 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]">
              <AnelProgresso pct={donePct} tamanho={84} tamanhoInterno={64} />
              <div className="flex flex-1 flex-col gap-2">
                <span className="text-base text-ink">
                  You&apos;ve learned {aprendidos.size} of {totalTopicos} topics.
                </span>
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
          {tiles.map((t) => (
            <Ladrilho key={t.titulo} {...t} />
          ))}
        </div>
      </div>

      {/* ---------- Desktop (>= lg): três colunas, como o painel web do protótipo ---------- */}
      <div className="hidden gap-6 lg:flex">
        <div className="flex min-w-0 flex-1 flex-col gap-5">
          <div className="flex flex-col gap-1">
            <h1 className="text-[28px] leading-9 font-semibold text-ink">{titulo}</h1>
            <p className="text-base text-muted">{progressLine}</p>
          </div>

          <div className="flex items-center justify-between gap-6 rounded-3xl bg-[#E0AFFF] p-8">
            <div className="flex max-w-[520px] flex-col gap-2.5">
              <span
                className="w-fit rounded-lg px-2.5 py-1 text-[13px] font-semibold"
                style={{ background: "#A5FFDD", color: "#0F5C43" }}
              >
                {streak > 0 ? "Streak alive" : "Get started"}
              </span>
              <span className="text-[22px] leading-tight font-semibold text-ink">
                {streak > 0 ? `${streak}-day streak — keep it going` : "Start your streak today"}
              </span>
              <span className="text-base" style={{ color: "#3D4250" }}>
                {proximoTopico ? "One lesson keeps it going." : "You're all caught up for now."}
              </span>
            </div>
            <Link
              href={proximoTopico ? `/app/learn/${proximoTopico.id}` : "/app/learn"}
              className="flex h-[52px] shrink-0 items-center rounded-full bg-ink px-[22px] text-[15px] font-semibold text-canvas"
            >
              {proximoTopico ? "Resume lesson" : "Browse topics"}
            </Link>
          </div>

          <div className="flex gap-5">
            <div className="flex flex-1 items-center gap-[18px] rounded-3xl bg-surface p-5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]">
              <AnelProgresso pct={donePct} tamanho={92} tamanhoInterno={70} />
              <div className="flex flex-1 flex-col gap-2.5">
                <span className="text-lg leading-snug font-semibold whitespace-nowrap text-ink">
                  {aprendidos.size} of {totalTopicos} topics finished
                </span>
                <div className="flex gap-[18px]">
                  <span className="flex items-center gap-1.5 text-[13px] font-semibold whitespace-nowrap text-muted">
                    <Icone nome="flame" className="size-5" />
                    {streak}-day streak
                  </span>
                  <span className="flex items-center gap-1.5 text-[13px] font-semibold whitespace-nowrap text-muted">
                    <Icone nome="dinheiro" className="size-5" />
                    {creditos} credits
                  </span>
                </div>
              </div>
            </div>

            {proximoTopico ? (
              <Link
                href={`/app/learn/${proximoTopico.id}`}
                className="flex w-80 shrink-0 flex-col gap-2.5 rounded-3xl p-5"
                style={{ background: "#FDFDFF" }}
              >
                <span className="text-[15px] font-semibold text-ink">Continue where you left off</span>
                <span className="text-base text-muted">{proximoTopico.title}</span>
                <div className="h-2 overflow-hidden rounded-full bg-[color:var(--ds-hairline)]">
                  <div className="h-2 rounded-full bg-ink" style={{ width: `${lessonPct}%` }} />
                </div>
              </Link>
            ) : (
              <div
                className="flex w-80 shrink-0 flex-col justify-center gap-1.5 rounded-3xl p-5"
                style={{ background: "#FDFDFF" }}
              >
                <span className="text-[15px] font-semibold text-ink">All caught up</span>
                <span className="text-base text-muted">Nothing left to resume right now.</span>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-[22px] leading-snug font-semibold text-ink">Recommended for you</span>
            <div className="flex gap-5">
              {tiles.map((t) => (
                <LadrilhoDesktop key={t.titulo} {...t} />
              ))}
            </div>
          </div>
        </div>

        <div className="flex w-80 shrink-0 flex-col gap-5">
          <div className="flex flex-col gap-3.5 rounded-3xl bg-surface p-5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]">
            <span className="text-lg leading-snug font-semibold text-ink">Next session</span>
            {proxima ? (
              <>
                <div className="flex items-center gap-3">
                  <Image
                    src={proxima.mentor.avatarUrl}
                    alt=""
                    width={52}
                    height={52}
                    className="size-[52px] shrink-0 rounded-full border border-hairline object-cover"
                  />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-base font-semibold text-ink">{proxima.mentor.name}</span>
                    <span className="text-[13px] font-medium text-muted">
                      {resumoPorExtenso(proxima.reserva.dateISO, proxima.reserva.timeLabel)} · {SESSION_LENGTH}
                    </span>
                  </div>
                </div>
                <Link
                  href={`/app/mentoring/${proxima.mentor.id}`}
                  className="flex h-11 items-center justify-center rounded-xl bg-ink text-[15px] font-semibold text-canvas"
                >
                  Join call
                </Link>
              </>
            ) : (
              <>
                <p className="text-base text-muted">No sessions booked yet.</p>
                <Link
                  href="/app/mentoring"
                  className="flex h-11 items-center justify-center rounded-xl bg-ink text-[15px] font-semibold text-canvas"
                >
                  Browse mentors
                </Link>
              </>
            )}
          </div>

          <div className="flex flex-col gap-3" style={{ background: "#FDFDFF", borderRadius: "24px", padding: "20px" }}>
            <span className="text-lg leading-snug font-semibold text-ink">Notifications</span>
            <p className="text-base text-muted">You&apos;re all caught up.</p>
          </div>
        </div>
      </div>
    </>
  )
}

function saudacaoPara(hora: number) {
  if (hora < 12) return copy.saudacao.manha
  if (hora < 18) return copy.saudacao.tarde
  return copy.saudacao.noite
}

function AnelProgresso({ pct, tamanho, tamanhoInterno }: { pct: number; tamanho: number; tamanhoInterno: number }) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full"
      style={{
        width: tamanho,
        height: tamanho,
        background: `conic-gradient(var(--ds-ink) 0 ${pct}%, var(--ds-hairline) ${pct}% 100%)`,
      }}
    >
      <div
        className="flex flex-col items-center justify-center rounded-full bg-surface"
        style={{ width: tamanhoInterno, height: tamanhoInterno }}
      >
        <span className="text-[22px] leading-none font-bold text-ink">{pct}%</span>
        <span className="text-[13px] font-medium text-muted">done</span>
      </div>
    </div>
  )
}

type PropsLadrilho = {
  icone: string
  tint?: string
  titulo: string
  meta: string
  href?: string
  bloqueado?: boolean
}

function Ladrilho({ icone, tint, titulo, meta, href, bloqueado = false }: PropsLadrilho) {
  const conteudo = (
    <div className="flex min-h-[104px] flex-col gap-2 rounded-3xl bg-surface p-3.5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]">
      <div className="flex items-center justify-between">
        <span
          className="flex size-9 items-center justify-center rounded-[10px]"
          style={{ background: bloqueado ? "#F3F5FA" : tint }}
        >
          <Icone nome={icone} className="size-[22px]" style={{ color: bloqueado ? "#4A4F5C" : "#000000" }} />
        </span>
        <Icone nome={bloqueado ? "cadeado" : "seta-direita"} className="size-5 text-ink" />
      </div>
      <span className="text-[15px] font-semibold text-ink">{titulo}</span>
      <span className="text-[13px] font-medium text-muted">{meta}</span>
    </div>
  )

  if (bloqueado || !href) return conteudo
  return <Link href={href}>{conteudo}</Link>
}

function LadrilhoDesktop({ icone, tint, titulo, meta, href, bloqueado = false }: PropsLadrilho) {
  const conteudo = (
    <div className="flex flex-1 flex-col gap-2 rounded-3xl bg-surface p-[18px] shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]">
      <span
        className="flex size-11 items-center justify-center rounded-xl"
        style={{ background: bloqueado ? "#F3F5FA" : tint }}
      >
        <Icone nome={icone} className="size-6" style={{ color: bloqueado ? "#4A4F5C" : "#000000" }} />
      </span>
      <span className="text-lg leading-snug font-semibold text-ink">{titulo}</span>
      <span className="text-base text-muted">{meta}</span>
    </div>
  )

  if (bloqueado || !href) return conteudo
  return (
    <Link href={href} className="flex flex-1">
      {conteudo}
    </Link>
  )
}
