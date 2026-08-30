"use client"

import { Icone } from "@/components/app/icone"
import { useSite } from "@/content/site"
import { BotaoLink } from "./botao-link"
import { MockupProduto } from "./mockup-produto"

/**
 * Dobra 1. Promessa, dois caminhos (entrar ou entender), nesta ordem.
 *
 * Sem prova social: este app é interno, feito para o time, não vendido a
 * clientes de fora. Nem contagem de usuários nem avatar de cliente aparecem
 * aqui, pela mesma regra que tira preço e plano da página.
 */

export function Heroi() {
  const { landing } = useSite()
  const { hero } = landing

  return (
    /*
      `-mt-16 pt-16` sobe a dobra os 64px do cabeçalho e devolve o mesmo tanto
      por dentro. O espaçamento visível não muda; o que muda é que a grade, a
      aura e o brilho passam POR BAIXO da barra em vez de começarem embaixo
      dela. Sem isso fica um degrau de tom na altura do cabeçalho, que no topo
      da página é transparente.
    */
    <section className="relative -mt-16 overflow-hidden pt-16">
      {/*
        A luz da marca, em duas camadas: a `.aura-secao` é a larga e rasa, a bola
        embaixo dela é o foco logo acima do título. Uma só ou tinge a dobra
        inteira, ou apaga antes de chegar na headline.

        Elas vivem dentro de um container mascarado, e não soltas na seção, por
        um motivo de contraste: a `.aura-secao` acende no TOPO do elemento em que
        mora, e o topo desta dobra agora é o cabeçalho. Com a luz ali, o link do
        menu (que é `muted`, e `muted` é derivado para 4.5:1 EM CIMA DO CANVAS)
        cai para 4.16:1 no Notion e 4.42:1 no Airbnb. A máscara segura a luz até
        o fim da barra e a acende ao longo de 128px, sem emenda visível.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 4rem, #000 12rem)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 4rem, #000 12rem)",
        }}
      >
        <div className="aura-secao size-full">
          <div className="absolute -top-80 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
        </div>
      </div>

      <div className="relative mx-auto max-w-[1200px] px-4 pt-14 pb-14 sm:px-6 sm:pt-20 lg:px-8 lg:pt-28 lg:pb-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          {/* Mesmo vidro fosco do cabeçalho (`bg-canvas/55` + `backdrop-blur-md`
              em `barra-superior.tsx`) em vez do lilás sólido: aqui, sobre o
              gradiente da dobra, o `border-hairline` é o que separa a pílula
              do fundo — o relevo da versão antiga dependia da cor cheia. */}
          <p className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-canvas/55 px-4 py-1.5 text-xs font-medium text-ink backdrop-blur-md sm:text-[13px]">
            {hero.eyebrow}
          </p>

          <h1 className="text-ink mt-6 text-[2rem] leading-[1.08] text-balance sm:text-5xl lg:text-[3.5rem]">
            {hero.titulo}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-muted sm:text-lg">
            {hero.subtitulo}
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-center">
            <BotaoLink
              href="/login"
              tamanho="lg"
              brilho="marca"
              comChip
              iconeDireita={
                <Icone
                  nome="seta-direita"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              }
            >
              {hero.ctaPrimario}
            </BotaoLink>

            <BotaoLink href="#como-funciona" variante="secundaria" tamanho="lg">
              {hero.ctaSecundario}
            </BotaoLink>
          </div>

        </div>

        <div className="mt-14 sm:mt-16 lg:mt-20">
          <MockupProduto />
        </div>
      </div>
    </section>
  )
}
