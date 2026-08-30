"use client"

import { X } from "lucide-react"
import { useId, type ReactNode, type RefObject } from "react"
import { cn } from "@/lib/cn"
import { useSite } from "@/content/site"
import { Button } from "./button"
import { PortalDialogo, useDialogoAcessivel } from "./dialogo"

export type PropsFolhaInferior = {
  aberto: boolean
  aoFechar: () => void
  titulo: string
  children?: ReactNode
  /** Altura máxima da folha, em % da viewport — 88 para acessibilidade, 78 para notificações no protótipo. */
  alturaMaximaPct: number
  /** Espaço entre os blocos internos, em px — 16 ou 14 no protótipo. */
  espacoPx: number
  fecharNoOverlay?: boolean
  refFocoInicial?: RefObject<HTMLElement | null>
}

/**
 * A folha que sobe do rodapé, como no protótipo — não o painel lateral do
 * `Drawer`. Acessibilidade e notificações são as duas telas que usam este
 * padrão; o resto do app continua com `Drawer`.
 */
export function FolhaInferior({
  aberto,
  aoFechar,
  titulo,
  children,
  alturaMaximaPct,
  espacoPx,
  fecharNoOverlay = true,
  refFocoInicial,
}: PropsFolhaInferior) {
  const idBase = useId()
  const { sistema } = useSite()
  const { painelRef, ativo, visivel } = useDialogoAcessivel({
    aberto,
    aoFechar,
    focoInicial: refFocoInicial,
  })

  if (!ativo) return null

  return (
    <PortalDialogo>
      <div className="fixed inset-0 z-50 flex items-end justify-center">
        <div
          aria-hidden="true"
          onMouseDown={fecharNoOverlay ? aoFechar : undefined}
          className={cn(
            "absolute inset-0 bg-[rgba(23,24,28,.55)] transition-opacity duration-200",
            visivel ? "opacity-100" : "opacity-0"
          )}
        />

        <div
          ref={painelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${idBase}-titulo`}
          tabIndex={-1}
          style={{ maxHeight: `${alturaMaximaPct}%`, gap: espacoPx }}
          className={cn(
            "relative flex w-full flex-col overflow-y-auto rounded-t-[24px] bg-surface px-4 pt-5 pb-6 outline-none",
            "transition-transform duration-200 ease-out",
            visivel ? "translate-y-0" : "translate-y-full"
          )}
        >
          <div className="flex shrink-0 items-center justify-between">
            <h2 id={`${idBase}-titulo`} className="text-[22px] leading-[30px] font-semibold text-ink">
              {titulo}
            </h2>
            <Button
              variante="fantasma"
              tamanho="sm"
              aria-label={sistema.acoes.fechar}
              onClick={aoFechar}
              iconeEsquerda={<X />}
              className="size-11 shrink-0"
            />
          </div>

          {children}
        </div>
      </div>
    </PortalDialogo>
  )
}
