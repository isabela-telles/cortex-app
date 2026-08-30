import {
  ArrowLeft,
  ArrowRight,
  ArrowRightLeft,
  Bookmark,
  BookmarkCheck,
  Brain,
  Building2,
  Calendar,
  Captions,
  Check,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Circle,
  CircleCheck,
  CircleQuestionMark,
  CircleX,
  Clock,
  Compass,
  Copy,
  CreditCard,
  Database,
  Eye,
  EyeOff,
  ExternalLink,
  Flame,
  FlipHorizontal2,
  Home,
  Image,
  LayoutDashboard,
  Lightbulb,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MoreHorizontal,
  Newspaper,
  Palette,
  Phone,
  Play,
  PlayCircle,
  Plus,
  Puzzle,
  RotateCcw,
  Search,
  SearchX,
  Settings,
  Sparkles,
  Star,
  Trash2,
  TrendingUp,
  TriangleAlert,
  Trophy,
  User,
  Users,
  Video,
  Volume2,
  Wallet,
  X,
  Zap,
  type LucideIcon,
  type LucideProps,
} from "lucide-react"
import { FREEHAND } from "./freehand-icons"

/**
 * O único ponto do app que traduz "nome de ícone" em componente.
 *
 * O `site.ts` guarda apenas a string (`icone: "users"`). Assim a copy não
 * precisa importar nada e trocar o ícone de um item de menu é editar uma
 * palavra. Ícone novo? Importe do lucide e acrescente uma linha aqui.
 */
const ICONES = {
  "layout-dashboard": LayoutDashboard,
  users: Users,
  calendar: Calendar,
  settings: Settings,
  menu: Menu,
  fechar: X,
  sair: LogOut,
  mais: Plus,
  anterior: ChevronLeft,
  proximo: ChevronRight,
  ajuda: CircleQuestionMark,
  relogio: Clock,
  local: MapPin,
  usuario: User,
  email: Mail,
  telefone: Phone,
  empresa: Building2,
  remover: Trash2,
  check: Check,
  "seta-direita": ArrowRight,
  "seta-esquerda": ArrowLeft,
  mover: ArrowRightLeft,
  virar: FlipHorizontal2,
  "link-externo": ExternalLink,
  copiar: Copy,
  olho: Eye,
  "olho-fechado": EyeOff,
  alerta: TriangleAlert,
  paleta: Palette,
  dados: Database,
  restaurar: RotateCcw,
  dinheiro: Wallet,
  home: Home,
  compass: Compass,
  brain: Brain,
  "check-square": CheckSquare,
  trophy: Trophy,
  "trending-up": TrendingUp,
  newspaper: Newspaper,
  sparkles: Sparkles,
  flame: Flame,
  play: Play,
  video: Video,
  "quebra-cabeca": Puzzle,
  "mais-horizontal": MoreHorizontal,
  cadeado: Lock,
  estrela: Star,
  cartao: CreditCard,
  "check-circulo": CircleCheck,
  "circulo-vazio": Circle,
  busca: Search,
  "busca-vazia": SearchX,
  imagem: Image,
  "play-circulo": PlayCircle,
  som: Volume2,
  legenda: Captions,
  raio: Zap,
  lampada: Lightbulb,
  "x-circulo": CircleX,
  salvar: Bookmark,
  salvo: BookmarkCheck,
} satisfies Record<string, LucideIcon>

export type NomeIcone = keyof typeof ICONES | keyof typeof FREEHAND

type PropsIcone = LucideProps & {
  /** Chave do mapa acima. Nome desconhecido cai num círculo neutro em vez de sumir. */
  nome: string
}

/**
 * `FREEHAND` tem prioridade: são os traços reais do protótipo (assets/ic-*.svg,
 * já com `currentColor` no lugar do preto fixo). O que não está lá cai no
 * Lucide, que segura os ícones que o protótipo não usa.
 */
export function Icone({ nome, strokeWidth = 1.75, className, style, ...resto }: PropsIcone) {
  const traco = FREEHAND[nome]
  if (traco) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={className}
        style={style}
        dangerouslySetInnerHTML={{ __html: traco }}
      />
    )
  }

  const Glifo: LucideIcon = ICONES[nome as keyof typeof ICONES] ?? Circle

  // Decorativo por padrão: todo lugar que usa ícone aqui já tem rótulo em texto
  // ou `aria-label` no botão. Passe `aria-hidden={false}` se precisar do contrário.
  return (
    <Glifo aria-hidden="true" strokeWidth={strokeWidth} className={className} style={style} {...resto} />
  )
}
