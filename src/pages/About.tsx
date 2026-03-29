import './About.css';

export default function About() {
  return (
    <div className="about">
      {/* Page Header */}
      <div className="page-header">
        <h1>About Us</h1>
        <p>Learn more about our mission, vision, and the team behind TechCorp</p>
      </div>

      {/* Mission & Vision */}
      <section className="mission-vision">
        <div className="mission-card">
          <h2>Our Mission</h2>
          <p>
            To empower businesses through innovative technology solutions, enabling them to achieve 
            their goals efficiently and sustainably. We believe in creating lasting partnerships built 
            on trust, transparency, and exceptional results.
          </p>
        </div>

        <div className="vision-card">
          <h2>Our Vision</h2>
          <p>
            To be the leading technology partner for businesses worldwide, recognized for our 
            commitment to excellence, innovation, and customer success. We envision a future where 
            technology simplifies complexity and creates opportunities.
          </p>
        </div>
      </section>

      {/* Company History */}
      <section className="history">
        <h2>Our Story</h2>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-marker">2014</div>
            <h3>Founded</h3>
            <p>TechCorp was established with a vision to revolutionize digital solutions.</p>
          </div>

          <div className="timeline-item">
            <div className="timeline-marker">2016</div>
            <h3>First Major Client</h3>
            <p>Successfully delivered enterprise-level solutions to Fortune 500 company.</p>
          </div>

          <div className="timeline-item">
            <div className="timeline-marker">2018</div>
            <h3>Global Expansion</h3>
            <p>Opened international offices and expanded team to 50+ professionals.</p>
          </div>

          <div className="timeline-item">
            <div className="timeline-marker">2021</div>
            <h3>Industry Recognition</h3>
            <p>Awarded "Best Technology Solutions Provider" by industry authorities.</p>
          </div>

          <div className="timeline-item">
            <div className="timeline-marker">2024</div>
            <h3>Innovation Lead</h3>
            <p>Launched AI-powered solutions and achieved market leadership position.</p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="values">
        <h2>Our Core Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">🎯</div>
            <h3>Excellence</h3>
            <p>We pursue excellence in every project, striving for the highest quality standards.</p>
          </div>

          <div className="value-card">
            <div className="value-icon">🤝</div>
            <h3>Integrity</h3>
            <p>Honesty and transparency guide all our relationships and decisions.</p>
          </div>

          <div className="value-card">
            <div className="value-icon">💡</div>
            <h3>Innovation</h3>
            <p>We constantly seek new ways to solve problems and create value.</p>
          </div>

          <div className="value-card">
            <div className="value-icon">🌱</div>
            <h3>Growth</h3>
            <p>We invest in continuous learning and development for our team.</p>
          </div>

          <div className="value-card">
            <div className="value-icon">🌍</div>
            <h3>Community</h3>
            <p>We believe in giving back and positively impacting society.</p>
          </div>

          <div className="value-card">
            <div className="value-icon">⚡</div>
            <h3>Impact</h3>
            <p>Every solution we create is designed to make a meaningful difference.</p>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="achievements">
        <h2>Our Achievements</h2>
        <div className="achievements-grid">
          <div className="achievement">
            <h3>150+</h3>
            <p>Projects Successfully Completed</p>
          </div>
          <div className="achievement">
            <h3>50+</h3>
            <p>Satisfied Clients Worldwide</p>
          </div>
          <div className="achievement">
            <h3>25+</h3>
            <p>Talented Team Members</p>
          </div>
          <div className="achievement">
            <h3>15</h3>
            <p>Industry Awards & Recognition</p>
          </div>
          <div className="achievement">
            <h3>99.9%</h3>
            <p>Average Uptime & Reliability</p>
          </div>
          <div className="achievement">
            <h3>24/7</h3>
            <p>Customer Support Available</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose">
        <h2>Why Choose TechCorp?</h2>
        <div className="reasons-grid">
          <div className="reason">
            <h3>✓ Proven Experience</h3>
            <p>10+ years delivering quality solutions to diverse industries.</p>
          </div>

          <div className="reason">
            <h3>✓ Expert Team</h3>
            <p>Top-tier professionals with specialized knowledge in various domains.</p>
          </div>

          <div className="reason">
            <h3>✓ Custom Solutions</h3>
            <p>Tailored approach to meet your unique business requirements.</p>
          </div>

          <div className="reason">
            <h3>✓ Quality Assurance</h3>
            <p>Rigorous testing and assurance processes ensure perfection.</p>
          </div>

          <div className="reason">
            <h3>✓ Transparent Communication</h3>
            <p>Regular updates and clear communication throughout the project.</p>
          </div>

          <div className="reason">
            <h3>✓ Ongoing Support</h3>
            <p>Dedicated support team for maintenance and updates post-launch.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
