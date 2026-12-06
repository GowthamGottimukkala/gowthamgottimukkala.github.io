import PropTypes from 'prop-types';
import { useState } from 'react';
import { caseStudies, experience, links, projects } from './portfolio';
import './assets/portfolio.css';

const skills = ['Distributed systems', 'Applied AI', 'Full-stack engineering'];

function Arrow({ diagonal = false }) {
  return (
    <span
      className={diagonal ? 'arrow arrow--diagonal' : 'arrow'}
      aria-hidden="true"
    />
  );
}

function ThemePicker() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme ?? 'system'
  );

  function changeTheme(event) {
    const nextTheme = event.target.value;
    const root = document.documentElement;

    if (nextTheme === 'system') {
      delete root.dataset.theme;
    } else {
      root.dataset.theme = nextTheme;
    }

    setTheme(nextTheme);
    try {
      localStorage.setItem('portfolio-theme', nextTheme);
    } catch {
      // The selection still works when browser storage is unavailable.
    }
  }

  return (
    <select
      className="theme-picker"
      aria-label="Color theme"
      value={theme}
      onChange={changeTheme}
    >
      <option value="system">System theme</option>
      <option value="light">Light theme</option>
      <option value="dark">Dark theme</option>
    </select>
  );
}

function Header() {
  return (
    <header className="site-header frame" id="top">
      <a
        className="wordmark"
        href="#top"
        aria-label="Gowtham Gottimukkala, home"
      >
        GG<span aria-hidden="true">.</span>
      </a>
      <ThemePicker />
      <nav aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a className="nav-contact" href="#contact">
          Contact
        </a>
      </nav>
    </header>
  );
}

function WorkIndex() {
  return (
    <div className="work-index">
      <img
        className="hero-portrait"
        src="/Image.jpg"
        alt="Gowtham Gottimukkala"
        width="850"
        height="835"
      />
      <nav className="work-index-links" aria-labelledby="work-index-title">
        <h2 id="work-index-title">Explore my AWS work</h2>
        <ul>
          {caseStudies.slice(0, 3).map(({ id, title }) => (
            <li key={id}>
              <a href={`#${id}`}>
                <span>{title}</span>
                <Arrow />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

function Hero() {
  return (
    <>
      <section className="hero frame" aria-labelledby="name">
        <div className="hero-copy">
          <h1 id="name">
            Gowtham <span>Gottimukkala</span>
          </h1>
          <p className="hero-role">Software engineer</p>
          <p className="hero-description">
            I build software that helps people act on complex data, from AI
            agents and cloud workflows to real-time systems on the factory
            floor.
          </p>
          <div className="hero-links">
            <a className="button" href="#work">
              See my work <Arrow />
            </a>
          </div>
        </div>
        <WorkIndex />
      </section>
      <div className="focus-strip">
        <div className="frame">
          <span className="location">Austin, Texas</span>
          <ul aria-label="Engineering focus areas">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

function CaseStudy({ study }) {
  return (
    <article className="case-study" id={study.id}>
      <div className="case-heading">
        <p className="case-company">{study.company}</p>
        <h3>{study.title}</h3>
      </div>
      <div className="case-body">
        <p>{study.description}</p>
        <ul className="stack" aria-label="Technologies">
          {study.stack.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <details>
          <summary>What I built</summary>
          <p>{study.contribution}</p>
        </details>
        {study.source && (
          <a className="text-link case-source" href={study.source.href}>
            {study.source.text} <Arrow diagonal />
          </a>
        )}
      </div>
    </article>
  );
}

function SelectedWork() {
  return (
    <section className="section frame" id="work" aria-labelledby="work-title">
      <div className="section-header">
        <h2 id="work-title">Work in production</h2>
        <p>
          Engineering work across cloud services, order fulfillment, and factory
          operations.
        </p>
      </div>
      <div className="case-list">
        {caseStudies.map((study) => (
          <CaseStudy key={study.id} study={study} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project">
      <div
        className={`project-art project-art--${project.artwork}`}
        aria-hidden="true"
      >
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="project-copy">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <p className="project-stack">{project.stack}</p>
        <a
          className="text-link"
          href={project.href}
          aria-label={`Source code for ${project.title}`}
        >
          View source <Arrow diagonal />
        </a>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section
      className="projects section"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="frame">
        <div className="section-header">
          <h2 id="projects-title">Personal projects</h2>
          <a className="text-link" href={`${links.github}?tab=repositories`}>
            All GitHub repositories <Arrow diagonal />
          </a>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section
      className="experience section frame"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div>
        <h2 id="experience-title">Experience</h2>
        <a className="text-link resume-link" href={links.resume}>
          View résumé <Arrow diagonal />
        </a>
      </div>
      <div>
        <ol className="career">
          {experience.map(({ company, role, dates, detail }) => (
            <li key={company}>
              <div>
                <h3>{company}</h3>
                <p className="career-role">{role}</p>
                {detail && <p className="career-detail">{detail}</p>}
              </div>
              <p className="career-date">{dates}</p>
            </li>
          ))}
        </ol>
        <div className="education">
          <h3>Education</h3>
          <ul>
            <li>
              <strong>M.S. Computer Science</strong>
              <span>University of Florida</span>
            </li>
            <li>
              <strong>B.Tech. Computer Engineering</strong>
              <span>IIITDM Kancheepuram</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="frame">
        <h2>Contact</h2>
        <div className="footer-links">
          <a className="button" href={links.linkedin}>
            Connect on LinkedIn <Arrow diagonal />
          </a>
          <a className="text-link" href={links.github}>
            GitHub <Arrow diagonal />
          </a>
          <a className="text-link" href={links.email}>
            Email <Arrow diagonal />
          </a>
        </div>
        <div className="footer-end">
          <span>Gowtham Gottimukkala</span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex="-1">
        <Hero />
        <SelectedWork />
        <Projects />
        <Experience />
      </main>
      <Footer />
    </>
  );
}

Arrow.propTypes = {
  diagonal: PropTypes.bool,
};

CaseStudy.propTypes = {
  study: PropTypes.shape({
    id: PropTypes.string.isRequired,
    company: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    contribution: PropTypes.string.isRequired,
    stack: PropTypes.arrayOf(PropTypes.string).isRequired,
    source: PropTypes.shape({
      text: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    }),
  }).isRequired,
};

ProjectCard.propTypes = {
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    stack: PropTypes.string.isRequired,
    href: PropTypes.string.isRequired,
    artwork: PropTypes.string.isRequired,
  }).isRequired,
};

export default App;
