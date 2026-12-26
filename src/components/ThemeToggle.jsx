import Icon from './Icon.jsx'

export default function ThemeToggle({ theme, onToggle, className = '' }) {
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`ui-toggle relative inline-flex items-center h-8 w-16 rounded-full border transition-colors duration-300 shrink-0 ${className}`}
    >
      <span className="sr-only">Toggle theme</span>

      {/* Track icons */}
      <Icon
        name="moon"
        className={`w-3 h-3 absolute left-[8px] transition-colors ${
          isDark ? 'ui-accent' : 'ui-muted'
        }`}
      />
      <Icon
        name="sun"
        className={`w-3.5 h-3.5 absolute right-[7px] transition-colors ${
          isDark ? 'ui-muted' : 'ui-accent'
        }`}
      />

      {/* Knob */}
      <span
        className={`ui-toggle-knob absolute top-[3px] h-[24px] w-[24px] rounded-full flex items-center justify-center transition-transform duration-300 ease-out ${
          isDark ? 'translate-x-[3px]' : 'translate-x-[35px]'
        }`}
      >
        <Icon
          name={isDark ? 'moon' : 'sun'}
          className={`w-3 h-3 ${isDark ? 'text-[#18181b]' : 'text-[#b45309]'}`}
        />
      </span>
    </button>
  )
}
