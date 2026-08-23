"use client"

import Link from "next/link"
import { CabecalhoPagina } from "@/components/app/cabecalho-pagina"
import { Icone } from "@/components/app/icone"
import { Badge, Card, CardConteudo, EstadoVazio } from "@/components/ui"
import { sistema } from "@/content/site"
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
        <div className="flex flex-col gap-3">
          {dados.articles.map((artigo) => (
            <Link key={artigo.id} href={`/app/blog/${artigo.id}`}>
              <Card interativo>
                <CardConteudo className="flex flex-col gap-2 py-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variante="destaque">{copy.categorias[artigo.category]}</Badge>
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
