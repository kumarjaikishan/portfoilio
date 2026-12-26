import Icon from './Icon.jsx'

export default function Toast({ message, type = 'success', visible, onClose }) {
  const isError = type === 'error'
  const isInfo = type === 'info'

  const iconName = isError ? 'alertCircle' : isInfo ? 'infoCircle' : 'checkCircle'
  const toneClass = isError ? 'ui-toast-err' : isInfo ? 'ui-toast-info' : 'ui-toast-ok'

  return (
    <div
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      className={`ui-toast border ${toneClass} fixed top-6 right-6 z-[9999] min-w-[260px] max-w-[380px] px-4 py-3 flex items-center gap-3 transition-all duration-300 transform ${
        visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-3 scale-95 pointer-events-none'
      }`}
    >
      <Icon name={iconName} className="w-5 h-5 shrink-0" />
      <span className="text-sm font-medium text-text flex-1 leading-snug">{message}</span>
      <button
        type="button"
        onClick={onClose}
        className="ui-muted hover:text-text text-lg leading-none p-1 transition-colors"
        aria-label="Close notification"
      >
        &times;
      </button>
    </div>
  )
}
