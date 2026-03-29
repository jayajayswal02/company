import './Home.css';

export default function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Transform Your Business With Technology</h1>
          <p className="hero-subtitle">Innovative solutions tailored to your needs. Let's build the future together.</p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Get Started</button>
            <button className="btn btn-secondary">Learn More</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-box box1">💻</div>
          <div className="floating-box box2">🚀</div>
          <div className="floating-box box3">🎨</div>
          <div className="floating-box box4">⚡</div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Strategic Planning</h3>
            <p>We develop comprehensive strategies aligned with your business goals and market opportunities.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💡</div>
            <h3>Innovative Solutions</h3>
            <p>Cutting-edge technology and creative approaches to solve complex business challenges.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Expert Team</h3>
            <p>Our talented professionals bring years of experience and dedication to every project.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Data-Driven</h3>
            <p>Decisions backed by analytics and insights to ensure measurable results and ROI.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure & Reliable</h3>
            <p>Enterprise-grade security and 99.9% uptime guarantee for your peace of mind.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌍</div>
            <h3>Global Reach</h3>
            <p>Serving clients worldwide with local expertise and 24/7 support.</p>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="services-preview">
        <h2>Our Core Services</h2>
        <div className="services-cards">
          <div className="service-item">
            <h3>🌐 Web Development</h3>
            <p>Responsive, fast, and beautiful websites built with modern technologies.</p>
          </div>

          <div className="service-item">
            <h3>📱 Mobile Apps</h3>
            <p>Native and cross-platform mobile applications for iOS and Android.</p>
          </div>

          <div className="service-item">
            <h3>☁️ Cloud Solutions</h3>
            <p>Scalable cloud infrastructure and migration services.</p>
          </div>

          <div className="service-item">
            <h3>🤖 AI & Automation</h3>
            <p>Machine learning solutions to automate and optimize your operations.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stat-item">
          <h3>150+</h3>
          <p>Projects Completed</p>
        </div>
        <div className="stat-item">
          <h3>50+</h3>
          <p>Happy Clients</p>
        </div>
        <div className="stat-item">
          <h3>25+</h3>
          <p>Team Members</p>
        </div>
        <div className="stat-item">
          <h3>10+</h3>
          <p>Years Experience</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Ready to Start Your Project?</h2>
        <p>Contact us today and let's discuss how we can help transform your vision into reality.</p>
        <button className="btn btn-primary btn-large">Contact Us Now</button>
      </section>
    </div>
  );
}
