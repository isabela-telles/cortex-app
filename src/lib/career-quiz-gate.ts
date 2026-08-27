"use client"

/**
 * Login > Career quiz (Begin / Maybe later) > perguntas > opções de carreira
 * > dashboard — igual ao protótipo. A pergunta que só o navegador sabe
 * responder é "essa pessoa já disse 'depois' nesta sessão?", porque sem essa
 * memória, sair do quiz sem terminar (Home ainda sem `chosenPathId`) faria a
 * própria Home mandar de volta pro quiz, e a pessoa nunca sairia de lá.
 *
 * `sessionStorage`, não `localStorage`: "depois" vale só pra esta aba desta
 * visita — abrir o app de novo amanhã oferece o quiz de novo, do jeito que o
 * protótipo oferece a cada entrada.
 */
const CHAVE = "cortex:career-quiz:adiado"

export function adiarCareerQuiz() {
  try {
    window.sessionStorage.setItem(CHAVE, "1")
  } catch {
    // Sem onde guardar: o pior caso é a Home oferecer o quiz de novo.
  }
}

export function careerQuizFoiAdiado(): boolean {
  try {
    return window.sessionStorage.getItem(CHAVE) === "1"
  } catch {
    return false
  }
}
