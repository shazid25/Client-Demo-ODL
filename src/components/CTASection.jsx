import { useScrollReveal } from '../hooks/useScrollReveal';
import { Calendar, DollarSign, ArrowRight } from 'lucide-react';
import './CTASection.css';

export default function CTASection({ onOpenPopup }) {
  const sectionRef = useScrollReveal();

  return (
    <section className="section cta-section" id="cta" ref={sectionRef}>
      <div className="container">
        
        {/* How Do I Get Paid Box */}
        <div className="payment-info animate-fade-up">
          <div className="payment-info__icon-wrap">
            <DollarSign size={32} />
          </div>
          <h2 className="payment-info__title">HOW DO I GET PAID?</h2>
          <p className="payment-info__desc">
            You will earn a commission based on a CPL (Cost-Per-Lead) model. You get paid each time a user 
            completes the form or calls the listed number for SeniorAngel.com.
          </p>
          <p className="payment-info__desc">
            Commissions are paid on a <strong>“Net30”</strong> basis, which means you receive payments every thirty (30) days.
          </p>
        </div>

        {/* CTA Card */}
        <div className="cta-card animate-scale animate-delay-1">
          <h2 className="cta-card__title">
            LEARN HOW TO GET INSURANCE INBOUND CALLS & LEADS UNDER $5.
          </h2>
          <p className="cta-card__desc">
            Book a FREE 30-Minute 1-on-1 Strategy Call with me directly:
          </p>
          
          <button 
            onClick={onOpenPopup}
            className="btn btn--orange btn--lg cta-card__btn"
          >
            <Calendar size={24} />
            BOOK FREE STRATEGY CALL <ArrowRight size={20} />
          </button>
        </div>

      </div>
    </section>
  );
}
