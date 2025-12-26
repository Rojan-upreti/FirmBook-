import Navigation from '@/components/Navigation'
import Hero from '@/components/sections/Hero'
import ProblemStatement from '@/components/sections/ProblemStatement'
import SolutionOverview from '@/components/sections/SolutionOverview'
import Differentiation from '@/components/sections/Differentiation'
import IdealCustomerProfile from '@/components/sections/IdealCustomerProfile'
import SocialProof from '@/components/sections/SocialProof'
import HowItWorks from '@/components/sections/HowItWorks'
import FinalCTA from '@/components/sections/FinalCTA'
import Footer from '@/components/sections/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <div id="features">
        <ProblemStatement />
        <SolutionOverview />
        <Differentiation />
        <IdealCustomerProfile />
      </div>
      <SocialProof />
      <div id="how-it-works">
        <HowItWorks />
      </div>
      <FinalCTA />
      <Footer />
    </main>
  )
}

