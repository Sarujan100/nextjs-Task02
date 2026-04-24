import { Star } from "lucide-react"
import siteData from "@/data/data.json"

// ─── Types ────────────────────────────────────────────────────────────────────

interface RatingBadge {
  icon: string
  alt: string
  rating: string
  stars: number
  platform: string
}

interface TestimonialItem {
  name: string
  rating: number
  text: string
  avatar: string
}

interface TestimonialsProps {
  heading?: string
  headingHighlight?: string
  ratingBadges?: RatingBadge[]
  items?: TestimonialItem[]
}

// ─── Component ────────────────────────────────────────────────────────────────

const testimonialsData = siteData.testimonials

export function Testimonials({
  heading = testimonialsData.heading,
  headingHighlight = testimonialsData.headingHighlight,
  ratingBadges = testimonialsData.ratingBadges,
  items = testimonialsData.items,
}: TestimonialsProps) {
  return (
    <section id="testimonials" className="pt-8 pb-35 md:pt-9.5 md:pb-33">
      <div className="container mx-auto px-4 md:px-6 xl:px-0 max-w-6xl">
        <div className="text-center max-w-6xl mx-auto mb-5 md:mb-10">
          <h2 className="text-[24px] leading-[56px] tracking-[-0.9px] md:text-[28px] md:leading-[56px] lg:text-[30px] lg:leading-[36px] md:tracking-[0.3px] font-bold font-urbanist text-center">
            {heading} <span className="text-primary-500">{headingHighlight}</span>
          </h2>
        </div>

        {/* Rating Badges */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-y-5 sm:gap-x-20 mb-10 md:mb-2.5">
          {ratingBadges.map((badge, i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-3 min-w-[220px]">
              <div className="flex-shrink-0 h-16 w-16 rounded-xl bg-white rounded-[16px] border border-black/10 flex items-center justify-center">
                <img src={badge.icon} alt={badge.alt} />
              </div>
              <div className="flex flex-col items-start text-start">
                <div className="flex items-center gap-1.5">
                  <span className="text-[20px] font-urbanist font-bold leading-[28px] text-gray-900">
                    {badge.rating}
                  </span>
                  <div className="flex items-center gap-0.5">
                    {[...Array(badge.stars)].map((_, s) => (
                      <Star key={s} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <span className="text-[16px] text-gray-700 font-urbanist mt-0.5">{badge.platform}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 md:gap-x-5 md:gap-y-10 gap-y-7.5 max-w-6xl mx-auto">
          {items.map((testimonial, index) => (
            <div key={index} className="bg-gray-600/5 rounded-[8px] px-4 pt-4 pb-2">
              <div className="flex items-center gap-3 mb-3">
                <img src={testimonial.avatar} alt={testimonial.name} />
                <div>
                  <p className="font-normal text-[16px] leading-[20px] font-urbanist text-black">
                    {testimonial.name}
                  </p>
                </div>
              </div>
              <div className="flex items-center mb-3.75">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-[16px] text-gray-700 font-urbanist leading-[22px]">
                {testimonial.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
