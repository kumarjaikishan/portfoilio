import Icon from './Icon.jsx'

export default function ThemeToggle({ theme, onToggle, className = '' }) {
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`relative inline-flex items-center h-8 w-16 rounded-full border transition-colors duration-500 shrink-0 ${
        isDark
          ? 'bg-surface2 border-border-c/20'
          : 'bg-gold-gradient border-gold/40'
      } ${className}`}
    >
      <span className="sr-only">Toggle theme</span>

      {/* Track icons */}
      <Icon name="moon" className="w-3 h-3 absolute left-[7px] text-nebula-soft" />
      <Icon name="sun" className="w-3.5 h-3.5 absolute right-[7px] text-inkfixed/70" />

      {/* Knob */}
      <span
        className={`absolute top-[3px] h-[22px] w-[22px] rounded-full bg-white shadow-md flex items-center justify-center transition-transform duration-500 ease-out ${
          isDark ? 'translate-x-[6px]' : 'translate-x-[38px]'
        }`}
      >
        <Icon
          name={isDark ? 'moon' : 'sun'}
          className={`w-3 h-3 ${isDark ? 'text-nebula' : 'text-gold-dark'}`}
        />
      </span>
    </button>
  )
}
