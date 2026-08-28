import { deISO, ehFimDeSemana, formatarDiaDaSemanaCurto, hoje, somarDias } from "./formato"
import type { Data, Mentor, MentorBooking } from "./types"

/** A sessão dura sempre isso. Não é um campo por reserva porque o mentor não escolhe. */
export const SESSION_LENGTH = "45 minutes"

export const TIME_SLOTS = ["9:30 AM", "11:00 AM", "1:00 PM", "3:00 PM", "4:30 PM", "6:00 PM"]

export type DiaDaAgenda = { iso: string; dow: string; num: string; aberto: boolean }

/** Os próximos dias a partir de hoje, com fins de semana marcados como sem horários. */
export function diasDaAgenda(quantidade = 5): DiaDaAgenda[] {
  const partida = hoje()
  return Array.from({ length: quantidade }, (_, indice) => {
    const iso = somarDias(partida, indice)
    return {
      iso,
      dow: formatarDiaDaSemanaCurto(iso),
      num: String(deISO(iso).getDate()).padStart(2, "0"),
      aberto: !ehFimDeSemana(iso),
    }
  })
}

const nomeDiaLongoEn = new Intl.DateTimeFormat("en-US", { weekday: "long" })

/** "Thu 28, 3:00 PM" — o resumo curto usado no resumo de agendamento e no pagamento. */
export function resumoCurto(iso: string, horario: string) {
  return `${formatarDiaDaSemanaCurto(iso)} ${String(deISO(iso).getDate()).padStart(2, "0")}, ${horario}`
}

/** "Thursday, 3:00 PM" — a forma por extenso usada na confirmação e no card de Home. */
export function resumoPorExtenso(iso: string, horario: string) {
  return `${nomeDiaLongoEn.format(deISO(iso))}, ${horario}`
}

/** A próxima sessão agendada (hoje ou no futuro), mais recente primeiro entre as futuras. */
export function proximaSessao(dados: Data): { reserva: MentorBooking; mentor: Mentor } | null {
  const hojeISO = hoje()
  const futuras = dados.mentorBookings
    .filter((r) => r.dateISO >= hojeISO)
    .sort((a, b) => (a.dateISO === b.dateISO ? 0 : a.dateISO < b.dateISO ? -1 : 1))

  const proxima = futuras[0]
  if (!proxima) return null

  const mentor = dados.mentors.find((m) => m.id === proxima.mentorId)
  return mentor ? { reserva: proxima, mentor } : null
}
