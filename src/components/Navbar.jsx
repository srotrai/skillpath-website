import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Compass, Menu, X, ArrowRight } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <Compass className="logo-icon" />
          <span>Skill<span className="logo-accent">Path</span></span>
        </Link>

        {/* Desktop Navigation */}
        <div className="navbar-links">
          <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Contact
          </NavLink>
        </div>

        <div className="navbar-actions">
          <button className="btn btn-primary btn-nav" onClick={() => { closeMenu(); navigate('/contact'); }}>
            Get Started <ArrowRight size={16} />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="navbar-toggle" onClick={toggleMenu} aria-label="Toggle Navigation Menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-drawer ${isOpen ? 'open' : ''}`}>
        <div className="mobile-links">
          <NavLink to="/" className={({ isActive }) => isActive ? "mobile-link active" : "mobile-link"} onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "mobile-link active" : "mobile-link"} onClick={closeMenu}>
            About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? "mobile-link active" : "mobile-link"} onClick={closeMenu}>
            Contact
          </NavLink>
          <button className="btn btn-primary btn-mobile-cta" onClick={() => { closeMenu(); navigate('/contact'); }}>
            Get Started <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </nav>
  );
}
