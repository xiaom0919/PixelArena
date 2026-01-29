import { Player } from '../types/game'

interface PlayerListProps {
  currentPlayer: Player
  otherPlayers: Player[]
}

export default function PlayerList({ currentPlayer, otherPlayers }: PlayerListProps) {
  const allPlayers = [currentPlayer, ...otherPlayers]

  return (
    <div className="absolute top-4 right-4 bg-black/30 backdrop-blur-sm rounded-md p-2 text-white min-w-[120px]">
      <h3 className="text-xs font-semibold mb-2 border-b border-white/20 pb-1 text-white/80">
        在线玩家
      </h3>
      <div className="space-y-1">
        {allPlayers.map((player, index) => {
          const isCurrentPlayer = player.id === currentPlayer.id
          return (
            <div
              key={player.id}
              className={`flex items-center gap-2 px-2 py-1 rounded text-xs transition-all ${
                isCurrentPlayer
                  ? 'bg-green-500/60 font-medium'
                  : 'hover:bg-white/10'
              }`}
            >
              <span className="font-mono text-white/50 w-4">
                {index + 1}.
              </span>
              <span className="flex-1 truncate">
                {player.name}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
