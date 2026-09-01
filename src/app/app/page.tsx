"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Icone } from "@/components/app/icone"
import { useSite } from "@/content/site"
import { usePreferenciasDeAcessibilidade } from "@/lib/acessibilidade"
import { CARTAO_DESTAQUE_BG, CARTAO_DESTAQUE_BORDA } from "@/lib/career-path-color"
import { careerQuizFoiConcluidoNestaSessao } from "@/lib/career-quiz-gate"
import { contar, paraISO, somarDias } from "@/lib/formato"
import { proximaSessao, resumoPorExtenso, SESSION_LENGTH } from "@/lib/mentoring"
import { marcarNotificacaoLida, useNotificacoes } from "@/lib/notificacoes"
import { dayStreak, latestCareerResult, learnedTopicIds, totalCredits, weeklyQuizDoneThisWeek } from "@/lib/progress"
import { useDados, useSessao } from "@/lib/store"
import type { EventItem } from "@/lib/types"

export default function PaginaInicial() {
  const router = useRouter()
  const { sistema } = useSite()
  const copy = sistema.home
  const painel = copy.painel
  const { dados } = useDados()
  const sessao = useSessao()
  const { notificacoes, marcarTodasComoLidas } = useNotificacoes(dados, sistema.notificacoes)
  // Lida = some da lista, não só perde o negrito (ver PainelNotificacoes,
  // que faz o mesmo pro painel mobile).
  const notificacoesVisiveis = notificacoes.filter((n) => !n.lida)
  const { prefs } = usePreferenciasDeAcessibilidade()
  const [agora] = useState(() => new Date())
  const [bannerIndex, setBannerIndex] = useState(0)

  const resultado = latestCareerResult(dados)
  const caminho = resultado ? dados.careerPaths.find((c) => c.id === resultado.chosenPathId) : null

  // Login > Career quiz > perguntas > opções de carreira > dashboard: o quiz
  // é obrigatório a cada entrada, então quem ainda não concluiu ele nesta
  // sessão é mandado pra lá assim que a Home tenta montar, independente de
  // qualquer resultado antigo que já esteja guardado.
  useEffect(() => {
    if (!careerQuizFoiConcluidoNestaSessao()) {
      router.replace("/app/career-quiz")
    }
  }, [router])

  const primeiroNome = sessao?.nome.trim().split(/\s+/)[0] ?? ""
  const saudacao = saudacaoPara(agora.getHours(), copy.saudacao)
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
      tag: painel.banners.registrado,
      titulo: proximoEventoRegistrado.title,
      sub: new Intl.DateTimeFormat("en-US", { weekday: "long", hour: "numeric", minute: "2-digit" }).format(
        new Date(proximoEventoRegistrado.startsAt)
      ),
      href: `/app/events/${proximoEventoRegistrado.id}`,
      cta: painel.banners.verEvento,
    })
  }

  if (artigoRecente) {
    const publicadoRecentemente = paraISO(new Date(artigoRecente.publishedAt)) >= seteDiasAtras
    const minutosLeitura = Math.max(1, Math.round(artigoRecente.body.split(/\s+/).length / 200))
    banners.push({
      tag: publicadoRecentemente ? painel.banners.novoEstaSemana : painel.banners.doBlog,
      titulo: artigoRecente.title,
      sub: painel.banners.minLeitura.replace("{n}", String(minutosLeitura)),
      href: `/app/blog/${artigoRecente.id}`,
      cta: painel.banners.lerArtigo,
    })
  }

  banners.push({
    tag: quizDaSemanaFeito ? painel.banners.quizFeitoTag : painel.banners.quizPendenteTag,
    titulo: quizDaSemanaFeito ? painel.banners.quizFeitoTitulo : painel.banners.quizPendenteTitulo,
    sub: quizDaSemanaFeito ? painel.banners.quizFeitoSub : painel.banners.quizPendenteSub,
    href: quizDaSemanaFeito ? "/app/progress" : "/app/quizzes",
    cta: quizDaSemanaFeito ? painel.banners.verResultados : painel.banners.comecarQuiz,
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
  const pathLine = caminho ? caminho.name : painel.semTrilhaLinha
  const progressLine =
    licoesEstaSemana > 0
      ? painel.progressoSemana.comLicoes
          .replace("{n}", String(licoesEstaSemana))
          .replace("{licoes}", licoesEstaSemana === 1 ? painel.progressoSemana.licaoSingular : painel.progressoSemana.licaoPlural)
      : painel.progressoSemana.semLicoes

  const tiles = caminho
    ? [
        {
          icone: "brain",
          tint: "var(--ds-lavender)",
          titulo: painel.ladrilhos.aprendizado,
          meta: painel.ladrilhos.aprendizadoMeta
            .replace("{aprendidos}", String(aprendidos.size))
            .replace("{total}", String(totalTopicos)),
          href: "/app/learn",
        },
        {
          icone: "quebra-cabeca",
          tint: "var(--ds-sky)",
          titulo: painel.ladrilhos.quizzes,
          meta: quizDaSemanaFeito ? painel.ladrilhos.quizzesMetaFeito : painel.ladrilhos.quizzesMetaPendente,
          href: "/app/quizzes",
        },
        {
          icone: "users",
          tint: "var(--ds-mint)",
          titulo: painel.ladrilhos.mentoria,
          meta: painel.ladrilhos.mentoriaMeta,
          href: "/app/mentoring",
        },
        {
          icone: "dinheiro",
          tint: "#EDE3FF",
          titulo: painel.ladrilhos.creditos,
          meta: painel.ladrilhos.creditosMeta.replace("{n}", String(creditos)),
          href: "/app/wallet",
        },
      ]
    : [
        {
          icone: "compass",
          tint: "var(--ds-lavender)",
          titulo: painel.ladrilhos.quizDeCarreira,
          meta: painel.ladrilhos.quizDeCarreiraMeta,
          href: "/app/career-quiz",
        },
        { icone: "brain", titulo: painel.ladrilhos.aprendizado, meta: painel.ladrilhos.bloqueadoMeta, bloqueado: true },
        { icone: "quebra-cabeca", titulo: painel.ladrilhos.quizzes, meta: painel.ladrilhos.bloqueadoMeta, bloqueado: true },
        { icone: "users", titulo: painel.ladrilhos.mentoria, meta: painel.ladrilhos.bloqueadoMeta, bloqueado: true },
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
            className={`flex flex-col gap-3.5 rounded-ds-card p-5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)] ${CARTAO_DESTAQUE_BORDA} ${CARTAO_DESTAQUE_BG}`}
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
              className={`flex flex-col gap-2.5 rounded-ds-card p-[18px] shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)] ${CARTAO_DESTAQUE_BORDA} ${CARTAO_DESTAQUE_BG}`}
            >
              <Link href={bannerAtivo.href} className="flex flex-col gap-2.5">
                <span
                  className="w-fit rounded-lg px-2.5 py-1 text-[13px] font-semibold"
                  style={{ background: "var(--ds-mint)", color: "#0F5C43" }}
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

            <div className="flex items-center gap-4 rounded-ds-card bg-surface p-4 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]">
              <AnelProgresso pct={donePct} tamanho={84} tamanhoInterno={70} />
              <div className="flex flex-1 flex-col gap-2">
                <span className="text-base text-ink">
                  {painel.progressoLinha
                    .replace("{aprendidos}", String(aprendidos.size))
                    .replace("{total}", String(totalTopicos))}
                </span>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <span className="flex items-center gap-1.5 text-[13px] font-semibold text-muted">
                    <Icone nome="brain" className="size-4" />
                    {painel.contagemDe.replace("{n}", String(aprendidos.size)).replace("{total}", String(totalTopicos))}
                  </span>
                  <span className="flex items-center gap-1.5 text-[13px] font-semibold text-muted">
                    <Icone nome="flame" className="size-4" />
                    {contar(streak, copy.streak.diaSingular, copy.streak.diaPlural)}
                  </span>
                  <span className="flex items-center gap-1.5 text-[13px] font-semibold text-muted">
                    <Icone nome="dinheiro" className="size-4" />
                    {sistema.casca.creditosLinha.replace("{n}", String(creditos))}
                  </span>
                </div>
              </div>
            </div>

            {proximoTopico && (
              <Link
                href={`/app/learn/${proximoTopico.id}`}
                className="flex flex-col gap-2.5 rounded-ds-card p-4"
                style={{ background: "#FDFDFF" }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[15px] font-semibold text-ink">{painel.continuarOnde}</span>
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
              className={`flex items-center justify-between gap-6 rounded-ds-card p-8 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)] ${CARTAO_DESTAQUE_BORDA} ${CARTAO_DESTAQUE_BG}`}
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
              className={`flex items-center justify-between gap-6 rounded-ds-card p-8 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)] ${CARTAO_DESTAQUE_BORDA} ${CARTAO_DESTAQUE_BG}`}
            >
              <div className="flex max-w-[520px] flex-col gap-2.5">
                <span
                  className="w-fit rounded-lg px-2.5 py-1 text-[13px] font-semibold"
                  style={{ background: "var(--ds-mint)", color: "#0F5C43" }}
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
            <div className="flex flex-1 items-center gap-[18px] rounded-ds-card bg-surface p-5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]">
              <AnelProgresso pct={donePct} tamanho={92} tamanhoInterno={78} />
              <div className="flex flex-1 flex-col gap-2.5">
                <span className="text-lg leading-snug font-semibold whitespace-nowrap text-ink">
                  {painel.progressoLinhaLonga
                    .replace("{aprendidos}", String(aprendidos.size))
                    .replace("{total}", String(totalTopicos))}
                </span>
                <div className="flex gap-[18px]">
                  <span className="flex items-center gap-1.5 text-[13px] font-semibold whitespace-nowrap text-muted">
                    <Icone nome="flame" className="size-5" />
                    {painel.diaStreak.replace("{n}", String(streak))}
                  </span>
                  <span className="flex items-center gap-1.5 text-[13px] font-semibold whitespace-nowrap text-muted">
                    <Icone nome="dinheiro" className="size-5" />
                    {sistema.casca.creditosLinha.replace("{n}", String(creditos))}
                  </span>
                </div>
              </div>
            </div>

            {proximoTopico ? (
              <Link
                href={`/app/learn/${proximoTopico.id}`}
                className="flex w-80 shrink-0 flex-col gap-2.5 rounded-ds-card p-5"
                style={{ background: "#FDFDFF" }}
              >
                <span className="text-[15px] font-semibold text-ink">{painel.continuarOnde}</span>
                <span className="text-base text-muted">{proximoTopico.title}</span>
                <div className="h-2 overflow-hidden rounded-full bg-[color:var(--ds-hairline)]">
                  <div className="h-2 rounded-full bg-ink" style={{ width: `${lessonPct}%` }} />
                </div>
              </Link>
            ) : (
              <div
                className="flex w-80 shrink-0 flex-col justify-center gap-1.5 rounded-ds-card p-5"
                style={{ background: "#FDFDFF" }}
              >
                <span className="text-[15px] font-semibold text-ink">{painel.tudoEmDia.titulo}</span>
                <span className="text-base text-muted">{painel.tudoEmDia.texto}</span>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-[22px] leading-snug font-semibold text-ink">{painel.recomendado}</span>
            <div className="flex gap-5">
              {tiles.map((t) => (
                <LadrilhoDesktop key={t.titulo} {...t} />
              ))}
            </div>
          </div>
        </div>

        <div className="flex w-80 shrink-0 flex-col gap-5">
          <div className="flex flex-col gap-3.5 rounded-ds-card bg-surface p-5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]">
            <span className="text-lg leading-snug font-semibold text-ink">{painel.proximaSessao.titulo}</span>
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
                  {painel.proximaSessao.entrar}
                </Link>
              </>
            ) : (
              <>
                <p className="text-base text-muted">{painel.proximaSessao.semSessoes}</p>
                <Link
                  href="/app/mentoring"
                  className="flex h-11 items-center justify-center rounded-xl bg-ink text-[15px] font-semibold text-canvas"
                >
                  {painel.proximaSessao.verMentores}
                </Link>
              </>
            )}
          </div>

          <div className="flex flex-col gap-3 rounded-ds-card bg-elevated p-5">
            <span className="text-lg leading-snug font-semibold text-ink">{painel.notificacoes.titulo}</span>
            {notificacoesVisiveis.length === 0 ? (
              <p className="text-base text-muted">{painel.notificacoes.semNotificacoes}</p>
            ) : (
              <>
                {notificacoesVisiveis.slice(0, 3).map((n) => (
                  <Link
                    key={n.id}
                    href={n.href}
                    onClick={() => marcarNotificacaoLida(n.id)}
                    className="flex items-start gap-2.5"
                  >
                    <span aria-hidden="true" className="mt-2 size-2.5 shrink-0 rounded-full bg-ink" />
                    <span className="text-base leading-6 font-semibold text-ink">{n.texto}</span>
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={marcarTodasComoLidas}
                  className="flex h-11 w-fit items-center text-[15px] font-semibold text-ink"
                >
                  {painel.notificacoes.marcarTodasLidas}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

function saudacaoPara(hora: number, saudacao: { manha: string; tarde: string; noite: string }) {
  if (hora < 12) return saudacao.manha
  if (hora < 18) return saudacao.tarde
  return saudacao.noite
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
  const { sistema } = useSite()
  const { banners: rotulos } = sistema.home.painel

  if (banners.length <= 1) return null
  const total = banners.length

  return (
    <div className="flex items-center gap-0.5 pt-1">
      <button
        type="button"
        onClick={() => aoEscolher((bannerIndex - 1 + total) % total)}
        aria-label={rotulos.anterior}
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
            aria-label={rotulos.mostrar.replace("{n}", String(i + 1))}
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
        aria-label={rotulos.proximo}
        className="flex size-7 shrink-0 items-center justify-center rounded-full hover:bg-black/5"
      >
        <Icone nome="seta-direita" className="size-4 text-ink" />
      </button>
    </div>
  )
}

function AnelProgresso({ pct, tamanho, tamanhoInterno }: { pct: number; tamanho: number; tamanhoInterno: number }) {
  const { sistema } = useSite()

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
        className="flex flex-col items-center justify-center gap-0.5 rounded-full bg-surface"
        style={{ width: tamanhoInterno, height: tamanhoInterno }}
      >
        <span className="text-[18px] leading-none font-bold text-ink">{pct}%</span>
        <span className="text-[11px] leading-none font-medium text-muted">{sistema.home.painel.anelRotulo}</span>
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
    <div className="flex min-h-[104px] flex-col gap-2 rounded-ds-card bg-surface p-3.5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]">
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
    <div className="flex flex-1 flex-col gap-2 rounded-ds-card bg-surface p-[18px] shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]">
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
