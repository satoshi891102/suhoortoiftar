"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, CalendarDays, UtensilsCrossed, ShoppingCart, Settings } from "lucide-react";

const links = [
  { href: "/", label: "This Week", icon: Home },
  { href: "/plan", label: "Plan", icon: CalendarDays },
  { href: "/recipes", label: "Recipes", icon: UtensilsCrossed },
  { href: "/grocery", label: "Grocery", icon: ShoppingCart },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-14 border-b border-border bg-bg/90 backdrop-blur-md hidden sm:block">
        <div className="max-w-5xl mx-auto px-4 h-full flex items-center gap-8">
          <Link href="/" className="font-[var(--font-playfair)] font-semibold text-lg tracking-tight">
            <span className="text-gold">Suhoor</span>To<span className="text-gold">Iftar</span>
          </Link>
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link key={l.href} href={l.href} className={`text-sm transition-colors ${active ? "text-gold" : "text-text-muted hover:text-text"}`}>
                {l.label}
              </Link>
            );
          })}
        </div>
      </nav>
      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 h-16 border-t border-border bg-bg/95 backdrop-blur-md sm:hidden">
        <div className="flex items-center justify-around h-full">
          {links.map((l) => {
            const active = pathname === l.href;
            const Icon = l.icon;
            return (
              <Link key={l.href} href={l.href} className={`flex flex-col items-center gap-0.5 text-[10px] transition-colors ${active ? "text-gold" : "text-text-muted"}`}>
                <Icon className="w-5 h-5" />
                {l.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
