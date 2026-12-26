import SectionHeader from './SectionHeader.jsx'
import Icon from './Icon.jsx'

const RESUME_URL =
  'https://raw.githubusercontent.com/kumarjaikishan/resume/main/Jai%20kishan%20Resume.pdf'

const contactBoxes = [
  { icon: 'mapPin', title: 'Address', body: <p>Bihar, India</p> },
  {
    icon: 'phone',
    title: 'Contact Number',
    body: (
      <p>
        <a href="tel:+918210539367" className="hover:text-[var(--ui-accent)] transition-colors">
          +91 8210539367
        </a>
      </p>
    ),
  },
  {
    icon: 'send',
    title: 'Email Address',
    body: (
      <p>
        <a
          href="mailto:kumar.jaikishan0@gmail.com"
          className="hover:text-[var(--ui-accent)] transition-colors break-all"
        >
          kumar.jaikishan0@gmail.com
        </a>
      </p>
    ),
  },
  {
    icon: 'globe',
    title: 'Resume',
    body: (
      <p>
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[var(--ui-accent)] transition-colors"
        >
          Download CV
        </a>
      </p>
    ),
  },
]

const socials = [
  { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/dev-kishan/' },
  { icon: 'github', label: 'GitHub', href: 'https://github.com/kumarjaikishan' },
  { icon: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/Kumar.jaikishan/' },
  { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/its_kishan.002/' },
]

export default function Contact({ onOpenModal }) {
  return (
    <section id="contact-section" className="py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          title="Contact Me"
          watermark="Contact"
          subtitle="Reach out to me through any of the channels below or send a message using the contact form."
          align="center"
        />

        {/* 4 Column Contact Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-16">
          {contactBoxes.map((box) => (
            <div key={box.title} className="reveal ui-card ui-card-hover p-6 text-center group">
              <div className="ui-icon-well w-12 h-12 sm:w-14 sm:h-14 mx-auto flex items-center justify-center mb-4">
                <Icon name={box.icon} className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <h4 className="font-semibold uppercase tracking-wider text-text text-xs mb-2">
                {box.title}
              </h4>
              <div className="ui-secondary text-xs sm:text-sm">{box.body}</div>
            </div>
          ))}
        </div>

        {/* Question Prompt */}
        <div className="reveal text-center mb-12">
          <h3 className="text-2xl sm:text-3xl font-bold text-text mb-5">
            Have a <span className="ui-accent">Question?</span>
          </h3>
          <button type="button" onClick={onOpenModal} className="btn-primary">
            Send a Message
          </button>
        </div>

        {/* Social Icons */}
        <div className="reveal flex flex-wrap items-center justify-center gap-3 ui-muted text-sm">
          <span>Find me on</span>
          {socials.map((s) => (
            <a
              key={s.icon}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="ui-social-btn w-9 h-9 flex items-center justify-center"
            >
              <Icon name={s.icon} className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
