import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Compass, Sparkles, Code, Brain, Target } from 'lucide-react';
import './HeroSection.css';

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <header className="hero">
      <div className="glow-orb hero-orb-1"></div>
      <div className="glow-orb hero-orb-2"></div>

      <div className="container hero-container">
        <div className="hero-content fade-in">
          <div className="hero-badge">
            <Sparkles size={14} className="badge-icon" />
            <span>Empowering Next-Gen Professionals</span>
          </div>
          
          <h1 className="hero-title">
            Master In-Demand Skills. <br />
            <span className="gradient-text">Shape Your Future.</span>
          </h1>
          
          <p className="hero-desc">
            Navigate your career transition with curated learning paths, hands-on projects, and real-time mentorship designed to take you from beginner to industry-ready.
          </p>
          
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => navigate('/contact')}>
              Get Started Now <ArrowRight size={18} />
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/about')}>
              Learn More
            </button>
          </div>
        </div>

        <div className="hero-visual fade-in">
          <div className="visual-card glass-card">
            <div className="visual-card-header">
              <span className="window-dot red"></span>
              <span className="window-dot yellow"></span>
              <span className="window-dot green"></span>
              <span className="window-title">SkillPath Dashboard</span>
            </div>
            
            <div className="visual-card-body">
              <div className="path-node active">
                <div className="node-icon-wrapper">
                  <Code size={18} />
                </div>
                <div className="node-info">
                  <h5>Frontend Engineering</h5>
                  <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{ width: '75%' }}></div>
                  </div>
                </div>
                <span className="node-status">75% Done</span>
              </div>

              <div className="path-node active">
                <div className="node-icon-wrapper accent">
                  <Brain size={18} />
                </div>
                <div className="node-info">
                  <h5>Machine Learning</h5>
                  <div className="progress-bar-bg">
                    <div className="progress-bar-fill accent" style={{ width: '45%' }}></div>
                  </div>
                </div>
                <span className="node-status">45% Done</span>
              </div>

              <div className="path-node">
                <div className="node-icon-wrapper muted">
                  <Target size={18} />
                </div>
                <div className="node-info">
                  <h5>System Design</h5>
                  <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{ width: '0%' }}></div>
                  </div>
                </div>
                <span className="node-status">Locked</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
