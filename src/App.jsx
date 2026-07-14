import { useState, useEffect } from 'react';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ResultsSection from './components/ResultsSection';
import HowItWorks from './components/HowItWorks';
import MetricsSection from './components/MetricsSection';
import AdsSection from './components/AdsSection';
import PremiumSection from './components/PremiumSection';
import PricingSection from './components/PricingSection';
import PostJoinSection from './components/PostJoinSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import PopupForm from './components/PopupForm';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
    // Open the popup immediately when the user visits the site
    const timer = setTimeout(() => {
      setIsPopupOpen(true);
    }, 500); // Small delay to let the page render first
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        {/* Phase 1: Opening */}
        <Hero onOpenPopup={() => setIsPopupOpen(true)} />
        
        {/* Phase 2: Authority & Credibility */}
        <ResultsSection />
        
        {/* Phase 3: The Setup */}
        <HowItWorks />
        
        {/* Phase 4: The Metrics */}
        <MetricsSection />

        {/* Phase 5: Ads & Landing Pages */}
        <AdsSection />
        
        {/* Phase 6: What's Inside & Value */}
        <PremiumSection />
        
        {/* Phase 7: Price Anchor & Offer */}
        <PricingSection onOpenPopup={() => setIsPopupOpen(true)} />
        
        {/* Phase 8: Post-Join Instructions */}
        <PostJoinSection />

        {/* Final CTA / How I Get Paid */}
        <CTASection onOpenPopup={() => setIsPopupOpen(true)} />
        
      </main>
      <Footer />
      
      <PopupForm isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </>
  );
}
