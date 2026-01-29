import { useState, useEffect } from 'react'
import { GameScreen, Player, Position } from './types/game'
import Login from './components/Login'
import CharacterCreator from './components/CharacterCreator'
import GameMap from './components/GameMap'
import PlayerComponent from './components/Player'
import MiniMap from './components/MiniMap'
import PlayerList from './components/PlayerList'
import HealthBar from './components/HealthBar'
import Leaderboard from './components/Leaderboard'
import { useKeyboard } from './hooks/useKeyboard'
import { useGameLoop } from './hooks/useGameLoop'
import { useWebSocket } from './hooks/useWebSocket'
import { usePlayerInterpolation } from './hooks/usePlayerInterpolation'

const MAP_SIZE: Position = { x: 5000, y: 5000 }

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('login')
  const [username, setUsername] = useState('')
  const [player, setPlayer] = useState<Player | null>(null)
  const [mapOffset, setMapOffset] = useState<Position>({ x: 0, y: 0 })

  const keys = useKeyboard()
  const { otherPlayers, allPlayers, playerHealth, currentPlayer, sendMove, sendAttack, updateLocalPosition } = useWebSocket(player)
  const interpolatedPlayers = usePlayerInterpolation(otherPlayers)

  const handleLogin = (name: string) => {
    setUsername(name)
    setScreen('character-creator')
  }

  const handleCreateCharacter = (avatar: string) => {
    const randomX = Math.random() * (MAP_SIZE.x - 200) + 100
    const randomY = Math.random() * (MAP_SIZE.y - 200) + 100

    let playerId = localStorage.getItem(`playerId-${username}`)
    if (!playerId) {
      playerId = `${username}-${Date.now()}`
      localStorage.setItem(`playerId-${username}`, playerId)
    }

    const newPlayer: Player = {
      id: playerId,
      name: username,
      position: { x: randomX, y: randomY },
      avatar
    }

    setPlayer(newPlayer)
    setScreen('game')
  }

  useEffect(() => {
    if (currentPlayer && screen === 'game') {
      const centerX = window.innerWidth / 2
      const centerY = window.innerHeight / 2
      setMapOffset({
        x: centerX - currentPlayer.position.x,
        y: centerY - currentPlayer.position.y
      })
    }
  }, [currentPlayer, screen, playerHealth])

  const handlePositionUpdate = (newPosition: Position) => {
    if (!currentPlayer) return

    console.log('更新玩家位置，当前player ID:', currentPlayer.id)
    updateLocalPosition(newPosition)
    sendMove(newPosition)

    const centerX = window.innerWidth / 2
    const centerY = window.innerHeight / 2
    setMapOffset({
      x: centerX - newPosition.x,
      y: centerY - newPosition.y
    })
  }

  const handleAttack = () => {
    if (!currentPlayer) return

    const closestPlayer = otherPlayers.reduce((closest, otherPlayer) => {
      const distance = Math.sqrt(
        Math.pow(currentPlayer.position.x - otherPlayer.position.x, 2) +
        Math.pow(currentPlayer.position.y - otherPlayer.position.y, 2)
      )

      if (!closest || distance < closest.distance) {
        return { player: otherPlayer, distance }
      }
      return closest
    }, null as { player: Player; distance: number } | null)

    if (closestPlayer && closestPlayer.distance < 150) {
      sendAttack(closestPlayer.player.id)
    }
  }

  useGameLoop(keys, currentPlayer?.position || { x: 0, y: 0 }, MAP_SIZE, 5, handlePositionUpdate, handleAttack)

  return (
    <>
      {screen === 'login' && <Login onLogin={handleLogin} />}
      {screen === 'character-creator' && (
        <CharacterCreator username={username} onCreateCharacter={handleCreateCharacter} />
      )}
      {screen === 'game' && currentPlayer && (
        <>
          <GameMap mapOffset={mapOffset} mapSize={MAP_SIZE}>
            {interpolatedPlayers.map(otherPlayer => (
              <PlayerComponent
                key={otherPlayer.id}
                position={otherPlayer.position}
                avatar={otherPlayer.avatar}
                name={otherPlayer.name}
              />
            ))}
            <PlayerComponent position={currentPlayer.position} avatar={currentPlayer.avatar} name={currentPlayer.name} />
          </GameMap>
          <MiniMap 
            player={currentPlayer} 
            otherPlayers={interpolatedPlayers} 
            mapSize={MAP_SIZE} 
          />
          <PlayerList 
            currentPlayer={currentPlayer} 
            otherPlayers={interpolatedPlayers} 
          />
          <HealthBar health={playerHealth || 100} maxHealth={100} />
          {allPlayers && (
            <Leaderboard 
              players={allPlayers} 
              currentPlayerId={currentPlayer?.id || ''}
            />
          )}
          <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-lg text-sm">
            按 WASD 或方向键移动，按 Space 攻击
          </div>
        </>
      )}
    </>
  )
}
