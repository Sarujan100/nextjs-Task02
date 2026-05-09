import { Button } from "@/components/ui/button"
import siteData from "@/data/data.json"

// ─── Types ────────────────────────────────────────────────────────────────────

interface StepImage {
  src: string
  alt: string
}

interface Step {
  step: string
  title: string
  description: string
  image: StepImage
}

interface Cta {
  label: string
}

interface HowItWorksProps {
  heading?: string
  headingHighlight?: string
  headingSuffix?: string
  cta?: Cta
  steps?: Step[]
}

// ─── Component ────────────────────────────────────────────────────────────────

const howItWorksData = siteData.howItWorks

export function HowItWorks({
  heading = howItWorksData.heading,
  headingHighlight = howItWorksData.headingHighlight,
  headingSuffix = howItWorksData.headingSuffix,
  cta = howItWorksData.cta,
  steps = howItWorksData.steps,
}: HowItWorksProps) {
  const [step1, step2, step3] = steps

  return (
    <section id="how-it-works" className="px-6 pt-5.75 pb-16.25 sm:pt-0 sm:pb-12 sm:px-6 md:pb-14 lg:pt-0 lg:pb-15 lg:px-6 xl:py-29.5 xl:px-[264px]">
      <div className="container mx-auto max-w-6xl">
        <div className="flex text-center justify-center">
          <h2 className="text-[24px] leading-[30px] tracking-[-1.5px] md:text-[28px] md:leading-[36px] md:tracking-[0.3px] lg:text-[30px] lg:leading-[36px] lg:tracking-[0.3px] font-bold font-urbanist mb-11 sm:mb-10">
            {heading}{" "}
            <span className="text-primary-500">{headingHighlight}</span>{" "}
            {headingSuffix.split("\n").map((line, i) =>
              i === 0 ? line : <span key={i}><span className="hidden sm:inline"><br /></span> {line}</span>
            )}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-11 sm:gap-6 max-w-7xl mx-auto">
          {/* Step 1 */}
          <div className="rounded-[24px] card-surface p-6">
            <div className="inline-block text-white font-urbanist text-[14px] md:text-[16px] font-normal leading-[23.8px] bg-primary-500 px-3 py-1 rounded-full mb-2.5">
              {step1.step}
            </div>
            <h3 className="font-urbanist text-[18px] font-bold leading-[50.4px] tracking-[-1px] md:text-black md:text-[20px] mb-5">
              {step1.title}
            </h3>
            <p className="flex font-urbanist text-[16px] font-normal self-stretch leading-[30px] mb-5">
              {step1.description}
            </p>
            <div className="items-start justify-start">
              <img src={step1.image.src} alt={step1.image.alt} />
            </div>
          </div>

          {/* Step 2 */}
          <div className="rounded-[24px] card-surface p-6">
            <div className="inline-block text-white font-urbanist text-[14px] md:text-[16px] font-normal leading-[23.8px] bg-primary-500 px-3 py-1 rounded-full mb-2.5">
              {step2.step}
            </div>
            <h3 className="font-urbanist text-[18px] font-bold leading-[50.4px] tracking-[-1px] md:text-black md:text-[20px] mb-8 sm:mb-5">
              {step2.title}
            </h3>
            <p className="flex font-urbanist text-[16px] font-normal self-stretch leading-[30px] mb-8 sm:mb-5">
              {step2.description}
            </p>
            <div>
              <img src={step2.image.src} alt={step2.image.alt} />
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="max-w-7xl mx-auto mt-11.25 sm:mt-10 rounded-[24px] card-surface p-6 md:p-8 flex flex-col gap-10 lg:flex-row items-stretch">
          <div className="flex-1 md:py-10">
            <div className="inline-block text-white font-urbanist text-[14px] md:text-[16px] font-normal leading-[23.8px] bg-primary-500 px-3 py-1 rounded-full mb-2.5">
              {step3.step}
            </div>
            <h3 className="font-urbanist text-[18px] font-bold leading-[50.4px] tracking-[-1px] md:text-black md:text-[20px] mb-5 md:mb-7">
              {step3.title}
            </h3>
            <p className="flex font-urbanist text-[16px] font-normal self-stretch leading-[30px] mb-5 md:mb-7">
              {step3.description}
            </p>
            <Button className="rounded-pill bg-primary-500 shadow-[0_4px_4px_0_#4285F4]">
              {cta.label}
            </Button>
          </div>
          <div className="flex-1 rounded-xl overflow-hidden">
            <img
              src={step3.image.src}
              alt={step3.image.alt}
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
