import type { Metadata } from "next"
import { CabecalhoPagina } from "@/components/app/cabecalho-pagina"
import { Icone } from "@/components/app/icone"
import { Card, CardConteudo } from "@/components/ui"
import { marca, sistema } from "@/content/site"

export const metadata: Metadata = {
  title: `${sistema.challenge.titulo} · ${marca.nome}`,
}

const LINKS = {
  acelerador: "https://guiadeinstalacao.vercel.app/acelerador",
  uxUnicornio: "https://www.designengineer.com.br/matriculas",
  mba: "https://leandrorezende.unifast.com.br/mba-em-inovacao-orientada-a-ia-e-ux-vc/",
  desafio:
    "https://guiadeinstalacao.vercel.app/desafio/QjOxvOMjsWsNFvteZecFAsgHLpoGFFsYXTSuiIsLeJf7rmOnWCSjjyOdu1uCgrQIbiWYWe-1atu9e6vGwFPYwQ",
  workshop: "https://www.designengineer.com.br/primeiroapp",
  linkedin: "https://www.linkedin.com/in/lbrezende/",
}

export default function PaginaChallenge() {
  return (
    <>
      <CabecalhoPagina
        titulo={sistema.challenge.titulo}
        descricao="This application was built with AI from a prompt using the Design Engineer method."
      />

      <p className="mb-8 text-sm leading-relaxed text-muted">
        Want your own? Get it for free at{" "}
        <a
          href={LINKS.acelerador}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-ink underline decoration-primary underline-offset-4 hover:decoration-2"
        >
          guiadeinstalacao.vercel.app/acelerador
        </a>
        . It's free, and it comes with an app and a challenge.
      </p>

      {/* O tour de boas-vindas aponta pra este bloco. Ver src/content/tour.ts. */}
      <div data-tour="challenge-content" className="flex flex-col gap-8">
        <Card>
          <CardConteudo className="flex flex-col gap-5 py-7">
            <h2 className="font-display text-lg text-ink">Section 1: what to refine in this app</h2>
            <p className="text-sm leading-relaxed text-muted">
              Every product born fast is born raw. Refining is the real work of a product person, and
              this is a refinement guide to bring this app closer to a real product, ready for use. Here's
              where to start, as a professional observation, never as a gotcha.
            </p>

            <div>
              <h3 className="text-sm font-medium text-ink">The point to refine, as it stands in the app today</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Every empty list shows only &ldquo;Nothing here yet.&rdquo; in light gray, without explaining what
                happened or pointing to the next action, and the same sentence serves both the first visit
                and a search with no results. Nothing about this blocks the task, it just leaves the person
                without a clue.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-ink">The path to the solution</h3>
              <ul className="mt-2 flex flex-col gap-1.5 text-sm leading-relaxed text-muted">
                <li>Distinguish three cases: never had anything, search with no results, and loading error</li>
                <li>In each one, say what happened and offer the next action</li>
                <li>On first access, show an example of what will appear there</li>
                <li>On a search with no results, offer to clear the filter and suggest terms</li>
                <li>Use a loading skeleton instead of a blank screen</li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-medium text-ink">How to test</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Call 5 people similar to whoever would actually use this, ask them to do the main task
                without helping, and observe: their reaction upon finding an empty screen (do they think it&apos;s
                broken?), whether they understand they need to create the first item, and whether they
                confuse &ldquo;empty list&rdquo; with &ldquo;no search results.&rdquo;
              </p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-ink">The number that proves it</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                The metric is Engagement (how much the person actually uses it: how often they come back
                and how much they do once they&apos;re inside). How to measure: percentage who create the first
                item from the empty state. The target: from 20% to 55%, measuring with 5 people before and
                another 5 after. The &ldquo;before&rdquo; is measured with the refinement point still in place, and the
                &ldquo;after&rdquo; with the refinement done. The two numbers together with screenshots of both
                versions are the case study.
              </p>
            </div>

            <div className="rounded-ds-surface border border-warning/40 bg-warning/10 p-4">
              <p className="flex items-start gap-2 text-[13px] leading-relaxed text-ink">
                <Icone nome="alerta" className="mt-0.5 size-4 shrink-0 text-warning" />
                <span>
                  <strong className="font-medium">The trap to avoid:</strong> adding a pretty illustration and
                  the text &ldquo;Nothing here.&rdquo; It looks nice and remains useless, because it doesn&apos;t say what
                  to do.
                </span>
              </p>
            </div>
          </CardConteudo>
        </Card>

        <Card>
          <CardConteudo className="flex flex-col gap-4 py-7">
            <h2 className="font-display text-lg text-ink">Section 2: what this has to do with career</h2>
            <p className="text-sm leading-relaxed text-muted">
              What separates someone who draws screens from someone who builds product is solving the
              right problem, understanding the user&apos;s journey, and improving a real metric. A before-and-after
              measured with real people is worth more in a portfolio than any pretty screen. It&apos;s exactly this
              cycle, find the problem, fix it, measure, tell the story, that&apos;s taught in the Design Engineer
              programs: the{" "}
              <a
                href={LINKS.uxUnicornio}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-primary underline-offset-4 hover:decoration-2"
              >
                UX Unicórnio
              </a>{" "}
              and the{" "}
              <a
                href={LINKS.mba}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-primary underline-offset-4 hover:decoration-2"
              >
                Postgrad/MBA in AI and UX-Driven Innovation
              </a>
              .
            </p>
          </CardConteudo>
        </Card>

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={LINKS.desafio}
              target="_blank"
              rel="noopener noreferrer"
              className="preenchimento-acao inline-flex h-12 items-center gap-2 rounded-ds px-5 text-sm font-medium text-primary-ink transition-[filter] duration-150 hover:brightness-[1.08]"
            >
              See my design challenge
              <Icone nome="link-externo" className="size-4" />
            </a>
            <a
              href={LINKS.workshop}
              target="_blank"
              rel="noopener noreferrer"
              className="superficie inline-flex h-12 items-center gap-2 rounded-ds border border-hairline px-5 text-sm font-medium text-ink transition-colors hover:bg-elevated"
            >
              Secure my spot in the workshop
              <Icone nome="link-externo" className="size-4" />
            </a>
          </div>
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] text-muted underline decoration-hairline underline-offset-4 hover:text-ink"
          >
            Want to talk? Let&apos;s talk on LinkedIn
          </a>
        </div>
      </div>
    </>
  )
}
