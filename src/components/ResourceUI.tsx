interface ResourceUIProps {
  resources: {
    coins: number
    gems: number
    energy: number
  }
}

export default function ResourceUI({ resources }: ResourceUIProps) {
  return (
    <div className="absolute bottom-4 left-4 bg-black/30 backdrop-blur-sm rounded-md p-3 text-white min-w-[140px]">
      <h3 className="text-xs font-semibold mb-2 border-b border-white/20 pb-1 text-white/80">
        资源
      </h3>
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs">
          <span className="text-xl">🪙</span>
          <span className="flex-1">金币:</span>
          <span className="font-mono text-yellow-400">{resources.coins}</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-xl">💎</span>
          <span className="flex-1">宝石:</span>
          <span className="font-mono text-purple-400">{resources.gems}</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-xl">⚡</span>
          <span className="flex-1">能量:</span>
          <span className="font-mono text-blue-400">{resources.energy}</span>
        </div>
      </div>
    </div>
  )
}
