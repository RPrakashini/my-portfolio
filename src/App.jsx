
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
          AWS Cloud and DevOps professional with knowledge of cloud infrastructure, application deployment, Linux administration, containerization and CI/CD automation. Passionate about building reliable cloud environments and strengthening practical engineering skills.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore My Projects
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>

          <a
            href="/Prakashini_Resume.pdf"
            download="Prakashini_Resume.pdf"
            className="secondary-btn"
          >
            Download Resume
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
          I am an AWS Cloud and DevOps professional with experience in IT operations and practical exposure to AWS cloud services and DevOps practices. My technical knowledge includes cloud infrastructure, Linux administration, Docker, CI/CD automation and monitoring. Through professional experience, internships and hands-on projects, I have developed an understanding of cloud deployment and infrastructure management. I am continuously strengthening my skills to contribute to real-world Cloud and DevOps engineering projects.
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
    Technical knowledge and hands-on exposure to cloud platforms,
    DevOps tools, infrastructure automation and deployment technologies.
  </p>

  <h3 className="skill-group-title">Core Skills</h3>

  <div className="skills-grid">
    <div className="skill-card">
      <h3>☁ Cloud Computing</h3>
      <p>AWS, EC2, S3, VPC, IAM, ECR, RDS, Lambda, CloudWatch</p>
    </div>

    <div className="skill-card">
      <h3>⚙ DevOps & CI/CD</h3>
      <p>Jenkins, Git, GitHub, GitHub Webhooks, CI/CD Pipelines</p>
    </div>

    <div className="skill-card">
      <h3>📦 Containers & Orchestration</h3>
      <p>Docker, Docker Compose, Kubernetes, Helm</p>
    </div>

    <div className="skill-card">
      <h3>🏗 Infrastructure Automation</h3>
      <p>Terraform, Ansible, Infrastructure as Code (IaC)</p>
    </div>

    <div className="skill-card">
      <h3>📊 Monitoring & Observability</h3>
      <p>Prometheus, Grafana, AWS CloudWatch</p>
    </div>

    <div className="skill-card">
      <h3>💻 Operating Systems & Scripting</h3>
      <p>Linux, Ubuntu, Bash, Python</p>
    </div>
  </div>

  <h3 className="skill-group-title">Supporting Skills</h3>

  <div className="skills-grid">
    <div className="skill-card">
      <h3>Programming & Databases</h3>
      <p>Java, Python, MySQL, SQL</p>
    </div>

    <div className="skill-card">
      <h3>Application Technologies</h3>
      <p>Node.js, React, Express.js</p>
    </div>

    <div className="skill-card">
      <h3>Other Tools</h3>
      <p>Microsoft Excel, GitHub</p>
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

          {/* Coda Technology */}
          <div className="experience-card">
            <div className="experience-dot"></div>

            <div className="experience-content">
              <span className="experience-date">
                June 2024 – February 2025
              </span>

              <h3>Graduate Engineer</h3>
              <h4>Coda Technology</h4>

              <p>
                Supported cloud-related project operations and application
                workflows for Saint-Gobain and JIGPC. Managed project data,
                tracking and operational reports using Microsoft Excel.
              </p>

              <div className="experience-tags">
                <span>ERP Tools</span>
                <span>Microsoft Excel</span>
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
                March 2025 – August 2025
              </span>

              <h3>DevOps Engineer Intern</h3>
              <h4>ABS HRMS</h4>

              <p>
                Gained practical exposure to AWS cloud services,
                Docker, cloud infrastructure and application
                deployment workflows.
              </p>

              <div className="experience-tags">
                <span>AWS EC2</span>
                <span>Amazon S3</span>
                <span>Lambda</span>
                <span>Docker</span>
              </div>
            </div>
          </div>

          {/* Inmakes Infotech */}
          <div className="experience-card">
            <div className="experience-dot"></div>

            <div className="experience-content">
              <span className="experience-date">
                February 2024 – May 2024
              </span>

              <h3>Java Full Stack Developer Intern</h3>
              <h4>Inmakes Infotech</h4>

              <p>
                Gained introductory experience in Java full-stack
                development and application development concepts.
              </p>

              <div className="experience-tags">
                <span>Java</span>
                <span>Full Stack Development</span>
              </div>
            </div>
          </div>

          {/* Mallikarjuna Infosys */}
          <div className="experience-card">
            <div className="experience-dot"></div>

            <div className="experience-content">
              <span className="experience-date">
                August 2023 – October 2023
              </span>

              <h3>Python Developer Intern</h3>
              <h4>Mallikarjuna Infosys</h4>

              <p>
                Developed foundational Python programming knowledge
                through internship activities and practical learning.
              </p>

              <div className="experience-tags">
                <span>Python</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <p className="section-label">MY PRACTICAL WORK</p>

        <h2>Projects</h2>

        <p className="projects-intro">
          Hands-on projects focused on cloud infrastructure,
          DevOps automation, containerization and deployment.
        </p>

        <div className="projects-container">

          {/* CloudOps HR Suite */}
          <div className="project-card">
            <span className="project-status">Completed</span>
            <h3>CloudOps HR Suite</h3>
            <p>
              Built a containerized HR application environment
              using Docker and Docker Compose, with Jenkins-based
              CI/CD automation and GitHub Webhook integration.
            </p>
            <div className="project-tags">
              <span>Docker</span>
              <span>Docker Compose</span>
              <span>Jenkins</span>
              <span>GitHub</span>
              <span>CI/CD</span>
            </div>
          </div>

          {/* CloudSentra */}
          <div className="project-card">
            <span className="project-status">In Progress</span>
            <h3>CloudSentra – AWS Cloud Infrastructure</h3>
            <p>
              Developing a cloud infrastructure project using
              AWS services, focusing on networking, compute,
              storage, security and monitoring.
            </p>
            <div className="project-tags">
              <span>AWS</span>
              <span>EC2</span>
              <span>VPC</span>
              <span>S3</span>
              <span>IAM</span>
              <span>CloudWatch</span>
            </div>
          </div>

          {/* PRShop */}
          <div className="project-card">
            <span className="project-status">Learning Project</span>
            <h3>PRShop – E-commerce Application</h3>
            <p>
              Explored an e-commerce application setup involving
              application components, database connectivity and
              cloud deployment concepts.
            </p>
            <div className="project-tags">
              <span>AWS</span>
              <span>MySQL</span>
              <span>Cloud Deployment</span>
            </div>
          </div>

          {/* Microservices CI/CD */}
          <div className="project-card">
            <span className="project-status">In Progress</span>
            <h3>Microservices CI/CD Pipeline</h3>
            <p>
              Working on a microservices deployment workflow
              involving User, Product and Order services,
              containerization and CI/CD automation.
            </p>
            <div className="project-tags">
              <span>Docker</span>
              <span>Jenkins</span>
              <span>Terraform</span>
              <span>AWS ECR</span>
              <span>Monitoring</span>
            </div>
          </div>

          {/* Linux Git Docker Practice */}
          <div className="project-card">
            <span className="project-status">Practical Exercises</span>
            <h3>Linux, Git & Docker Practice</h3>
            <p>
              Completed practical exercises covering Linux
              administration, file permissions, Git version
              control workflows and Docker image and container
              management.
            </p>
            <div className="project-tags">
              <span>Linux</span>
              <span>Bash</span>
              <span>Git</span>
              <span>GitHub</span>
              <span>Docker</span>
            </div>
          </div>

        </div>
      </section>

      
      {/* Education & Certifications Section */}
      <section id="education" className="education-section">
        <p className="section-label">MY ACADEMIC BACKGROUND</p>

        <h2>Education & Certifications</h2>

        <p className="education-intro">
          My academic qualifications and professional
          certifications in technology.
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

          {/* Azure Cloud Computing */}
          <div className="education-card">
            <span className="education-icon">☁</span>

            <span className="education-type">CERTIFICATION</span>

            <h3>Cloud Computing</h3>

            <h4>Teachnook</h4>

            <p>
              Learning and understanding cloud computing
              concepts and technologies.
            </p>
          </div>

          {/* Cisco Networking */}
          <div className="education-card">
            <span className="education-icon">🌐</span>

            <span className="education-type">CERTIFICATION</span>

            <h3>CCNAv7: Introduction to Networks</h3>

            <h4>Cisco Networking Academy</h4>

            <p>
              Networking fundamentals, IP addressing
              and network communication concepts.
            </p>
          </div>

          {/* Python Programming */}
          <div className="education-card">
            <span className="education-icon">💻</span>

            <span className="education-type">CERTIFICATION</span>

            <h3>Advanced Diploma in Python Programming</h3>

            <h4>CSC Computer Education</h4>

            <p>
              Python programming concepts and
              application development fundamentals.
            </p>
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
