import SectionHeader from './SectionHeader.jsx'
import Icon from './Icon.jsx'

const RESUME_URL =
  'https://raw.githubusercontent.com/kumarjaikishan/resume/main/Jai%20kishan%20Resume.pdf'

export default function Resume() {
  return (
    <section id="resume-section" className="py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-6">
        <div className="ui-card px-6 py-12 sm:py-14">
          <SectionHeader
            title="Resume"
            watermark="Resume"
            subtitle="Full-Stack MERN Developer with hands-on experience in building scalable web applications and deploying cloud-based solutions. Strong knowledge in JavaScript, React, Node.js, and database management (MongoDB, MySQL). Experienced in deploying applications using AWS (EC2, S3), Nginx, Cloudinary, and managing continuous deployment workflows."
            align="center"
          />

          {/* Download CV Button */}
          <div className="reveal text-center">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Icon name="cloudDownload" className="w-4 h-4" /> Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
