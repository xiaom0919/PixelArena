export interface Position {
  x: number
  y: number
}

export type ResourceType = 'coin' | 'gem' | 'energy'

export interface Resource {
  id: string
  type: ResourceType
  position: Position
  value: number
}

export interface Player {
  id: string
  name: string
  position: Position
  avatar: string
  joinTime?: number
  health?: number
  resources?: {
    coins: number
    gems: number
    energy: number
  }
  kills?: number
}

export interface GameState {
  isLoggedIn: boolean
  username: string
  player: Player | null
  mapOffset: Position
  mapSize: Position
}

export type GameScreen = 'login' | 'character-creator' | 'game'
