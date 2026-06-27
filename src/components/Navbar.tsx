"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Flower } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/start", label: "Start Here" },
  { href: "/library", label: "Library" },
  { href: "/newsletter", label: "Newsletter" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white/90 backdrop-blur-sm border-b border-bloom-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-bloom-700">
          <Flower className="w-6 h-6" />
          Asa Blooms
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href}
              className="text-bloom-700 hover:text-bloom-500 font-medium transition-colors">
              {l.label}
            </Link>
          ))}
        </div>

        {/* Auth buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/login" className="text-bloom-700 hover:text-bloom-500 font-medium transition-colors">
            Login
          </Link>
          <Link href="/register" className="btn-primary !py-2 !px-4 text-sm">
            Get Started
          </Link>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-bloom-700" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-bloom-100 px-4 py-4 flex flex-col gap-3">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="text-bloom-700 font-medium py-1">
              {l.label}
            </Link>
          ))}
          <hr className="border-bloom-100" />
          <Link href="/login" className="text-bloom-700 font-medium py-1">Login</Link>
          <Link href="/register" className="btn-primary text-center text-sm">Get Started</Link>
        </div>
      )}
    </nav>
  );
}
