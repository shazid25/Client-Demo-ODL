import { useScrollReveal } from '../hooks/useScrollReveal';
import { 
  Laptop, 
  FolderOpen, 
  BookOpen, 
  ShieldAlert, 
  PhoneCall, 
  Users 
} from 'lucide-react';
import './PremiumSection.css';

const pillars = [
  {
    icon: Laptop,
    title: 'The Operating System',
    desc: 'Core training on the complete customer acquisition system. Learn how traffic, tracking, and follow-up connect.',
    value: '$1,894'
  },
  {
    icon: FolderOpen,
    title: 'Campaign Asset Vault',
    desc: 'Landing pages, creatives, and templates that are already done for you. No blank page. No guessing.',
    value: '$3,185'
  },
  {
    icon: BookOpen,
    title: 'Playbook Library',
    desc: 'Deep-dive training on tracking, SMS, pay-per-call, and monetization so you know exactly how to scale.',
    value: '$1,588'
  },
  {
    icon: ShieldAlert,
    title: 'The War Room',
    desc: 'Live strategy calls and expert sessions where we cover exactly what is working right now in the market.',
    value: '$1,997'
  },
  {
    icon: PhoneCall,
    title: 'Private Strategy Call',
    desc: 'A 1-on-1 session with me to review your setup, identify your fastest path to profit, and map out your next steps.',
    value: '$1,500'
  },
  {
    icon: Users,
    title: 'Operator Community',
    desc: 'A private Skool group of other business owners and marketers all learning and implementing the same system.',
    value: '$1,500'
  }
];

export default function PremiumSection() {
  const sectionRef = useScrollReveal();

  return (
    <section className="section premium-section" id="premium" ref={sectionRef}>
      <div className="container">
        
        <div className="section-header">
          <div className="section-badge animate-fade-up">
            THE LTV GAME PREMIUM
          </div>
          <h2 className="section-header__title animate-fade-up animate-delay-1">
            EVERYTHING YOU NEED TO <span className="text-red">SCALE</span>
          </h2>
          <p className="section-header__desc animate-fade-up animate-delay-2">
            Most people try to piece it together themselves, get stuck on tracking, and quit. 
            The LTV Game gives you the complete system delivered directly to you.
          </p>
        </div>

        <div className="premium-grid">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div 
                key={index} 
                className={`premium-card animate-fade-up animate-delay-${(index % 4) + 1}`}
              >
                <div className="premium-card__icon-wrap">
                  <Icon size={24} />
                </div>
                <h3 className="premium-card__title">{pillar.title}</h3>
                <p className="premium-card__desc">{pillar.desc}</p>
                <div className="premium-card__value">
                  Value: {pillar.value}
                </div>
              </div>
            );
          })}
        </div>

        <div className="premium-total animate-scale">
          <div className="premium-total__label">TOTAL SYSTEM VALUE</div>
          <div className="premium-total__value">$11,664</div>
        </div>

      </div>
    </section>
  );
}
