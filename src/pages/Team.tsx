import './Team.css';

export default function Team() {
  const teamMembers = [
    {
      id: 1,
      name: 'John Anderson',
      role: 'CEO & Founder',
      bio: 'Visionary leader with 15+ years in tech industry',
      emoji: '👔'
    },
    {
      id: 2,
      name: 'Sarah Mitchell',
      role: 'CTO',
      bio: 'Full-stack architect with expertise in cloud solutions',
      emoji: '👨‍💻'
    },
    {
      id: 3,
      name: 'Michael Torres',
      role: 'Lead Developer',
      bio: 'Senior full-stack developer specializing in React & Node.js',
      emoji: '💻'
    },
    {
      id: 4,
      name: 'Emma Wilson',
      role: 'UI/UX Designer',
      bio: 'Creative designer focused on user experience excellence',
      emoji: '🎨'
    },
    {
      id: 5,
      name: 'David Kumar',
      role: 'Lead Developer - Mobile',
      bio: 'Expert in Flutter and React Native app development',
      emoji: '📱'
    },
    {
      id: 6,
      name: 'Lisa Chen',
      role: 'Project Manager',
      bio: 'Agile specialist ensuring smooth project delivery',
      emoji: '📋'
    },
    {
      id: 7,
      name: 'James Brown',
      role: 'DevOps Engineer',
      bio: 'Infrastructure expert with AWS and Kubernetes mastery',
      emoji: '⚙️'
    },
    {
      id: 8,
      name: 'Rachel Green',
      role: 'AI/ML Specialist',
      bio: 'Data scientist with focus on machine learning solutions',
      emoji: '🤖'
    }
  ];

  return (
    <div className="team">
      {/* Page Header */}
      <div className="page-header">
        <h1>Our Team</h1>
        <p>Meet the talented individuals behind TechCorp's success</p>
      </div>

      {/* Team Culture */}
      <section className="team-culture">
        <h2>Why Our Team Excels</h2>
        <div className="culture-cards">
          <div className="culture-card">
            <div className="culture-icon">🌟</div>
            <h3>Excellence</h3>
            <p>We're committed to delivering the highest quality work on every project.</p>
          </div>

          <div className="culture-card">
            <div className="culture-icon">🤝</div>
            <h3>Collaboration</h3>
            <p>Teamwork and open communication drive our success and innovation.</p>
          </div>

          <div className="culture-card">
            <div className="culture-icon">💡</div>
            <h3>Innovation</h3>
            <p>We encourage creative thinking and continuous learning and improvement.</p>
          </div>

          <div className="culture-card">
            <div className="culture-icon">🚀</div>
            <h3>Growth</h3>
            <p>We invest in our team's professional development and career growth.</p>
          </div>
        </div>
      </section>

      {/* Team Members Grid */}
      <section className="team-members">
        <h2>Meet Our Experts</h2>
        <div className="members-grid">
          {teamMembers.map((member) => (
            <div key={member.id} className="team-member">
              <div className="member-avatar">{member.emoji}</div>
              <h3>{member.name}</h3>
              <p className="member-role">{member.role}</p>
              <p className="member-bio">{member.bio}</p>
              <div className="member-social">
                <a href="#" aria-label="LinkedIn">in</a>
                <a href="#" aria-label="Twitter">𝕏</a>
                <a href="#" aria-label="Email">✉️</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hiring Section */}
      <section className="hiring">
        <h2>Join Our Team</h2>
        <p>We're always looking for talented individuals to join TechCorp.</p>
        <div className="hiring-content">
          <div className="hiring-card">
            <h3>🎯 Open Positions</h3>
            <ul>
              <li>Senior Full-Stack Developer</li>
              <li>Mobile App Developer (Flutter)</li>
              <li>DevOps Engineer</li>
              <li>UI/UX Designer</li>
              <li>QA Specialist</li>
            </ul>
          </div>

          <div className="hiring-card">
            <h3>✨ What We Offer</h3>
            <ul>
              <li>Competitive salary & benefits</li>
              <li>Remote work options</li>
              <li>Professional development</li>
              <li>Health & wellness programs</li>
              <li>Collaborative culture</li>
            </ul>
          </div>

          <div className="hiring-card">
            <h3>🌍 Why TechCorp?</h3>
            <ul>
              <li>Work on impactful projects</li>
              <li>Grow your skills with experts</li>
              <li>Make a real difference</li>
              <li>Flexible & supportive environment</li>
              <li>Career advancement opportunities</li>
            </ul>
          </div>
        </div>
        <button className="btn btn-primary btn-large">View All Careers</button>
      </section>

      {/* Stats */}
      <section className="team-stats">
        <div className="stat">
          <h3>25+</h3>
          <p>Team Members</p>
        </div>
        <div className="stat">
          <h3>200+</h3>
          <p>Years Combined Experience</p>
        </div>
        <div className="stat">
          <h3>15+</h3>
          <p>Different Countries</p>
        </div>
        <div className="stat">
          <h3>10+</h3>
          <p>Certifications</p>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Let's Build Something Great</h2>
        <p>Work with our talented team to bring your vision to life.</p>
        <button className="btn btn-primary btn-large">Get In Touch</button>
      </section>
    </div>
  );
}
