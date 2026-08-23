import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { CalendarDays, Package, Plus, SearchX, Users } from "lucide-react"
import { sistema } from "@/content/site"
import { cn } from "@/lib/cn"
import { Button } from "./button"
import { EstadoVazio } from "./estado-vazio"

/** Textos de exemplo para cada contexto de vazio, só para o catálogo. */
const VAZIOS = {
  clientes: {
    titulo: "No clients yet",
    texto: "Add your first client to start tracking their orders and appointments.",
    acao: "Add client",
  },
  pedidos: {
    titulo: "No orders yet",
    texto: "Orders you create will show up here.",
    acao: "New order",
  },
  agenda: {
    titulo: "Nothing scheduled",
    texto: "Appointments you book will show up here.",
    acao: "New appointment",
  },
}

const meta = {
  title: "Primitivos/EstadoVazio",
  component: EstadoVazio,
  parameters: { layout: "padded" },
  argTypes: {
    titulo: { control: "text" },
    texto: { control: "text" },
    tamanho: { control: "inline-radio", options: ["sm", "md"] },
    icone: { control: false },
    acao: { control: false },
  },
  args: {
    titulo: VAZIOS.clientes.titulo,
    texto: VAZIOS.clientes.texto,
    tamanho: "md",
  },
  decorators: [
    // O vazio nunca aparece solto na página: ele mora dentro de uma superfície.
    // A largura acompanha o tamanho, porque `sm` existe justamente para caber
    // numa coluna estreita do quadro de pedidos.
    (Story, contexto) => (
      <div
        className={cn(
          "w-full rounded-ds border border-hairline bg-surface",
          contexto.args.tamanho === "sm" ? "max-w-[280px]" : "max-w-2xl"
        )}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof EstadoVazio>

export default meta
type Story = StoryObj<typeof meta>

/** Vazio sem saída é beco: todo estado vazio de lista carrega a ação que o resolve. */
export const Clientes: Story = {
  args: {
    icone: <Users />,
    acao: <Button iconeEsquerda={<Plus />}>{VAZIOS.clientes.acao}</Button>,
  },
}

export const Pedidos: Story = {
  args: {
    titulo: VAZIOS.pedidos.titulo,
    texto: VAZIOS.pedidos.texto,
    icone: <Package />,
    acao: <Button iconeEsquerda={<Plus />}>{VAZIOS.pedidos.acao}</Button>,
  },
}

export const Agenda: Story = {
  args: {
    titulo: VAZIOS.agenda.titulo,
    texto: VAZIOS.agenda.texto,
    icone: <CalendarDays />,
    acao: <Button iconeEsquerda={<Plus />}>{VAZIOS.agenda.acao}</Button>,
  },
}

/**
 * Busca sem resultado é outro vazio: existe cadastro, o filtro é que esconde.
 * Por isso a saída aqui é limpar o filtro, e não cadastrar de novo.
 */
export const SemResultado: Story = {
  args: {
    titulo: "No results found",
    texto: "Try a different search term.",
    icone: <SearchX />,
    acao: <Button variante="secundaria">{sistema.acoes.limpar}</Button>,
  },
}

/** `sm` para vazios apertados: dentro de card ou de coluna do quadro. */
export const Pequeno: Story = {
  args: {
    tamanho: "sm",
    titulo: "No orders in this stage",
    texto: undefined,
    icone: <Package />,
  },
}

export const SemAcao: Story = {
  args: {
    titulo: "No orders yet",
    texto: undefined,
    tamanho: "sm",
  },
}
