"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { CabecalhoPagina } from "@/components/app/cabecalho-pagina"
import { Icone } from "@/components/app/icone"
import { Card, CardConteudo, EstadoVazio } from "@/components/ui"
import { useSite } from "@/content/site"
import { alternarArtigoSalvo, corCategoria, useArtigosSalvos } from "@/lib/blog"
import { dataCurta } from "@/lib/formato"
import { useDados } from "@/lib/store"
import type { ArticleCategory } from "@/lib/types"

const CATEGORIAS: ArticleCategory[] = ["path", "interview", "story"]

export default function PaginaBlog() {
  const { dados } = useDados()
  const salvos = useArtigosSalvos()
  const { sistema } = useSite()
  const copy = sistema.blog
  const [filtro, setFiltro] = useState<ArticleCategory | "all">("all")

  const artigos = filtro === "all" ? dados.articles : dados.articles.filter((a) => a.category === filtro)

  return (
    <>
      <CabecalhoPagina titulo={copy.titulo} descricao={copy.descricao} />

      {dados.articles.length === 0 ? (
        <Card>
          <EstadoVazio icone={<Icone nome="newspaper" />} titulo={sistema.vazio.titulo} />
        </Card>
      ) : (
        <>
          <div className="mb-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFiltro("all")}
              className={`flex h-11 items-center rounded-lg px-3.5 text-[15px] font-semibold ${
                filtro === "all" ? "bg-ink text-canvas" : "border border-hairline bg-white text-ink"
              }`}
            >
              {copy.filtroTodos}
            </button>
            {CATEGORIAS.map((categoria) => (
              <button
                key={categoria}
                type="button"
                onClick={() => setFiltro(categoria)}
                className={`flex h-11 items-center rounded-lg px-3.5 text-[15px] font-semibold ${
                  filtro === categoria ? "bg-ink text-canvas" : "border border-hairline bg-white text-ink"
                }`}
              >
                {copy.categorias[categoria]}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2" style={{ gridAutoRows: "1fr" }}>
            {artigos.map((artigo) => {
              const salvo = salvos.has(artigo.id)
              return (
                <Card key={artigo.id} className="flex w-full flex-col overflow-hidden">
                  <Link href={`/app/blog/${artigo.id}`} className="flex h-[200px] shrink-0 items-center justify-center bg-elevated">
                    <Image
                      src={artigo.imageUrl}
                      alt=""
                      width={400}
                      height={200}
                      className="h-full w-full object-contain"
                    />
                  </Link>
                  <CardConteudo className="flex flex-1 flex-col gap-2 py-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="rounded-full px-2.5 py-1 text-xs font-medium"
                          style={corCategoria(artigo.category)}
                        >
                          {copy.categorias[artigo.category]}
                        </span>
                        <span className="text-[12px] text-muted">{dataCurta(artigo.publishedAt.slice(0, 10))}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => alternarArtigoSalvo(artigo.id)}
                        aria-label={salvo ? copy.removerSalvo : copy.salvarArtigo}
                        aria-pressed={salvo}
                        className="text-ink"
                      >
                        <Icone nome={salvo ? "salvo" : "salvar"} className="size-[18px]" />
                      </button>
                    </div>
                    <Link href={`/app/blog/${artigo.id}`} className="flex flex-1 flex-col gap-2">
                      <h2 className="font-display text-base text-ink">{artigo.title}</h2>
                      <p className="text-sm leading-relaxed text-muted">{artigo.excerpt}</p>
                    </Link>
                  </CardConteudo>
                </Card>
              )
            })}
          </div>
        </>
      )}
    </>
  )
}
