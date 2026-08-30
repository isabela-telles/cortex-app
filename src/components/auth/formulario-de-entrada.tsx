"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCallback, useState, type FormEvent } from "react"
import { Icone } from "@/components/app/icone"
import { Logo } from "@/components/app/logo"
import { IconeGoogle } from "@/components/auth/icone-google"
import { ModalGoogle } from "@/components/auth/modal-google"
import { Button, Input } from "@/components/ui"
import { useSite } from "@/content/site"
import { entrar } from "@/lib/store"

/**
 * Frouxa de propósito: a intenção é pegar erro de digitação (`ana@`, `ana.com`),
 * não bancar o juiz de qual endereço existe.
 */
const PARECE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** "marina.alves" -> "Marina alves": só pra ter algo melhor que "Visitor" no topo do app. */
function nomeAPartirDoEmail(email: string) {
  const local = email.split("@")[0]?.replace(/[._-]+/g, " ").trim()
  if (!local) return undefined
  return local.charAt(0).toUpperCase() + local.slice(1)
}

export type FormularioDeEntradaProps = {
  /**
   * O login com Google está ligado NESTE ambiente: as duas chaves do Google e o
   * AUTH_SECRET estão no `.env.local`. Quem descobre isso é o servidor, em
   * `page.tsx`, porque as chaves não podem ser lidas daqui.
   */
  googleLigado: boolean
  /** Motivo (código bruto) de um login que não deu certo, vindo de `?google=` no endereço. */
  avisoCodigo?: string
}

export function FormularioDeEntrada({ googleLigado, avisoCodigo }: FormularioDeEntradaProps) {
  const router = useRouter()
  const { entrada } = useSite()
  // Motivo desconhecido no endereço não vira mensagem: o parâmetro vem da
  // barra do navegador, e qualquer pessoa pode escrever o que quiser nele.
  const avisos = entrada.google.avisos as Record<string, string | undefined>
  const aviso = avisoCodigo ? avisos[avisoCodigo] : undefined
  const [email, setEmail] = useState("")
  // A senha só existe pra completar a anatomia da tela: nunca é lida em
  // `seguirParaOApp` e não é guardada em lugar nenhum. O comprimento mínimo
  // abaixo é só para dar feedback de tela, não é checado em lugar nenhum.
  const [senha, setSenha] = useState("")
  const [senhaVisivel, setSenhaVisivel] = useState(false)
  const [erroEntrada, setErroEntrada] = useState(false)
  const [modalAberto, setModalAberto] = useState(false)
  const [entrando, setEntrando] = useState(false)
  const [indoParaOGoogle, setIndoParaOGoogle] = useState(false)

  const emailValido = PARECE_EMAIL.test(email.trim())

  const seguirParaOApp = useCallback(() => {
    setEntrando(true)
    const valor = email.trim()
    entrar(nomeAPartirDoEmail(valor), valor || undefined)
    // `replace` porque voltar depois de entrar cairia de novo nesta tela.
    router.replace("/app/career-quiz")
  }, [email, router])

  function aoEnviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()

    if (!emailValido || senha.length < 4) {
      setErroEntrada(true)
      return
    }

    seguirParaOApp()
  }

  return (
    <>
      <div className="flex min-h-dvh flex-col lg:flex-row">
        <aside className="malha-cortex-painel hidden shrink-0 flex-col justify-between p-14 lg:flex lg:w-[42%] xl:px-20">
          <Logo somenteSimbolo={false} className="[&_img]:size-[52px] [&_span]:text-[38px]" />

          <div className="flex max-w-[34ch] flex-col gap-5">
            <h1 className="text-[40px] leading-[1.3] font-semibold text-ink text-balance">
              {entrada.web.heroTitulo}
            </h1>
            <p className="text-[17px] leading-relaxed text-muted">{entrada.web.heroTexto}</p>
          </div>

          <span className="text-[13px] font-medium text-muted">{entrada.web.copyright}</span>
        </aside>

        <div className="malha-cortex-mobile flex flex-1 flex-col overflow-y-auto">
          <header className="flex h-16 shrink-0 items-center justify-between px-4 lg:hidden">
            <Logo />

            <Link
              href="/"
              className="-mx-2 inline-flex items-center gap-1.5 rounded-ds px-2 py-2 text-[13px] text-muted transition-colors duration-150 hover:text-ink pointer-coarse:min-h-11"
            >
              <Icone nome="seta-esquerda" className="size-4" />
              {entrada.voltar}
            </Link>
          </header>

          <main className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center gap-5 px-6 py-8 lg:max-w-[380px] lg:px-0">
            <div className="hidden flex-col gap-2 lg:flex">
              <h2 className="text-[32px] leading-tight font-semibold text-ink">{entrada.web.titulo}</h2>
              <p className="text-base text-muted">{entrada.web.subtitulo}</p>
            </div>
            <div className="flex flex-col gap-2 lg:hidden">
              <h1 className="text-[28px] leading-tight font-semibold text-ink">{entrada.titulo}</h1>
              <p className="text-base leading-relaxed text-muted">{entrada.subtitulo}</p>
            </div>

            {erroEntrada && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-ds bg-danger/10 px-3.5 py-3"
              >
                <Icone nome="alerta" className="mt-0.5 size-4 shrink-0 text-danger" />
                <span className="text-[15px] leading-snug text-danger">
                  {erroEntrada && senha.length > 0 && senha.length < 4
                    ? entrada.campos.password.erro
                    : entrada.erroEntrada}
                </span>
              </div>
            )}

            <form onSubmit={aoEnviar} noValidate className="flex flex-col gap-4">
              <Input
                rotulo={entrada.campos.email.rotulo}
                placeholder={entrada.campos.email.placeholder}
                erro={erroEntrada && !emailValido ? entrada.campos.email.erro : undefined}
                value={email}
                onChange={(evento) => {
                  setEmail(evento.target.value)
                  setErroEntrada(false)
                }}
                type="email"
                autoComplete="email"
                iconeDireita={
                  emailValido ? (
                    <Icone nome="check" className="size-4 text-success" />
                  ) : undefined
                }
              />

              <Input
                rotulo={entrada.campos.password.rotulo}
                placeholder={entrada.campos.password.placeholder}
                ajuda={entrada.campos.password.ajuda}
                erro={erroEntrada && senha.length < 4 ? entrada.campos.password.erro : undefined}
                value={senha}
                onChange={(evento) => {
                  setSenha(evento.target.value)
                  setErroEntrada(false)
                }}
                type={senhaVisivel ? "text" : "password"}
                autoComplete="current-password"
                iconeDireita={
                  // O `span` que envolve isto no `Input` é `pointer-events-none`
                  // de propósito (ícone decorativo); `pointer-events-auto` aqui
                  // reabre o clique só neste botão, sem mexer no componente
                  // compartilhado.
                  <button
                    type="button"
                    onClick={() => setSenhaVisivel((visivel) => !visivel)}
                    aria-label={senhaVisivel ? entrada.senha.ocultar : entrada.senha.mostrar}
                    className="pointer-events-auto -m-2 p-2 text-muted transition-colors duration-150 hover:text-ink"
                  >
                    <Icone nome={senhaVisivel ? "olho-fechado" : "olho"} className="size-4" />
                  </button>
                }
              />

              <Link
                href="/login/forgot"
                className="-mt-2 self-end text-[15px] font-semibold text-ink transition-opacity hover:opacity-70"
              >
                {entrada.esqueciSenha}
              </Link>

              <Button
                type="submit"
                tamanho="lg"
                larguraTotal
                carregando={entrando}
                className="mt-2 rounded-full"
              >
                {entrando ? entrada.entrando : entrada.entrarDireto}
              </Button>
            </form>

            <p className="text-[13px] leading-relaxed text-muted">{entrada.aviso}</p>

            <div className="flex items-center gap-4" aria-hidden="true">
              <span className="h-px flex-1 bg-hairline" />
              <span className="text-[15px] text-muted">
                <span className="lg:hidden">{entrada.separador}</span>
                <span className="hidden lg:inline">{entrada.separadorWeb}</span>
              </span>
              <span className="h-px flex-1 bg-hairline" />
            </div>

            <Button
              variante="secundaria"
              tamanho="lg"
              larguraTotal
              iconeEsquerda={<IconeGoogle />}
              carregando={indoParaOGoogle}
              className="rounded-full shadow-[0_1px_2px_rgba(16,24,40,.06),0_1px_3px_rgba(16,24,40,.1)]"
              onClick={() => {
                if (!googleLigado) {
                  setModalAberto(true)
                  return
                }
                setIndoParaOGoogle(true)
                window.location.href = "/api/auth/google"
              }}
            >
              <span className="lg:hidden">{entrada.google.botao}</span>
              <span className="hidden lg:inline">{entrada.google.botaoWeb}</span>
            </Button>

            {aviso && (
              <p
                role="alert"
                className="rounded-ds border border-hairline bg-elevated px-3 py-2.5 text-[12.5px] leading-relaxed text-ink"
              >
                {aviso}
              </p>
            )}
            {!googleLigado && (
              <p className="text-[12.5px] leading-relaxed text-muted">{entrada.google.ajuda}</p>
            )}

            <p className="flex items-center justify-center gap-1.5 text-[15px] text-muted">
              <span className="lg:hidden">{entrada.novoAqui}</span>
              <span className="hidden lg:inline">{entrada.web.naoTemConta}</span>
              <button
                type="button"
                onClick={seguirParaOApp}
                className="font-semibold text-ink hover:opacity-70"
              >
                {entrada.criarConta}
              </button>
            </p>
          </main>
        </div>
      </div>

      <ModalGoogle
        aberto={modalAberto}
        aoFechar={() => setModalAberto(false)}
        aoEntrarDireto={seguirParaOApp}
      />
    </>
  )
}
