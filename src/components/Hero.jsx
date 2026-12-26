import Icon from './Icon.jsx'

const HERO_IMG =
  'https://res.cloudinary.com/dusxlxlvm/image/upload/f_auto,q_auto,w_900/v1761291228/personal/Generated_Image_October_15_2025_-_9_12PM-Picsart-AiImageEnhancer_1_1_txq0c6.webp'

const stats = [
  { value: '3+', label: 'Live Projects Shipped' },
  { value: '8+', label: 'Core Technologies' },
  { value: '100%', label: 'MERN Stack Focus' },
]

export default function Hero() {
  return (
    <section
      id="home-section"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-transparent pt-24 md:pt-20 pb-0"
    >
      {/* Subtle single accent glow */}
      <div
        className="ui-hero-glow absolute -top-28 left-[8%] w-[30rem] h-[30rem] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-8 lg:gap-12 items-end flex-1 pointer-events-none">
        <div className="reveal pointer-events-auto text-center md:text-left md:col-span-7 pb-12 md:pb-16">
          {/* Mobile-only Circular Avatar Badge */}
          <div className="md:hidden flex flex-col items-center justify-center mb-6">
            <div className="ui-hero-avatar w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden relative flex items-center justify-center mb-4">
              <img
                src={HERO_IMG}
                alt="Jai Kishan Kumar - Full Stack MERN Developer"
                width={192}
                height={192}
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover object-top scale-[1.55] pt-2"
              />
            </div>
            <div className="ui-hero-badge inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Available for work
            </div>
          </div>

          <span className="ui-accent inline-flex items-center gap-2 uppercase tracking-[0.22em] text-xs sm:text-sm font-semibold mb-4">
            <span className="w-6 h-[2px] bg-[var(--ui-accent)] rounded-full"></span>
            Hello!
          </span>
          <h1 className="mb-4 text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-[1.06] text-text">
            I'm <span className="text-gradient-gold">Jai Kishan</span>
          </h1>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-text/90 mb-4">
            A MERN Full-Stack Developer
          </h2>
          <p className="ui-secondary text-base sm:text-lg max-w-2xl mx-auto md:mx-0 mb-8 leading-relaxed">
            Bringing your <span className="text-shimmer font-semibold">business ideas &amp; dream projects to life</span> with high-performance web experiences.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-10">
            <a
              href="https://www.linkedin.com/in/dev-kishan/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/kumarjaikishan"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              My Works
            </a>
          </div>

          <div className="ui-hero-stats pt-6 flex flex-wrap justify-center md:justify-start gap-8 sm:gap-12">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-2xl sm:text-3xl font-bold text-gradient-gold tracking-tight">{s.value}</p>
                <p className="ui-muted text-xs sm:text-sm mt-1 max-w-[10rem] mx-auto md:mx-0">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop-only Hero Image Column (>= md) */}
        <div className="hidden md:flex justify-end items-end md:col-span-5 pointer-events-auto relative leading-none">
          <img
            src={HERO_IMG}
            alt="Jai Kishan Kumar - Full Stack MERN Developer"
            width={560}
            height={720}
            decoding="async"
            fetchPriority="high"
            className="ui-hero-portrait max-h-[640px] lg:max-h-[680px] xl:max-h-[720px] 2xl:max-h-[760px] w-auto object-contain scale-105 block origin-bottom transition-transform duration-300 relative z-10"
          />
        </div>
      </div>

      {/* Vertical Social Links on Right Side */}
      <div className="pointer-events-auto absolute right-4 sm:right-8 lg:right-12 bottom-4 sm:bottom-20 z-20 flex flex-col gap-2.5 items-center">
        <a
          href="https://www.linkedin.com/in/dev-kishan/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="ui-social-btn w-10 h-10 flex items-center justify-center"
        >
          <Icon name="linkedin" className="w-4 h-4" />
        </a>
        <a
          href="https://github.com/kumarjaikishan"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="ui-social-btn w-10 h-10 flex items-center justify-center"
        >
          <Icon name="github" className="w-4 h-4" />
        </a>
      </div>

      <a
        href="#about-section"
        aria-label="Scroll to About section"
        className="pointer-events-auto hidden sm:flex absolute bottom-1 left-1/2 -translate-x-1/2 flex-col items-center gap-2 ui-muted hover:text-text transition-colors"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.28em]">Scroll</span>
        <span className="ui-scroll-line w-[1px] h-10"></span>
      </a>
    </section>
  )
}
