import Image from "next/image"
import siteData from "@/data/data.json"

// ─── Types ────────────────────────────────────────────────────────────────────

interface FeatureItem {
  id: string
  label: string
  icon: string
  highlight: boolean
}

interface PreviewImage {
  src: string
  alt: string
}

interface FeaturesProps {
  heading?: string
  headingHighlight?: string
  headingSuffix?: string
  description?: string
  previewImage?: PreviewImage
  items?: FeatureItem[]
}

// ─── Component ────────────────────────────────────────────────────────────────

const featuresData = siteData.features

export function Features({
  heading = featuresData.heading,
  headingHighlight = featuresData.headingHighlight,
  headingSuffix = featuresData.headingSuffix,
  description = featuresData.description,
  previewImage = featuresData.previewImage,
  items = featuresData.items,
}: FeaturesProps) {
  return (
    <section id="features" className="flex gap-[63px] pt-[29px] pr-[29px] pb-[30px] pl-[23px] lg:pt-[43px] lg:pb-[108px] items-center xl:pt-[43px] xl:pb-[108px] xl:px-[264px]">
      <div className="container mx-auto max-w-7xl">
        <div className="items-center flex justify-center">
          <h2 className="text-[24px] md:text-[28px] lg:text-[30px] font-bold font-urbanist mb-3 md:mb-10 text-center justify-center leading-[30px]">
            {heading}{" "}
            <span className="text-primary-500">{headingHighlight}</span>{" "}
            {headingSuffix}
          </h2>
        </div>

        {/* Feature Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-15 md:mb-6">
          {items.map((feature) => (
            <div
              key={feature.id}
              className={`flex items-center gap-2 px-2 py-2 rounded-full text-[16px] leading-[28px] font-urbanist font-bold md:text-[18px] md:leading-[26px] lg:text-[18px] lg:leading-[28px] ${
                feature.highlight ? "text-primary-500" : "text-gray-700"
              }`}
            >
              <Image src={feature.icon} alt={feature.label} width={25} height={25} />
              {feature.label}
            </div>
          ))}
        </div>

        {/* Feature Preview */}
        <div className="mx-auto">
          <p className="text-center text-[16px] leading-[28px] font-urbanist md:text-[18px] md:leading-[26px] lg:text-[20px] lg:leading-[28px] text-gray-700 max-w-5xl mx-auto mb-4 md:mb-6">
            {description}
          </p>
          <div className="flex w-full max-w-auto h-[668px] px-[55px] py-[31px] items-center justify-center gap-[10px] rounded-[25px] bg-primary-100 mx-auto lg:max-w-auto lg:w-auto lg:h-[724px] lg:px-0 lg:pt-[35px] lg:pb-[34px] lg:self-stretch">
            <div className="w-[250px] h-[599px] shrink-0 aspect-[48/115] lg:w-[273.205px] lg:h-[655px] lg:aspect-[78/187] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src={previewImage.src}
                alt={previewImage.alt}
                width={1000}
                height={1000}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
