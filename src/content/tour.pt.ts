/**
 * Tradução em português (Brasil) de `tour.en.ts`. Mesma forma, mesmas
 * chaves — só o texto muda. Ver `tour.ts` para o seletor por idioma.
 */

export const tour = {
  proximo: "Próximo",
  anterior: "Voltar",
  fechar: "Fechar",
  concluir: "Entendi, vamos explorar",
  progresso: "{atual} de {total}",

  rever: {
    titulo: "Rever o tour de boas-vindas",
    texto: "Roda de novo aquele passo a passo que apareceu na primeira vez que você entrou.",
    acao: "Ver de novo",
  },

  paradas: [
    {
      pagina: "/",
      alvo: "[data-tour='entrar']",
      titulo: "Esta é a sua página",
      texto: "Esta é a sua página. Quer ver o sistema por dentro? Clique em entrar.",
    },
    {
      pagina: "/app",
      alvo: "[data-tour='challenge-menu-item']",
      titulo: "Este é o seu sistema",
      texto:
        "Este é o seu sistema. Clicar aqui abre um desafio de design que preparei para você aprimorar este app.",
    },
    {
      pagina: "/app/challenge",
      alvo: "[data-tour='challenge-content']",
      titulo: "Este é o seu desafio",
      texto:
        "Este é o seu desafio. Agora você pode pedir qualquer coisa ao seu assistente, do mesmo jeito que criou o app inteiro, e pedir as melhorias para praticar.",
    },
    {
      pagina: "/app/challenge",
      alvo: "[data-tour='challenge-content']",
      titulo: "O próximo passo",
      texto:
        "O próximo passo é pedir ao seu assistente para atualizar seu link público, para que a melhoria apareça para quem abrir.",
    },
    {
      pagina: "/app/challenge",
      alvo: null,
      titulo: "Mais uma coisa",
      texto: "Você pode até pedir para remover este onboarding, e seu sistema fica mais limpo.",
    },
  ],
}
