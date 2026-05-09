"use client"

import { useState } from "react"
import siteData from "@/data/data.json"

// ─── Types ────────────────────────────────────────────────────────────────────

interface IconAsset { src: string; alt: string }
interface FaqItem { question: string; answer?: string }
interface FaqCta {
  heading: string; description: string; buttonLabel: string
  decorLeft: IconAsset; decorRight: IconAsset; decorMobile: IconAsset
}
interface FaqProps {
  heading?: string; headingHighlight?: string; description?: string
  expandIcon?: IconAsset; collapseIcon?: IconAsset
  featuredItem?: FaqItem; items?: FaqItem[]; cta?: FaqCta
}

// ─── Component ────────────────────────────────────────────────────────────────

const faqData = siteData.faq

export function FAQ({
  heading = faqData.heading,
  headingHighlight = faqData.headingHighlight,
  description = faqData.description,
  expandIcon = faqData.expandIcon,
  collapseIcon = faqData.collapseIcon,
  featuredItem = faqData.featuredItem,
  items = faqData.items,
  cta = faqData.cta,
}: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="pt-6 pb-15 px-4 sm:px-6 sm:pb-12 sm:pt-0 md:pb-14 lg:pb-15 xl:py-14 xl:px-52.5 bg-white">
      <div className="container mx-auto">

        <div className="grid lg:grid-cols-2 gap-x-28.25 sm:gap-x-18 gap-y-10 max-w-7xl mx-auto items-center">
          <div className="grid lg:text-start lg:justify-start lg:items-start sm:justify-center sm:text-center sm:items-center">
            <h2 className="text-[30px] leading-[30px] tracking-[-1.5px] md:leading-[36px] md:tracking-[0.3px] font-bold font-urbanist text-dark-warm mb-5 md:mb-8 text-balance">
              {heading}{" "}
              <span className="text-primary-500">
                {headingHighlight.split("\n").map((line, i) =>
                  i === 0 ? line : <span key={i}><br />{line}</span>
                )}
              </span>
            </h2>
            <p className="text-[16px] leading-[30px] md:leading-[36px] font-urbanist font-normal text-gray-700">
              {description}
            </p>
          </div>

          <div className="grid gap-6 md:gap-5">
            {/* ── Featured FAQ item ── */}
            <div className="rounded-xl border border-transparent overflow-hidden bg-primary-500 py-6 px-3 md:py-5 md:px-4">
              <button
                className="w-full flex items-center justify-between text-left mb-3.75 md:mb-5"
                onClick={() => setOpenIndex(openIndex === -1 ? null : -1)}
              >
                <span className="font-bold text-[16px] leading-[30.6px] md:text-[18px] font-urbanist text-white pr-4">
                  {featuredItem.question}
                </span>
                <img
                  src={openIndex === -1 ? collapseIcon.src : expandIcon.src}
                  alt={openIndex === -1 ? collapseIcon.alt : expandIcon.alt}
                  className={`flex-shrink-0 ${openIndex !== -1 ? 'brightness-0 invert' : ''}`}
                />
              </button>
              {openIndex === -1 && featuredItem.answer && (
                <div>
                  <p className="text-[16px] leading-[25px] md:leading-[30.6px] font-urbanist font-normal text-white">
                    {featuredItem.answer}
                  </p>
                </div>
              )}
            </div>

            {/* ── Regular FAQ items ── */}
            {items.map((faq, index) => (
              <div key={index} className="rounded-xl border border-gray-100 overflow-hidden bg-white">
                <button
                  className="w-full flex items-center justify-between py-2 pl-3.75 pr-12.5 md:py-5 md:px-6 text-left"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span className="font-bold text-[16px] md:text-[18px] leading-[30.6px] font-urbanist text-dark-warm pr-4">
                    {faq.question}
                  </span>
                  <img
                    src={openIndex === index ? collapseIcon.src : expandIcon.src}
                    alt={openIndex === index ? collapseIcon.alt : expandIcon.alt}
                    className={`flex-shrink-0 ${openIndex === index ? 'brightness-0' : ''}`}
                  />
                </button>
                {openIndex === index && faq.answer && (
                  <div className="px-4 pb-4">
                    <p className="text-[16px] leading-[25px] md:leading-[30.6px] font-urbanist font-normal text-gray-700">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="max-w-7xl mx-auto pt-16 sm:pt-12 xl:pt-32.25">
          <div className="relative overflow-hidden rounded-[24px] flex flex-col items-center justify-center text-center bg-primary-500">
            <div className="flex flex-col items-center justify-center relative z-10 max-w-lg mx-auto gap-5 md:gap-3.75 py-22.5 px-3.75">
              <h2 className="text-[24px] md:text-[28px] md:leading-[32px] md:tracking-[-0.5px] lg:text-[30px] lg:leading-[36px] lg:tracking-[0.3px] font-bold font-urbanist text-white leading-[30px] tracking-[-1px]">
                {cta.heading}
              </h2>
              <p className="text-[16px] leading-[25px] md:leading-[24px] lg:leading-[30.6px] font-urbanist text-white font-normal">
                {cta.description}
              </p>
              <button className="items-center justify-center px-5 py-3 bg-white text-primary-500 font-urbanist font-bold text-[16px] md:text-[18px] rounded-full hover:bg-white/90 transition-colors shadow-[0_4px_4px_0_#4285F4]">
                {cta.buttonLabel}
              </button>
            </div>
            <img src={cta.decorLeft.src} alt={cta.decorLeft.alt} aria-hidden="true"
              className="hidden md:block absolute left-0 bottom-0 h-full object-contain object-left-bottom pointer-events-none select-none opacity-80" />
            <img src={cta.decorRight.src} alt={cta.decorRight.alt} aria-hidden="true"
              className="hidden md:block absolute right-0 bottom-0 h-full object-contain object-right-bottom pointer-events-none select-none opacity-80" />
            <img src={cta.decorMobile.src} alt={cta.decorMobile.alt} aria-hidden="true"
              className="block md:hidden absolute right-0 bottom-0 h-2/3 object-contain object-right-bottom pointer-events-none select-none opacity-80" />
          </div>
        </div>

      </div>
    </section>
  )
}
