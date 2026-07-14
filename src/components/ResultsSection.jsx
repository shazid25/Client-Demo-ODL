import { useScrollReveal } from '../hooks/useScrollReveal';
import { Target, Users, DollarSign, TrendingDown } from 'lucide-react';
import './ResultsSection.css';

export default function ResultsSection() {
  const sectionRef = useScrollReveal();

  return (
    <section className="section results-section" id="results" ref={sectionRef}>
      <div className="container">
        
        {/* Header */}
        <div className="results-header animate-fade-up">
          <div className="results-badge">AUTHORITY & CREDIBILITY</div>
          <h2 className="results-title">
            REAL RESULTS. <span className="text-red">PROVEN SYSTEM.</span>
          </h2>
          <p className="results-subtitle">
            I've already done the trial and error so you don't have to. Here is what we've accomplished 
            in performance marketing, media buying, and lead generation.
          </p>
        </div>

        {/* Global Stats Grid */}
        <div className="results-stats-grid animate-fade-up animate-delay-1">
          <div className="stat-card">
            <Users className="stat-card__icon" size={32} />
            <div className="stat-card__value">1.2M+</div>
            <div className="stat-card__label">Leads Generated</div>
          </div>
          <div className="stat-card">
            <DollarSign className="stat-card__icon" size={32} />
            <div className="stat-card__value">$50M+</div>
            <div className="stat-card__label">In Revenue</div>
          </div>
          <div className="stat-card">
            <TrendingDown className="stat-card__icon" size={32} />
            <div className="stat-card__value">Under $5</div>
            <div className="stat-card__label">Average Cost Per Lead</div>
          </div>
          <div className="stat-card">
            <Target className="stat-card__icon" size={32} />
            <div className="stat-card__value">200+</div>
            <div className="stat-card__label">Client Success Stories</div>
          </div>
        </div>

        {/* Client Testimonial */}
        <div className="results-card animate-fade-up animate-delay-2">
          
          <div className="results-card__left">
            <p className="results-card__quote">
              "They helped me go from paying $30–$50 per lead to getting calls and leads for under $5. 
              The system just works — I used the templates, personalized them, and scaled my agency."
            </p>
            
            <div className="results-author">
              <div className="results-author__avatar">M</div>
              <div className="results-author__info">
                <strong>Mari R.</strong>
                <span>Independent Insurance Agent</span>
              </div>
            </div>
          </div>

          <div className="results-card__right">
            <div className="results-stat-box">
              <div className="results-stat-number text-red">85%</div>
              <div className="results-stat-label">Reduction in Lead Cost</div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
