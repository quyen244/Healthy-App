export default function GlassCard({ children, className = '', onClick, dark = false }) {
  return (
    <div
      onClick={onClick}
      className={`
        ${dark ? 'glass-card-dark' : 'glass-card'}
        ${onClick ? 'cursor-pointer hover:scale-105 active:scale-95' : ''}
        transition-transform duration-200
        ${className}
      `}
    >
      {children}
    </div>
  )
}
