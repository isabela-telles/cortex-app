"use client"

import { useState } from "react"
import Link from "next/link"
import { Icone } from "@/components/app/icone"
import { PainelPagamento } from "@/components/app/painel-pagamento"
import { useSite } from "@/content/site"
import { CARTAO_DESTAQUE_BG, CARTAO_DESTAQUE_BORDA } from "@/lib/career-path-color"
import { formatarCarimbo } from "@/lib/formato"
import { totalCredits } from "@/lib/progress"
import { useDados } from "@/lib/store"

const PACOTES = [
  { quantidade: 250, preco: "$25" },
  { quantidade: 600, preco: "$55" },
  { quantidade: 1200, preco: "$99" },
]

export default function PaginaCreditos() {
  const { dados, buyCreditPack } = useDados()
  const { sistema } = useSite()
  const creditos = totalCredits(dados)
  const [pacoteEscolhido, setPacoteEscolhido] = useState<(typeof PACOTES)[number] | null>(null)

  const historico = [
    ...dados.quizAttempts.map((qa) => ({
      id: qa.id,
      titulo: dados.quizzes.find((q) => q.id === qa.quizId)?.title ?? sistema.carteira.quizPadrao,
      quando: qa.completedAt,
      delta: qa.creditsEarned,
      icone: "quebra-cabeca",
      tint: "var(--ds-sky)",
    })),
    ...dados.creditPurchases.map((cp) => ({
      id: cp.id,
      titulo: sistema.carteira.creditosComprados.replace("{n}", String(cp.amount)),
      quando: cp.purchasedAt,
      delta: cp.amount,
      icone: "dinheiro",
      tint: "#EDE3FF",
    })),
  ].sort((a, b) => new Date(b.quando).getTime() - new Date(a.quando).getTime())

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4">
      <Link href="/app" className="flex h-11 w-fit items-center gap-1.5 text-[15px] font-semibold text-ink lg:hidden">
        <Icone nome="seta-esquerda" className="size-5" />
        {sistema.nav.credits}
      </Link>
      <h1 className="hidden text-[28px] leading-9 font-semibold text-ink lg:block">{sistema.nav.credits}</h1>

      <div
        className={`flex flex-col gap-1.5 rounded-ds-card p-[22px] shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)] ${CARTAO_DESTAQUE_BORDA} ${CARTAO_DESTAQUE_BG}`}
      >
        <span className="text-[13px] font-semibold tracking-[0.06em] text-subtle uppercase">
          {sistema.carteira.saldoRotulo}
        </span>
        <span className="text-[34px] leading-tight font-bold text-ink">
          {sistema.casca.creditosLinha.replace("{n}", String(creditos))}
        </span>
        <span className="text-base" style={{ color: "#3D4250" }}>
          {sistema.casca.creditosTexto}
        </span>
      </div>

      <div className="flex gap-2">
        {PACOTES.map((p) => (
          <button
            key={p.quantidade}
            type="button"
            onClick={() => setPacoteEscolhido(p)}
            className="flex flex-1 flex-col items-center gap-1 rounded-2xl bg-surface p-3.5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]"
          >
            <span className="text-lg font-bold text-ink">{p.quantidade}</span>
            <span className="text-[13px] font-medium text-muted">{p.preco}</span>
          </button>
        ))}
      </div>
      <p className="-mt-2 text-[12.5px] leading-relaxed text-muted">{sistema.carteira.avisoCompra}</p>

      <div className="flex flex-col gap-2">
        <span className="text-[15px] font-semibold tracking-[0.04em] text-muted uppercase">
          {sistema.carteira.historicoTitulo}
        </span>

        {historico.length === 0 ? (
          <p className="text-sm text-muted">{sistema.vazio.titulo}</p>
        ) : (
          historico.map((h) => (
            <div
              key={h.id}
              className="flex items-center gap-3 rounded-2xl bg-surface p-3.5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]"
            >
              <span
                className="flex size-9 shrink-0 items-center justify-center rounded-full"
                style={{ background: h.tint }}
              >
                <Icone nome={h.icone} className="size-5 text-ink" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-base font-semibold text-ink">{h.titulo}</p>
                <p className="text-[13px] font-medium text-muted">{formatarCarimbo(h.quando)}</p>
              </div>
              <span className="shrink-0 text-base font-bold text-ink">+{h.delta}</span>
            </div>
          ))
        )}
      </div>

      <PainelPagamento
        pacote={pacoteEscolhido}
        saldoAtual={creditos}
        aoFechar={() => setPacoteEscolhido(null)}
        aoConfirmar={(p) => buyCreditPack(p.quantidade, p.preco)}
      />
    </div>
  )
}
