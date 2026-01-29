import { Position } from '../types/game'

interface GameMapProps {
  mapOffset: Position
  mapSize: Position
  children: React.ReactNode
}

export default function GameMap({ mapOffset, mapSize, children }: GameMapProps) {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-gray-200">
      <div
        className="absolute bg-white"
        style={{
          width: `${mapSize.x}px`,
          height: `${mapSize.y}px`,
          transform: `translate(${mapOffset.x}px, ${mapOffset.y}px)`,
          backgroundImage: `
            linear-gradient(to right, #e5e7eb 1px, transparent 1px),
            linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      >
        {children}
      </div>
    </div>
  )
}
