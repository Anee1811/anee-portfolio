
import Image from "next/image";

const skills = [
  "Python",
  "Machine Learning",
  "Generative AI",
  "RAG",
  "LangChain",
  "FastAPI",
  "n8n",
  "Docker",
];

export default function Home() {
  return (
    <main>
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo">
          ANEE<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-button">
          Let's Talk ↗
        </a>
      </header>

      {/* HERO SECTION */}
      <section className="hero section-container" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            AI/ML Trainee
          </div>

          <p className="intro-text">HELLO, I'M ANEE 👋</p>

          <h1>
            Building the
            <br />
            Future with
            <br />
            <span className="gradient-text">
              Artificial Intelligence.
            </span>
          </h1>

          <p className="hero-description">
            I am an aspiring AI & Machine Learning Engineer
            passionate about building intelligent applications
            and solving real-world problems using modern
            technologies.
          </p>

          <div className="hero-details">
            <span>🎓 Diploma in Computer Engineering</span>
            <span>💻 B.Tech IT – Pursuing</span>
          </div>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work <span>↗</span>
            </a>

            <a href="#about" className="secondary-button">
              More About Me ↓
            </a>

            <a
              href="/resume.pdf"
              download="Anee_Resume.pdf"
              className="primary-btn"
            >
              Download Resume ↓
            </a>

          </div>

          <div className="social-text">
            <span>AI & ML</span>
            <span className="social-divider"></span>
            <span>Generative AI</span>
            <span className="social-divider"></span>
            <span>Python</span>
          </div>
        </div>

        {/* PROFILE PHOTO */}
        <div className="hero-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="profile-glow">
            <div className="profile-frame">
              <Image
                src="/a_sign.jpeg"
                alt="Anee - AI and Machine Learning Engineer"
                width={420}
                height={520}
                priority
                className="profile-image"
              />
            </div>
          </div>

          <div className="floating-card card-ai">
            <span className="floating-icon">✦</span>
            <div>
              <strong>AI & ML</strong>
              <small>Building intelligent solutions</small>
            </div>
          </div>

          <div className="floating-card card-python">
            <span className="python-icon">Py</span>
            <div>
              <strong>Python</strong>
              <small>Development</small>
            </div>
          </div>

          <div className="visual-label">
            <span>01</span> / CREATIVE MINDSET
          </div>
        </div>
      </section>

      {/* QUICK INTRO */}
      <section className="intro-strip">
        <div className="section-container intro-strip-content">
          <div>
            <span className="strip-label">CURRENTLY LEARNING</span>
            <h3>Exploring AI. Creating Impact.</h3>
          </div>

          <p>
            Transforming ideas into practical AI-powered
            applications through continuous learning and development.
          </p>
        </div>
      </section>

      

{/* ABOUT ME SECTION */}
<section className="about-section" id="about">
  <div className="section-container">

    <div className="about-heading">
      <p className="section-tag">01 / ABOUT ME</p>

      <h2>
        Get to know <span className="gradient-text">me better.</span>
      </h2>

      <p className="section-description">
        A passionate technology enthusiast interested in
        Artificial Intelligence, Machine Learning and
        building innovative software solutions.
      </p>
    </div>

    <div className="about-main-grid">

      {/* LEFT CONTENT */}
      <div className="about-story">

        <div className="about-icon">✦</div>

        <h3>Hello, I'm Anee!</h3>

        <p>
          I am Anee, an aspiring AI and Machine Learning
          Engineer with an educational background in
          Computer Engineering and Information Technology.
        </p>

        <p>
          I completed my Diploma in Computer Engineering
          from Government Polytechnic Waghai and am
          currently pursuing my B.Tech in Information
          Technology at R.N.G. Patel Institute of Technology,
          Bardoli, through external mode.
        </p>

        <p>
          Alongside my studies, I am undergoing AI and
          Machine Learning training at Technoheaven
          Consultancy Pvt. Ltd. I am passionate about
          Generative AI, intelligent applications and
          solving real-world problems through technology.
        </p>

        <div className="about-interests">
          <span>Artificial Intelligence</span>
          <span>Machine Learning</span>
          <span>Generative AI</span>
          <span>Python Development</span>
          <span>Software Development</span>
        </div>

      </div>

      {/* RIGHT HIGHLIGHTS */}
      <div className="about-highlights">

        <div className="highlight-card">
          <div className="highlight-icon">🎓</div>
          <div>
            <h4>Education</h4>
            <p>Diploma in Computer Engineering</p>
          </div>
        </div>

        <div className="highlight-card">
          <div className="highlight-icon">📚</div>
          <div>
            <h4>Higher Education</h4>
            <p>B.Tech in Information Technology</p>
          </div>
        </div>

        <div className="highlight-card">
          <div className="highlight-icon">🤖</div>
          <div>
            <h4>Current Training</h4>
            <p>AI & Machine Learning at Technoheaven</p>
          </div>
        </div>

        <div className="highlight-card">
          <div className="highlight-icon">💡</div>
          <div>
            <h4>Career Interest</h4>
            <p>AI Engineer / Machine Learning Engineer</p>
          </div>
        </div>

      </div>

    </div>
  </div>
</section>



{/* EDUCATION SECTION */}
<section className="education-section" id="education">
  <div className="section-container">

    <div className="section-heading">
      <p className="section-tag">02 / EDUCATION</p>

      <h2>
        My educational <span className="gradient-text">journey.</span>
      </h2>

      <p className="section-description">
        Building my technical foundation through computer
        engineering and information technology.
      </p>
    </div>

    <div className="timeline">

      {/* DIPLOMA */}
      <div className="timeline-item">
        <div className="timeline-marker">
          <span>01</span>
        </div>

        <div className="timeline-card">
          <div className="timeline-top">
            <span className="timeline-category">
              COMPLETED
            </span>
            <span className="timeline-icon">🎓</span>
          </div>

          <h3>Diploma in Computer Engineering</h3>

          <p className="timeline-subtitle">
            Government Polytechnic Waghai
          </p>

          <p className="timeline-description">
            Successfully completed my Diploma in Computer
            Engineering, building a strong foundation in
            computer fundamentals, programming and
            software development.
          </p>

          <div className="timeline-tags">
            <span>Computer Engineering</span>
            <span>Programming</span>
            <span>Software Fundamentals</span>
          </div>

          <span className="timeline-status completed-status">
            ✓ Successfully Completed
          </span>
        </div>
      </div>

      {/* BTECH */}
      <div className="timeline-item">
        <div className="timeline-marker">
          <span>02</span>
        </div>

        <div className="timeline-card">
          <div className="timeline-top">
            <span className="timeline-category ongoing-label">
              CURRENTLY PURSUING
            </span>
            <span className="timeline-icon">📚</span>
          </div>

          <h3>B.Tech in Information Technology</h3>

          <p className="timeline-subtitle">
            R.N.G. Patel Institute of Technology, Bardoli
          </p>

          <p className="timeline-description">
            Currently pursuing my Bachelor of Technology
            in Information Technology through external mode,
            continuing to expand my knowledge in computing,
            software development and emerging technologies.
          </p>

          <div className="timeline-tags">
            <span>Information Technology</span>
            <span>Software Development</span>
            <span>Computer Science</span>
          </div>

          <span className="timeline-status ongoing-status">
            ● Currently Pursuing
          </span>
        </div>
      </div>

    </div>
  </div>
</section>



{/* EXPERIENCE / TRAINING SECTION */}
<section className="experience-section" id="experience">
  <div className="section-container">

    <div className="section-heading">
      <p className="section-tag">03 / TRAINING EXPERIENCE</p>

      <h2>
        My learning <span className="gradient-text">journey.</span>
      </h2>

      <p className="section-description">
        Developing practical knowledge in Artificial
        Intelligence and Machine Learning.
      </p>
    </div>

    <div className="experience-card">

      <div className="experience-header">
        <div className="company-logo">TH</div>

        <div className="company-details">
          <h3>Technoheaven Consultancy Pvt. Ltd.</h3>
          <p>AI & Machine Learning Trainee</p>
        </div>

        <span className="training-badge">
          Ongoing
        </span>
      </div>

      <div className="experience-divider"></div>

      <div className="experience-content">
        <p>
          Currently undergoing AI and Machine Learning
          training at Technoheaven Consultancy Pvt. Ltd.
          Focusing on learning modern AI technologies,
          developing technical skills and building
          practical AI-powered applications.
        </p>

        <h4>Technical Learning Areas</h4>

        <div className="experience-skills">
          <span>Python</span>
          <span>Machine Learning</span>
          <span>Generative AI</span>
          <span>LangChain</span>
          <span>RAG</span>
          <span>FastAPI</span>
          <span>n8n</span>
          <span>Docker</span>
          <span>LM Studio</span>
        </div>

        <div className="training-note">
          <span>✦</span>
          Learning to develop practical AI solutions
          and intelligent applications.
        </div>
      </div>

    </div>
  </div>
</section>
      
{/* SKILLS SECTION */}
<section className="section skills-section" id="skills">
  <div className="section-heading">
    <span className="section-label">MY TECHNICAL EXPERTISE</span>
    <h2>Skills & Technologies</h2>
    <p>
      Technologies and tools I am learning and working with
      to build AI-powered applications.
    </p>
  </div>

  <div className="skills-category-grid">
    <div className="skill-category-card">
      <div className="skill-card-top">
        <span className="skill-symbol">{"</>"}</span>
        <span className="skill-level">Programming</span>
      </div>
      <h3>Programming</h3>
      <p>Building application logic and working with data.</p>
      <div className="skill-pills">
        <span className="skill-pill">Python</span>
      </div>
    </div>

    <div className="skill-category-card">
      <div className="skill-card-top">
        <span className="skill-symbol">✦</span>
        <span className="skill-level">AI Technologies</span>
      </div>
      <h3>AI & Machine Learning</h3>
      <p>Exploring intelligent systems and generative AI solutions.</p>
      <div className="skill-pills">
        <span className="skill-pill">Machine Learning</span>
        <span className="skill-pill">Generative AI</span>
        <span className="skill-pill">RAG</span>
      </div>
    </div>

    <div className="skill-category-card">
      <div className="skill-card-top">
        <span className="skill-symbol">⌘</span>
        <span className="skill-level">Development</span>
      </div>
      <h3>Frameworks</h3>
      <p>Working with frameworks for AI and backend development.</p>
      <div className="skill-pills">
        <span className="skill-pill">LangChain</span>
        <span className="skill-pill">FastAPI</span>
      </div>
    </div>

    <div className="skill-category-card">
      <div className="skill-card-top">
        <span className="skill-symbol">⚙</span>
        <span className="skill-level">Automation</span>
      </div>
      <h3>AI Development</h3>
      <p>Building AI workflows and knowledge-based assistants.</p>
      <div className="skill-pills">
        <span className="skill-pill">n8n</span>
        <span className="skill-pill">RAG</span>
      </div>
    </div>

    <div className="skill-category-card">
      <div className="skill-card-top">
        <span className="skill-symbol">🛠</span>
        <span className="skill-level">Developer Tools</span>
      </div>
      <h3>Tools & Platforms</h3>
      <p>Exploring tools for local AI development and deployment.</p>
      <div className="skill-pills">
        <span className="skill-pill">Docker</span>
        <span className="skill-pill">LM Studio</span>
      </div>
    </div>
  </div>
</section>


      
{/* PROJECTS SECTION */}
<section className="section projects-section" id="projects">
  <div className="section-heading">
    <span className="section-label">MY WORK</span>
    <h2>Featured Projects</h2>
    <p>
      A selection of projects where I explore AI, software
      development and real-world problem solving.
    </p>
  </div>

  <div className="projects-grid">

    {/* PROJECT 1 */}
    <article className="project-card">
      <div className="project-visual project-visual-one">
        <span className="project-number">01</span>
        <span className="project-visual-icon">🌐</span>
        <span className="project-visual-title">
          Website Knowledge Assistant
        </span>
      </div>

      <div className="project-content">
        <span className="project-category">AI / RAG APPLICATION</span>
        <h3>Website Knowledge Assistant</h3>
        <p>
          An AI-powered assistant designed to extract website
          information and answer user questions using the
          available website knowledge.
        </p>

        <div className="project-tech">
          <span>Python</span>
          <span>FastAPI</span>
          <span>LangChain</span>
          <span>RAG</span>
        </div>

        <div className="project-footer">
          <span className="project-status">AI Project</span>
        </div>
      </div>
    </article>

    {/* PROJECT 2 */}
    <article className="project-card">
      <div className="project-visual project-visual-two">
        <span className="project-number">02</span>
        <span className="project-visual-icon">✈️</span>
        <span className="project-visual-title">
          Dubai Travel Planner
        </span>
      </div>

      <div className="project-content">
        <span className="project-category">GENERATIVE AI</span>
        <h3>Dubai AI Travel Planner</h3>
        <p>
          An AI travel planning assistant that helps users
          create Dubai itineraries based on travel duration,
          interests, budget and preferences.
        </p>

        <div className="project-tech">
          <span>n8n</span>
          <span>Gemini AI</span>
          <span>APIs</span>
          <span>RAG</span>
        </div>

        <div className="project-footer">
          <span className="project-status">AI Automation</span>
        </div>
      </div>
    </article>

    {/* PROJECT 3 */}
    <article className="project-card">
      <div className="project-visual project-visual-three">
        <span className="project-number">03</span>
        <span className="project-visual-icon">🏨</span>
        <span className="project-visual-title">
          Hotel Management System
        </span>
      </div>

      <div className="project-content">
        <span className="project-category">WEB APPLICATION</span>
        <h3>Hotel Management System</h3>
        <p>
          A hotel management application developed to manage
          hotel room information and dashboard operations
          using backend APIs and database integration.
        </p>

        <div className="project-tech">
          <span>Python</span>
          <span>FastAPI</span>
          <span>SQL Server</span>
          <span>REST API</span>
        </div>

        <div className="project-footer">
          <span className="project-status">Backend Project</span>
        </div>
      </div>
    </article>

    {/* PROJECT 4 */}
    <article className="project-card">
      <div className="project-visual project-visual-four">
        <span className="project-number">04</span>
        <span className="project-visual-icon">🛫</span>
        <span className="project-visual-title">
          AirBook AI
        </span>
      </div>

      <div className="project-content">
        <span className="project-category">FULL-STACK AI APPLICATION</span>
        <h3>AirBook Flight Booking & AI Assistant</h3>
        <p>
          A flight booking and online check-in application
          with an AI assistant for booking verification,
          check-in assistance and boarding preparation.
        </p>

        <div className="project-tech">
          <span>Next.js</span>
          <span>FastAPI</span>
          <span>PostgreSQL</span>
          <span>LM Studio</span>
        </div>

        <div className="project-footer">
          <span className="project-status">Full-Stack Project</span>
        </div>
      </div>
    </article>

  </div>
</section>


      
{/* CONTACT SECTION */}
<section className="contact-section" id="contact">
  <div className="contact-container">

    <div className="contact-heading">
      <span className="section-label">GET IN TOUCH</span>

      <h2>
        Let's Build Something
        <span className="gradient-text"> Amazing Together.</span>
      </h2>

      <p>
        I am interested in AI, Machine Learning and software
        development opportunities. If you have a project,
        opportunity or collaboration in mind, feel free to connect.
      </p>

      <a
        href="mailto:aneepatel770@gmail.com"
        className="contact-email-button"
      >
        <span>✉</span>
        Contact Me
        <span>↗</span>
      </a>
    </div>

    <div className="contact-info-grid">

      <a
        href="mailto:aneepatel770@gmail.com"
        className="contact-info-card"
      >
        <div className="contact-info-icon">✉</div>
        <div>
          <h3>Email</h3>
          <p>Let's connect through email</p>
        </div>
        <span className="contact-arrow">↗</span>
      </a>

      <a
        href="https://www.linkedin.com/in/gjcom23-aap7020"
        target="_blank"
        rel="noopener noreferrer"
        className="contact-info-card"
      >
        <div className="contact-info-icon">in</div>
        <div>
          <h3>LinkedIn</h3>
          <p>Connect professionally</p>
        </div>
        <span className="contact-arrow">↗</span>
      </a>

      <a
        href="https://github.com/Anee1811"
        target="_blank"
        rel="noopener noreferrer"
        className="contact-info-card"
      >
        <div className="contact-info-icon">⌘</div>
        <div>
          <h3>GitHub</h3>
          <p>Explore my projects and code</p>
        </div>
        <span className="contact-arrow">↗</span>
      </a>

    </div>
  </div>
</section>


      
{/* PHASE 6 - PROFESSIONAL FOOTER */}

<footer className="site-footer" id="footer">
  <div className="footer-main">

    {/* BRAND INFORMATION */}
    <div className="footer-brand">
      <a href="#home" className="footer-logo">
        ANEE<span>.</span>
      </a>

      <p>
        AI & Machine Learning enthusiast passionate about
        building intelligent applications and solving
        real-world problems.
      </p>

      <div className="footer-socials">
        <a
          href="https://www.linkedin.com/in/gjcom23-aap7020"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          in
        </a>

        <a
          href="https://github.com/Anee1811"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          GH
        </a>

        <a
          href="mailto:aneepatel770@gmail.com"
          aria-label="Email"
        >
          @
        </a>
      </div>
    </div>

    {/* QUICK NAVIGATION */}
    <div className="footer-navigation">
      <h3>Quick Links</h3>

      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#education">Education</a>
      <a href="#experience">Experience</a>
      <a href="#skills">Skills</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </div>

    {/* CONTACT INFORMATION */}
    <div className="footer-contact">
      <h3>Let's Connect</h3>

      <p>
        Have an opportunity or project in mind?
        I would love to hear from you.
      </p>

      <a
        href="mailto:aneepatel770@gmail.com"
        className="footer-contact-link"
      >
        Get in Touch ↗
      </a>
    </div>

  </div>

  {/* COPYRIGHT */}
  <div className="footer-bottom">
    <p>© 2026 Anee. All Rights Reserved.</p>

    <a href="#home" className="back-to-top">
      Back to Top ↑
    </a>
  </div>
</footer>

    </main>
  );
}
