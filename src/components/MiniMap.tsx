import { Player, Position } from '../types/game'

interface MiniMapProps {
  player: Player
  otherPlayers: Player[]
  mapSize: Position
  miniMapSize?: number
}

export default function MiniMap({ 
  player, 
  otherPlayers, 
  mapSize, 
  miniMapSize = 150 
}: MiniMapProps) {
  const scale = miniMapSize / Math.max(mapSize.x, mapSize.y)

  const transformPosition = (position: Position) => {
    return {
      x: position.x * scale,
      y: position.y * scale
    }
  }

  const playerPos = transformPosition(player.position)

  return (
    <div 
      className="absolute top-4 left-4 rounded-lg overflow-hidden shadow-2xl border-2 border-gray-400 bg-gray-100"
      style={{ width: miniMapSize, height: miniMapSize }}
    >
      <div 
        className="relative w-full h-full"
        style={{
          backgroundImage: `
            linear-gradient(to right, #d1d5db 1px, transparent 1px),
            linear-gradient(to bottom, #d1d5db 1px, transparent 1px)
          `,
          backgroundSize: `${scale * 50}px ${scale * 50}px`
        }}
      >
        {otherPlayers.map(otherPlayer => {
          const pos = transformPosition(otherPlayer.position)
          return (
            <div
              key={otherPlayer.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${pos.x}px`,
                top: `${pos.y}px`
              }}
              title={otherPlayer.name}
            >
              <div 
                className="w-3 h-3 rounded-full bg-blue-500 border-2 border-white shadow-md"
              />
            </div>
          )
        })}

        <div
          className="absolute transform -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${playerPos.x}px`,
            top: `${playerPos.y}px`
          }}
          title={player.name}
        >
          <div 
            className="w-3 h-3 rounded-full bg-green-500 border-2 border-white shadow-md"
          />
        </div>
      </div>
    </div>
  )
}
