export default function Loader({ hidden }) {
  return (
    <div
      className={`ui-loader fixed inset-0 z-[9999] flex flex-col items-center justify-center transition-all duration-300 ${
        hidden ? 'opacity-0 invisible pointer-events-none scale-105' : 'opacity-100 visible scale-100'
      }`}
    >
      <div className="relative flex flex-col items-center text-center px-6">
        <p className="text-2xl sm:text-4xl font-extrabold text-text tracking-tight mb-2">
          Jai Kishan <span className="text-gradient-gold">Kumar</span>
        </p>
        <p className="ui-muted text-xs uppercase tracking-[0.3em] font-medium mb-7">
          Portfolio &bull; Full Stack Developer
        </p>
        <div className="ui-loader-track w-48 sm:w-56 h-1 rounded-full overflow-hidden">
          <div className="ui-loader-bar h-full w-full rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  )
}
