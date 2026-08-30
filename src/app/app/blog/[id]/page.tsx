"use client"

import { useParams, notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { CabecalhoPagina } from "@/components/app/cabecalho-pagina"
import { Icone } from "@/components/app/icone"
import { Card, CardConteudo } from "@/components/ui"
import { useSite } from "@/content/site"
import { useLerEmVozAlta, usePreferenciasDeAcessibilidade } from "@/lib/acessibilidade"
import { alternarArtigoSalvo, corCategoria, useArtigosSalvos } from "@/lib/blog"
import { dataPorExtenso } from "@/lib/formato"
import { useDados } from "@/lib/store"

export default function PaginaArtigo() {
  const { id } = useParams<{ id: string }>()
  const { dados } = useDados()
  const salvos = useArtigosSalvos()
  const { sistema } = useSite()
  const copy = sistema.blog
  const { prefs } = usePreferenciasDeAcessibilidade()
  const { falando, alternar } = useLerEmVozAlta()
  const artigo = dados.articles.find((a) => a.id === id)

  if (!artigo) notFound()

  const salvo = salvos.has(artigo.id)

  return (
    <>
      <Link
        href="/app/blog"
        className="-mx-2 mb-4 inline-flex items-center gap-1.5 rounded-ds px-2 py-2 text-[13px] text-muted transition-colors hover:text-ink pointer-coarse:min-h-11"
      >
        <Icone nome="seta-esquerda" className="size-4" />
        {copy.detalhe.voltar}
      </Link>

      <CabecalhoPagina
        titulo={artigo.title}
        acoes={
          <div className="flex items-center gap-2">
            <span
              className="rounded-full px-2.5 py-1 text-xs font-medium shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]"
              style={corCategoria(artigo.category)}
            >
              {copy.categorias[artigo.category]}
            </span>
            <button
              type="button"
              onClick={() => alternarArtigoSalvo(artigo.id)}
              aria-label={salvo ? copy.removerSalvo : copy.salvarArtigo}
              aria-pressed={salvo}
              className="flex size-11 items-center justify-center rounded-full text-ink hover:bg-elevated"
            >
              <Icone nome={salvo ? "salvo" : "salvar"} className="size-5" />
            </button>
            {prefs.lerEmVozAlta && (
              <button
                type="button"
                onClick={() => alternar(`${artigo.title}. ${artigo.body}`)}
                aria-label={sistema.learn.detalhe.lerEmVozAlta}
                className="flex size-11 items-center justify-center rounded-full text-ink hover:bg-elevated"
              >
                <Icone nome="som" className="size-5" />
              </button>
            )}
          </div>
        }
      />

      <Card className="overflow-hidden">
        <div className="flex h-[240px] items-center justify-center bg-elevated">
          <Image
            src={artigo.imageUrl}
            alt=""
            width={600}
            height={240}
            className="h-full w-full object-contain"
          />
        </div>
        <CardConteudo className="flex flex-col gap-4 py-7">
          <div className="flex items-center gap-2.5">
            <span className="realce-interno grid size-8 shrink-0 place-items-center rounded-full bg-elevated text-ink">
              <Icone nome="brain" className="size-4" />
            </span>
            <p className="text-[13px] text-muted">
              {artigo.author} · {dataPorExtenso(artigo.publishedAt.slice(0, 10))}
            </p>
          </div>
          {falando && (
            <div className="flex items-center gap-2.5 rounded-xl bg-elevated px-3.5 py-3">
              <Icone nome="raio" className="size-5 shrink-0 text-ink" />
              <span className="text-base leading-6 text-ink">{sistema.acoes.lendoEmVozAlta}</span>
            </div>
          )}
          <p className="text-sm leading-relaxed whitespace-pre-line text-ink">{artigo.body}</p>

          {artigo.category === "story" && (
            <div className="mt-2 flex flex-col gap-2.5 rounded-2xl bg-elevated p-4">
              <span className="text-[15px] font-semibold text-ink">{copy.detalhe.ctaTitulo}</span>
              <span className="text-sm leading-relaxed text-muted">{copy.detalhe.ctaTexto}</span>
              <Link
                href="/app/learn"
                className="flex min-h-11 items-center justify-center rounded-xl bg-ink px-4 text-sm font-semibold text-canvas"
              >
                {copy.detalhe.ctaBotao}
              </Link>
            </div>
          )}
        </CardConteudo>
      </Card>
    </>
  )
}
