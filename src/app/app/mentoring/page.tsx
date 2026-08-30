"use client"

import Image from "next/image"
import Link from "next/link"
import { CabecalhoPagina } from "@/components/app/cabecalho-pagina"
import { Icone } from "@/components/app/icone"
import { useSite } from "@/content/site"
import { totalCredits } from "@/lib/progress"
import { useDados } from "@/lib/store"

export default function PaginaMentoring() {
  const { dados } = useDados()
  const { sistema } = useSite()
  const copy = sistema.mentoring
  const creditos = totalCredits(dados)

  return (
    <>
      <CabecalhoPagina
        titulo={copy.titulo}
        descricao={copy.descricao}
        acoes={
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]"
            style={{ background: "var(--ds-mint)", color: "#0F5C43" }}
          >
            <Icone nome="dinheiro" className="size-3.5" />
            {copy.creditos.replace("{n}", String(creditos))}
          </span>
        }
      />

      <div className="flex flex-col gap-3">
        {dados.mentors.map((mentor) => (
          <Link
            key={mentor.id}
            href={`/app/mentoring/${mentor.id}`}
            className="flex items-center gap-3 rounded-3xl bg-surface p-3.5 shadow-[0_1px_2px_rgba(16,24,40,.04),0_10px_26px_rgba(16,24,40,.07)]"
          >
            <Image
              src={mentor.avatarUrl}
              alt=""
              width={56}
              height={56}
              className="size-14 shrink-0 rounded-full border border-hairline bg-white object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="text-[18px] leading-[26px] font-semibold text-ink">{mentor.name}</p>
              <p className="text-base text-muted">{mentor.role}</p>
              <div className="mt-0.5 flex items-center gap-1.5">
                <Icone nome="estrela" className="size-[18px] text-ink" />
                <span className="text-[13px] font-semibold text-muted">{mentor.rating}</span>
              </div>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-0.5">
              <span className="text-base font-bold text-ink">{mentor.price}</span>
              <span className="text-[13px] font-medium text-muted">
                {sistema.casca.creditosLinha.replace("{n}", String(mentor.credits))}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}
