"use client"

import { useState } from "react"
import { Icone } from "@/components/app/icone"
import { Button, FolhaInferior, Input } from "@/components/ui"
import { useSite } from "@/content/site"

type Pacote = { quantidade: number; preco: string }

type Props = {
  pacote: Pacote | null
  /** Saldo já reativo: no instante em que a tela de sucesso aparece, a compra
   *  já foi aplicada em `aoConfirmar`, então isto já É o saldo depois dela —
   *  não soma de novo. */
  saldoAtual: number
  aoFechar: () => void
  aoConfirmar: (pacote: Pacote) => void
}

/**
 * A mesma folha-de-baixo do painel de idioma/acessibilidade, só que com um
 * formulário de cartão falso dentro: sem isso, "Add credits" creditava a
 * conta na hora do clique, sem nenhuma parada no meio que parecesse
 * pagamento de verdade — mesmo sendo, como o resto do demo, só simulado.
 *
 * Depois de "pagar" tem uma segunda tela, de sucesso, em vez de fechar
 * direto: sem ela a compra some sem nenhuma confirmação de que funcionou.
 */
export function PainelPagamento({ pacote, saldoAtual, aoFechar, aoConfirmar }: Props) {
  const { sistema } = useSite()
  const copy = sistema.carteira.pagamento
  const [numero, setNumero] = useState("")
  const [validade, setValidade] = useState("")
  const [cvc, setCvc] = useState("")
  const [nome, setNome] = useState("")
  const [pagando, setPagando] = useState(false)
  const [pago, setPago] = useState(false)

  function fechar() {
    setNumero("")
    setValidade("")
    setCvc("")
    setNome("")
    setPagando(false)
    setPago(false)
    aoFechar()
  }

  function pagar() {
    if (!pacote) return
    setPagando(true)
    // Sem chamada de verdade: é o mesmo "simulado, credita na hora" de
    // sempre, só que agora depois de uma tela que parece pagamento.
    window.setTimeout(() => {
      aoConfirmar(pacote)
      setPagando(false)
      setPago(true)
    }, 600)
  }

  return (
    <FolhaInferior aberto={pacote !== null} aoFechar={fechar} titulo={copy.titulo} alturaMaximaPct={88} espacoPx={16}>
      {pacote && pago && (
        <div className="flex flex-col items-center gap-3 py-2 text-center">
          <span
            className="flex size-[84px] items-center justify-center rounded-full shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]"
            style={{ background: "var(--ds-mint)" }}
          >
            <Icone nome="check-circulo" className="size-10" style={{ color: "#0F5C43" }} />
          </span>
          <span className="text-[22px] leading-[30px] font-semibold text-ink">{copy.concluido}</span>
          <span className="text-base leading-6 text-muted">
            {copy.resumo.replace("{n}", String(pacote.quantidade)).replace("{saldo}", String(saldoAtual))}
          </span>
          <Button onClick={fechar} className="mt-2 h-12 w-full">
            {copy.concluir}
          </Button>
        </div>
      )}
      {pacote && !pago && (
        <>
          <div className="flex items-center justify-between rounded-2xl border border-hairline bg-elevated px-4 py-3.5">
            <span className="text-base font-semibold text-ink">{pacote.quantidade} credits</span>
            <span className="text-base font-semibold text-ink">{pacote.preco}</span>
          </div>

          <div className="flex flex-col gap-3">
            <Input
              rotulo={copy.nomeCartao}
              placeholder="Marina Alvarenga"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              autoComplete="off"
            />
            <Input
              rotulo={copy.numeroCartao}
              placeholder="4242 4242 4242 4242"
              value={numero}
              onChange={(e) => setNumero(e.target.value)}
              inputMode="numeric"
              autoComplete="off"
            />
            <div className="flex gap-3">
              <Input
                rotulo={copy.validade}
                placeholder="MM/YY"
                value={validade}
                onChange={(e) => setValidade(e.target.value)}
                inputMode="numeric"
                autoComplete="off"
                classeCampo="flex-1"
              />
              <Input
                rotulo={copy.cvc}
                placeholder="123"
                value={cvc}
                onChange={(e) => setCvc(e.target.value)}
                inputMode="numeric"
                autoComplete="off"
                classeCampo="flex-1"
              />
            </div>
          </div>

          <p className="text-[12.5px] leading-relaxed text-muted">{copy.aviso}</p>

          <Button onClick={pagar} disabled={pagando} className="h-12 w-full">
            {pagando ? copy.processando : copy.pagar.replace("{preco}", pacote.preco)}
          </Button>
        </>
      )}
    </FolhaInferior>
  )
}
