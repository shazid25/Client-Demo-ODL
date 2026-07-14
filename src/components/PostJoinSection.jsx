import { useScrollReveal } from '../hooks/useScrollReveal';
import { Mail, Users, MonitorPlay, Calendar } from 'lucide-react';
import './PostJoinSection.css';

export default function PostJoinSection() {
  const sectionRef = useScrollReveal();

  return (
    <section className="section post-join-section" id="post-join" ref={sectionRef}>
      <div className="container">
        
        <div className="section-header">
          <h2 className="section-header__title animate-fade-up">WHAT HAPPENS AFTER YOU JOIN</h2>
          <p className="section-header__desc animate-fade-up animate-delay-1">
            Don't try to consume everything at once. Start with the foundation, then build from there. 
            Here is your exact roadmap the moment you enroll.
          </p>
        </div>

        <div className="post-join-grid">
          
          <div className="post-join-card animate-fade-up animate-delay-1">
            <div className="post-join-card__icon-wrap">
              <Mail size={24} />
            </div>
            <h3 className="post-join-card__title">1. Check Your Email</h3>
            <p className="post-join-card__desc">
              You'll receive an email with your login instructions within minutes to create your LTV Game account.
            </p>
          </div>

          <div className="post-join-card animate-fade-up animate-delay-2">
            <div className="post-join-card__icon-wrap">
              <Users size={24} />
            </div>
            <h3 className="post-join-card__title">2. Join the Community</h3>
            <p className="post-join-card__desc">
              Enter the Skool community and introduce yourself. You'll meet other operators on the exact same journey.
            </p>
          </div>

          <div className="post-join-card animate-fade-up animate-delay-3">
            <div className="post-join-card__icon-wrap">
              <MonitorPlay size={24} />
            </div>
            <h3 className="post-join-card__title">3. Watch the OS Training</h3>
            <p className="post-join-card__desc">
              Start with The LTV Game Operating System — it's the foundation everything else is built on. Then review the Blueprint Library.
            </p>
          </div>

          <div className="post-join-card animate-fade-up animate-delay-4">
            <div className="post-join-card__icon-wrap">
              <Calendar size={24} />
            </div>
            <h3 className="post-join-card__title">4. Book Your Call</h3>
            <p className="post-join-card__desc">
              Schedule your Private 1-on-1 Strategy Call. We'll map out your exact next steps to getting leads under $5.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
