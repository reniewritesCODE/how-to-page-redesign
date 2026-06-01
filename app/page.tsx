import TopNav from '@/components/top-nav'
import HeroSection from '@/components/hero-section'
import FeaturedShowcase from '@/components/featured-showcase'
import MarqueeSection from '@/components/marquee-section'
import GuidesGrid from '@/components/guides-grid'
import Footer from '@/components/footer'

export default function Page() {
  return (
    <main className="min-h-screen">
      <TopNav />
      <div className="max-w-[1400px] mx-auto px-5 md:px-16 py-12 pt-[100px]">
        <HeroSection />
        <FeaturedShowcase />
        <MarqueeSection />
        <GuidesGrid />
      </div>
      <Footer />
    </main>
  )
}


