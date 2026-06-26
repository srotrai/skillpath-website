import React from 'react';
import { Star, Quote } from 'lucide-react';
import './TestimonialSection.css';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    role: 'Frontend Engineer at Google',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    content: 'SkillPath completely changed my career trajectory. The structured roadmap kept me focused, and the hands-on projects gave me a portfolio that actually impressed recruiters. I landed my dream role within six months!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Marcus Chen',
    role: 'Self-Taught AI Developer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    content: 'The machine learning path on SkillPath is top-tier. Unlike other platforms that just show video lectures, SkillPath makes you write real code and deploy actual models. The mentorship community was incredibly supportive.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Elena Rostova',
    role: 'Product Designer at Stripe',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    content: 'Transitioning from print design to digital product design felt overwhelming until I found SkillPath. The visual path and real-world design challenges bridged the gap beautifully. Highly recommend to anyone looking to level up.',
    rating: 5,
  },
];

export default function TestimonialSection() {
  return (
    <section className="testimonials section-padding">
      <div className="glow-orb testimonials-orb"></div>
      
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Real Impact</span>
          <h2 className="section-title">Loved By Ambitious Learners</h2>
          <p className="section-desc">
            See how SkillPath members have navigated their career transformations and landed roles at world-class companies.
          </p>
        </div>

        <div className="grid grid-3 testimonials-grid">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card glass-card">
              <Quote className="quote-icon" />
              
              <div className="rating-stars">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="star-icon" size={16} fill="currentColor" />
                ))}
              </div>
              
              <p className="testimonial-content">"{testimonial.content}"</p>
              
              <div className="testimonial-user">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="user-avatar"
                  onError={(e) => {
                    // Fallback to initial if image fails
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(testimonial.name)}&background=6366F1&color=fff`;
                  }}
                />
                <div className="user-details">
                  <h4 className="user-name">{testimonial.name}</h4>
                  <span className="user-role">{testimonial.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
