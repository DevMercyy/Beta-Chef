"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChefHat, Home, UtensilsCrossed, BookOpen, ShoppingBasket, Users, User } from "lucide-react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/meal-planner", label: "Planner", icon: UtensilsCrossed },
  { href: "/recipes", label: "Recipes", icon: BookOpen },
  { href: "/ingredients", label: "Prices", icon: ShoppingBasket },
  { href: "/community", label: "Community", icon: Users },
];

export function Navbar() {
  const pathname = usePathname();
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border h-16 hidden md:flex items-center px-6">
      <div className="max-w-6xl mx-auto w-full flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-forest-green rounded-lg flex items-center justify-center">
            <ChefHat className="w-5 h-5 text-warm-cream" />
          </div>
          <span className="font-display font-bold text-xl text-forest-green">Beta Chef</span>
        </Link>
        <nav className="flex items-center gap-1">
          {NAV_ITEMS.map(item => (
            <Link key={item.href} href={item.href}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${pathname === item.href ? "bg-forest-green text-white" : "text-charcoal hover:bg-muted"}`}>
              <item.icon className="w-4 h-4" />{item.label}
            </Link>
          ))}
        </nav>
        <Link href="/profile" className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${pathname === "/profile" ? "bg-forest-green text-white" : "text-charcoal hover:bg-muted"}`}>
          <User className="w-4 h-4" />Profile
        </Link>
      </div>
    </header>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-border md:hidden safe-area-pb">
      <div className="flex items-center justify-around h-16">
        {NAV_ITEMS.map(item => (
          <Link key={item.href} href={item.href} className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${pathname === item.href ? "text-forest-green" : "text-charcoal/50"}`}>
            <item.icon className="w-5 h-5" />
            <span className="text-xs font-medium">{item.label}</span>
          </Link>
        ))}
        <Link href="/profile" className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${pathname === "/profile" ? "text-forest-green" : "text-charcoal/50"}`}>
          <User className="w-5 h-5" /><span className="text-xs font-medium">Profile</span>
        </Link>
      </div>
    </nav>
  );
}
