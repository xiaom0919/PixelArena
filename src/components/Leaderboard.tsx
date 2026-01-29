interface LeaderboardProps {
  players: Array<{
    id: string
    name: string
    kills?: number
  }>
  currentPlayerId: string
}

export default function Leaderboard({ players, currentPlayerId }: LeaderboardProps) {
  const sortedPlayers = [...players]
    .sort((a, b) => (b.kills || 0) - (a.kills || 0))
    .slice(0, 10)

  return (
    <div className="absolute bottom-4 right-4 bg-black/30 backdrop-blur-sm rounded-md p-3 text-white min-w-[140px]">
      <h3 className="text-xs font-semibold mb-2 border-b border-white/20 pb-1 text-white/80">
        击杀榜
      </h3>
      <div className="space-y-1">
        {sortedPlayers.map((player, index) => {
          const isCurrentPlayer = player.id === currentPlayerId
          return (
            <div
              key={player.id}
              className={`flex items-center gap-2 px-2 py-1 rounded text-xs transition-all ${
                isCurrentPlayer
                  ? 'bg-yellow-500/60 font-medium'
                  : 'hover:bg-white/10'
              }`}
            >
              <span className="font-mono text-white/50 w-4">
                {index + 1}.
              </span>
              <span className="flex-1 truncate">
                {player.name}
              </span>
              <span className="font-mono text-yellow-400">
                {player.kills || 0}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
