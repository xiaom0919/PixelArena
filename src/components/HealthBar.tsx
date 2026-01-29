interface HealthBarProps {
  health: number
  maxHealth: number
}

export default function HealthBar({ health, maxHealth }: HealthBarProps) {
  const healthPercent = (health / maxHealth) * 100
  const getColor = () => {
    if (healthPercent > 60) return 'bg-green-500'
    if (healthPercent > 30) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <div className="absolute bottom-4 left-4 bg-black/30 backdrop-blur-sm rounded-md p-3 text-white min-w-[120px]">
      <h3 className="text-xs font-semibold mb-2 border-b border-white/20 pb-1 text-white/80">
        生命值
      </h3>
      <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
        <div
          className={`h-full transition-all duration-300 ${getColor()}`}
          style={{ width: `${healthPercent}%` }}
        />
      </div>
      <div className="text-xs mt-1 text-center font-mono">
        {health} / {maxHealth}
      </div>
    </div>
  )
}
