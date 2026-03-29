import { useState } from 'react';
import './Portfolio.css';

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform Redesign',
      category: 'web',
      image: '🛒',
      description: 'Complete redesign of enterprise e-commerce platform increasing conversions by 45%.',
      tags: ['React', 'Node.js', 'MongoDB']
    },
    {
      id: 2,
      title: 'Mobile Banking App',
      category: 'mobile',
      image: '🏦',
      description: 'Full-featured banking application with 100k+ downloads and 4.8 star rating.',
      tags: ['Flutter', 'Firebase', 'Payment Gateway']
    },
    {
      id: 3,
      title: 'Cloud Migration Project',
      category: 'cloud',
      image: '☁️',
      description: 'Successfully migrated enterprise infrastructure to cloud with 60% cost reduction.',
      tags: ['AWS', 'Docker', 'Kubernetes']
    },
    {
      id: 4,
      title: 'AI Recommendation Engine',
      category: 'ai',
      image: '🤖',
      description: 'Machine learning system that increased user engagement by 35%.',
      tags: ['Python', 'TensorFlow', 'API']
    },
    {
      id: 5,
      title: 'Real Estate Portal',
      category: 'web',
      image: '🏠',
      description: 'Advanced property listing portal with virtual tours and AI-powered recommendations.',
      tags: ['React', 'TypeScript', 'PostgreSQL']
    },
    {
      id: 6,
      title: 'Fitness Tracking App',
      category: 'mobile',
      image: '💪',
      description: 'Cross-platform fitness application with wearable integration and social features.',
      tags: ['React Native', 'Wearable APIs', 'Real-time']
    },
    {
      id: 7,
      title: 'Data Analytics Dashboard',
      category: 'ai',
      image: '📊',
      description: 'Custom BI dashboard for real-time data visualization and reporting.',
      tags: ['Power BI', 'SQL', 'Azure Analytics']
    },
    {
      id: 8,
      title: 'Multi-tenant SaaS Platform',
      category: 'cloud',
      image: '🚀',
      description: 'Scalable SaaS platform serving 500+ enterprises with advanced security.',
      tags: ['Node.js', 'PostgreSQL', 'AWS']
    },
    {
      id: 9,
      title: 'Supply Chain Optimization',
      category: 'ai',
      image: '📦',
      description: 'AI-driven supply chain optimization reducing logistics costs by 28%.',
      tags: ['Python', 'Algorithms', 'IoT']
    }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const categories = [
    { value: 'all', label: 'All Projects' },
    { value: 'web', label: 'Web Development' },
    { value: 'mobile', label: 'Mobile Apps' },
    { value: 'cloud', label: 'Cloud Solutions' },
    { value: 'ai', label: 'AI & Analytics' }
  ];

  return (
    <div className="portfolio">
      {/* Page Header */}
      <div className="page-header">
        <h1>Our Portfolio</h1>
        <p>Showcase of our successful projects and client solutions</p>
      </div>

      {/* Filter Section */}
      <section className="portfolio-filter">
        <div className="filter-buttons">
          {categories.map((category) => (
            <button
              key={category.value}
              className={`filter-btn ${selectedCategory === category.value ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.value)}
            >
              {category.label}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="portfolio-grid">
        <div className="projects-container">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">{project.image}</div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>
                <button className="project-btn">View Case Study</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="testimonials">
        <h2>What Our Clients Say</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"TechCorp delivered exceptional results. Their team was professional, responsive, and delivered ahead of schedule."</p>
            <h4>Sarah Johnson - CEO, EcommercePlus</h4>
          </div>

          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"The mobile app they built exceeded all our expectations. The user engagement increased dramatically."</p>
            <h4>Michael Chen - Founder, FitLife</h4>
          </div>

          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"Outstanding cloud migration experience. The team ensured zero downtime and saved us significant costs."</p>
            <h4>Emma Williams - CTO, Global Finance Corp</h4>
          </div>

          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"The AI solution they implemented provided immediate ROI. Highly recommended for enterprise solutions."</p>
            <h4>David Martinez - VP Operations, TechVentures</h4>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="portfolio-stats">
        <div className="stat">
          <h3>150+</h3>
          <p>Projects Completed</p>
        </div>
        <div className="stat">
          <h3>50+</h3>
          <p>Happy Clients</p>
        </div>
        <div className="stat">
          <h3>95%</h3>
          <p>Client Satisfaction</p>
        </div>
        <div className="stat">
          <h3>1000+</h3>
          <p>Lives Impacted</p>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Start Your Next Project</h2>
        <p>Let's create something amazing together. Contact us today to discuss your project.</p>
        <button className="btn btn-primary btn-large">Get In Touch</button>
      </section>
    </div>
  );
}
