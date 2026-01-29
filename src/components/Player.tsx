import { Position } from '../types/game'

interface PlayerProps {
  position: Position
  avatar: string
  name: string
}

export default function Player({ position, avatar, name }: PlayerProps) {
  return (
    <div
      className="absolute flex flex-col items-center"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: 'translate(-50%, -50%)'
      }}
    >
      <div className="relative">
        <img
          src={avatar}
          alt={name}
          className="w-16 h-16 rounded-lg border-4 border-purple-500 shadow-lg"
        />
        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-purple-500 rounded-full" />
      </div>
      <div className="mt-2 px-3 py-1 bg-purple-600 text-white text-sm font-semibold rounded-full shadow-md whitespace-nowrap">
        {name}
      </div>
    </div>
  )
}
