import Link from "next/link";
import { Flower } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-bloom-900 text-bloom-100 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 font-bold text-lg text-white mb-3">
            <Flower className="w-5 h-5" />
            Asa Blooms
          </div>
          <p className="text-bloom-300 text-sm leading-relaxed">
            Your personal healthy operating system designed to turn overwhelm into clarity.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-3">Explore</h4>
          <ul className="space-y-2 text-sm text-bloom-300">
            {[
              { href: "/about", label: "About" },
              { href: "/start", label: "Start Here" },
              { href: "/library", label: "Library" },
              { href: "/newsletter", label: "Newsletter" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-3">Account</h4>
          <ul className="space-y-2 text-sm text-bloom-300">
            {[
              { href: "/login", label: "Login" },
              { href: "/register", label: "Register" },
              { href: "/dashboard", label: "Dashboard" },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-bloom-800 text-center py-4 text-bloom-400 text-xs">
        © {new Date().getFullYear()} Asa Blooms. All rights reserved.
      </div>
    </footer>
  );
}
