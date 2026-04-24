"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import siteData from "@/data/data.json"

const navbarData = siteData.navbar

// ─── Types ────────────────────────────────────────────────────────────────────

interface NavLink {
  href: string
  label: string
}

interface Logo {
  href: string
  src: string
  alt: string
  brandName: string
}

interface Cta {
  label: string
}

interface HeaderProps {
  logo?: Logo
  navLinks?: NavLink[]
  cta?: Cta
}

// ─── Component ────────────────────────────────────────────────────────────────

export function Header({
  logo = navbarData.logo,
  navLinks = navbarData.navLinks,
  cta = navbarData.cta,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95">
      <div className="flex items-center justify-between xl:gap-[120px] max-w-7xl mx-auto w-full px-2 py-4">

        {/* Logo */}
        <Link href={logo.href} className="flex items-center gap-2">
          <div className="flex items-center justify-center">
            <img src={logo.src} alt={logo.alt} />
          </div>
          <span className="text-[18px] md:text-[20px] font-semibold font-urbanist text-foreground">
            {logo.brandName}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center justify-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[18px] text-primary-500 font-bold leading-[28px] tracking-[0.18px] font-urbanist transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center justify-center gap-2">
          <Button className="rounded-pill bg-primary-500 shadow-soft">
            {cta.label}
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="h-6.5 w-6.5" /> : <Menu className="h-6.5 w-6.5" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="flex flex-col p-4 gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button className="bg-primary-500 text-white w-full mt-2">
              {cta.label}
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
