import siteData from "@/data/data.json"

// ─── Types ────────────────────────────────────────────────────────────────────

interface BenefitItem {
  icon: string
  title: string
  description: string
}

interface WhoBenefitsProps {
  heading?: string
  headingHighlight?: string
  items?: BenefitItem[]
}

// ─── Component ────────────────────────────────────────────────────────────────

const whoBenefitsData = siteData.whoBenefits

export function WhoBenefits({
  heading = whoBenefitsData.heading,
  headingHighlight = whoBenefitsData.headingHighlight,
  items = whoBenefitsData.items,
}: WhoBenefitsProps) {
  return (
    <section className="pt-9 pb-19 md:pt-12 md:pb-12 lg:pt-14 lg:pb-14 xl:py-14 xl:px-106 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="text-center max-w-6xl mx-auto md:pb-10">
          <h2 className="text-[24px] leading-[67px] md:text-[28px] md:leading-[67px] lg:text-[30px] lg:leading-[36px] font-bold font-urbanist text-balance">
            {heading} <span className="text-primary-500">{headingHighlight}</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-y-4 sm:gap-x-10 sm:gap-y-10 lg:gap-x-12.5 lg:gap-y-16.25 max-w-6xl mx-auto">
          {items.map((benefit, index) => (
            <div key={index} className="flex flex-col items-center px-10 md:px-0 text-center">
              <div className="w-12 h-12 bg-brand-light rounded-xl flex items-center justify-center mb-2.5">
                <img src={benefit.icon} alt={benefit.title} />
              </div>
              <h3 className="text-[18px] leading-[28px] font-bold font-urbanist text-black mb-2.5">
                {benefit.title}
              </h3>
              <p className="text-[16px] leading-[24px] font-normal font-urbanist text-gray-700">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
