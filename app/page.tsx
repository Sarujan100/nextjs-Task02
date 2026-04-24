import {
  Header,
  Hero,
  Features,
  HowItWorks,
  WhoBenefits,
  Testimonials,
  Pricing,
  FAQ,
  Footer,
} from "@/components/landing"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <WhoBenefits />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  )
}
