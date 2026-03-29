import { useState } from 'react';
import { submitContactForm } from '../lib/contactService';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await submitContactForm({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company,
        subject: formData.subject,
        message: formData.message
      });

      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        subject: '',
        message: ''
      });
      setLoading(false);

      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      console.error('Submission error:', err);
      setError('Failed to send message. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="contact">
      {/* Page Header */}
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>Get in touch with our team. We'd love to hear from you!</p>
      </div>

      {/* Contact Content */}
      <section className="contact-content">
        {/* Contact Information */}
        <div className="contact-info">
          <h2>Get In Touch</h2>
          
          <div className="info-card">
            <div className="info-icon">📍</div>
            <h3>Address</h3>
            <p>123 Tech Street</p>
            <p>Digital City, DC 12345</p>
          </div>

          <div className="info-card">
            <div className="info-icon">📞</div>
            <h3>Phone</h3>
            <p>+1 (555) 123-4567</p>
            <p>Available Mon-Fri, 9AM-6PM EST</p>
          </div>

          <div className="info-card">
            <div className="info-icon">📧</div>
            <h3>Email</h3>
            <p>info@techcorp.com</p>
            <p>support@techcorp.com</p>
          </div>

          <div className="info-card">
            <div className="info-icon">🕐</div>
            <h3>Hours</h3>
            <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
            <p>Saturday - Sunday: Closed</p>
          </div>

          {/* Social Links */}
          <div className="social-section">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <a href="#" className="social-icon">f</a>
              <a href="#" className="social-icon">𝕏</a>
              <a href="#" className="social-icon">in</a>
              <a href="#" className="social-icon">📷</a>
            </div>
          </div>

          {/* Quick Response */}
          <div className="quick-response">
            <h3>Quick Response</h3>
            <p>✓ We respond within 24 hours</p>
            <p>✓ Dedicated support team</p>
            <p>✓ Free consultation available</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-section">
          <h2>Send us a Message</h2>
          {submitted && (
            <div className="success-message">
              ✓ Thank you! Your message has been sent successfully. We'll get back to you soon!
            </div>
          )}
          {error && (
            <div className="error-message">
              ✗ {error}
            </div>
          )}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div className="form-group">
                <label htmlFor="company">Company Name</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your Company"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject *</label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              >
                <option value="">Select a subject</option>
                <option value="web-development">Web Development</option>
                <option value="mobile-app">Mobile App Development</option>
                <option value="cloud-solutions">Cloud Solutions</option>
                <option value="ai-automation">AI & Automation</option>
                <option value="consulting">Consulting</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                placeholder="Tell us about your project..."
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary btn-large" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>
            <p className="form-note">* Required fields</p>
          </form>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="map-section">
        <h2>Our Location</h2>
        <div className="map-placeholder">
          <p>📍 123 Tech Street, Digital City, DC 12345</p>
          <p>(Interactive map would be displayed here)</p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h3>How quickly will you respond?</h3>
            <p>We aim to respond to all inquiries within 24 hours during business days.</p>
          </div>

          <div className="faq-item">
            <h3>Do you offer free consultations?</h3>
            <p>Yes! We offer a free initial consultation to discuss your project and needs.</p>
          </div>

          <div className="faq-item">
            <h3>What payment methods do you accept?</h3>
            <p>We accept credit cards, bank transfers, and various online payment methods.</p>
          </div>

          <div className="faq-item">
            <h3>Can you work with remote teams?</h3>
            <p>Absolutely! We have experience working with remote teams and clients worldwide.</p>
          </div>

          <div className="faq-item">
            <h3>Do you provide ongoing support?</h3>
            <p>Yes, we offer maintenance and support packages for all our projects.</p>
          </div>

          <div className="faq-item">
            <h3>How do you ensure data security?</h3>
            <p>We implement industry-standard security measures and compliance protocols.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Ready to Get Started?</h2>
        <p>Let's discuss how we can help transform your business through technology.</p>
        <button className="btn btn-primary btn-large">Schedule a Call</button>
      </section>
    </div>
  );
}
