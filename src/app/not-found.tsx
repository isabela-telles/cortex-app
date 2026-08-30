"use client"

import { Icone } from "@/components/app/icone"
import { Logo } from "@/components/app/logo"
import { BotaoLink } from "@/components/marketing/botao-link"
import { useSite } from "@/content/site"

/**
 * Qualquer endereço que não bate com nenhuma rota cai aqui, em vez da página
 * de erro padrão do Next (fundo preto, sem nada da marca).
 */
export default function NaoEncontrada() {
  const { naoEncontrada } = useSite()
  return (
    <div className="malha-cortex flex min-h-dvh flex-col items-center justify-center gap-10 px-6 py-14">
      <Logo className="[&_img]:size-8 [&_span]:text-xl" />

      <div className="superficie-elevada flex w-full max-w-md flex-col items-center gap-4 rounded-3xl border border-hairline px-8 py-12 text-center shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]">
        <span
          aria-hidden="true"
          className="superficie flex size-12 items-center justify-center rounded-full border border-hairline text-muted"
        >
          <Icone nome="busca-vazia" className="size-5" />
        </span>

        <div className="flex flex-col gap-1.5">
          <h1 className="text-xl text-ink">{naoEncontrada.titulo}</h1>
          <p className="text-sm leading-relaxed text-balance text-muted">{naoEncontrada.texto}</p>
        </div>

        <BotaoLink href="/" tamanho="lg" className="mt-2 rounded-full">
          {naoEncontrada.acao}
        </BotaoLink>
      </div>
    </div>
  )
}
