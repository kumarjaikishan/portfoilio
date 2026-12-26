import SectionHeader from './SectionHeader.jsx'
import Icon from './Icon.jsx'

const services = [
  {
    icon: 'code',
    title: 'Frontend Development',
    body: 'Responsive, accessible interfaces built with React, Redux Toolkit, Tailwind CSS and MUI — tuned for speed and polish.',
  },
  {
    icon: 'server',
    title: 'Backend & APIs',
    body: 'Secure, well-structured REST APIs with Node.js and Express, JWT authentication, and clean role/attribute-based access control.',
  },
  {
    icon: 'database',
    title: 'Database Design',
    body: 'Schema design and query optimisation across MongoDB and MySQL for applications that need to stay fast as they grow.',
  },
  {
    icon: 'cloudUpload',
    title: 'Cloud Deployment',
    body: 'Shipping and hosting on AWS EC2 with Nginx, Cloudinary media pipelines, and dependable CI-friendly deployment workflows.',
  },
]

export default function Services() {
  return (
    <section id="services-section" className="py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          title="What I Do"
          watermark="Services"
          subtitle="A quick look at where I add the most value across the full MERN stack."
          align="center"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-4">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="reveal ui-card ui-card-hover p-6 group"
              style={{ '--reveal-delay': `${i * 60}ms` }}
            >
              <div className="ui-icon-well w-12 h-12 flex items-center justify-center mb-5 group-hover:scale-105">
                <Icon name={s.icon} className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-text mb-2">{s.title}</h3>
              <p className="ui-secondary text-sm leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
