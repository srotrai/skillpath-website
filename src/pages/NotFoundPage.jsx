import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowLeft } from 'lucide-react';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <div className="not-found-page fade-in">
      <div className="glow-orb nf-orb-1"></div>
      <div className="glow-orb nf-orb-2"></div>
      
      <div className="container nf-container">
        <div className="nf-visual">
          <div className="compass-lost-wrapper">
            <Compass className="compass-lost-icon" size={80} />
            <div className="radar-wave wave-1"></div>
            <div className="radar-wave wave-2"></div>
          </div>
          <h1 className="nf-code">404</h1>
        </div>

        <div className="nf-content">
          <h2>Lost Your Path?</h2>
          <p>
            The page you are looking for doesn't exist, has been moved, or is temporarily unavailable. Let's get you back on track to mastering your skills.
          </p>
          <Link to="/" className="btn btn-primary btn-nf">
            <ArrowLeft size={16} /> Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
