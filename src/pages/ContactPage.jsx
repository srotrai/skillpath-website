import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react';
import './ContactPage.css';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field as the user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Simulate form submission
      setSubmittedName(formData.name);
      setSubmitted(true);
      // Clear form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
      setErrors({});
    }
  };

  return (
    <div className="contact-page fade-in">
      <div className="glow-orb contact-orb-1"></div>
      <div className="glow-orb contact-orb-2"></div>

      <div className="container contact-container section-padding">
        {/* Contact Info Column */}
        <div className="contact-info-col">
          <span className="section-subtitle">Get In Touch</span>
          <h1 className="contact-title">Let's Build Something <span className="gradient-text">Great</span></h1>
          <p className="contact-lead">
            Have questions about our paths, pricing, or corporate training options? Reach out to us, and our education advisors will respond within 24 hours.
          </p>

          <div className="info-cards">
            <div className="info-item-card glass-card">
              <div className="info-item-icon">
                <Mail size={20} />
              </div>
              <div className="info-item-text">
                <h5>Email Us</h5>
                <p>support@skillpath.dev</p>
                <p>admissions@skillpath.dev</p>
              </div>
            </div>

            <div className="info-item-card glass-card">
              <div className="info-item-icon accent">
                <Phone size={20} />
              </div>
              <div className="info-item-text">
                <h5>Call Us</h5>
                <p>+1 (555) 019-2834</p>
                <p>Mon - Fri, 9am - 6pm EST</p>
              </div>
            </div>

            <div className="info-item-card glass-card">
              <div className="info-item-icon secondary">
                <MapPin size={20} />
              </div>
              <div className="info-item-text">
                <h5>Our Campus</h5>
                <p>123 Innovation Way</p>
                <p>Tech City, TC 94016</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="contact-form-col">
          <div className="contact-form-card glass-card">
            {submitted ? (
              <div className="success-state">
                <CheckCircle className="success-icon" size={64} />
                <h3>Message Sent!</h3>
                <p>
                  Thank you, <strong>{submittedName}</strong>. Your inquiry has been successfully submitted. One of our course advisors will reach out to you at your email address shortly.
                </p>
                <button className="btn btn-primary" onClick={() => setSubmitted(false)}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="form-heading">Send Us a Message</h3>
                
                {Object.keys(errors).length > 0 && (
                  <div className="form-alert-error">
                    <AlertCircle size={18} />
                    <span>Please correct the errors in the form below.</span>
                  </div>
                )}

                <div className="form-group">
                  <label htmlFor="name" className="form-label">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`form-input ${errors.name ? 'input-error' : ''}`}
                    placeholder="John Doe"
                    required
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-input ${errors.email ? 'input-error' : ''}`}
                    placeholder="john@example.com"
                    required
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`form-input ${errors.subject ? 'input-error' : ''}`}
                    placeholder="How can we help you?"
                    required
                  />
                  {errors.subject && <span className="form-error">{errors.subject}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className={`form-textarea ${errors.message ? 'input-error' : ''}`}
                    placeholder="Tell us about your background and career goals..."
                    required
                  ></textarea>
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary btn-submit-form">
                  Send Message <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
