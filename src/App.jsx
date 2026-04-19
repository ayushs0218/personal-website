import { useMemo, useState } from "react";

const commandPanels = {
  "whoami": [
    "Ayush Singh",
    "Tier 1 Support Technician",
    "Computer Science graduate blending hands-on IT support, automation, and software engineering experience.",
  ],
  "skills --list": [
    "Active Directory",
    "Power Automate",
    "Microsoft Admin Centers",
    "PowerShell, Python, JavaScript, Node.js",
  ],
  "status --current": [
    "Currently supporting Bay Cities Container as an IT Tier 1 Support Technician.",
    "Building toward higher-impact technical work across support, automation, and software.",
  ],
};

const spotlightCards = [
  {
    title: "Support That Moves Fast",
    text: "I deliver remote and in-person technical support, resolve helpdesk tickets, and keep day-to-day operations moving with minimal downtime.",
  },
  {
    title: "Automation With Purpose",
    text: "I use tools like Power Automate and Copilot Studio to simplify workflows, reduce repetitive work, and improve access to information.",
  },
  {
    title: "Built On Engineering Foundations",
    text: "My background includes software engineering work at JPL, which helps me bring a builder's mindset to modern IT support.",
  },
];

const nowStats = [
  { value: "Bay Cities", label: "Current team" },
  { value: "AD + Admin", label: "Identity and access" },
  { value: "Automation", label: "Workflow focus" },
  { value: "CS Degree", label: "Technical foundation" },
];

const timeline = [
  {
    year: "2023 - Present",
    title: "Bay Cities Container | IT Tier 1 Support Technician",
    text: "Provide remote and in-person support, troubleshoot helpdesk issues, manage assets, support hardware and software, and administer user access in Active Directory.",
  },
  {
    year: "2022 - 2023",
    title: "Jet Propulsion Laboratory | Student Software Engineer",
    text: "Revamped the VR Trek application for OpenXR, redesigned the interface, and used NASA JPL API data to build immersive 3D moon terrain experiences.",
  },
  {
    year: "2023",
    title: "S. Sharma Tax Inc. | Data Entry Clerk",
    text: "Handled secure file uploads, updated client information sheets, and kept clients informed throughout the tax submission process.",
  },
];

const focusAreas = [
  {
    name: "IT Support",
    summary:
      "Delivering dependable support across tickets, devices, software, networks, and user access so teams can keep working without unnecessary friction.",
  },
  {
    name: "Automation",
    summary:
      "Using Power Automate and Microsoft Copilot Studio to streamline user workflows, replicate routine processes, and reduce repeat support demand.",
  },
  {
    name: "Software Engineering",
    summary:
      "Applying development experience from JavaScript, Node.js, C#, Unity, and API-driven projects to solve technical problems with structure and curiosity.",
  },
];

const skillGroups = [
  {
    title: "Support Stack",
    items:
      "Operating Systems, Active Directory, Microsoft Admin Centers, Helpdesk Systems, Hardware Support, Remote Support, Asset Management, Software Deployment",
  },
  {
    title: "Languages",
    items:
      "PowerShell, Python, Java, JavaScript, C++, C#, MySQL, Node.js, HTML, CSS",
  },
  {
    title: "Core Strengths",
    items:
      "Customer Service, Problem-Solving, Documentation, Collaboration, Time Management, Adaptability, Attention to Detail",
  },
];

const achievements = [
  "Built Copilot Agents in Microsoft Copilot Studio to create AI-powered knowledge bases for different departments.",
  "Leveraged Power Automate to replicate workflows and improve daily operational efficiency.",
  "Managed user accounts, permissions, provisioning, diagnostics, and secure access processes in Active Directory.",
  "Graduated from California State University, Los Angeles with a B.S. in Computer Science, 3.6 GPA, Cum Laude.",
];

const contactLinks = [
  {
    label: "Email",
    value: "ayush.m.singh01@gmail.com",
    href: "mailto:ayush.m.singh01@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/ayushmsingh",
    href: "https://www.linkedin.com/in/ayushmsingh/",
  },
  {
    label: "Location",
    value: "El Monte, CA",
    href: null,
  },
];

const landingHighlights = [
  "IT support with real production experience",
  "Workflow automation using Microsoft tools",
  "Software engineering background from JPL",
];

export default function App() {
  const [activeCommand, setActiveCommand] = useState("whoami");
  const [activeFocus, setActiveFocus] = useState(focusAreas[0]);
  const [pointer, setPointer] = useState({ x: 50, y: 20 });

  const panelLines = useMemo(
    () => commandPanels[activeCommand],
    [activeCommand],
  );

  return (
    <div
      className="app-shell"
      onMouseMove={(event) => {
        const { clientX, clientY, currentTarget } = event;
        const rect = currentTarget.getBoundingClientRect();
        const x = ((clientX - rect.left) / rect.width) * 100;
        const y = ((clientY - rect.top) / rect.height) * 100;

        setPointer({ x, y });
      }}
      style={{
        "--pointer-x": `${pointer.x}%`,
        "--pointer-y": `${pointer.y}%`,
      }}
    >
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />

      <header className="landing">
        <nav className="topbar">
          <div className="brand">
            <span className="brand-mark">AS</span>
            <span>Ayush Singh</span>
          </div>
          <a className="nav-chip" href="#contact">
            Let&apos;s Connect
          </a>
        </nav>

        <div className="landing-grid">
          <section className="landing-copy">
            <p className="eyebrow">Landing Page</p>
            <h1>Ayush Singh</h1>
            <p className="landing-subtitle">
              Tier 1 Support Technician with a Computer Science background,
              hands-on automation experience, and a builder&apos;s approach to
              modern IT.
            </p>

            <div className="hero-actions">
              <a className="primary-btn" href="#hero">
                Enter Website
              </a>
              <a className="ghost-btn" href="/Ayush-Singh-Resume.docx" download>
                Download Resume
              </a>
            </div>

            <div className="landing-list">
              {landingHighlights.map((item) => (
                <div className="landing-list-item" key={item}>
                  <span className="landing-bullet" />
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </section>

          <aside className="landing-preview">
            <div className="preview-badge">Now Building</div>
            <h2>Support. Automation. Growth.</h2>
            <p>
              A personal site that shows both the person handling today&apos;s
              technical issues and the engineer growing into tomorrow&apos;s
              larger challenges.
            </p>

            <div className="preview-stats">
              <article>
                <strong>Bay Cities</strong>
                <span>Current role</span>
              </article>
              <article>
                <strong>JPL</strong>
                <span>Engineering roots</span>
              </article>
              <article>
                <strong>CS</strong>
                <span>Academic foundation</span>
              </article>
            </div>
          </aside>
        </div>
      </header>

      <section className="scroll-cue-wrap">
        <a className="scroll-cue" href="#hero">
          Scroll to explore
        </a>
      </section>

      <section className="hero" id="hero">

        <div className="hero-grid">
          <section className="hero-copy">
            <p className="eyebrow">Personal Website</p>
            <h1>
              IT support, automation, and software experience in one place.
            </h1>
            <p className="hero-text">
              I&apos;m Ayush Singh, an IT Tier 1 Support Technician with a
              Computer Science background and experience spanning helpdesk
              support, Active Directory administration, workflow automation,
              and software engineering.
            </p>

            <div className="hero-actions">
              <a className="primary-btn" href="#journey">
                Explore My Journey
              </a>
              <a className="ghost-btn" href="#skills">
                View Strengths
              </a>
            </div>

            <div className="stat-grid">
              {nowStats.map((item) => (
                <article className="stat-card" key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          </section>

          <aside className="command-center">
            <div className="panel-header">
              <span className="dot red" />
              <span className="dot amber" />
              <span className="dot white" />
            </div>

            <div className="command-tabs">
              {Object.keys(commandPanels).map((command) => (
                <button
                  key={command}
                  className={
                    command === activeCommand
                      ? "command-tab active"
                      : "command-tab"
                  }
                  onClick={() => setActiveCommand(command)}
                  type="button"
                >
                  {command}
                </button>
              ))}
            </div>

            <div className="terminal-body">
              <p className="terminal-line">
                <span className="prompt">ayush@site:~$</span> {activeCommand}
              </p>
              {panelLines.map((line) => (
                <p className="terminal-output" key={line}>
                  {line}
                </p>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <main>
        <section className="section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">What I Bring</p>
            <h2>Hands-on support experience with a builder&apos;s mindset.</h2>
          </div>

          <div className="spotlight-grid">
            {spotlightCards.map((card) => (
              <article className="spotlight-card" key={card.title}>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-contrast" id="journey">
          <div className="section-heading">
            <p className="eyebrow">Experience</p>
            <h2>Real work across support, engineering, and operations.</h2>
          </div>

          <div className="timeline">
            {timeline.map((item) => (
              <article className="timeline-card" key={item.title}>
                <span className="timeline-year">{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="highlights">
          <div className="section-heading">
            <p className="eyebrow">Highlights</p>
            <h2>Experience details worth surfacing front and center.</h2>
          </div>

          <div className="achievement-grid">
            {achievements.map((item) => (
              <article className="achievement-card" key={item}>
                <span className="achievement-mark">/</span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="interactive">
          <div className="section-heading">
            <p className="eyebrow">Mission Control</p>
            <h2>Click through the work that best represents my experience.</h2>
          </div>

          <div className="focus-panel">
            <div className="focus-options">
              {focusAreas.map((area) => (
                <button
                  key={area.name}
                  className={
                    area.name === activeFocus.name
                      ? "focus-button active"
                      : "focus-button"
                  }
                  onClick={() => setActiveFocus(area)}
                  type="button"
                >
                  {area.name}
                </button>
              ))}
            </div>

            <article className="focus-display">
              <span className="focus-label">Active Focus</span>
              <h3>{activeFocus.name}</h3>
              <p>{activeFocus.summary}</p>
            </article>
          </div>
        </section>

        <section className="section section-contrast" id="toolkit">
          <div className="section-heading">
            <p className="eyebrow">Toolkit</p>
            <h2>A technical stack shaped by support work and software training.</h2>
          </div>

          <div className="spotlight-grid">
            {skillGroups.map((group) => (
              <article className="spotlight-card" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.items}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="education">
          <div className="section-heading">
            <p className="eyebrow">Education</p>
            <h2>Computer Science roots behind the support work.</h2>
          </div>

          <article className="education-card">
            <span className="timeline-year">California State University, Los Angeles</span>
            <h3>Bachelor of Science in Computer Science</h3>
            <p>
              Graduated with a 3.6 GPA, Cum Laude, and Dean&apos;s List honors
              for 6 semesters. That academic foundation continues to shape how
              I approach troubleshooting, documentation, and technical growth.
            </p>
          </article>
        </section>

        <section className="section contact-panel" id="contact">
          <div>
            <p className="eyebrow">Let&apos;s Talk</p>
            <h2>Open to support, IT, and technical opportunities where I can keep growing.</h2>
          </div>

          <div className="contact-copy">
            <p>
              Reach out by email, phone, or LinkedIn. I also added your resume
              as a downloadable file directly from the site.
            </p>

            <div className="contact-links">
              {contactLinks.map((item) => (
                item.href ? (
                  <a className="contact-link" href={item.href} key={item.label} target={item.label === "LinkedIn" ? "_blank" : undefined} rel={item.label === "LinkedIn" ? "noreferrer" : undefined}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </a>
                ) : (
                  <div className="contact-link" key={item.label}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                )
              ))}
            </div>

            <div className="contact-actions">
              <a className="primary-btn" href="/Ayush-Singh-Resume.docx" download>
                Download Resume
              </a>
              <a className="ghost-btn" href="mailto:ayush.m.singh01@gmail.com">
                Send Email
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
