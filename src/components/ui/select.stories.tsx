import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Select, type OpcaoSelect } from "./select"

const situacoes: OpcaoSelect[] = [
  { valor: "ativo", rotulo: "Active" },
  { valor: "pendente", rotulo: "Pending" },
  { valor: "inativo", rotulo: "Inactive" },
]

const prioridades: OpcaoSelect[] = [
  { valor: "baixa", rotulo: "Low" },
  { valor: "media", rotulo: "Medium" },
  { valor: "alta", rotulo: "High" },
]

const duracoes: OpcaoSelect[] = [
  { valor: "15", rotulo: "15 minutes" },
  { valor: "30", rotulo: "30 minutes" },
  { valor: "60", rotulo: "1 hour" },
]

const meta = {
  title: "Primitivos/Select",
  component: Select,
  parameters: { layout: "padded" },
  argTypes: {
    rotulo: { control: "text" },
    ajuda: { control: "text" },
    erro: { control: "text" },
    placeholder: { control: "text" },
    obrigatorio: { control: "boolean" },
    disabled: { control: "boolean" },
    opcoes: { control: false },
  },
  args: {
    rotulo: "Status",
    opcoes: situacoes,
    defaultValue: "",
    obrigatorio: false,
    disabled: false,
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

/** Começa no placeholder: nada escolhido é diferente de "Ativo" por acidente. */
export const Padrao: Story = {}

export const ComValor: Story = {
  args: { defaultValue: "ativo" },
}

export const ComErro: Story = {
  args: {
    rotulo: "Client",
    erro: "Choose a client.",
    obrigatorio: true,
  },
}

export const ComAjuda: Story = {
  args: {
    rotulo: "Priority",
    opcoes: prioridades,
    defaultValue: "media",
    ajuda: "How urgent this order is.",
  },
}

/** Sem placeholder quando toda escolha é válida e uma já vem marcada. */
export const SemPlaceholder: Story = {
  args: {
    rotulo: "Duration",
    opcoes: duracoes,
    placeholder: null,
    defaultValue: "60",
  },
}

export const Desabilitado: Story = {
  args: { disabled: true, defaultValue: "inativo" },
}
