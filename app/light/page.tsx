import AnnouncementBar from '@/components/AnnouncementBar'
import Header from '@/components/Header'
import HeroLight from '@/components/HeroLight'
import SocialProof from '@/components/SocialProof'
import Features from '@/components/Features'
import DemoSection from '@/components/DemoSection'
import SmartComments from '@/components/SmartComments'
import ConnectionLimits from '@/components/ConnectionLimits'
import SafetySection from '@/components/SafetySection'
import WhyLiseller from '@/components/WhyLiseller'
import UseCases from '@/components/UseCases'
import CommentsExamples from '@/components/CommentsExamples'
import Pricing from '@/components/Pricing'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'
export default function LightHomePage() {
  return (
    <main className="min-h-screen">
      <AnnouncementBar />
      <Header />
      <HeroLight />
      <SocialProof />
      <Features />
      <DemoSection />
      <SmartComments />
      <ConnectionLimits />
      <SafetySection />
      <WhyLiseller />
      <UseCases />
      <CommentsExamples />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  )
}
