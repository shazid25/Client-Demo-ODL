import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowRight, PlayCircle } from 'lucide-react';
import './Hero.css';

export default function Hero({ onOpenPopup }) {
  const sectionRef = useScrollReveal();

  return (
    <section className="hero" id="hero" ref={sectionRef}>
      <div className="container hero__content">
        
        {/* Top small badge */}
        <div className="hero__badge animate-fade-up">
          <span className="hero__badge-dot"></span>
          FREE ONLINE TRAINING
        </div>

        {/* Massive Headline */}
        <h1 className="hero__title animate-fade-up animate-delay-1">
          <span className="hero__title-dark">FREE WEBINAR.</span>
          <br />
          <span className="hero__title-dark">PROMOTE INSURANCE.</span>
          <br />
          <span className="hero__title-red">MAKE $1,000's.</span>
        </h1>

        {/* Subheadline */}
        <div className="hero__subtitle animate-fade-up animate-delay-2">
          <p className="hero__subtitle-bold">Learn how to build your own sales funnel, generate your own leads, and monetize your data.</p>
        </div>

        {/* CTA Area */}
        <div className="hero__cta-area animate-scale animate-delay-3">
          <button onClick={onOpenPopup} className="btn btn--orange btn--lg hero__btn">
            <PlayCircle size={24} /> WATCH THE FREE TRAINING
          </button>
          <div className="hero__urgency">
            Stop buying expensive, shared data. Start building your own asset.
          </div>
        </div>

      </div>
    </section>
  );
}
