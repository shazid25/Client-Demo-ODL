import { useScrollReveal } from '../hooks/useScrollReveal';
import ad1 from '../assets/ad1.png';
import ad2 from '../assets/ad2.png';
import ad3 from '../assets/ad3.png';
import ad4 from '../assets/ad4.png';
import './AdsSection.css';

export default function AdsSection() {
  const sectionRef = useScrollReveal();

  return (
    <section className="section ads-section" id="ads" ref={sectionRef}>
      <div className="container">
        
        <div className="section-header">
          <h2 className="section-title">THE ADS & LANDING PAGES</h2>
          <p className="section-subtitle">
            The fastest way to see what ads and landing pages are working well is to go to: The Facebook Ad Library. 
            Search for ads using the term "Flex Card".
          </p>
        </div>

        <div className="ads-examples animate-fade-up">
          <h3 className="ads-subtitle">EXAMPLE OF ADS</h3>
          <div className="ads-grid">
            <div className="ad-card">
              <img src={ad1} alt="Ad Example 1" className="ad-card__image" />
            </div>
            <div className="ad-card">
              <img src={ad2} alt="Ad Example 2" className="ad-card__image" />
            </div>
            <div className="ad-card">
              <img src={ad3} alt="Ad Example 3" className="ad-card__image" />
            </div>
            <div className="ad-card">
              <img src={ad4} alt="Ad Example 4" className="ad-card__image" />
            </div>
          </div>
        </div>



      </div>
    </section>
  );
}
