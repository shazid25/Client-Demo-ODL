import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { HelpCircle, ChevronDown } from 'lucide-react';
import './FAQSection.css';

const faqs = [
  {
    q: 'What exactly is The LTV Game?',
    a: "The LTV Game is an elite-level academy designed for marketers, media buyers, and brand owners who are ready to build and monetize high-value digital assets. It's a complete system — not just a course — that teaches you how to generate your own calls and leads for under $5.",
  },
  {
    q: 'Do I need prior experience in insurance or affiliate marketing?',
    a: 'No. The system is designed for both beginners and experienced marketers. The step-by-step training, done-for-you templates, and private strategy call ensure you can get started regardless of your current skill level.',
  },
  {
    q: 'What is AEP/OEP and why does it matter?',
    a: "AEP (Annual Enrollment Period) and OEP (Open Enrollment Period) run from October 1 through March 31. This is when seniors actively search for health insurance plans, creating massive demand. It's the highest-earning season for insurance affiliates.",
  },
  {
    q: 'How is this different from buying leads?',
    a: "Instead of buying expensive, shared leads from a vendor, you'll learn to generate your own exclusive leads at a fraction of the cost. You own the traffic, the data, and the brand — giving you complete control over your business.",
  },
  {
    q: 'How quickly can I see results?',
    a: 'Results vary based on effort and experience. Many members launch their first campaigns within the first week. The done-for-you templates and campaign assets help you skip weeks of setup work.',
  },
  {
    q: 'Can I use this system outside of insurance?',
    a: "Absolutely. The system works for any vertical — health, auto, life, home insurance, and even non-insurance products. Once you master the framework, you can apply it to any offer in any niche.",
  },
  {
    q: 'What do I get with my membership?',
    a: 'You get access to six pillars: The Operating System (core training), Campaign Asset Vault (templates & creatives), Playbook Library (advanced guides), The War Room (live strategy calls), a Private 1-on-1 Strategy Call, and the Operator Community (Skool group). Total value: $11,664.',
  },
  {
    q: 'How does the payment work?',
    a: 'You have two options: a single annual payment of $997 (best value), or split it into two payments of $550 each. Both options give you one full year of Premium access to everything inside The LTV Game.',
  },
];

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <div className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}>
      <button className="faq-item__trigger" onClick={onToggle} id={`faq-${faq.q.replace(/\s/g, '-').slice(0, 20)}`}>
        <span className="faq-item__question">{faq.q}</span>
        <ChevronDown size={20} className="faq-item__chevron" />
      </button>
      <div className="faq-item__content">
        <div className="faq-item__answer">
          <p>{faq.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const sectionRef = useScrollReveal();
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="section" id="faq" ref={sectionRef}>
      <div className="container container--narrow">
        <div className="section-header">
          <div className="section-badge animate-fade-up">
            <HelpCircle size={14} />
            FAQ
          </div>
          <h2 className="section-title animate-fade-up animate-delay-1">
            Frequently Asked Questions
          </h2>
          <p className="section-subtitle animate-fade-up animate-delay-2">
            Got questions? We've got answers. If you don't see yours here, 
            book a free strategy call and we'll answer it live.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className={`animate-fade-up animate-delay-${Math.min(index + 1, 8)}`}>
              <FAQItem
                faq={faq}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
