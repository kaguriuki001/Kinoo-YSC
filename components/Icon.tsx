import {
  Home, CheckCircle2, FileText, Calendar, MessageSquare, Bell,
  User, Users, Sparkles, Crown, Shield, Target, Settings,
  Folder, Moon, Sun, Menu, X, HeartHandshake, StickyNote,
  LogOut, Church, Building2, Key, Star,
  type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  // Maps the emojis still in layout.tsx directly to clean icons
  '🏠': Home, '✅': CheckCircle2, '📄': FileText, '📅': Calendar,
  '💬': MessageSquare, '🔔': Bell, '👤': User, '👥': Users,
  '📿': Sparkles, '👑': Crown, '🛡️': Shield, '🎯': Target,
  '⚙️': Settings, '🗂️': Folder, '🌙': Moon, '☀️': Sun,
  '☰': Menu, '✕': X, '🤝': HeartHandshake, '📝': StickyNote,
  '⛪': Church, '🏘️': Building2, '🔑': Key, '⭐': Star,
  
  // Fallbacks in case some were replaced with text keys
  home: Home, check: CheckCircle2, doc: FileText, calendar: Calendar,
  chat: MessageSquare, bell: Bell, user: User, users: Users,
  rosary: Sparkles, crown: Crown, shield: Shield, target: Target,
  gear: Settings, folder: Folder, moon: Moon, sun: Sun,
  menu: Menu, close: X, handshake: HeartHandshake, note: StickyNote,
  church: Church, village: Building2, key: Key, star: Star,
};

type IconProps = { name: string; size?: number; color?: string; stroke?: number };

export default function Icon({ name, size = 20, color = "currentColor", stroke = 1.75 }: IconProps) {
  const Cmp = MAP[name] || Home;
  return <Cmp size={size} color={color} strokeWidth={stroke} />;
}