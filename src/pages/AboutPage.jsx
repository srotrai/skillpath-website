import React from 'react';
import { ShieldCheck, GraduationCap, Users, Trophy, ChevronRight } from 'lucide-react';
import './AboutPage.css';

export default function AboutPage() {
  const stats = [
    { value: '15,000+', label: 'Active Students' },
    { value: '93%', label: 'Employment Rate' },
    { value: '250+', label: 'Industry Mentors' },
    { value: '120+', label: 'Hiring Partners' },
  ];

  const values = [
    {
      icon: GraduationCap,
      title: 'Pedagogy First',
      desc: 'Our learning model is built around cognitive load theory and active practice, ensuring you actually absorb and retain the material.',
    },
    {
      icon: Users,
      title: 'Community Guided',
      desc: 'Learning alone is hard. Our vibrant, global community of students and mentors keeps you accountable, inspired, and connected.',
    },
    {
      icon: ShieldCheck,
      title: 'Industry Aligned',
      desc: 'We consult regularly with tech leaders and engineering managers to keep our paths up-to-date with current hiring standards.',
    },
    {
      icon: Trophy,
      title: 'Outcome Focused',
      desc: 'We measure our success solely by your success. Every roadmap is designed to lead directly to a portfolio that gets you hired.',
    },
  ];

  return (
    <div className="about-page fade-in">
      <div className="glow-orb about-orb-1"></div>
      <div className="glow-orb about-orb-2"></div>

      {/* Hero Header */}
      <section className="about-hero">
        <div className="container">
          <span className="section-subtitle">Our Story</span>
          <h1 className="about-title">Bridging the Gap Between <br /> Learning and <span className="gradient-text">Employment</span></h1>
          <p className="about-lead">
            SkillPath was founded in 2024 to solve a critical problem: traditional education is too slow, and online courses are too isolated. We built a platform that combines the structure of a bootcamp with the flexibility of self-paced learning.
          </p>
        </div>
      </section>

      {/* Stats Panel */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid glass-card">
            {stats.map((stat, idx) => (
              <div key={idx} className="stat-item">
                <h3 className="stat-value">{stat.value}</h3>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-section section-padding">
        <div className="container grid grid-2 mission-grid">
          <div className="mission-content">
            <h2 className="about-section-title">Our Core Mission</h2>
            <p className="about-text">
              We believe that high-quality, life-changing education should be accessible to everyone, everywhere. Our goal is to democratize career transitions into technology by offering premium, structured, and supported paths at a fraction of the cost of traditional bootcamps.
            </p>
            <p className="about-text">
              Whether you are a self-taught enthusiast, a college student looking for practical skills, or a professional aiming to pivot into a new field, SkillPath provides the exact blueprint and support system you need to succeed.
            </p>
          </div>
          <div className="mission-visual flex-center">
            <div className="mission-box glass-card">
              <h4 className="mission-box-title">The SkillPath Blueprint</h4>
              <ul className="mission-list">
                <li><ChevronRight size={16} className="list-arrow" /> Curated Step-by-Step Roadmaps</li>
                <li><ChevronRight size={16} className="list-arrow" /> Automated Code Evaluation</li>
                <li><ChevronRight size={16} className="list-arrow" /> Real-time Discord Community Access</li>
                <li><ChevronRight size={16} className="list-arrow" /> Personal Portfolio Case Studies</li>
                <li><ChevronRight size={16} className="list-arrow" /> Mock Interview Preparations</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="values-section section-padding">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Core Values</span>
            <h2 className="section-title">What Drives Our Work</h2>
            <p className="section-desc">
              These principles guide how we construct our curriculums, train our mentors, and support our students every single day.
            </p>
          </div>

          <div className="grid grid-2 values-grid">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div key={idx} className="value-card glass-card">
                  <div className="value-icon-wrapper">
                    <Icon size={24} />
                  </div>
                  <div className="value-content">
                    <h3 className="value-title">{val.title}</h3>
                    <p className="value-desc">{val.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
