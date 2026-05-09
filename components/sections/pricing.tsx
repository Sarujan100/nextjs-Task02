import { Button } from "@/components/ui/button"
import siteData from "@/data/data.json"

// ─── Types ────────────────────────────────────────────────────────────────────

interface IconAsset { src: string; alt: string }
interface Plan {
  name: string; description: string; prefix?: string; price: string
  period: string; features: string[]; cta: string; popular: boolean
}
interface PricingProps {
  heading?: string; headingHighlight?: string; headingSuffix?: string
  description?: string; discountLabel?: string
  toggleIcon?: IconAsset; checkIcon?: IconAsset; plans?: Plan[]
}

const pricingData = siteData.pricing

export function Pricing({
  heading = pricingData.heading,
  headingHighlight = pricingData.headingHighlight,
  headingSuffix = pricingData.headingSuffix,
  description = pricingData.description,
  discountLabel = pricingData.discountLabel,
  toggleIcon = pricingData.toggleIcon,
  checkIcon = pricingData.checkIcon,
  plans = pricingData.plans,
}: PricingProps) {
  return (
    <section id="pricing" className="pt-12.5 pb-31 px-4 md:px-6 sm:pb-12 sm:pt-0 md:pb-14 lg:pb-15 xl:px-74 xl:pt-13.25 xl:pb-25.75 bg-white">
      <div className="container mx-auto">
        <div className="text-center mx-auto">
          <h2 className="text-[24px] leading-[56px] tracking-[-0.9px] font-urbanist md:text-[28px] md:leading-[32px] md:tracking-[0.28px] lg:text-[30px] lg:leading-[36px] lg:tracking-[0.3px] font-bold mb-2.5 md:mb-2">
            {heading} <span className="text-primary-500">{headingHighlight}</span> {headingSuffix}
          </h2>
          <p className="text-[16px] leading-[30px] text-center font-urbanist text-gray-700 font-normal md:leading-[56px] mb-2.5 md:mb-2">
            {description}
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 mb-11.5 md:mb-10">
          <span className="text-[16.8px] leading-[23.52px] font-bold font-urbanist text-gray-700">{discountLabel}</span>
          <button className="flex items-center">
            <img src={toggleIcon.src} alt={toggleIcon.alt} />
          </button>
        </div>

        <div className="flex flex-col gap-10 sm:flex-row sm:overflow-x-auto sm:snap-x sm:snap-mandatory sm:gap-6 sm:pb-4 lg:grid lg:grid-cols-3 lg:overflow-visible lg:snap-none lg:gap-10 xl:gap-10 max-w-6xl lg:max-w-6xl mx-auto">
          {plans.map((plan, index) =>
            plan.popular ? (
              <div key={index} className="relative pricing-card-center pt-5 pb-14 px-5 md:p-5 sm:min-w-[300px] sm:max-w-[300px] sm:snap-center lg:min-w-0 lg:max-w-none border border-transparent">
                <div className="absolute top-4 right-4 bg-primary-500 text-white text-[12px] leading-[16px] font-medium font-urbanist px-3 py-1 rounded-full">Recommended Price</div>
                <div className="text-start mb-3.75">
                  <h3 className="text-[16px] leading-[24px] font-medium font-urbanist text-white mb-3.75 underline">{plan.name}</h3>
                  <div className="flex items-baseline justify-start mb-3.75" style={{ borderBottom: "1px dashed var(--gray-200)" }}>
                    <span className="text-[24px] leading-[32px] font-urbanist font-bold text-gray-200">{plan.prefix}</span>
                    <span className="text-[36px] leading-[40px] font-urbanist font-bold text-gray-200">{plan.price}</span>
                    {plan.period && <span className="text-[14px] leading-[20px] font-urbanist text-sidebar-ring font-bold">{plan.period}</span>}
                  </div>
                  <p className="text-[14px] leading-[20px] text-gray-300 font-urbanist font-normal">{plan.description}</p>
                </div>
                <ul className="mb-3.75">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-center justify-start gap-2 mb-2">
                      <img src={checkIcon.src} alt={checkIcon.alt} className="h-3 w-3" />
                      <span className="text-[14px] leading-[20px] font-normal font-urbanist text-gray-500">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-primary-500 hover:bg-primary-400 font-urbanist text-white text-[16px] leading-[28px] font-normal rounded-[100px]">{plan.cta}</Button>
              </div>
            ) : (
              <div key={index} className="relative pricing-card-side pt-5 pb-14 px-5 md:p-5 sm:min-w-[300px] sm:max-w-[300px] sm:snap-center lg:min-w-0 lg:max-w-none border border-transparent">
                <div className="text-start mb-3.75">
                  <h3 className="text-[16px] leading-[24px] font-medium font-urbanist text-black mb-3.75 underline">{plan.name}</h3>
                  <div className="flex items-baseline justify-start mb-3.75" style={{ borderBottom: "1px dashed var(--white)" }}>
                    <span className="text-[24px] leading-[32px] font-urbanist font-bold text-black">{plan.prefix}</span>
                    <span className="text-[36px] leading-[40px] font-urbanist font-bold text-black">{plan.price}</span>
                    {plan.period && <span className="text-[14px] leading-[20px] font-urbanist text-gray-600 font-bold">{plan.period}</span>}
                  </div>
                  <p className="text-[14px] leading-[20px] text-gray-800 font-urbanist font-normal">{plan.description}</p>
                </div>
                <ul className="mb-3.75">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex w-full items-center justify-start gap-2 mb-2">
                      <img src={checkIcon.src} alt={checkIcon.alt} className="h-3 w-3" />
                      <span className="text-[14px] leading-[20px] font-normal font-urbanist text-gray-600">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full font-urbanist text-white text-[16px] leading-[28px] font-normal bg-primary-500 hover:bg-primary-400 rounded-[20px]">{plan.cta}</Button>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  )
}
