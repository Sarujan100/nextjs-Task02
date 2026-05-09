import { Button } from "@/components/ui/button"
import { ChatPreview } from "./chat-preview"
import siteData from "@/data/data.json"

// ─── Types ────────────────────────────────────────────────────────────────────

interface RatingBadge {
  icon: string
  alt: string
  rating: string
  stars: number
  platform: string
}

interface HeroCta {
  label: string
}

interface HeroProps {
  heading?: string
  headingHighlight?: string
  description?: string
  cta?: HeroCta
  ratingBadges?: RatingBadge[]
}

// ─── Component ────────────────────────────────────────────────────────────────

const heroData = siteData.hero

export function Hero({
  heading = heroData.heading,
  headingHighlight = heroData.headingHighlight,
  description = heroData.description,
  cta = heroData.cta,
  ratingBadges = heroData.ratingBadges,
}: HeroProps) {
  // Split heading into "before highlight" and the highlight itself
  const headingPrefix = heading.replace(headingHighlight, "").trimEnd()

  return (
    <section className="relative overflow-hidden px-6 pt-10 pb-34 sm:py-12 sm:px-6 md:py-14 lg:py-15 bg-hero">
      <div className="container mx-auto px-0 md:px-6">
        <div className="text-center max-w-4xl mx-auto mb-5">
          <h1 className="text-[34px] leading-[40px] tracking-[0.36px] md:text-[48px] md:leading-[56px] md:tracking-[0.48px] lg:text-[60px] lg:leading-[68px] lg:tracking-[0.6px] font-semibold font-urbanist text-black mb-3 md:mb-5">
            {headingPrefix}{" "}
            <span className="text-primary-500">{headingHighlight}</span>
          </h1>
          <p className="items-center justify-center text-[14px] leading-[24px] tracking-[0.16px] font-urbanist md:text-[18px] md:leading-[26px] md:tracking-[0.18px] lg:text-[20px] lg:leading-[28px] lg:tracking-[0.2px] text-gray-700 max-w-5xl mx-auto mb-9 sm:mb-2.5">
            {description}
          </p>
          <Button
            size="default"
            className="bg-primary-500 hover:bg-primary-400 text-white rounded-full min-w-[200px]"
          >
            {cta.label}
          </Button>

          {/* Rating Badges */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-y-5 sm:gap-x-5 md:gap-x-10 lg:gap-x-20 sm:mt-5 mt-8">
            {ratingBadges.map((badge, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-3 min-w-[220px]">
                {/* Icon */}
                <div className="flex-shrink-0 h-16 w-16 bg-white rounded-[16px] border border-black/10 flex items-center justify-center">
                  <img src={badge.icon} alt={badge.alt} />
                </div>
                {/* Info */}
                <div className="flex flex-col items-start text-start">
                  <div className="flex flex-nowrap items-center justify-start gap-1">
                    <span className="text-[20px] whitespace-nowrap font-urbanist font-bold leading-[28px] text-gray-900">
                      {badge.rating}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {[...Array(badge.stars)].map((_, s) => (
                        <img key={s} src="/assets/SVG-3.svg" alt="star" className="" />
                      ))}
                    </div>
                  </div>
                  <span className="text-[16px] text-gray-700 font-urbanist mt-0.5">{badge.platform}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Preview */}
        <div className="max-w-5xl mx-auto items-center justify-center lg:pb-0">
          <ChatPreview />
        </div>
      </div>
    </section>
  )
}

