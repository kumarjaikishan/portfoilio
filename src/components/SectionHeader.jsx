// Reusable Section Header with centralized watermark styling
export const WATERMARK_BASE_CLASS =
  'ui-watermark absolute top-1 sm:top-4 text-5xl sm:text-6xl md:text-8xl select-none pointer-events-none leading-none z-0'

export default function SectionHeader({ title, watermark, subtitle, align = 'left' }) {
  const isCenter = align === 'center'

  return (
    <div
      className={`reveal relative ${
        isCenter
          ? 'text-center flex flex-col items-center justify-center max-w-3xl mx-auto mb-14'
          : 'mb-8'
      }`}
    >
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text relative z-10">
        {title}
      </h2>
      <span className={`ui-header-bar block rounded-full mt-4 relative z-10 ${isCenter ? 'mx-auto' : ''}`}></span>
      <span className={`${WATERMARK_BASE_CLASS} ${isCenter ? 'left-1/2 -translate-x-1/2 whitespace-nowrap' : '-left-2'}`}>
        {watermark}
      </span>
      {subtitle && (
        <p className="ui-secondary mt-8 relative z-10 leading-relaxed text-sm sm:text-base">{subtitle}</p>
      )}
    </div>
  )
}
