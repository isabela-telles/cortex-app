"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Icone } from "@/components/app/icone"
import { sistema } from "@/content/site"
import { usePreferenciasDeAcessibilidade } from "@/lib/acessibilidade"
import { CARTAO_DESTAQUE_BORDA, CARTAO_DESTAQUE_LILAS } from "@/lib/career-path-color"
import { careerQuizFoiAdiado } from "@/lib/career-quiz-gate"
import { contar, paraISO, somarDias } from "@/lib/formato"
import { proximaSessao, resumoPorExtenso, SESSION_LENGTH } from "@/lib/mentoring"
import { marcarNotificacaoLida, useNotificacoes } from "@/lib/notificacoes"
import { dayStreak, latestCareerResult, learnedTopicIds, totalCredits, weeklyQuizDoneThisWeek } from "@/lib/progress"
import { useDados, useSessao } from "@/lib/store"
import type { EventItem } from "@/lib/types"

const copy = sistema.home

export default function PaginaInicial() {
  const router = useRouter()
  const { dados } = useDados()
  const sessao = useSessao()
  const { notificacoes, marcarTodasComoLidas } = useNotificacoes(dados)
  const { prefs } = usePreferenciasDeAcessibilidade()
  const [agora] = useState(() => new Date())
  const [bannerIndex, setBannerIndex] = useState(0)
  const [notifsMarcadasAgora, setNotifsMarcadasAgora] = useState(false)

  // Mesma confirmação de 2s do painel mobile (ver PainelNotificacoes): sem
  // ela, o único sinal era o texto perder o negrito, sutil demais pra
  // parecer que o clique funcionou.
  function aoMarcarTodasNotifs() {
    marcarTodasComoLidas()
    setNotifsMarcadasAgora(true)
    window.setTimeout(() => setNotifsMarcadasAgora(false), 2000)
  }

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

  // O banner de topo gira entre até três sinais reais — sem isso, mobile e
  // desktop mostravam dois cartões fixos e diferentes um do outro, nenhum
  // dos dois girando como no protótipo.
  const proximoEventoRegistrado =
    dados.eventRegistrations
      .map((r) => dados.events.find((e) => e.id === r.eventId))
      .filter((e): e is EventItem => !!e && new Date(e.startsAt).getTime() >= agora.getTime())
      .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime())[0] ?? null

  const artigoRecente =
    [...dados.articles].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())[0] ??
    null

  const banners: Array<{ tag: string; titulo: string; sub: string; href: string; cta: string }> = []

  if (proximoEventoRegistrado) {
    banners.push({
      tag: "You're registered",
      titulo: proximoEventoRegistrado.title,
      sub: new Intl.DateTimeFormat("en-US", { weekday: "long", hour: "numeric", minute: "2-digit" }).format(
        new Date(proximoEventoRegistrado.startsAt)
      ),
      href: `/app/events/${proximoEventoRegistrado.id}`,
      cta: "View event",
    })
  }

  if (artigoRecente) {
    const publicadoRecentemente = paraISO(new Date(artigoRecente.publishedAt)) >= seteDiasAtras
    const minutosLeitura = Math.max(1, Math.round(artigoRecente.body.split(/\s+/).length / 200))
    banners.push({
      tag: publicadoRecentemente ? "New this week" : "From the blog",
      titulo: artigoRecente.title,
      sub: `${minutosLeitura} min read`,
      href: `/app/blog/${artigoRecente.id}`,
      cta: "Read article",
    })
  }

  banners.push({
    tag: quizDaSemanaFeito ? "Nice work" : "This week",
    titulo: quizDaSemanaFeito ? "Quiz done for this week" : "Your weekly quiz is ready",
    sub: quizDaSemanaFeito ? "Come back Monday for a fresh one." : "A few minutes, and it counts toward your credits.",
    href: quizDaSemanaFeito ? "/app/progress" : "/app/quizzes",
    cta: quizDaSemanaFeito ? "See results" : "Start quiz",
  })

  const bannerAtivo = banners[Math.min(bannerIndex, banners.length - 1)]

  // Gira sozinho a cada poucos segundos, mas respeita "reduzir movimento" e
  // reinicia a contagem sempre que `bannerIndex` muda — inclusive por clique
  // manual — pra ninguém trocar o slide na mão e ver ele avançar de novo
  // logo em seguida.
  useEffect(() => {
    if (banners.length <= 1 || prefs.reduzirMovimento) return
    const id = setInterval(() => {
      setBannerIndex((i) => (i + 1) % banners.length)
    }, 6000)
    return () => clearInterval(id)
  }, [banners.length, prefs.reduzirMovimento, bannerIndex])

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
          <div
            className={`flex flex-col gap-3.5 rounded-3xl p-5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)] ${CARTAO_DESTAQUE_BORDA}`}
            style={{ background: CARTAO_DESTAQUE_LILAS }}
          >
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
            <div
              className={`flex flex-col gap-2.5 rounded-3xl p-[18px] shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)] ${CARTAO_DESTAQUE_BORDA}`}
              style={{ background: CARTAO_DESTAQUE_LILAS }}
            >
              <Link href={bannerAtivo.href} className="flex flex-col gap-2.5">
                <span
                  className="w-fit rounded-lg px-2.5 py-1 text-[13px] font-semibold"
                  style={{ background: "#A5FFDD", color: "#0F5C43" }}
                >
                  {bannerAtivo.tag}
                </span>
                {/* min-h + line-clamp reserve the same 2-line height whether the
                    rotating title is short ("Quiz done for this week") or long
                    (a blog headline) — without this the whole card resized on
                    every auto-advance, jumping the layout under it. */}
                <span className="line-clamp-2 min-h-[50px] max-w-[270px] text-lg leading-snug font-semibold text-ink">
                  {bannerAtivo.titulo}
                </span>
                <span className="text-base" style={{ color: "#3D4250" }}>
                  {bannerAtivo.sub}
                </span>
              </Link>
              <ControlesBanner banners={banners} bannerIndex={bannerIndex} aoEscolher={setBannerIndex} />
            </div>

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
                    {contar(streak, "day", "days")}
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

          {!caminho ? (
            <div
              className={`flex items-center justify-between gap-6 rounded-3xl p-8 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)] ${CARTAO_DESTAQUE_BORDA}`}
              style={{ background: CARTAO_DESTAQUE_LILAS }}
            >
              <div className="flex max-w-[520px] flex-col gap-2.5">
                <span className="text-[22px] leading-tight font-semibold text-ink">{copy.semCaminho.titulo}</span>
                <span className="text-base" style={{ color: "#3D4250" }}>
                  {copy.semCaminho.texto}
                </span>
              </div>
              <Link
                href="/app/career-quiz"
                className="flex h-[52px] shrink-0 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-semibold text-canvas"
              >
                {copy.semCaminho.acao}
                <Icone nome="seta-direita" className="size-5" />
              </Link>
            </div>
          ) : (
            <div
              className={`flex items-center justify-between gap-6 rounded-3xl p-8 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)] ${CARTAO_DESTAQUE_BORDA}`}
              style={{ background: CARTAO_DESTAQUE_LILAS }}
            >
              <div className="flex max-w-[520px] flex-col gap-2.5">
                <span
                  className="w-fit rounded-lg px-2.5 py-1 text-[13px] font-semibold"
                  style={{ background: "#A5FFDD", color: "#0F5C43" }}
                >
                  {bannerAtivo.tag}
                </span>
                {/* Same fixed-height reservation as the mobile title above —
                    keeps the card from resizing as it rotates between a short
                    and a long headline. */}
                <span className="line-clamp-2 min-h-[55px] text-[22px] leading-tight font-semibold text-ink">
                  {bannerAtivo.titulo}
                </span>
                <span className="text-base" style={{ color: "#3D4250" }}>
                  {bannerAtivo.sub}
                </span>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-3">
                <Link
                  href={bannerAtivo.href}
                  className="flex h-[52px] shrink-0 items-center rounded-full bg-ink px-[22px] text-[15px] font-semibold text-canvas"
                >
                  {bannerAtivo.cta}
                </Link>
                <ControlesBanner banners={banners} bannerIndex={bannerIndex} aoEscolher={setBannerIndex} />
              </div>
            </div>
          )}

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
                    className="size-[52px] shrink-0 rounded-full border border-hairline bg-white object-cover"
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

          <div className="flex flex-col gap-3 rounded-3xl bg-elevated p-5">
            <span className="text-lg leading-snug font-semibold text-ink">Notifications</span>
            {notificacoes.length === 0 ? (
              <p className="text-base text-muted">You&apos;re all caught up.</p>
            ) : (
              <>
                {notificacoes.slice(0, 3).map((n) => (
                  <Link
                    key={n.id}
                    href={n.href}
                    onClick={() => marcarNotificacaoLida(n.id)}
                    className="flex items-start gap-2.5"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-2 size-2.5 shrink-0 rounded-full ${n.lida ? "bg-transparent" : "bg-ink"}`}
                    />
                    <span className={`text-base leading-6 text-ink ${n.lida ? "font-normal" : "font-semibold"}`}>
                      {n.texto}
                    </span>
                  </Link>
                ))}
                <div className="flex h-11 items-center gap-2.5">
                  <button type="button" onClick={aoMarcarTodasNotifs} className="text-[15px] font-semibold text-ink">
                    Mark all as read
                  </button>
                  {notifsMarcadasAgora && (
                    <span role="status" className="flex items-center gap-1 text-[13px] font-semibold text-success">
                      <Icone nome="check" className="size-3.5" />
                      Done
                    </span>
                  )}
                </div>
              </>
            )}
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

type PropsControlesBanner = {
  banners: unknown[]
  bannerIndex: number
  aoEscolher: (indice: number) => void
}

/**
 * Setas + pontos pra trocar de destaque na mão. Os pontos eram o único jeito
 * de navegar e o alvo de toque era literalmente a largura da barrinha (6 a
 * 20px) — quase impossível de acertar num celular. Agora cada ponto mora
 * dentro de um botão de 24px, e as setas dão um alvo óbvio pra quem nem
 * reparou que dava pra arrastar o dedo pelos pontos.
 */
function ControlesBanner({ banners, bannerIndex, aoEscolher }: PropsControlesBanner) {
  if (banners.length <= 1) return null
  const total = banners.length

  return (
    <div className="flex items-center gap-0.5 pt-1">
      <button
        type="button"
        onClick={() => aoEscolher((bannerIndex - 1 + total) % total)}
        aria-label="Show previous highlight"
        className="flex size-7 shrink-0 items-center justify-center rounded-full hover:bg-black/5"
      >
        <Icone nome="seta-esquerda" className="size-4 text-ink" />
      </button>
      <div className="flex items-center">
        {banners.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => aoEscolher(i)}
            aria-label={`Show highlight ${i + 1}`}
            aria-current={i === bannerIndex}
            className="flex h-6 w-6 shrink-0 items-center justify-center"
          >
            <span
              className="h-1.5 rounded-full transition-[width]"
              style={{
                width: i === bannerIndex ? 20 : 6,
                background: i === bannerIndex ? "#000000" : "rgba(26,34,76,.35)",
              }}
            />
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => aoEscolher((bannerIndex + 1) % total)}
        aria-label="Show next highlight"
        className="flex size-7 shrink-0 items-center justify-center rounded-full hover:bg-black/5"
      >
        <Icone nome="seta-direita" className="size-4 text-ink" />
      </button>
    </div>
  )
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
      <div className="flex items-center justify-between">
        <span
          className="flex size-11 items-center justify-center rounded-xl"
          style={{ background: bloqueado ? "#F3F5FA" : tint }}
        >
          <Icone nome={icone} className="size-6" style={{ color: bloqueado ? "#4A4F5C" : "#000000" }} />
        </span>
        <Icone nome={bloqueado ? "cadeado" : "seta-direita"} className="size-5 text-ink" />
      </div>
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
