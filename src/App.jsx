import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'contact']
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(id)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const skills = {
    'MERN Stack': ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    'Frontend': ['React.js', 'Next.js', 'TypeScript', 'Redux', 'Storybook', 'Material-UI', 'HTML5', 'CSS3'],
    'Backend': ['Node.js', 'Express.js', 'GraphQL', 'REST APIs', 'Socket.IO', 'RabbitMQ'],
    'Tools & Others': ['Git', 'Docker', 'Jenkins', 'Jest', 'Selenium', 'Claude AI', 'Cursor AI', 'Jira'],
  }

  const experiences = [
    {
      role: 'Full Stack Web Developer',
      company: 'Technomatiz IT Solution Pvt. Ltd.',
      period: 'Nov 2024 – Present',
      points: [
        'Built backend services for an enterprise A/B Testing Platform with traffic allocation and variation control.',
        'Developed reusable React UI components documented with Storybook for design system consistency.',
        'Leveraged Claude AI and Cursor AI for accelerated feature development and code quality.',
        'Implemented scalable web scraping pipelines using Selenium, BrowserStack, RabbitMQ & Redis.',
      ],
    },
    {
      role: 'Senior Software Developer',
      company: 'Samyotech Software Solutions Pvt. Ltd.',
      period: 'Feb 2023 – Oct 2024',
      points: [
        'Led full-stack development of Regenesys Business School platform (South Africa) using MERN stack.',
        'Built role-specific dashboards with RBAC and responsive UIs using React.js, Next.js & Material-UI.',
        'Applied React best practices: Custom Hooks, HOCs, Redux, and optimized API integrations.',
        'Collaborated in Agile sprints with Jira and CI/CD via Jenkins.',
      ],
    },
    {
      role: 'Junior Software Developer',
      company: 'Ypsilon IT Solution Pvt. Ltd.',
      period: 'Jul 2022 – Jan 2023',
      points: [
        'Contributed to Health Plus – a pharmacy e-commerce platform on the MERN stack.',
        'Developed product listing, cart management, order processing, and Stripe payment integration.',
      ],
    },
  ]

  const projects = [
    {
      title: 'Codebase – A/B Testing Platform',
      period: 'Dec 2024 – Present',
      desc: 'Enterprise A/B testing platform for UI/UX experiments. Built with React, Node.js, GraphQL, MongoDB, Redis, Storybook. Features traffic allocation, real-time analytics, and dynamic JS/CSS injection.',
      tags: ['React', 'Node.js', 'GraphQL', 'Storybook', 'MongoDB'],
    },
    {
      title: 'Regenesys Business School',
      period: 'Feb 2023 – Nov 2024',
      desc: 'Multi-portal school management system for a South African education provider. Modules for applications, academics, enrollment, finance & operations with RBAC and responsive design.',
      tags: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Material-UI'],
    },
    {
      title: 'Health Plus – E-Commerce Pharma',
      period: 'Jul 2022 – Jan 2023',
      desc: 'Pharmacy e-commerce platform with product catalog, cart, order management, and Stripe payments built on the MERN stack.',
      tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe'],
    },
  ]

  return (
    <div className="app">
      <nav className={'navbar ' + (scrolled ? 'scrolled' : '')}>
        <div className="nav-container">
          <a className="logo" onClick={() => scrollTo('home')}>AM<span>.</span></a>
          <div className={'nav-links ' + (menuOpen ? 'open' : '')}>
            {['home', 'about', 'skills', 'experience', 'projects', 'contact'].map((item) => (
              <a
                key={item}
                className={activeSection === item ? 'active' : ''}
                onClick={() => scrollTo(item)}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            ))}
          </div>
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span className={menuOpen ? 'open' : ''}></span>
            <span className={menuOpen ? 'open' : ''}></span>
            <span className={menuOpen ? 'open' : ''}></span>
          </button>
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="hero-bg">
          <div className="orb orb-1"></div>
          <div className="orb orb-2"></div>
          <div className="orb orb-3"></div>
        </div>
        <div className="hero-content">
          <p className="hero-greeting animate-fade-up">Hi, I&apos;m</p>
          <h1 className="hero-name animate-fade-up delay-1">Aayushi Malviya</h1>
          <h2 className="hero-title animate-fade-up delay-2">
            Full Stack Developer / <span>MERN Stack</span>
          </h2>
          <p className="hero-desc animate-fade-up delay-3">
            3.5+ years building scalable web applications with React, Node.js, Express &amp; MongoDB.
            Passionate about clean code, Storybook, and AI-assisted development.
          </p>
          <div className="hero-cta animate-fade-up delay-4">
            <button className="btn primary" onClick={() => scrollTo('projects')}>View Projects</button>
            <button className="btn outline" onClick={() => scrollTo('contact')}>Contact Me</button>
          </div>
          <div className="hero-links animate-fade-up delay-5">
            <a href="https://www.linkedin.com/in/aayushi-malviya-32b817258" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="mailto:aayushimalviya2000@gmail.com">Email</a>
            <a href="tel:+916266994318">Call</a>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="mouse"></div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container">
          <h2 className="section-title"><span>01.</span> About Me</h2>
          <div className="about-grid">
            <div className="about-text">
              <p>
                I&apos;m a Full Stack MERN Stack Developer with <strong>3.5+ years</strong> of experience
                designing and building responsive, scalable web applications. I specialize in creating
                intuitive UIs with React &amp; Next.js and robust backends with Node.js, Express, and MongoDB.
              </p>
              <p>
                I have hands-on experience with component-driven development using <strong>Storybook</strong>,
                AI-assisted coding with <strong>Claude AI</strong> and <strong>Cursor AI</strong>, A/B testing
                platforms, web scraping pipelines, and role-based access control systems.
              </p>
              <p>
                Based in Indore, India — I love writing clean, maintainable code and delivering seamless
                user experiences in Agile environments.
              </p>
            </div>
            <div className="about-card">
              <div className="stat">
                <span className="stat-num">3.5+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-num">3+</span>
                <span className="stat-label">Major Projects</span>
              </div>
              <div className="stat">
                <span className="stat-num">MERN</span>
                <span className="stat-label">Core Stack</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section alt">
        <div className="container">
          <h2 className="section-title"><span>02.</span> Skills</h2>
          <div className="skills-grid">
            {Object.entries(skills).map(([category, items], i) => (
              <div className="skill-card" key={category} style={{ animationDelay: (i * 0.1) + 's' }}>
                <h3>{category}</h3>
                <div className="skill-tags">
                  {items.map((skill) => (
                    <span className="tag" key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="section">
        <div className="container">
          <h2 className="section-title"><span>03.</span> Experience</h2>
          <div className="timeline">
            {experiences.map((exp, i) => (
              <div className="timeline-item" key={i}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <div className="exp-header">
                    <h3>{exp.role}</h3>
                    <span className="period">{exp.period}</span>
                  </div>
                  <p className="company">{exp.company}</p>
                  <ul>
                    {exp.points.map((p, j) => (
                      <li key={j}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section alt">
        <div className="container">
          <h2 className="section-title"><span>04.</span> Projects</h2>
          <div className="projects-grid">
            {projects.map((proj, i) => (
              <div className="project-card" key={i}>
                <div className="project-num">0{i + 1}</div>
                <h3>{proj.title}</h3>
                <span className="period">{proj.period}</span>
                <p>{proj.desc}</p>
                <div className="skill-tags">
                  {proj.tags.map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container contact-section">
          <h2 className="section-title"><span>05.</span> Get In Touch</h2>
          <p className="contact-intro">
            I&apos;m open to new opportunities and interesting projects. Feel free to reach out!
          </p>
          <div className="contact-cards">
            <a className="contact-card" href="mailto:aayushimalviya2000@gmail.com">
              <div className="contact-icon">📧</div>
              <h4>Email</h4>
              <p>aayushimalviya2000@gmail.com</p>
            </a>
            <a className="contact-card" href="tel:+916266994318">
              <div className="contact-icon">📞</div>
              <h4>Phone</h4>
              <p>+91 6266994318</p>
            </a>
            <a className="contact-card" href="https://www.linkedin.com/in/aayushi-malviya-32b817258" target="_blank" rel="noreferrer">
              <div className="contact-icon">💼</div>
              <h4>LinkedIn</h4>
              <p>aayushi-malviya</p>
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>Designed &amp; Built by Aayushi Malviya © {new Date().getFullYear()}</p>
      </footer>
    </div>
  )
}

export default App
