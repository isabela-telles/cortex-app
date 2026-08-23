import type { Metadata } from "next"
import Link from "next/link"
import { CabecalhoMarketing } from "@/components/marketing/cabecalho-marketing"
import { RodapeMarketing } from "@/components/marketing/rodape-marketing"
import { Icone } from "@/components/app/icone"
import { comoUsar, marca } from "@/content/site"

export const metadata: Metadata = {
  title: `${comoUsar.titulo} · ${marca.nome}`,
  description: comoUsar.subtitulo,
}

/**
 * PIECE 5, a única das cinco que nasce do zero, sem arquivo de exemplo no
 * scaffolding pra copiar. Escrita para mim, dona do app, e para quem eu
 * mostrar o projeto: o que já roda, o que falta ligar, e onde aprender.
 */
export default function PaginaComoUsar() {
  return (
    <div className="flex min-h-dvh flex-col">
      <CabecalhoMarketing />

      <main id="conteudo" tabIndex={-1} className="flex-1">
        <div className="mx-auto max-w-[860px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <h1 className="font-display text-3xl text-ink sm:text-4xl">{comoUsar.titulo}</h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">{comoUsar.subtitulo}</p>

          <section className="mt-14">
            <h2 className="font-display text-xl text-ink">{comoUsar.bloco1.titulo}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {comoUsar.bloco1.itens.map((item) => (
                <li key={item.titulo} className="superficie rounded-ds-surface border border-hairline p-4">
                  <p className="flex items-start gap-2 text-sm font-medium text-ink">
                    <Icone nome="check" className="mt-0.5 size-4 shrink-0 text-success" />
                    {item.titulo}
                  </p>
                  <p className="mt-1.5 pl-6 text-[13px] leading-relaxed text-muted">{item.texto}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-14">
            <h2 className="font-display text-xl text-ink">{comoUsar.bloco2.titulo}</h2>
            <div className="mt-5 flex flex-col gap-3">
              {comoUsar.bloco2.itens.map((item) => (
                <div key={item.titulo} className="superficie rounded-ds-surface border border-hairline p-4">
                  <p className="text-sm font-medium text-ink">{item.titulo}</p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{item.texto}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-14 rounded-ds-surface border border-primary/30 bg-primary/8 p-6 sm:p-8">
            <h2 className="font-display text-xl text-ink">{comoUsar.bloco3.titulo}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{comoUsar.bloco3.texto}</p>
            <a
              href={comoUsar.bloco3.link}
              target="_blank"
              rel="noopener noreferrer"
              className="preenchimento-acao mt-5 inline-flex h-11 items-center gap-2 rounded-ds px-4 text-sm font-medium text-primary-ink transition-[filter] duration-150 hover:brightness-[1.08]"
            >
              {comoUsar.bloco3.linkRotulo}
              <Icone nome="link-externo" className="size-4" />
            </a>
          </section>

          <section className="mt-14">
            <h2 className="font-display text-xl text-ink">{comoUsar.bloco4.titulo}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {comoUsar.bloco4.cartoes.map((cartao) => (
                <div key={cartao.titulo} className="superficie flex flex-col gap-3 rounded-ds-surface border border-hairline p-5">
                  <h3 className="font-display text-base text-ink">{cartao.titulo}</h3>
                  <p className="flex-1 text-sm leading-relaxed text-muted">{cartao.texto}</p>
                  <a
                    href={cartao.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink underline decoration-primary underline-offset-4 hover:decoration-2"
                  >
                    {cartao.linkRotulo}
                    <Icone nome="link-externo" className="size-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-14">
            <h2 className="font-display text-xl text-ink">{comoUsar.bloco5.titulo}</h2>
            <ol className="mt-5 flex flex-col gap-2.5">
              {comoUsar.bloco5.itens.map((item, indice) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink">
                  <span className="pilula w-7 shrink-0 justify-center self-start font-display text-[12px] font-semibold tabular-nums">
                    {indice + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </section>

          <div className="mt-14">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-ds text-[13px] text-muted transition-colors hover:text-ink pointer-coarse:min-h-11"
            >
              <Icone nome="seta-esquerda" className="size-4" />
              Back to the site
            </Link>
          </div>
        </div>
      </main>

      <RodapeMarketing />
    </div>
  )
}
