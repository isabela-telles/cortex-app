"use client"

import { useParams, notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { CabecalhoPagina } from "@/components/app/cabecalho-pagina"
import { Icone } from "@/components/app/icone"
import { Card, CardConteudo } from "@/components/ui"
import { sistema } from "@/content/site"
import { corCategoria } from "@/lib/blog"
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
        acoes={
          <span
            className="rounded-full px-2.5 py-1 text-xs font-medium"
            style={corCategoria(artigo.category)}
          >
            {copy.categorias[artigo.category]}
          </span>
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
          <p className="text-sm leading-relaxed whitespace-pre-line text-ink">{artigo.body}</p>
        </CardConteudo>
      </Card>
    </>
  )
}
