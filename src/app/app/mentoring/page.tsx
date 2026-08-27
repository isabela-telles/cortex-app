"use client"

import Image from "next/image"
import { CabecalhoPagina } from "@/components/app/cabecalho-pagina"
import { Icone } from "@/components/app/icone"
import { RequestForm } from "@/components/app/mentoring/request-form"
import { Card, CardConteudo } from "@/components/ui"
import { sistema } from "@/content/site"
import { totalCredits } from "@/lib/progress"
import { useDados } from "@/lib/store"

const copy = sistema.mentoring

export default function PaginaMentoring() {
  const { dados } = useDados()
  const creditos = totalCredits(dados)

  return (
    <>
      <CabecalhoPagina
        titulo={copy.titulo}
        descricao={copy.descricao}
        acoes={
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium"
            style={{ background: "#A5FFDD", color: "#0F5C43" }}
          >
            <Icone nome="dinheiro" className="size-3.5" />
            {copy.creditos.replace("{n}", String(creditos))}
          </span>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-4">
          {dados.mentors.map((mentor) => (
            <Card key={mentor.id}>
              <CardConteudo className="flex items-start gap-4 py-5">
                <Image
                  src={mentor.avatarUrl}
                  alt=""
                  width={56}
                  height={56}
                  className="size-14 shrink-0 rounded-full border border-hairline object-cover"
                />
                <div className="min-w-0">
                  <p className="font-display text-base text-ink">{mentor.name}</p>
                  <p className="text-[13px] text-primary">{mentor.role}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{mentor.bio}</p>
                  <p className="mt-2 text-[12px] text-muted">
                    {copy.focoEm}:{" "}
                    {mentor.focusPathIds
                      .map((id) => dados.careerPaths.find((c) => c.id === id)?.name)
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                </div>
              </CardConteudo>
            </Card>
          ))}
        </div>

        <RequestForm />
      </div>
    </>
  )
}
