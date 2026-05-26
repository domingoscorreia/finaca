import {
  Briefcase, Laptop, TrendingUp, Tag, Wallet, UtensilsCrossed, Car, Home,
  Heart, PartyPopper, GraduationCap, Tv, ShoppingBag, Shirt, Zap, MoreHorizontal,
  Plane, Shield, Sun, Sparkles, DollarSign, CreditCard, Banknote, PiggyBank,
  Smartphone, Coffee, Dumbbell, Music, Camera, Book, Gift, Fuel, Bus, Train,
  Stethoscope, Pill, Baby, Gamepad2, Tv2, Wifi, Droplet, Flame, Building2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Briefcase, Laptop, TrendingUp, Tag, Wallet, UtensilsCrossed, Car, Home,
  Heart, PartyPopper, GraduationCap, Tv, ShoppingBag, Shirt, Zap, MoreHorizontal,
  Plane, Shield, Sun, Sparkles, DollarSign, CreditCard, Banknote, PiggyBank,
  Smartphone, Coffee, Dumbbell, Music, Camera, Book, Gift, Fuel, Bus, Train,
  Stethoscope, Pill, Baby, Gamepad2, Tv2, Wifi, Droplet, Flame, Building2,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] || MoreHorizontal;
}

type Props = {
  icon: string;
  color: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

export function CategoryIcon({ icon, color, size = "md", className = "" }: Props) {
  const Icon = getIcon(icon);
  const sizes = { sm: "h-8 w-8", md: "h-10 w-10", lg: "h-12 w-12" };
  const iconSizes = { sm: "h-4 w-4", md: "h-5 w-5", lg: "h-6 w-6" };
  return (
    <div
      className={`flex items-center justify-center rounded-xl ${sizes[size]} ${className}`}
      style={{ background: color + "22", color }}
    >
      <Icon className={iconSizes[size]} />
    </div>
  );
}
