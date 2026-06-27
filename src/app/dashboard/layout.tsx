"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, BookOpen, Target, Sparkles, User, Flower } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Today's Bloom", icon: Sun },
  { href: "/dashboard/journal", label: "Journal", icon: BookOpen },
  { href: "/dashboard/tracker", label: "Tracker", icon: Target },
  { href: "/dashboard/coach", label: "Bloom Coach", icon: Sparkles },
  { href: "/profile", label: "Profile", icon: User },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname();

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-56 bg-white border-r border-bloom-100 py-8 px-4 gap-2 sticky top-16 h-[calc(100vh-4rem)]">
        <div className="flex items-center gap-2 text-bloom-700 font-bold mb-6 px-2">
          <Flower className="w-5 h-5" /> My Space
        </div>
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-colors ${
              path === item.href
                ? "bg-bloom-100 text-bloom-700"
                : "text-bloom-600 hover:bg-bloom-50 hover:text-bloom-800"
            }`}>
            <item.icon className="w-4 h-4" />
            {item.label}
          </Link>
        ))}
      </aside>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-bloom-100 flex z-50">
        {navItems.slice(0, 4).map((item) => (
          <Link key={item.href} href={item.href}
            className={`flex-1 flex flex-col items-center py-3 text-xs font-medium transition-colors ${
              path === item.href ? "text-bloom-600" : "text-bloom-400"
            }`}>
            <item.icon className="w-5 h-5 mb-0.5" />
            {item.label.split(" ")[0]}
          </Link>
        ))}
      </nav>

      <main className="flex-1 p-6 pb-20 md:pb-6 max-w-4xl">{children}</main>
    </div>
  );
}
