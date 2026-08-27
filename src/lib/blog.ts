import type { ArticleCategory } from "./types"

/**
 * Cor da etiqueta de categoria no Blog, nas MESMAS tintas de roxo e verde que
 * já aparecem em Home e Wallet (`#E0AFFF`, `#A5FFDD`) e no selo de vagas do
 * Events (`#A5FFDD` com texto `#0F5C43`). A etiqueta cinza do `Badge` padrão
 * lia como sem-graça ao lado do resto do app, que é bem colorido.
 *
 * "path" fica roxo (a mesma cor do cartão de destaque em Home); "interview" e
 * "story" ficam verde (a mesma cor do selo "vagas disponíveis" em Events),
 * o que também equilibra as quatro matérias do seed em duas roxas e duas
 * verdes.
 */
const CORES: Record<ArticleCategory, { background: string; color: string }> = {
  path: { background: "#E0AFFF", color: "#581C87" },
  interview: { background: "#A5FFDD", color: "#0F5C43" },
  story: { background: "#A5FFDD", color: "#0F5C43" },
}

export function corCategoria(categoria: ArticleCategory) {
  return CORES[categoria]
}
