"use client"

import { useState } from "react"
import Link from "next/link"
import { CabecalhoPagina } from "@/components/app/cabecalho-pagina"
import { Icone } from "@/components/app/icone"
import { Card, CardConteudo } from "@/components/ui"
import { sistema } from "@/content/site"
import { dataPorExtenso, paraISO } from "@/lib/formato"
import { dayStreak, latestCareerResult, learnedTopicIds, topicsNeedingReview, totalCredits, weeklyQuizDoneThisWeek } from "@/lib/progress"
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
  const topicosDoCaminho = caminho ? dados.topics.filter((t) => t.careerPathId === caminho.id) : []
  const proximoTopico = topicosDoCaminho.find((t) => !aprendidos.has(t.id)) ?? null

  const quizDaSemanaFeito = weeklyQuizDoneThisWeek(dados)
  const quizDaSemana = caminho
    ? dados.quizzes.find((q) => topicosDoCaminho.some((t) => t.id === q.topicId))
    : null

  const paraRevisar = topicsNeedingReview(dados)[0] ?? null

  return (
    <>
      <CabecalhoPagina
        titulo={
          primeiroNome
            ? copy.saudacao.comNome.replace("{saudacao}", saudacao).replace("{nome}", primeiroNome)
            : saudacao
        }
        descricao={dataPorExtenso(paraISO(agora))}
      />

      <div className="mb-6 flex flex-wrap items-center gap-3 sm:mb-8">
        <span className="pilula text-xs text-muted sm:text-[13px]">
          <Icone nome="flame" className="size-3.5 text-primary" />
          {streak} {copy.streak.rotulo}
        </span>
        <span className="pilula text-xs text-muted sm:text-[13px]">
          <Icone nome="dinheiro" className="size-3.5 text-primary" />
          {creditos} {copy.streak.credits}
        </span>
      </div>

      {!caminho ? (
        <Card>
          <CardConteudo className="flex flex-col items-start gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-lg text-ink">{copy.semCaminho.titulo}</h2>
              <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-muted">{copy.semCaminho.texto}</p>
            </div>
            <AcaoLink href="/app/career-quiz" texto={copy.semCaminho.acao} />
          </CardConteudo>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <AcaoCard
            icone="brain"
            titulo={copy.topicoDoDia.titulo}
            texto={
              proximoTopico ? proximoTopico.title : copy.topicoDoDia.tudoAprendido
            }
          >
            {proximoTopico ? (
              <AcaoLink href={`/app/learn/${proximoTopico.id}`} texto={copy.topicoDoDia.acao} />
            ) : (
              <AcaoLink href="/app/learn" texto={copy.topicoDoDia.verOutro} variante="secundaria" />
            )}
          </AcaoCard>

          <AcaoCard
            icone="check-square"
            titulo={copy.quizDaSemana.titulo}
            texto={quizDaSemanaFeito ? copy.quizDaSemana.feito : copy.quizDaSemana.pendente}
          >
            {!quizDaSemanaFeito && quizDaSemana ? (
              <AcaoLink href={`/app/quizzes/${quizDaSemana.id}?mode=weekly`} texto={copy.quizDaSemana.acao} />
            ) : (
              <AcaoLink href="/app/quizzes" texto={copy.quizDaSemana.verOutro} variante="secundaria" />
            )}
          </AcaoCard>

          <AcaoCard icone="trophy" titulo={copy.jogo.titulo} texto={copy.jogo.texto}>
            <AcaoLink href="/app/game" texto={copy.jogo.acao} />
          </AcaoCard>

          {paraRevisar ? (
            <AcaoCard icone="rotulo-revisar" titulo={copy.revisar.titulo} texto={paraRevisar.topic.title}>
              <AcaoLink href={`/app/learn/${paraRevisar.topic.id}`} texto={copy.revisar.acao} variante="secundaria" />
            </AcaoCard>
          ) : creditos > 0 ? (
            <AcaoCard icone="dinheiro" titulo={copy.mentoria.titulo} texto={copy.mentoria.texto}>
              <AcaoLink href="/app/mentoring" texto={copy.mentoria.acao} variante="secundaria" />
            </AcaoCard>
          ) : null}
        </div>
      )}
    </>
  )
}

function saudacaoPara(hora: number) {
  if (hora < 12) return copy.saudacao.manha
  if (hora < 18) return copy.saudacao.tarde
  return copy.saudacao.noite
}

function AcaoCard({
  icone,
  titulo,
  texto,
  children,
}: {
  icone: string
  titulo: string
  texto: string
  children: React.ReactNode
}) {
  return (
    <Card className="flex flex-col">
      <CardConteudo className="flex flex-1 flex-col gap-4">
        <span className="superficie-elevada flex size-10 shrink-0 items-center justify-center rounded-ds-fine border border-hairline text-primary">
          <Icone nome={icone === "rotulo-revisar" ? "alerta" : icone} className="size-[18px]" />
        </span>
        <div className="flex-1">
          <h2 className="font-display text-base text-ink">{titulo}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{texto}</p>
        </div>
        <div>{children}</div>
      </CardConteudo>
    </Card>
  )
}

function AcaoLink({
  href,
  texto,
  variante = "primaria",
}: {
  href: string
  texto: string
  variante?: "primaria" | "secundaria"
}) {
  const classes =
    variante === "primaria"
      ? "preenchimento-acao text-primary-ink hover:brightness-[1.08]"
      : "superficie border border-hairline text-ink hover:bg-elevated"

  return (
    <Link
      href={href}
      className={`inline-flex h-11 items-center gap-2 rounded-ds px-4 text-sm font-medium whitespace-nowrap transition-[filter,background-color] duration-150 active:translate-y-px pointer-coarse:min-h-11 ${classes}`}
    >
      {texto}
      <Icone nome="seta-direita" className="size-4" />
    </Link>
  )
}
