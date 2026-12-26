import SectionHeader from './SectionHeader.jsx'

const skills = [
  { label: 'React.js', value: 90 },
  { label: 'Node.js & Express.js', value: 85 },
  { label: 'MongoDB & MySQL', value: 80 },
  { label: 'JavaScript (ES6+)', value: 85 },
  { label: 'HTML5, CSS3, MUI, Tailwind', value: 90 },
  { label: 'Git, AWS EC2, Nginx, Cloudinary', value: 80 },
]

const infoRows = [
  ['Profile', 'Full-Stack MERN Developer'],
  ['Domain', 'Web Development, SaaS Applications, Cloud Deployment'],
  ['Education', 'Bachelor of Commerce'],
  ['Language', 'English, Hindi'],
  ['Frontend', 'React.js, Redux, JavaScript (ES6+), HTML5, CSS3, MUI, Tailwind CSS'],
  ['Backend', 'Node.js, Express.js, PHP'],
  ['Database', 'MongoDB, MySQL'],
  ['Tools & DevOps', 'Git, AWS EC2, Nginx, Cloudinary, JWT'],
  ['Interest', 'Coding, Exploring New Technologies'],
]

export default function About() {
  return (
    <section id="about-section" className="ui-band py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-start">
        {/* Left: photo + skills */}
        <div className="reveal lg:col-span-5">
          <div className="w-full flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-10">
            <div className="ui-profile-ring w-36 h-36 sm:w-40 sm:h-40 rounded-full p-[3px] shrink-0 flex items-center justify-center">
              <div className="w-full h-full rounded-full overflow-hidden bg-surface relative flex items-center justify-center">
                <img
                  src="https://res.cloudinary.com/dusxlxlvm/image/upload/f_auto,q_auto,w_400/v1786987767/portfolio/kishan_professional_faffkj.webp"
                  alt="Jai Kishan Kumar - MERN Developer Profile Photo"
                  width={160}
                  height={160}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top scale-[1.45] translate-y-2"
                />
              </div>
            </div>
            <div className="w-full text-sm sm:text-base space-y-2 pt-2">
              <div className="flex items-start">
                <span className="font-semibold text-text w-28 shrink-0 flex justify-between pr-2">Name <span>:</span></span>
                <span className="ui-secondary">Jai Kishan Kumar</span>
              </div>
              <div className="flex items-start">
                <span className="font-semibold text-text w-28 shrink-0 flex justify-between pr-2">Job Role <span>:</span></span>
                <span className="ui-secondary">MERN Developer</span>
              </div>
              <div className="flex items-start">
                <span className="font-semibold text-text w-28 shrink-0 flex justify-between pr-2">Experience <span>:</span></span>
                <span className="ui-secondary leading-normal">Fresher (Project Experience)</span>
              </div>
              <div className="flex items-start">
                <span className="font-semibold text-text w-28 shrink-0 flex justify-between pr-2">Address <span>:</span></span>
                <span className="ui-secondary">Bihar, India</span>
              </div>
            </div>
          </div>

          <h3 className="text-sm font-semibold uppercase tracking-wider ui-muted mb-5">Skills</h3>
          <div className="space-y-4">
            {skills.map((s) => (
              <div key={s.label}>
                <div className="flex justify-between text-sm font-medium mb-2 text-text">
                  <span>{s.label}</span>
                  <span className="ui-muted tabular-nums">{s.value}%</span>
                </div>
                <div className="ui-skill-track w-full rounded-full overflow-hidden">
                  <div
                    className="skill-bar h-full rounded-full"
                    style={{ '--skill-width': `${s.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: about text + details */}
        <div className="reveal lg:col-span-7 pt-2">
          <SectionHeader title="About Me" watermark="About" align="left" />

          <p className="ui-secondary text-base sm:text-lg leading-relaxed mb-8">
            Full-Stack MERN Web Developer passionate about building scalable, high-performance web
            applications. Skilled in both front-end and back-end development and cloud-deployed
            solutions.
          </p>

          <div className="ui-card p-6 space-y-3 text-sm sm:text-base w-full">
            {infoRows.map(([label, value]) => (
              <div className="ui-about-row pb-3 flex items-start gap-2 w-full" key={label}>
                <span className="font-semibold text-text w-32 sm:w-44 shrink-0 flex justify-between pr-1">
                  {label} <span>:</span>
                </span>
                <span className="ui-secondary leading-normal break-words flex-1">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
