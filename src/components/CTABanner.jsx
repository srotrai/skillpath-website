import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './CTABanner.css';

export default function CTABanner() {
  const navigate = useNavigate();

  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-wrapper gradient-bg-primary">
          <div className="cta-glow-1"></div>
          <div className="cta-glow-2"></div>
          
          <div className="cta-content">
            <h2 className="cta-title">Ready to Start Your Journey?</h2>
            <p className="cta-desc">
              Join thousands of learners who are already building their skills, completing projects, and launching successful new careers in tech.
            </p>
            <div className="cta-actions">
              <button className="btn btn-secondary btn-cta-light" onClick={() => navigate('/contact')}>
                Get Started Today <ArrowRight size={18} />
              </button>
              <button className="btn btn-secondary btn-cta-outline" onClick={() => navigate('/about')}>
                View Curriculums
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
