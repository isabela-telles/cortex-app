"use client"

import { useSite } from "@/content/site"

/**
 * Dobra 3. Um `<ol>` de verdade, porque a ordem dos passos é conteúdo, não decoração,
 * e quem usa leitor de tela precisa ouvir que são três em sequência.
 *
 * O fio que liga os passos nasce colado na pílula e morre no transparente antes
 * de chegar na próxima: ele mostra a sequência sem virar uma grade. É um por
 * item, vertical no celular (a lista empilha) e horizontal no desktop (a lista
 * vira três colunas). O último passo não recebe fio, senão apontaria para o nada.
 *
 * São dois elementos e não um com classes responsivas porque o gradiente muda de
 * direção junto com o eixo, e direção de gradiente não cabe numa classe.
 */
/**
 * As mesmas tintas roxo/verde de `Beneficios`, mais o azul da própria malha de
 * fundo (`--ds-sky` em `.malha-cortex`) para o terceiro passo — sem
 * o azul, o passo 3 repetia o roxo do passo 1 e as duas pílulas ficavam iguais.
 */
const TINTAS = ["var(--ds-lavender)", "var(--ds-mint)", "var(--ds-sky)"]

export function ComoFunciona() {
  const { landing } = useSite()
  const { comoFunciona } = landing

  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-titulo"
      className="scroll-mt-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <h2
            id="como-funciona-titulo"
            className="text-2xl leading-tight text-balance text-ink sm:text-3xl lg:text-4xl"
          >
            {comoFunciona.titulo}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
            {comoFunciona.subtitulo}
          </p>
        </div>

        <ol className="mt-10 grid gap-8 md:mt-14 md:grid-cols-3">
          {comoFunciona.passos.map((passo, indice) => {
            const ultimo = indice === comoFunciona.passos.length - 1

            return (
              <li key={passo.numero} className="relative flex gap-4 md:flex-col md:gap-5">
                {!ultimo && (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute top-10 -bottom-8 left-[27px] w-px md:hidden"
                      style={{
                        backgroundImage:
                          "linear-gradient(to bottom, #000000, transparent)",
                      }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-4 left-16 -right-8 hidden h-px md:block"
                      style={{
                        backgroundImage:
                          "linear-gradient(to right, #000000, transparent)",
                      }}
                    />
                  </>
                )}

                {/* A pílula tem largura fixa (`w-14`) porque os três números têm
                    o mesmo desenho em `tabular-nums`: assim o fio sabe onde a
                    peça termina sem depender do texto. O `self-start` é
                    obrigatório: no celular o item é uma linha flex, e sem ele a
                    pílula estica até a altura do parágrafo ao lado. Cada passo
                    ganha uma das três tintas de `TINTAS`, com o número em
                    preto: o mesmo par bg-clara/texto-preto que os discos de
                    ícone de Home usam, então lê bem nas três cores. */}
                <span
                  className="grid w-14 shrink-0 place-items-center self-start rounded-full border py-1.5 font-display text-[13px] font-semibold tabular-nums"
                  style={{
                    background: TINTAS[indice % TINTAS.length],
                    borderColor: "#000000",
                    color: "#000000",
                  }}
                >
                  {passo.numero}
                </span>

                <div className="min-w-0">
                  <h3 className="text-lg text-ink">{passo.titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{passo.texto}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
