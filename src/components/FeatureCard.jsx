import React from 'react';
import './FeatureCard.css';

export default function FeatureCard({ icon: Icon, title, description, color = 'primary' }) {
  return (
    <div className={`feature-card glass-card border-${color}`}>
      <div className={`feature-icon-wrapper icon-bg-${color}`}>
        {Icon && <Icon className="feature-icon" size={24} />}
      </div>
      <h3 className="feature-card-title">{title}</h3>
      <p className="feature-card-desc">{description}</p>
    </div>
  );
}
