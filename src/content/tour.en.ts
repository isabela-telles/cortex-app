/**
 * O texto do tour de boas-vindas.
 *
 * Ele roda uma vez, na primeira visita, e ATRAVESSA PÁGINAS: começa no site,
 * continua dentro do app e termina lá. A última parada é de propósito: ela
 * conta que o tour inteiro é código do projeto e pode ser mudado ou removido a
 * pedido, porque quem abriu este app tem que sair sabendo que manda nele.
 *
 * `pagina` é o endereço onde a parada acontece, e ele vale também pras telas de
 * dentro dele: "/app" acontece em "/app/clientes" também. Vazio significa "onde
 * a pessoa estiver". As paradas seguem a ordem desta lista, então elas são
 * também o roteiro da jornada: site, depois app.
 *
 * `alvo` é um seletor de CSS. Parada sem alvo aparece no centro da tela. Se o
 * alvo não existir na página (você renomeou a tela, tirou o menu), a parada é
 * PULADA em vez de quebrar o tour: veja `tour.tsx`.
 */

export const tour = {
  /** Nome dos controles do próprio tour. */
  proximo: "Next",
  anterior: "Back",
  fechar: "Close",
  concluir: "Got it, let's explore",
  progresso: "{atual} of {total}",

  /** Botão que existe na tela de configurações pra rodar o tour de novo. */
  rever: {
    titulo: "Revisit the welcome tour",
    texto: "Runs that walkthrough again, the one that showed up the first time you signed in.",
    acao: "Watch it again",
  },

  paradas: [
    {
      pagina: "/",
      alvo: "[data-tour='entrar']",
      titulo: "This is your page",
      texto: "This is your page. Want to see the system from the inside? Click sign in.",
    },
    {
      pagina: "/app",
      alvo: "[data-tour='challenge-menu-item']",
      titulo: "This is your system",
      texto:
        "This is your system. Clicking here opens a design challenge I prepared for you to refine this app.",
    },
    {
      pagina: "/app/challenge",
      alvo: "[data-tour='challenge-content']",
      titulo: "This is your challenge",
      texto:
        "This is your challenge. Now you can ask your assistant for anything, the same way you created the whole app, and ask for the improvements to practice.",
    },
    {
      pagina: "/app/challenge",
      alvo: "[data-tour='challenge-content']",
      titulo: "The next step",
      texto:
        "The next step is to ask your assistant to update your public link, so the improvement shows up for whoever opens it.",
    },
    {
      pagina: "/app/challenge",
      alvo: null,
      titulo: "One more thing",
      texto: "You can even ask it to remove this onboarding, and your system stays cleaner.",
    },
  ],
}
