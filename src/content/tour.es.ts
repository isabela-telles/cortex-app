/**
 * Traducción al español (neutro / Latinoamérica) de `tour.en.ts`. Misma
 * forma, mismas claves — solo cambia el texto. Ver `tour.ts` para el
 * selector por idioma.
 */

export const tour = {
  proximo: "Siguiente",
  anterior: "Atrás",
  fechar: "Cerrar",
  concluir: "Entendido, vamos a explorar",
  progresso: "{atual} de {total}",

  rever: {
    titulo: "Repasar el tour de bienvenida",
    texto: "Vuelve a mostrar el recorrido que apareció la primera vez que iniciaste sesión.",
    acao: "Verlo de nuevo",
  },

  paradas: [
    {
      pagina: "/",
      alvo: "[data-tour='entrar']",
      titulo: "Esta es tu página",
      texto: "Esta es tu página. ¿Quieres ver el sistema por dentro? Haz clic en iniciar sesión.",
    },
    {
      pagina: "/app",
      alvo: "[data-tour='challenge-menu-item']",
      titulo: "Este es tu sistema",
      texto:
        "Este es tu sistema. Al hacer clic aquí se abre un desafío de diseño que preparé para que perfecciones esta app.",
    },
    {
      pagina: "/app/challenge",
      alvo: "[data-tour='challenge-content']",
      titulo: "Este es tu desafío",
      texto:
        "Este es tu desafío. Ahora puedes pedirle a tu asistente lo que quieras, de la misma forma en que creaste toda la app, y pedir las mejoras para practicar.",
    },
    {
      pagina: "/app/challenge",
      alvo: "[data-tour='challenge-content']",
      titulo: "El siguiente paso",
      texto:
        "El siguiente paso es pedirle a tu asistente que actualice tu enlace público, para que la mejora se vea reflejada para quien lo abra.",
    },
    {
      pagina: "/app/challenge",
      alvo: null,
      titulo: "Una cosa más",
      texto: "Incluso puedes pedirle que quite este onboarding, y tu sistema queda más limpio.",
    },
  ],
}
