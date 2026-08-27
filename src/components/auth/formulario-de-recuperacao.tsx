"use client"

import Link from "next/link"
import { useEffect, useRef, useState, type FormEvent } from "react"
import { Icone } from "@/components/app/icone"
import { Logo } from "@/components/app/logo"
import { Button, Input } from "@/components/ui"
import { entrada } from "@/content/site"

const PARECE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const DURACAO_CONTAGEM = 30

/**
 * Reset de senha simulado: como o resto deste demo, nada é enviado de
 * verdade. O ponto é mostrar o fluxo (campo → envio → contagem → reenviar).
 */
export function FormularioDeRecuperacao() {
  const [email, setEmail] = useState("")
  const [erro, setErro] = useState("")
  const [enviando, setEnviando] = useState(false)
  const [enviado, setEnviado] = useState(false)
  const [restante, setRestante] = useState(0)
  const relogio = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    return () => {
      if (relogio.current) clearInterval(relogio.current)
    }
  }, [])

  function comecarContagem() {
    setRestante(DURACAO_CONTAGEM)
    if (relogio.current) clearInterval(relogio.current)
    relogio.current = setInterval(() => {
      setRestante((valor) => {
        if (valor <= 1) {
          if (relogio.current) clearInterval(relogio.current)
          return 0
        }
        return valor - 1
      })
    }, 1000)
  }

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()

    if (!PARECE_EMAIL.test(email.trim())) {
      setErro(entrada.recuperar.erroEmail)
      return
    }

    setEnviando(true)
    // Sem servidor por trás: o "envio" é só a transição de tela, na hora.
    setEnviando(false)
    setEnviado(true)
    comecarContagem()
  }

  function reenviar() {
    if (restante > 0) return
    comecarContagem()
  }

  const contagem = `0:${String(restante).padStart(2, "0")}`

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[440px] flex-col justify-center px-5 py-12 sm:px-8">
      <Logo className="realce-marca self-start" />

      <div className="superficie-elevada fio-luz mt-8 overflow-hidden rounded-ds-surface border border-hairline p-6 sm:p-8">
        {enviado ? (
          <div>
            <span className="superficie-elevada flex size-10 items-center justify-center rounded-ds text-primary">
              <Icone nome="email" className="size-[18px]" />
            </span>
            <h1 className="mt-4 font-display text-2xl text-ink sm:text-[28px] sm:leading-tight">
              {entrada.recuperar.enviado.titulo}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              {entrada.recuperar.enviado.texto}
            </p>

            <Button
              type="button"
              variante="secundaria"
              tamanho="lg"
              larguraTotal
              disabled={restante > 0}
              onClick={reenviar}
              className="mt-7"
            >
              {restante > 0 ? `${entrada.recuperar.contagemPrefixo}${contagem}` : entrada.recuperar.reenviar}
            </Button>
          </div>
        ) : (
          <div>
            <h1 className="font-display text-2xl text-ink sm:text-[28px] sm:leading-tight">
              {entrada.recuperar.titulo}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">{entrada.recuperar.subtitulo}</p>

            <form onSubmit={enviar} noValidate className="mt-7 flex flex-col gap-4">
              <Input
                rotulo={entrada.recuperar.rotuloEmail}
                placeholder={entrada.recuperar.placeholderEmail}
                erro={erro || undefined}
                value={email}
                onChange={(evento) => {
                  setEmail(evento.target.value)
                  if (erro) setErro("")
                }}
                autoComplete="email"
              />

              <Button type="submit" tamanho="lg" larguraTotal carregando={enviando} className="mt-2">
                {enviando ? entrada.recuperar.enviando : entrada.recuperar.enviar}
              </Button>
            </form>
          </div>
        )}

        <Link
          href="/login"
          className="mt-6 inline-flex items-center gap-1.5 text-[13px] text-muted transition-colors duration-150 hover:text-ink"
        >
          <Icone nome="seta-esquerda" className="size-4" />
          {entrada.recuperar.voltar}
        </Link>
      </div>
    </div>
  )
}
