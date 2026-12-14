import {
  Hammer,
  MessageSquare,
  CalendarDays,
  Home,
  ClipboardList,
  MapPin,
  Phone,
  Mail,
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  Star,
  ArrowRight,
  Check,
  Wrench,
  Flag,
  ShieldCheck,
  BadgeCheck,
  Tag,
  type LucideIcon,
} from "lucide-react";

export const icons: Record<string, LucideIcon> = {
  hammer: Hammer,
  message: MessageSquare,
  calendar: CalendarDays,
  home: Home,
  clipboard: ClipboardList,
  map: MapPin,
  phone: Phone,
  mail: Mail,
  menu: Menu,
  close: X,
  chevronRight: ChevronRight,
  chevronDown: ChevronDown,
  star: Star,
  arrowRight: ArrowRight,
  check: Check,
  wrench: Wrench,
  flag: Flag,
  shield: ShieldCheck,
  badge: BadgeCheck,
  tag: Tag,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = icons[name] ?? Hammer;
  return <C className={className} />;
}
