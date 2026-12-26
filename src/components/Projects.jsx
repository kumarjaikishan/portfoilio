import SectionHeader from './SectionHeader.jsx'
import Icon from './Icon.jsx'

const projects = [
  {
    accent: 'gold',
    name: 'Battlefiesta',
    link: 'https://battlefiesta.in',
    tagline: 'Esport Tournaments Manager',
    description:
      'An Esports Tournament Manager platform to create, host, and manage tournaments for games like PUBG, BGMI, and Free Fire. Includes secure user authentication, admin controls, and automated ranking and statistics management.',
    tech: ['React.js', 'Express.js', 'Redux Toolkit', 'Cloudinary', 'MongoDB', 'Node.js', 'JWT', 'Firebase'],
    image:
      'https://res.cloudinary.com/dusxlxlvm/image/upload/f_auto,q_auto,w_900/v1710500405/battlefiesta/assets/Screenshot_2024-03-15_162648_ohnlc2.webp',
    demo: { id: 'demo@gmail.com', password: 'demo' },
  },
  {
    accent: 'teal',
    name: 'Accusoft',
    link: 'https://accusoft.battlefiesta.in',
    tagline: 'Expense Management App',
    description:
      'A full-featured Expense Management System built using the MERN stack that allows users to record, track, and manage expenses effortlessly. Includes secure JWT-based authentication and detailed spending reports. The application features a responsive UI with React.js and MUI, and is deployed on AWS EC2 with Nginx for optimized performance.',
    tech: ['React.js', 'Express.js', 'Redux Toolkit', 'Cloudinary', 'MongoDB', 'Node.js', 'JWT'],
    image:
      'https://res.cloudinary.com/dusxlxlvm/image/upload/f_auto,q_auto,w_900/v1771659348/accusoft/assets/accusoft_xbibdq.webp',
    demo: { id: 'demo@gmail.com', password: 'demo' },
  },
  {
    accent: 'gold',
    name: 'EMS',
    link: 'https://office.battlefiesta.in',
    tagline: 'Employee Management System',
    description:
      'A multi-tenant MERN stack application for managing employee attendance across organizations, featuring role and attribute-based access control (RBAC & ABAC), with real-time analytics and reporting for HR and management.',
    tech: ['React.js', 'Node.js', 'Tailwind CSS', 'Express.js', 'MongoDB', 'Cloudinary', 'Redux Toolkit', 'JWT'],
    image:
      'https://res.cloudinary.com/dusxlxlvm/image/upload/f_auto,q_auto,w_900/v1761295468/personal/Screenshot_2025-10-24_141228_coeqyb.webp',
    demo: { id: 'demo@gmail.com', password: 'demo' },
  },
]

function ProjectRow({ project, index, onCopy }) {
  const isTeal = project.accent === 'teal'
  const accentText = isTeal ? 'ui-teal' : 'ui-accent'
  const accentBorderStyle = { borderColor: isTeal ? 'var(--ui-teal)' : 'var(--ui-accent)' }
  const accentBgStyle = { backgroundColor: isTeal ? 'var(--ui-teal)' : 'var(--ui-accent)' }
  const reversed = index % 2 === 1

  const info = (
    <div className="w-full md:w-1/2 px-0 md:px-8">
      <h3 className={`text-2xl font-bold ${accentText} flex items-center gap-2`}>
        {project.name}
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.name} live site`}
          className="inline-flex items-center hover:opacity-80 transition-opacity"
        >
          <Icon name="externalLink" className="w-4 h-4" />
        </a>
      </h3>
      <p className={`mt-1 text-sm font-medium ${accentText}`}>{project.tagline}</p>
      <p className="ui-secondary mt-3 leading-relaxed text-sm sm:text-base">{project.description}</p>

      <div className="flex flex-wrap gap-2 mt-4">
        {project.tech.map((t) => (
          <span key={t} className="ui-project-tag text-xs tracking-wide px-2.5 py-1">
            {t}
          </span>
        ))}
      </div>

      {project.demo && (
        <div className="ui-demo-box inline-flex flex-col gap-1 mt-4 px-3.5 py-2.5 text-xs">
          <p className="flex items-center gap-2">
            <span>Demo ID: <span className="text-text font-medium">{project.demo.id}</span></span>
            <button
              type="button"
              onClick={() => onCopy(project.demo.id)}
              aria-label={`Copy ${project.name} demo email`}
              className="p-0.5 ui-muted hover:text-text transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent)] rounded"
            >
              <Icon name="copy" className="w-3.5 h-3.5" />
            </button>
          </p>
          <p className="flex items-center gap-2">
            <span>Password: <span className="text-text font-medium">{project.demo.password}</span></span>
            <button
              type="button"
              onClick={() => onCopy(project.demo.password)}
              aria-label={`Copy ${project.name} demo password`}
              className="p-0.5 ui-muted hover:text-text transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ui-accent)] rounded"
            >
              <Icon name="copy" className="w-3.5 h-3.5" />
            </button>
          </p>
        </div>
      )}
    </div>
  )

  const image = (
    <div className="relative z-20 w-full md:w-1/2 px-0 md:px-8">
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${project.name}`}
        className="block relative z-20 rounded-xl"
      >
        <img
          src={project.image}
          alt={`${project.name} - ${project.tagline}`}
          width={900}
          height={506}
          loading="lazy"
          decoding="async"
          className={`ui-project-img ${isTeal ? 'ui-project-img-teal' : ''} w-full h-auto relative z-20`}
        />
      </a>
    </div>
  )

  return (
    <div className={`reveal relative flex flex-col md:flex-row items-center gap-8 py-14 ${reversed ? 'md:flex-row-reverse' : ''}`}>
      {/* Center Ring Indicator Dot */}
      <span
        className="ui-timeline-dot hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full z-30"
        style={accentBorderStyle}
        aria-hidden="true"
      ></span>

      {/* Horizontal Connector Line extending behind project image */}
      <div
        className={`ui-timeline-connector hidden md:block absolute top-1/2 -translate-y-1/2 z-0 ${
          reversed ? 'right-1/2 w-1/4' : 'left-1/2 w-1/4'
        }`}
        style={accentBgStyle}
        aria-hidden="true"
      ></div>

      {info}
      {image}
    </div>
  )
}

export default function Projects({ onCopy }) {
  return (
    <section id="project-section" className="ui-band py-20">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          title="Projects"
          watermark="Projects"
          subtitle="Sample projects built using the MERN stack and related technologies."
          align="center"
        />

        <div className="relative mt-14">
          {/* Vertical central timeline line */}
          <div className="ui-timeline-spine hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2" aria-hidden="true"></div>

          {projects.map((p, i) => (
            <ProjectRow key={p.name} project={p} index={i} onCopy={onCopy} />
          ))}
        </div>
      </div>
    </section>
  )
}
