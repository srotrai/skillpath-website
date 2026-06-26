import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Twitter, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing to our newsletter!');
    e.target.reset();
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="grid grid-4 footer-grid">
          {/* Brand Info */}
          <div className="footer-col brand-col">
            <Link to="/" className="footer-logo">
              <Compass className="logo-icon" />
              <span>Skill<span className="logo-accent">Path</span></span>
            </Link>
            <p className="footer-desc">
              Empowering individuals to master high-demand technical skills and navigate their unique path to professional success.
            </p>
            <div className="social-links">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="social-link">
                <Twitter size={18} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="social-link">
                <Github size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-link">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="footer-col">
            <h4 className="footer-title">Contact</h4>
            <ul className="footer-info">
              <li>
                <MapPin size={16} className="info-icon" />
                <span>123 Innovation Way, Tech City, TC 94016</span>
              </li>
              <li>
                <Phone size={16} className="info-icon" />
                <span>+1 (555) 019-2834</span>
              </li>
              <li>
                <Mail size={16} className="info-icon" />
                <span>support@skillpath.dev</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="footer-col newsletter-col">
            <h4 className="footer-title">Newsletter</h4>
            <p className="newsletter-desc">Stay updated with the latest courses, insights, and tech trends.</p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="newsletter-input" 
                required 
                aria-label="Email for newsletter subscription"
              />
              <button type="submit" className="btn btn-accent btn-subscribe">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} SkillPath Inc. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
