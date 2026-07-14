import { useScrollReveal } from '../hooks/useScrollReveal';
import { Network, ActivitySquare, LayoutTemplate } from 'lucide-react';
import './HowItWorks.css';

export default function HowItWorks() {
  const sectionRef = useScrollReveal();

  return (
    <section className="section section--light process-section" id="how-it-works" ref={sectionRef}>
      <div className="container">
        
        <div className="section-header">
          <h2 className="section-title text-center">THE COMPLETE SYSTEM</h2>
        </div>

        <div className="process-grid">
          
          {/* Step 1 */}
          <div className="process-card animate-fade-up animate-delay-1">
            <div className="process-card__number">01</div>
            <div className="process-card__icon-wrap">
              <Network className="process-card__icon" size={28} />
            </div>
            <h3 className="process-card__title">The Setup</h3>
            <p className="process-card__desc">
              Sign up as a partner with an Affiliate Network. They handle the advertiser relationships 
              (like SeniorAngel.com) and pay you commissions on a "Net30" basis when you generate a lead. 
              You don't talk to anyone; you just focus on the marketing.
            </p>
          </div>

          {/* Step 2 */}
          <div className="process-card animate-fade-up animate-delay-2">
            <div className="process-card__number">02</div>
            <div className="process-card__icon-wrap">
              <ActivitySquare className="process-card__icon" size={28} />
            </div>
            <h3 className="process-card__title">The Tracker</h3>
            <p className="process-card__desc">
              Without proper tracking, you're flying blind. We use tools like Voluum or Redtrack to monitor 
              CPC (Cost Per Click) vs EPC (Earnings Per Click). Once a campaign is converting, you scale it.
            </p>
          </div>

          {/* Step 3 */}
          <div className="process-card animate-fade-up animate-delay-3">
            <div className="process-card__number">03</div>
            <div className="process-card__icon-wrap">
              <LayoutTemplate className="process-card__icon" size={28} />
            </div>
            <h3 className="process-card__title">Ads & Landing Pages</h3>
            <p className="process-card__desc">
              Don't reinvent the wheel. We use the Facebook Ad Library to model winning creatives for 
              offers like "Flex Cards" for seniors. We pair these with simple, high-converting landing pages 
              with clear calls-to-action.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
