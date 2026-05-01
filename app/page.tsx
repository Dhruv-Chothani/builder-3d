'use client'

import Header from '@/components/header'
import Hero from '@/components/hero'
import FeaturedProperties from '@/components/featured-properties'
import PropertyShowcase from '@/components/property-showcase'
import WhyChooseUs from '@/components/why-choose-us'
import Testimonials from '@/components/testimonials'
import ContactSection from '@/components/contact-section'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="bg-background text-foreground">
      <Header />
      <Hero />
      <FeaturedProperties />
      <PropertyShowcase />
      <WhyChooseUs />
      <Testimonials />
      <ContactSection />
      <Footer />
    </main>
  )
}
