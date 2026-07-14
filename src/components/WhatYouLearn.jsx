import { useScrollReveal } from '../hooks/useScrollReveal';
import { CheckCircle2, Sparkles } from 'lucide-react';
import './WhatYouLearn.css';

const items = [
  'Generate your own calls & leads for under $5',
  'Build your own sales funnels from scratch',
  'Collect and monetize your user data',
  'Build your own O&O (Owned & Operated) brand',
  'Scale to $1,000+/day with proven campaigns',
  'Apply this system to ANY vertical — not just insurance',
  'Stop buying expensive, shared leads forever',
];

const forYou = [
  'Independent insurance agents',
  'Agency owners looking to cut lead costs',
  'Affiliate marketers & media buyers',
  'Digital marketers entering insurance',
  'Beginners looking for a proven system',
  'Anyone tired of buying expensive, shared data',
];

export default function WhatYouLearn() {
  const sectionRef = useScrollReveal();

  return (
    <section className="section" id="learn" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <div className="section-badge animate-fade-up">
            <Sparkles size={14} />
            Free Training
          </div>
          <h2 className="section-title animate-fade-up animate-delay-1">
            What You'll Discover
          </h2>
          <p className="section-subtitle animate-fade-up animate-delay-2">
            This free training reveals the complete affiliate marketing system 
            that powers thousands in commissions during AEP/OEP season.
          </p>
        </div>

        <div className="learn-layout">
          {/* What You'll Learn */}
          <div className="learn-card animate-fade-left animate-delay-2">
            <h3 className="learn-card__title">
              <Sparkles size={20} />
              What You'll Learn
            </h3>
            <ul className="learn-list">
              {items.map((item, i) => (
                <li key={i} className="learn-list__item">
                  <CheckCircle2 size={18} className="learn-list__icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Who This Is For */}
          <div className="learn-card learn-card--alt animate-fade-right animate-delay-3">
            <h3 className="learn-card__title">
              <Sparkles size={20} />
              This Is For You If...
            </h3>
            <ul className="learn-list">
              {forYou.map((item, i) => (
                <li key={i} className="learn-list__item">
                  <CheckCircle2 size={18} className="learn-list__icon learn-list__icon--orange" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="learn-card__note">
              <strong>This is NOT a get-rich-quick scheme.</strong>
              <br />
              This is a proven system for building a real business.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
