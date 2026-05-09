"use client"

import Link from "next/link"
import { useState } from "react"
import data from "@/data/data.json"

// ─── Types ────────────────────────────────────────────────────────────────────

interface SocialLink {
  label: string
  href: string
  src: string
  alt: string
}

interface FooterLogo {
  src: string
  alt: string
  brandName: string
}

interface FooterNewsletter {
  heading: string
  placeholder: string
  buttonLabel: string
}

interface FooterProps {
  logo?: FooterLogo
  newsletter?: FooterNewsletter
  copyright?: string
  socialLinks?: SocialLink[]
}

// ─── Component ────────────────────────────────────────────────────────────────

export function Footer({
  logo = data.footer.logo,
  newsletter = data.footer.newsletter,
  copyright = data.footer.copyright,
  socialLinks = data.footer.socialLinks,
}: FooterProps) {
  const [email, setEmail] = useState("")

  return (
    <footer className="flex flex-col items-center bg-black w-full max-w-full  mx-auto px-7 pt-5 pb-[71px] sm:px-6 sm:pb-15 sm:max-w-none sm:flex-row xl:px-20 xl:pt-8 xl:pb-[74px]">
      <div className="container mx-auto md:max-w-7xl">

        {/* Top Row: Logo (left) + Newsletter (right) */}
        <div className="flex flex-col sm:flex-row items-start justify-between gap-22.75 pb-17.5 sm:pb-8.5">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img src={logo.src} alt={logo.alt} />
            <span className="text-[18px] sm:text-[20px] font-bold font-urbanist leading-normal text-white">
              {logo.brandName}
            </span>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col items-end gap-2.5">
            <p className="text-[24px] tracking-[-0.5px] sm:text-[16px] text-gray-warm font-bold font-urbanist text-right leading-[33.6px]">
              {newsletter.heading.split("news and tips!")[0]}
              <br className="hidden sm:block" /> news and tips!
            </p>
            <div className="relative flex items-center bg-white rounded-full pl-5 pr-3 py-3 w-full sm:w-80">
              <input
                type="email"
                placeholder={newsletter.placeholder}
                className="flex-1 bg-transparent text-[16px] font-normal font-urbanist leading-normal text-gray-800 placeholder:text-gray-400 outline-none min-w-0"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button className="bg-primary-500 hover:bg-primary-600 text-white text-[16px] font-bold font-urbanist leading-[27.2px] rounded-full px-4 py-3 transition-colors whitespace-nowrap flex-shrink-0">
                {newsletter.buttonLabel}
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pb-6 md:pb-3.5" />

        {/* Bottom Row: Copyright (left) + Social Icons (right) */}
        <div className="flex flex-col md:flex-row md:items-center items-start justify-between gap-5">
          <p className="text-[16px] text-gray-warm font-normal font-urbanist leading-[27.2px]">
            {copyright}
          </p>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                className="opacity-60 hover:opacity-100 transition-opacity"
                aria-label={social.label}
              >
                <img src={social.src} alt={social.alt} />
              </Link>
            ))}
          </div>
        </div>

      </div>
    </footer>
  )
}
