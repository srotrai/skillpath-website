import React from 'react';
import { Award, Target, MessageSquare, Compass } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import FeatureCard from '../components/FeatureCard';
import TestimonialSection from '../components/TestimonialSection';
import CTABanner from '../components/CTABanner';
import './LandingPage.css';

export default function LandingPage() {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <section className="features-section section-padding">
        <div className="glow-orb features-orb"></div>
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Why SkillPath?</span>
            <h2 className="section-title">Designed for Accelerated Growth</h2>
            <p className="section-desc">
              We combine high-quality educational design with active learning systems to help you gain true job-ready competence.
            </p>
          </div>

          <div className="grid grid-3 features-grid">
            <FeatureCard 
              icon={Compass} 
              title="Personalized Roadmaps" 
              description="No generic curriculums. We build step-by-step pathways tailored specifically to your background and career goals."
              color="primary"
            />
            <FeatureCard 
              icon={Target} 
              title="Hands-On Projects" 
              description="Build real, production-grade applications that show recruiters you have true practical engineering experience."
              color="secondary"
            />
            <FeatureCard 
              icon={MessageSquare} 
              title="1-on-1 Mentorship" 
              description="Get unstuck quickly and learn best practices with direct feedback and code reviews from senior developers."
              color="accent"
            />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialSection />

      {/* Call To Action Banner */}
      <CTABanner />
    </div>
  );
}
