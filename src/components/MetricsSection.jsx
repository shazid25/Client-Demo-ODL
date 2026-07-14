import { useScrollReveal } from '../hooks/useScrollReveal';
import { AlertOctagon } from 'lucide-react';
import './MetricsSection.css';

const metrics = [
  { label: 'CPC', desc: 'Cost Per Click – The amount you spend/pay for each customer that visits your website.' },
  { label: 'EPC', desc: 'Earnings Per Click – The amount you’ve made per visitor versus the amount spent per click. *To be profitable your EPC must be higher than your CPC!' },
  { label: 'CPM', desc: 'Cost Per 1000 impressions – The amount you pay when 1,000 people have seen your advertisement.' },
  { label: 'CTR', desc: 'Click Through Ratio – Determines success. A good target CTR is 1% or higher. Anything lower means you have to make better ads.' },
  { label: 'CPA', desc: 'Cost Per Action - The amount paid when a user completes a desired action (like submitting a lead form).' },
  { label: 'CVR', desc: 'Conversion Ratio – The % of people who completed the designated action.' },
  { label: 'ROI', desc: 'Return On Investment - Total percentage of profit made after expenses.' }
];

export default function MetricsSection() {
  const sectionRef = useScrollReveal();

  return (
    <section className="section metrics-section section--light" id="metrics" ref={sectionRef}>
      <div className="container">
        
        <div className="section-header">
          <h2 className="section-title text-center">THE METRICS</h2>
          <p className="section-subtitle">
            Focus on these when running your campaigns.
          </p>
        </div>

        <div className="metrics-grid">
          {metrics.map((metric, i) => (
            <div key={i} className={`metric-card animate-fade-up animate-delay-${(i % 4) + 1}`}>
              <div className="metric-card__label">{metric.label}</div>
              <div className="metric-card__desc">{metric.desc}</div>
            </div>
          ))}
        </div>

        <div className="metrics-rule animate-scale">
          <AlertOctagon size={48} className="metrics-rule__icon" />
          <h3 className="metrics-rule__title">Once a campaign is converting, DO NOT TOUCH IT!!</h3>
          <p className="metrics-rule__desc">
            Keep it running, but make a replicate/duplicate/clone. Once the additional campaign is running, 
            target the specific Devices or Operating Systems that are converting.
          </p>
          <p className="metrics-rule__desc">
            If you want to make any changes, clone your campaign with a different bid and monitor it separately. 
            Run only campaigns that are performing well. If only 5 out of 10 are performing, pause the others 
            to focus on the high ROI campaigns.
          </p>
        </div>

      </div>
    </section>
  );
}
