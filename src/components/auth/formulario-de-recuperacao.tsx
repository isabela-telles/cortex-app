"use client"

import Link from "next/link"
import { useEffect, useRef, useState, type FormEvent } from "react"
import { Icone } from "@/components/app/icone"
import { Logo } from "@/components/app/logo"
import { Button, Input } from "@/components/ui"
import { useSite } from "@/content/site"

const PARECE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const DURACAO_CONTAGEM = 30

/**
 * Reset de senha simulado: como o resto deste demo, nada é enviado de
 * verdade. O ponto é mostrar o fluxo (campo → envio → contagem → reenviar).
 */
export function FormularioDeRecuperacao() {
  const { entrada } = useSite()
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
  const emailMostrado = email.trim() || entrada.recuperar.placeholderEmail
  const textoEnviado = entrada.recuperar.enviado.texto.replace("{{email}}", emailMostrado)

  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <aside className="malha-cortex-painel hidden shrink-0 flex-col justify-between p-14 lg:flex lg:w-[42%] xl:px-20">
        <Logo className="[&_img]:size-[52px] [&_span]:text-[38px]" />

        <div className="flex max-w-[34ch] flex-col gap-5">
          <h1 className="text-[40px] leading-[1.3] font-semibold text-ink text-balance">
            {entrada.web.heroTitulo}
          </h1>
          <p className="text-[17px] leading-relaxed text-muted">{entrada.web.heroTexto}</p>
        </div>

        <span className="text-[13px] font-medium text-muted">{entrada.web.copyright}</span>
      </aside>

      <div className="malha-cortex-mobile flex flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center gap-1 px-2">
          <Link
            href="/login"
            aria-label={entrada.recuperar.voltar}
            className="flex size-11 shrink-0 items-center justify-center rounded-full text-ink hover:bg-elevated"
          >
            <Icone nome="seta-esquerda" className="size-5" />
          </Link>
          <span className="text-[18px] font-semibold text-ink">{entrada.recuperar.titulo}</span>
        </header>

        <main className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center gap-5 px-6 py-8 lg:max-w-[380px] lg:px-0">
          {enviado ? (
            <div className="flex flex-col items-center gap-5 text-center">
              <span className="flex size-24 items-center justify-center rounded-full bg-elevated">
                <Icone nome="check" className="size-9 text-ink" />
              </span>
              <h2 className="text-[28px] leading-tight font-semibold text-ink">
                {entrada.recuperar.enviado.titulo}
              </h2>
              <p className="text-[17px] leading-relaxed text-muted">{textoEnviado}</p>

              <button
                type="button"
                disabled={restante > 0}
                onClick={reenviar}
                className="flex h-[52px] w-full items-center justify-center gap-2 rounded-ds-surface bg-elevated text-[15px] font-semibold text-muted disabled:cursor-not-allowed"
              >
                <Icone nome="email" className="size-5" />
                {restante > 0 ? `${entrada.recuperar.contagemPrefixo}${contagem}` : entrada.recuperar.reenviar}
              </button>

              <Link href="/login" className="text-[16px] font-semibold text-ink hover:opacity-70">
                {entrada.recuperar.voltar}
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              <p className="text-[17px] leading-relaxed text-muted">{entrada.recuperar.subtitulo}</p>

              <form onSubmit={enviar} noValidate className="flex flex-col gap-4">
                <Input
                  rotulo={entrada.recuperar.rotuloEmail}
                  placeholder={entrada.recuperar.placeholderEmail}
                  erro={erro || undefined}
                  value={email}
                  onChange={(evento) => {
                    setEmail(evento.target.value)
                    if (erro) setErro("")
                  }}
                  type="email"
                  autoComplete="email"
                />

                <Button type="submit" tamanho="lg" larguraTotal carregando={enviando} className="rounded-full">
                  {enviando ? entrada.recuperar.enviando : entrada.recuperar.enviar}
                </Button>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
