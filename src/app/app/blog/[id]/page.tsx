"use client"

import { useParams, notFound } from "next/navigation"
import Link from "next/link"
import { CabecalhoPagina } from "@/components/app/cabecalho-pagina"
import { Icone } from "@/components/app/icone"
import { Badge, Card, CardConteudo } from "@/components/ui"
import { sistema } from "@/content/site"
import { dataPorExtenso } from "@/lib/formato"
import { useDados } from "@/lib/store"

const copy = sistema.blog

export default function PaginaArtigo() {
  const { id } = useParams<{ id: string }>()
  const { dados } = useDados()
  const artigo = dados.articles.find((a) => a.id === id)

  if (!artigo) notFound()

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
        acoes={<Badge variante="destaque">{copy.categorias[artigo.category]}</Badge>}
      />

      <Card>
        <CardConteudo className="flex flex-col gap-4 py-7">
          <p className="text-[13px] text-muted">
            {artigo.author} · {dataPorExtenso(artigo.publishedAt.slice(0, 10))}
          </p>
          <p className="text-sm leading-relaxed whitespace-pre-line text-ink">{artigo.body}</p>
        </CardConteudo>
      </Card>
    </>
  )
}
