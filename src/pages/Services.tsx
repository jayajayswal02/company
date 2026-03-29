import './Services.css';

export default function Services() {
  const services = [
    {
      id: 1,
      icon: '🌐',
      title: 'Web Development',
      description: 'Build stunning, responsive websites that engage your audience.',
      features: [
        'Responsive Design',
        'SEO Optimized',
        'Fast Performance',
        'Mobile-First Approach'
      ]
    },
    {
      id: 2,
      icon: '📱',
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android.',
      features: [
        'iOS Development',
        'Android Development',
        'Cross-platform Apps',
        'App Store Optimization'
      ]
    },
    {
      id: 3,
      icon: '☁️',
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and services for your business.',
      features: [
        'Cloud Migration',
        'Infrastructure Setup',
        'DevOps Services',
        'Security & Compliance'
      ]
    },
    {
      id: 4,
      icon: '🤖',
      title: 'AI & Automation',
      description: 'Leverage AI and automation to optimize your operations.',
      features: [
        'Machine Learning',
        'Process Automation',
        'Data Analytics',
        'Predictive Modeling'
      ]
    },
    {
      id: 5,
      icon: '🔒',
      title: 'Cybersecurity',
      description: 'Protect your business with comprehensive security solutions.',
      features: [
        'Penetration Testing',
        'Security Audits',
        'Data Protection',
        'Compliance Management'
      ]
    },
    {
      id: 6,
      icon: '📊',
      title: 'Business Analytics',
      description: 'Data-driven insights to fuel your business growth.',
      features: [
        'Data Analysis',
        'BI Solutions',
        'Custom Reports',
        'Performance Metrics'
      ]
    }
  ];

  return (
    <div className="services">
      {/* Page Header */}
      <div className="page-header">
        <h1>Our Services</h1>
        <p>Comprehensive solutions tailored to your business needs</p>
      </div>

      {/* Services Grid */}
      <section className="services-grid-section">
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <div className="service-features">
                <h4>Key Features:</h4>
                <ul>
                  {service.features.map((feature, index) => (
                    <li key={index}>✓ {feature}</li>
                  ))}
                </ul>
              </div>
              <button className="btn btn-secondary">Learn More</button>
            </div>
          ))}
        </div>
      </section>

      {/* Service Process */}
      <section className="service-process">
        <h2>Our Service Process</h2>
        <div className="process-steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Consultation</h3>
            <p>We understand your needs and business goals through detailed discussion.</p>
          </div>

          <div className="step">
            <div className="step-number">2</div>
            <h3>Strategy & Planning</h3>
            <p>Develop a comprehensive strategy and roadmap for your project.</p>
          </div>

          <div className="step">
            <div className="step-number">3</div>
            <h3>Development</h3>
            <p>Execute the plan with regular updates and quality assurance checks.</p>
          </div>

          <div className="step">
            <div className="step-number">4</div>
            <h3>Testing & QA</h3>
            <p>Rigorous testing ensures functionality, security, and performance.</p>
          </div>

          <div className="step">
            <div className="step-number">5</div>
            <h3>Deployment</h3>
            <p>Seamless deployment and launch of your solution.</p>
          </div>

          <div className="step">
            <div className="step-number">6</div>
            <h3>Support & Maintenance</h3>
            <p>Ongoing support and maintenance to keep your solution running smoothly.</p>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="tech-stack">
        <h2>Technology Stack We Use</h2>
        <div className="tech-grid">
          <div className="tech-category">
            <h3>Frontend</h3>
            <div className="tech-items">
              <span>React</span>
              <span>Vue.js</span>
              <span>TypeScript</span>
              <span>Tailwind CSS</span>
            </div>
          </div>

          <div className="tech-category">
            <h3>Backend</h3>
            <div className="tech-items">
              <span>Node.js</span>
              <span>Python</span>
              <span>Java</span>
              <span>.NET</span>
            </div>
          </div>

          <div className="tech-category">
            <h3>Database</h3>
            <div className="tech-items">
              <span>PostgreSQL</span>
              <span>MongoDB</span>
              <span>Firebase</span>
              <span>Redis</span>
            </div>
          </div>

          <div className="tech-category">
            <h3>Cloud & DevOps</h3>
            <div className="tech-items">
              <span>AWS</span>
              <span>Azure</span>
              <span>Google Cloud</span>
              <span>Docker</span>
            </div>
          </div>

          <div className="tech-category">
            <h3>Mobile</h3>
            <div className="tech-items">
              <span>Flutter</span>
              <span>React Native</span>
              <span>Swift</span>
              <span>Kotlin</span>
            </div>
          </div>

          <div className="tech-category">
            <h3>AI & Tools</h3>
            <div className="tech-items">
              <span>TensorFlow</span>
              <span>OpenAI</span>
              <span>Git</span>
              <span>Jira</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <h2>Ready to Get Started?</h2>
        <p>Choose the perfect service for your business and let's create something amazing together.</p>
        <button className="btn btn-primary btn-large">Schedule Consultation</button>
      </section>
    </div>
  );
}
