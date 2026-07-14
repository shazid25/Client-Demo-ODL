import { useScrollReveal } from '../hooks/useScrollReveal';
import { CheckCircle2, XCircle, ArrowRight, Lock } from 'lucide-react';
import './PricingSection.css';

export default function PricingSection({ onOpenPopup }) {
  const sectionRef = useScrollReveal();

  return (
    <section className="section pricing-section section--light" id="pricing" ref={sectionRef}>
      <div className="container">
        
        <div className="section-header">
          <h2 className="section-header__title animate-fade-up">THE CHOICE IS YOURS</h2>
        </div>

        <div className="pricing-grid">
          
          {/* Option 1: DIY */}
          <div className="pricing-card pricing-card--diy animate-fade-up animate-delay-1">
            <h3 className="pricing-card__title">Option 1: Keep Guessing</h3>
            <p className="pricing-card__desc">Try to figure this out on your own and hope something works.</p>
            
            <div className="pricing-card__cost">
              Cost: Time + Frustration
            </div>

            <ul className="pricing-card__list">
              <li className="pricing-card__list-item pricing-card__list-item--cross">
                <XCircle size={20} />
                <span>Piece it together yourself</span>
              </li>
              <li className="pricing-card__list-item pricing-card__list-item--cross">
                <XCircle size={20} />
                <span>Weeks of trial and error</span>
              </li>
              <li className="pricing-card__list-item pricing-card__list-item--cross">
                <XCircle size={20} />
                <span>Stuck on tracking setup</span>
              </li>
              <li className="pricing-card__list-item pricing-card__list-item--cross">
                <XCircle size={20} />
                <span>No support</span>
              </li>
              <li className="pricing-card__list-item pricing-card__list-item--cross">
                <XCircle size={20} />
                <span>Keep buying expensive leads</span>
              </li>
            </ul>
          </div>

          {/* Option 2: Premium */}
          <div className="pricing-card pricing-card--premium animate-fade-up animate-delay-2">
            <div className="pricing-card__badge">MOST POPULAR</div>
            <h3 className="pricing-card__title text-red">Option 2: Join The LTV Game</h3>
            <p className="pricing-card__desc">Get the complete system delivered to you and start generating leads.</p>
            
            <div className="pricing-card__price-box">
              <div className="pricing-card__strike">
                <span>$11,664</span>
                <span>$5,000</span>
                <span>$2,500</span>
              </div>
              <div className="pricing-card__price">$997</div>
              <div className="pricing-card__subtext">One Full Year of Premium Access</div>
            </div>

            <ul className="pricing-card__list">
              <li className="pricing-card__list-item pricing-card__list-item--check">
                <CheckCircle2 size={20} />
                <span>Get the complete system</span>
              </li>
              <li className="pricing-card__list-item pricing-card__list-item--check">
                <CheckCircle2 size={20} />
                <span>Templates done for you</span>
              </li>
              <li className="pricing-card__list-item pricing-card__list-item--check">
                <CheckCircle2 size={20} />
                <span>Step-by-step setup guides</span>
              </li>
              <li className="pricing-card__list-item pricing-card__list-item--check">
                <CheckCircle2 size={20} />
                <span>Private strategy call + community</span>
              </li>
              <li className="pricing-card__list-item pricing-card__list-item--check">
                <CheckCircle2 size={20} />
                <span>Get your own leads for under $5</span>
              </li>
            </ul>

            <button onClick={onOpenPopup} className="btn btn--orange btn--lg pricing-btn">
              GET ONE FULL YEAR ACCESS <ArrowRight size={20} />
            </button>

            <div className="pricing-payment-options">
              <Lock size={12} style={{display: 'inline', marginRight: '4px'}}/>
              Secure Checkout • Or choose 2 payments of $550
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
