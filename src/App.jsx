
import './App.css'

function App() {
  return (
    <>
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">
          Prakashini R<span>.</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#internships">Internships</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <p className="intro">HELLO, I'M PRAKASHINI</p>

        <h1>
          Cloud & DevOps
          <span> Engineer</span>
        </h1>

        <p className="hero-description">
          I work with cloud technologies and DevOps tools
          to build, deploy, and manage reliable applications.
          I'm continuously learning and improving my
          technical skills.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore My Projects
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>

        <p className="location">
          Based in Tamil Nadu, India
        </p>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <p className="section-label">GET TO KNOW ME</p>

        <h2>About Me</h2>

        <p className="about-description">
          I am an IT graduate with professional experience
          in IT operations and hands-on exposure to AWS
          cloud infrastructure and DevOps practices.

          I am interested in cloud computing, infrastructure
          automation, CI/CD pipelines and deployment
          workflows. I enjoy learning new technologies
          and applying them through practical projects.

          My goal is to grow as a Cloud and DevOps Engineer
          and contribute to building reliable and scalable
          cloud environments.
        </p>

        <div className="about-details">
          <div>
            <span>Education</span>
            <h3>B.Tech – Information Technology</h3>
          </div>

          <div>
            <span>Graduation</span>
            <h3>2024</h3>
          </div>

          <div>
            <span>Location</span>
            <h3>Tenkasi, Tamil Nadu</h3>
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section className="skills-section" id="skills">
        <p className="section-label">MY TECHNICAL EXPERTISE</p>

        <h2>Technical Skills</h2>

        <p className="skills-description">
          Technologies and tools I work with and continue
          to develop my skills in.
        </p>

        <h3 className="skill-group-title">Core Skills</h3>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>☁ Cloud Computing</h3>
            <p>AWS, EC2, S3, VPC, IAM, RDS, Lambda, CloudWatch</p>
          </div>

          <div className="skill-card">
            <h3>⚙ DevOps & CI/CD</h3>
            <p>Git, GitHub, Jenkins, CI/CD Pipelines</p>
          </div>

          <div className="skill-card">
            <h3>📦 Containers</h3>
            <p>Docker, Docker Compose, Kubernetes</p>
          </div>

          <div className="skill-card">
            <h3>🏗 Infrastructure as Code</h3>
            <p>Terraform, Ansible</p>
          </div>

          <div className="skill-card">
            <h3>📊 Monitoring</h3>
            <p>Prometheus, Grafana, CloudWatch</p>
          </div>

          <div className="skill-card">
            <h3>💻 Operating Systems & Scripting</h3>
            <p>Linux, Bash, Python</p>
          </div>
        </div>

        <h3 className="skill-group-title">Supporting Skills</h3>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>Programming & Databases</h3>
            <p>Python, MySQL, SQL</p>
          </div>

          <div className="skill-card">
            <h3>Application Technologies</h3>
            <p>Node.js, React, Express.js</p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="experience-section">
        <p className="section-label">MY PROFESSIONAL JOURNEY</p>

        <h2>Professional Experience</h2>

        <p className="experience-intro">
          My professional experience and journey in the IT industry.
        </p>

        <div className="experience-container">

          {/* Stackly */}
          <div className="experience-card">
            <div className="experience-dot"></div>

            <div className="experience-content">
              <span className="experience-date">
                January 2026 – Present
              </span>

              <h3>Cloud Engineer</h3>
              <h4>Stackly</h4>

              <p>
                Working with AWS cloud services and DevOps tools
                in practical project environments. Gaining hands-on
                exposure to cloud infrastructure, monitoring,
                containerization and CI/CD workflows.
              </p>

              <div className="experience-tags">
                <span>AWS</span>
                <span>Linux</span>
                <span>Docker</span>
                <span>Jenkins</span>
                <span>CloudWatch</span>
              </div>
            </div>
          </div>

          {/* Coda Technology */}
          <div className="experience-card">
            <div className="experience-dot"></div>

            <div className="experience-content">
              <span className="experience-date">
                July 2024 – February 2025
              </span>

              <h3>Graduate Engineer</h3>
              <h4>Coda Technology</h4>

              <p>
                Worked with ERP tools and Microsoft Excel,
                supporting business operations and client-related
                tasks for Saint-Gobain and JIGPC.
              </p>

              <div className="experience-tags">
                <span>ERP Tools</span>
                <span>MS Excel</span>
                <span>IT Operations</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Internship Section */}
      <section id="internships" className="internship-section">
        <p className="section-label">LEARNING & DEVELOPMENT</p>

        <h2>Internship Experience</h2>

        <p className="internship-intro">
          Practical learning experiences that helped me
          build my technical foundation.
        </p>

        <div className="experience-container">

          {/* ABS HRMS */}
          <div className="experience-card">
            <div className="experience-dot"></div>

            <div className="experience-content">
              <span className="experience-date">
                March 2025 – May 2025
              </span>

              <h3>DevOps Engineer Intern</h3>
              <h4>ABS HRMS</h4>

              <p>
                Gained practical exposure to AWS cloud services
                and containerization. Explored application
                deployment workflows using EC2, S3, Lambda
                and Docker.
              </p>

              <div className="experience-tags">
                <span>AWS EC2</span>
                <span>S3</span>
                <span>Lambda</span>
                <span>Docker</span>
              </div>
            </div>
          </div>

          {/* Inmakes */}
          <div className="experience-card">
            <div className="experience-dot"></div>

            <div className="experience-content">
              <span className="experience-date">
                October 2023 – January 2024
              </span>

              <h3>Full Stack Developer Intern</h3>
              <h4>Inmakes Infotech Pvt. Ltd.</h4>

              <p>
                Gained introductory experience in full-stack
                development and learned about building
                application components.
              </p>

              <div className="experience-tags">
                <span>Full Stack Development</span>
              </div>
            </div>
          </div>

          {/* Mallikarjuna */}
          <div className="experience-card">
            <div className="experience-dot"></div>

            <div className="experience-content">
              <span className="experience-date">
                February 2024 – April 2024
              </span>

              <h3>Python Intern</h3>
              <h4>Mallikarjuna Infosys</h4>

              <p>
                Gained foundational knowledge of Python
                programming through internship activities
                and practical learning.
              </p>

              <div className="experience-tags">
                <span>Python</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="education-section">
        <p className="section-label">MY ACADEMIC BACKGROUND</p>

        <h2>Education & Certifications</h2>

        <p className="education-intro">
          My academic qualifications and continuous technical learning.
        </p>

        <div className="education-grid">

          {/* Education */}
          <div className="education-card">
            <span className="education-icon">🎓</span>

            <span className="education-type">EDUCATION</span>

            <h3>B.Tech – Information Technology</h3>

            <h4>
              Dr. Sivanthi Aditanar College of Engineering
            </h4>

            <p>Graduated: May 2024</p>

            <div className="education-highlight">
              CGPA: 8.0
            </div>
          </div>

          {/* Certifications */}
          <div className="education-card">
            <span className="education-icon">📜</span>

            <span className="education-type">TECHNICAL LEARNING</span>

            <h3>Cloud & DevOps Courses</h3>

            <h4>May 2025 – December 2025</h4>

            <p>
              Completed four courses focused on cloud computing
              and DevOps technologies.
            </p>

            <div className="education-highlight">
              4 Courses Completed
            </div>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">

        <div className="contact-heading">
          <p className="section-label">GET IN TOUCH</p>

          <h2>Let's Work Together</h2>

          <p>
            Looking for opportunities to grow, collaborate
            and contribute to exciting Cloud and DevOps projects.
            I'd love to hear from you!
          </p>
        </div>

        <div className="contact-grid">

          {/* Email */}
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=prakashinir21@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-box"
          >
            <h3>Email Me</h3>
            <p>prakashinir21@gmail.com</p>
            <span>Get in touch ↗</span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/prakashini-r/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-box"
          >
            <h3>LinkedIn</h3>
            <p>linkedin.com/in/prakashini-r</p>
            <span>Visit Profile ↗</span>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/RPrakashini"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-box"
          >
            <h3>GitHub</h3>
            <p>github.com/RPrakashini</p>
            <span>View Projects ↗</span>
          </a>

        </div>

        <div className="contact-location">
          <span>📍</span>
          Based in Tenkasi, Tamil Nadu, India
        </div>

      </section>
    </>
  )
}

export default App
