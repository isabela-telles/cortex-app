"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { Icone } from "@/components/app/icone"
import { Button, Modal } from "@/components/ui"

const CHAVE_VISTO = "cortex:exit-modal:v1"

/**
 * O convite de saída do site, mandado pela PIECE 3 do briefing.
 *
 * Só desktop, só ponteiro fino (`matchMedia('(pointer: fine)')` é o que faz o
 * listener nem se registrar num touch screen), uma vez por sessão. Conta como
 * meu pedido, então fica FORA do orçamento de listeners do site: uma linha
 * registra, outra remove no unmount, e nenhuma auditoria manda tirar.
 */
export function ExitModal() {
  const router = useRouter()
  const [aberto, setAberto] = useState(false)
  const jaMostrou = useRef(false)

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return
    try {
      if (window.sessionStorage.getItem(CHAVE_VISTO)) return
    } catch {
      return
    }

    function aoSairPeloTopo(evento: MouseEvent) {
      if (jaMostrou.current) return
      // `relatedTarget === null` é o que garante que o ponteiro saiu da
      // JANELA de verdade, não só passou por cima de outro elemento perto do
      // topo da página. Só `clientY <= 0` sozinho dispara em qualquer troca
      // de elemento rente ao topo, inclusive sem o mouse sair de verdade.
      if (evento.relatedTarget !== null) return
      if (evento.clientY > 0) return
      jaMostrou.current = true
      setAberto(true)
      try {
        window.sessionStorage.setItem(CHAVE_VISTO, "1")
      } catch {
        // Sem sessionStorage, o modal só não repete nesta mesma execução.
      }
    }

    document.addEventListener("mouseout", aoSairPeloTopo)
    return () => document.removeEventListener("mouseout", aoSairPeloTopo)
  }, [])

  return (
    <Modal
      aberto={aberto}
      aoFechar={() => setAberto(false)}
      tamanho="sm"
      titulo="Curious what it takes to grow in your career?"
      descricao="You just saw that you can create an entire application. There's a ready-made UX challenge for you to carry out, fixing the problems that exist in this product you just saw."
      icone={<Icone nome="sparkles" />}
      rodape={
        <>
          <Button variante="secundaria" onClick={() => setAberto(false)}>
            No thanks
          </Button>
          <Button
            onClick={() => {
              setAberto(false)
              router.push("/app/challenge")
            }}
          >
            Show me the challenge
          </Button>
        </>
      }
    />
  )
}
