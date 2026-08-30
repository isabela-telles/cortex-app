"use client"

/**
 * Career Path Quiz is mandatory on every sign-in, whether or not the
 * person has taken it before: `entrar()` clears this flag, and the Home
 * guard (`app/app/page.tsx`) redirects to `/app/career-quiz` until it's
 * set. sessionStorage, not localStorage: scoped to this tab's visit,
 * and cleared again on the next sign-in by `entrar()` itself (not just
 * on tab close), so signing out and back in in the same tab still
 * re-triggers the quiz.
 */
const CHAVE = "cortex:career-quiz:concluido-nesta-sessao"

export function marcarCareerQuizConcluido() {
  try {
    window.sessionStorage.setItem(CHAVE, "1")
  } catch {
    // No place to remember it: worst case, Home offers the quiz again.
  }
}

export function careerQuizFoiConcluidoNestaSessao(): boolean {
  try {
    return window.sessionStorage.getItem(CHAVE) === "1"
  } catch {
    return false
  }
}

export function limparCareerQuizConcluido() {
  try {
    window.sessionStorage.removeItem(CHAVE)
  } catch {
    // Ignore.
  }
}
