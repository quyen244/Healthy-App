export default function AIDots({ color = '#fbbf24', size = 8, className = '' }) {
  return (
    <div className={`flex gap-1 items-center ${className}`}>
      {[0, 0.2, 0.4].map((delay, i) => (
        <div
          key={i}
          className="pixelated"
          style={{
            width: size,
            height: size,
            background: color,
            animation: `dotPulse 1.2s ease-in-out ${delay}s infinite`,
          }}
        />
      ))}
    </div>
  )
}
