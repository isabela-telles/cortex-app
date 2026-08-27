"use client"

import Image from "next/image"
import Link from "next/link"
import { CabecalhoPagina } from "@/components/app/cabecalho-pagina"
import { Icone } from "@/components/app/icone"
import { Card, CardConteudo, EstadoVazio } from "@/components/ui"
import { sistema } from "@/content/site"
import { corCategoria } from "@/lib/blog"
import { dataCurta } from "@/lib/formato"
import { useDados } from "@/lib/store"

const copy = sistema.blog

export default function PaginaBlog() {
  const { dados } = useDados()

  return (
    <>
      <CabecalhoPagina titulo={copy.titulo} descricao={copy.descricao} />

      {dados.articles.length === 0 ? (
        <Card>
          <EstadoVazio icone={<Icone nome="newspaper" />} titulo={sistema.vazio.titulo} />
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2" style={{ gridAutoRows: "1fr" }}>
          {dados.articles.map((artigo) => (
            <Link key={artigo.id} href={`/app/blog/${artigo.id}`} className="flex">
              <Card interativo className="flex w-full flex-col overflow-hidden">
                <div className="flex h-[200px] shrink-0 items-center justify-center bg-elevated">
                  <Image
                    src={artigo.imageUrl}
                    alt=""
                    width={400}
                    height={200}
                    className="h-full w-full object-contain"
                  />
                </div>
                <CardConteudo className="flex flex-1 flex-col gap-2 py-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-full px-2.5 py-1 text-xs font-medium"
                      style={corCategoria(artigo.category)}
                    >
                      {copy.categorias[artigo.category]}
                    </span>
                    <span className="text-[12px] text-muted">{dataCurta(artigo.publishedAt.slice(0, 10))}</span>
                  </div>
                  <h2 className="font-display text-base text-ink">{artigo.title}</h2>
                  <p className="text-sm leading-relaxed text-muted">{artigo.excerpt}</p>
                </CardConteudo>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </>
  )
}
