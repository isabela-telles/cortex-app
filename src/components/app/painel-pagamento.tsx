"use client"

import { useState } from "react"
import { Button, FolhaInferior, Input } from "@/components/ui"

type Pacote = { quantidade: number; preco: string }

type Props = {
  pacote: Pacote | null
  aoFechar: () => void
  aoConfirmar: (pacote: Pacote) => void
}

/**
 * A mesma folha-de-baixo do painel de idioma/acessibilidade, só que com um
 * formulário de cartão falso dentro: sem isso, "Add credits" creditava a
 * conta na hora do clique, sem nenhuma parada no meio que parecesse
 * pagamento de verdade — mesmo sendo, como o resto do demo, só simulado.
 */
export function PainelPagamento({ pacote, aoFechar, aoConfirmar }: Props) {
  const [numero, setNumero] = useState("")
  const [validade, setValidade] = useState("")
  const [cvc, setCvc] = useState("")
  const [nome, setNome] = useState("")
  const [pagando, setPagando] = useState(false)

  function fechar() {
    setNumero("")
    setValidade("")
    setCvc("")
    setNome("")
    setPagando(false)
    aoFechar()
  }

  function pagar() {
    if (!pacote) return
    setPagando(true)
    // Sem chamada de verdade: é o mesmo "simulado, credita na hora" de
    // sempre, só que agora depois de uma tela que parece pagamento.
    window.setTimeout(() => {
      aoConfirmar(pacote)
      fechar()
    }, 600)
  }

  return (
    <FolhaInferior aberto={pacote !== null} aoFechar={fechar} titulo="Payment" alturaMaximaPct={88} espacoPx={16}>
      {pacote && (
        <>
          <div className="flex items-center justify-between rounded-2xl border border-hairline bg-elevated px-4 py-3.5">
            <span className="text-base font-semibold text-ink">{pacote.quantidade} credits</span>
            <span className="text-base font-semibold text-ink">{pacote.preco}</span>
          </div>

          <div className="flex flex-col gap-3">
            <Input
              rotulo="Name on card"
              placeholder="Marina Alvarenga"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              autoComplete="off"
            />
            <Input
              rotulo="Card number"
              placeholder="4242 4242 4242 4242"
              value={numero}
              onChange={(e) => setNumero(e.target.value)}
              inputMode="numeric"
              autoComplete="off"
            />
            <div className="flex gap-3">
              <Input
                rotulo="Expiry"
                placeholder="MM/YY"
                value={validade}
                onChange={(e) => setValidade(e.target.value)}
                inputMode="numeric"
                autoComplete="off"
                classeCampo="flex-1"
              />
              <Input
                rotulo="CVC"
                placeholder="123"
                value={cvc}
                onChange={(e) => setCvc(e.target.value)}
                inputMode="numeric"
                autoComplete="off"
                classeCampo="flex-1"
              />
            </div>
          </div>

          <p className="text-[12.5px] leading-relaxed text-muted">
            Simulated like the rest of this demo: no card is charged, and nothing you type here is
            saved or sent anywhere.
          </p>

          <Button onClick={pagar} disabled={pagando} className="h-12 w-full">
            {pagando ? "Processing…" : `Pay ${pacote.preco}`}
          </Button>
        </>
      )}
    </FolhaInferior>
  )
}
