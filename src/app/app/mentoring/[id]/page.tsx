"use client"

import { useParams, notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Icone } from "@/components/app/icone"
import { useSite } from "@/content/site"
import { useDados } from "@/lib/store"

export default function PaginaMentor() {
  const { id } = useParams<{ id: string }>()
  const { dados } = useDados()
  const { sistema } = useSite()
  const copy = sistema.mentoring

  const mentor = dados.mentors.find((m) => m.id === id)
  if (!mentor) notFound()

  return (
    <div className="mx-auto flex max-w-2xl flex-col">
      <Link
        href="/app/mentoring"
        className="-mx-2 mb-4 inline-flex w-fit items-center gap-1.5 rounded-ds px-2 py-2 text-[13px] text-muted transition-colors hover:text-ink pointer-coarse:min-h-11 lg:hidden"
      >
        <Icone nome="seta-esquerda" className="size-4" />
        {copy.titulo}
      </Link>

      <div className="flex flex-col gap-5 py-1">
        <div className="flex items-center gap-3.5">
          <Image
            src={mentor.avatarUrl}
            alt=""
            width={88}
            height={88}
            className="size-[88px] shrink-0 rounded-full border border-hairline bg-white object-cover"
          />
          <div className="flex flex-col gap-1">
            <h1 className="text-[22px] leading-[30px] font-semibold text-ink">{mentor.name}</h1>
            <span className="text-base text-muted">{mentor.role}</span>
            <div className="flex items-center gap-1.5">
              <Icone nome="estrela" className="size-5 text-ink" />
              <span className="text-[15px] font-semibold text-ink">{mentor.rating}</span>
            </div>
          </div>
        </div>

        <p className="text-[17px] leading-[26px] text-ink">{mentor.bio}</p>

        <div className="flex flex-col gap-2.5 rounded-3xl bg-elevated p-4">
          <span className="text-[15px] font-semibold text-ink">{copy.whatsIncludedTitulo}</span>
          <span className="text-base leading-6 text-muted">{copy.whatsIncluded}</span>
        </div>
      </div>

      <div className="sticky bottom-0 flex items-center gap-3 py-3 lg:static lg:pt-0">
        <div className="flex shrink-0 flex-col">
          <span className="text-[18px] leading-[26px] font-semibold text-ink">{mentor.price}</span>
          <span className="text-[13px] font-medium text-muted">
            {sistema.casca.creditosLinha.replace("{n}", String(mentor.credits))}
          </span>
        </div>
        <Link
          href={`/app/mentoring/${mentor.id}/schedule`}
          className="flex h-[52px] flex-1 items-center justify-center rounded-full bg-ink text-[15px] font-semibold text-canvas"
        >
          {copy.bookThisMentor}
        </Link>
      </div>
    </div>
  )
}
