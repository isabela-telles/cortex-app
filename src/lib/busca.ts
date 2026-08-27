import type { Data } from "./types"

export type ResultadoBusca = {
  id: string
  titulo: string
  subtitulo: string
  href: string
  tipo: "Topic" | "Mentor" | "Article"
}

const LIMITE = 6

/**
 * Busca simples por substring, sem diferenciar maiúscula/minúscula, nas três
 * coleções que o placeholder da caixa de busca promete: tópicos, mentores e
 * artigos. Devolve no máximo seis resultados, misturados na mesma ordem das
 * coleções — não é ranqueada, é "case-insensitive includes" mesmo, do jeito
 * mais simples que ainda cumpre a promessa do campo.
 */
export function buscarGlobal(dados: Data, consulta: string): ResultadoBusca[] {
  const termo = consulta.trim().toLowerCase()
  if (!termo) return []

  const resultados: ResultadoBusca[] = []

  for (const topico of dados.topics) {
    if (resultados.length >= LIMITE) break
    if (topico.title.toLowerCase().includes(termo) || topico.summary.toLowerCase().includes(termo)) {
      resultados.push({
        id: `topic-${topico.id}`,
        titulo: topico.title,
        subtitulo: topico.summary,
        href: `/app/learn/${topico.id}`,
        tipo: "Topic",
      })
    }
  }

  for (const mentor of dados.mentors) {
    if (resultados.length >= LIMITE) break
    if (mentor.name.toLowerCase().includes(termo) || mentor.role.toLowerCase().includes(termo)) {
      resultados.push({
        id: `mentor-${mentor.id}`,
        titulo: mentor.name,
        subtitulo: mentor.role,
        href: "/app/mentoring",
        tipo: "Mentor",
      })
    }
  }

  for (const artigo of dados.articles) {
    if (resultados.length >= LIMITE) break
    if (artigo.title.toLowerCase().includes(termo) || artigo.excerpt.toLowerCase().includes(termo)) {
      resultados.push({
        id: `article-${artigo.id}`,
        titulo: artigo.title,
        subtitulo: artigo.excerpt,
        href: `/app/blog/${artigo.id}`,
        tipo: "Article",
      })
    }
  }

  return resultados.slice(0, LIMITE)
}
