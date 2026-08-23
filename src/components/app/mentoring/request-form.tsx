"use client"

import { useState } from "react"
import { z } from "zod"
import { Icone } from "@/components/app/icone"
import { Button, Card, CardCabecalho, CardConteudo, CardDescricao, CardTitulo, Input, Textarea } from "@/components/ui"
import { sistema } from "@/content/site"
import { useSessao } from "@/lib/store"

const copy = sistema.mentoring.formulario

const esquema = z.object({
  nome: z.string().trim().min(2, copy.erros.nome),
  email: z.string().trim().pipe(z.email(copy.erros.email)),
  mensagem: z.string().trim(),
})

type Erros = { nome?: string; email?: string }

export function RequestForm() {
  const sessao = useSessao()
  const [nome, setNome] = useState(sessao?.nome ?? "")
  const [email, setEmail] = useState(sessao?.email ?? "")
  const [mensagem, setMensagem] = useState("")
  const [erros, setErros] = useState<Erros>({})
  const [enviado, setEnviado] = useState(false)

  function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    const resultado = esquema.safeParse({ nome, email, mensagem })
    if (!resultado.success) {
      const novos: Erros = {}
      for (const problema of resultado.error.issues) {
        const campo = problema.path[0]
        if (campo === "nome" && !novos.nome) novos.nome = problema.message
        if (campo === "email" && !novos.email) novos.email = problema.message
      }
      setErros(novos)
      return
    }
    setErros({})
    setEnviado(true)
  }

  return (
    <Card>
      <CardCabecalho>
        <CardTitulo como="h2">{copy.titulo}</CardTitulo>
        <CardDescricao>{copy.descricao}</CardDescricao>
      </CardCabecalho>
      <CardConteudo>
        {enviado ? (
          <p role="status" className="flex items-center gap-2 text-sm text-success">
            <Icone nome="check" className="size-4" />
            {copy.enviado}
          </p>
        ) : (
          <form noValidate onSubmit={enviar} className="flex flex-col gap-4">
            <Input
              rotulo={copy.nome}
              obrigatorio
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              erro={erros.nome}
              autoComplete="name"
            />
            <Input
              rotulo={copy.email}
              type="email"
              obrigatorio
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              erro={erros.email}
              autoComplete="email"
            />
            <Textarea
              rotulo={copy.mensagem}
              placeholder={copy.placeholderMensagem}
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
            />
            <Button type="submit" iconeDireita={<Icone nome="seta-direita" />} className="self-start">
              {copy.enviar}
            </Button>
          </form>
        )}
      </CardConteudo>
    </Card>
  )
}
