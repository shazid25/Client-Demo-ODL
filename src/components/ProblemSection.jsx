import { useScrollReveal } from '../hooks/useScrollReveal';
import { AlertCircle, DollarSign, Database, Shuffle, TrendingDown, HelpCircle } from 'lucide-react';
import './ProblemSection.css';

const problems = [
  {
    icon: DollarSign,
    title: 'Expensive Leads',
    description: 'Paying $30–$50+ per lead that may not even convert. Your margins shrink before you start.',
  },
  {
    icon: Database,
    title: 'Shared Data',
    description: 'Buying leads that 5 other agents are also calling. The customer is already exhausted.',
  },
  {
    icon: Shuffle,
    title: 'No System',
    description: 'Piecing together random tactics from YouTube. No cohesive strategy, no predictable results.',
  },
  {
    icon: TrendingDown,
    title: 'Unpredictable Revenue',
    description: "Good months and bad months with no pattern. You can't scale what you can't measure.",
  },
  {
    icon: HelpCircle,
    title: 'No Ownership',
    description: "You don't own the data, the funnel, or the brand. You're building on rented land.",
  },
  {
    icon: AlertCircle,
    title: 'Information Overload',
    description: 'Courses, webinars, and gurus everywhere—but no clear, actionable roadmap to follow.',
  },
];

export default function ProblemSection() {
  const sectionRef = useScrollReveal();

  return (
    <section className="section section--alt" id="about" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <div className="section-badge animate-fade-up">
            <AlertCircle size={14} />
            The Problem
          </div>
          <h2 className="section-title animate-fade-up animate-delay-1">
            Sound Familiar?
          </h2>
          <p className="section-subtitle animate-fade-up animate-delay-2">
            Most insurance marketers and affiliates are stuck in a cycle of expensive leads, 
            shared data, and unpredictable revenue. There's a better way.
          </p>
        </div>

        <div className="problem-grid">
          {problems.map((problem, index) => (
            <div
              key={problem.title}
              className={`problem-card animate-fade-up animate-delay-${index + 1}`}
            >
              <div className="problem-card__icon">
                <problem.icon size={22} />
              </div>
              <h3 className="problem-card__title">{problem.title}</h3>
              <p className="problem-card__desc">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
