import {
  AirVent,
  ArrowLeft,
  ArrowRight,
  Baby,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  CookingPot,
  Crown,
  Gamepad2,
  GitCompare,
  Headset,
  Heart,
  Laptop,
  Leaf,
  Mail,
  MapPin,
  Maximize2,
  Menu,
  MessagesSquare,
  Microwave,
  Minus,
  Package,
  PackagePlus,
  Phone,
  Plus,
  Refrigerator,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Star,
  Tag,
  Timer,
  Truck,
  Tv,
  User,
  Users,
  Volume2,
  WashingMachine,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  // カテゴリ
  Refrigerator,
  WashingMachine,
  Microwave,
  CookingPot,
  AirVent,
  Tv,
  Laptop,
  Gamepad2,
  // シーン
  User,
  Users,
  Sparkles,
  Baby,
  Clock,
  Leaf,
  PackagePlus,
  // サポート・汎用
  ShieldCheck,
  Truck,
  Headset,
  RotateCcw,
  Search,
  Menu,
  X,
  ShoppingCart,
  Heart,
  Star,
  ChevronRight,
  ChevronDown,
  Check,
  Plus,
  Minus,
  Crown,
  Tag,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  ArrowLeft,
  MessagesSquare,
  GitCompare,
  Package,
  Zap,
  Volume2,
  Maximize2,
  Timer,
};

export interface IconProps {
  name: string;
  className?: string;
  size?: number;
  strokeWidth?: number;
}

/** データ由来の文字列キーから lucide アイコンを描画する */
export function Icon({ name, className, size = 20, strokeWidth = 2 }: IconProps) {
  const Cmp = map[name];
  if (!Cmp) return null;
  return <Cmp className={className} size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
}
