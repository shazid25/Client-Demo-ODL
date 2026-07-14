import { X } from 'lucide-react';
import './PopupForm.css';

export default function PopupForm({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-content" onClick={e => e.stopPropagation()}>
        <button className="popup-close" onClick={onClose}>
          <X size={24} />
        </button>
        
        <h2 className="popup-title">START YOUR JOURNEY</h2>
        <p className="popup-desc">
          Enter your details below to secure your spot and get instant access to the training.
        </p>

        <form className="popup-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input type="text" id="name" placeholder="John Doe" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" placeholder="john@example.com" required />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input type="tel" id="phone" placeholder="(555) 000-0000" required />
          </div>

          <button type="submit" className="btn btn--orange btn--lg popup-submit">
            COMPLETE REGISTRATION
          </button>
        </form>

        <p className="popup-secure">
          🔒 Your information is 100% secure.
        </p>
      </div>
    </div>
  );
}
