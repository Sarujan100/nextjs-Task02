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
    <section id="testimonials" className="pt-8 pb-35 px-4 sm:px-6 sm:pb-12 sm:pt-0 md:pb-14 lg:pb-15 xl:px-67 xl:pt-9.5 xl:pb-33">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center max-w-6xl mx-auto mb-5 lg:mb-10">
          <h2 className="text-[24px] leading-[56px] tracking-[-0.9px] md:text-[28px] md:leading-[56px] lg:text-[30px] lg:leading-[36px] md:tracking-[0.3px] font-bold font-urbanist text-center">
            {heading} <span className="text-primary-500">{headingHighlight}</span>
          </h2>
        </div>

        {/* Rating Badges */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-y-5 sm:gap-x-5 md:gap-x-10 lg:gap-x-20 mb-10 sm:mb-2.75">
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

        {/* Testimonial Cards */}
        <div className="grid sm:grid-cols-2 sm:gap-x-4 sm:gap-y-8 md:grid-cols-3 md:gap-x-5 md:gap-y-10 gap-y-7.5 max-w-6xl mx-auto">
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
                  <img key={i} src="/assets/SVG-3.svg" alt="star" className="" />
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
