import { useEffect, useRef, useState, useCallback } from 'react'
import { Player, Resource } from '../types/game'

export interface WebSocketMessage {
  type: 'init' | 'player-joined' | 'player-moved' | 'player-left' | 'resource-spawned' | 'resource-collected' | 'player-damaged' | 'player-died' | 'player-respawned'
  players?: Player[]
  player?: Player
  playerId?: string
  position?: { x: number; y: number }
  resources?: Resource[]
  resourceId?: string
  health?: number
  attackerId?: string
  killerId?: string
  killerName?: string
}

export function useWebSocket(player: Player | null) {
  const [otherPlayers, setOtherPlayers] = useState<Player[]>([])
  const [allPlayers, setAllPlayers] = useState<Player[]>([])
  const [playerHealth, setPlayerHealth] = useState(100)
  const [currentPlayer, setCurrentPlayer] = useState<Player | null>(null)
  const wsRef = useRef<WebSocket | null>(null)
  const playerIdRef = useRef<string | null>(null)
  const playerRef = useRef<Player | null>(null)

  useEffect(() => {
    playerRef.current = player
  }, [player])

  useEffect(() => {
    setCurrentPlayer(player)
  }, [player])

  useEffect(() => {
    if (!player || !player.id) {
      return
    }

    const currentPlayerId = player.id
    if (playerIdRef.current === currentPlayerId) {
      console.log('玩家ID未变化，跳过WebSocket重新连接')
      return
    }

    console.log('玩家ID变化或首次连接，创建新的WebSocket连接:', currentPlayerId)
    playerIdRef.current = currentPlayerId

    const ws = new WebSocket('ws://localhost:8080')
    wsRef.current = ws

    ws.onopen = () => {
      console.log('WebSocket 连接成功')
      const currentPlayer = playerRef.current
      if (currentPlayer && currentPlayer.id) {
        ws.send(JSON.stringify({
          type: 'join',
          playerId: currentPlayer.id,
          name: currentPlayer.name,
          position: currentPlayer.position,
          avatar: currentPlayer.avatar
        }))
      }
    }

    ws.onmessage = (event) => {
      try {
        const data: WebSocketMessage = JSON.parse(event.data)
        console.log('收到消息:', data)
        const currentPlayer = playerRef.current

        if (!currentPlayer || !currentPlayer.id) {
          console.warn('当前玩家为空，跳过消息处理')
          return
        }

        const playerId = currentPlayer.id

        switch (data.type) {
          case 'init':
            if (data.players && data.players.length > 0) {
              const filteredPlayers = data.players.filter(p => p.id !== playerId)
              setOtherPlayers(filteredPlayers)
              setAllPlayers(data.players)
            }
            break

          case 'player-joined':
            if (data.player && data.player.id && data.player.id !== playerId) {
              setOtherPlayers(prev => [...prev, data.player!])
            }
            break

          case 'player-moved':
            if (data.playerId && data.position && data.playerId !== playerId) {
              setOtherPlayers(prev =>
                prev.map(p =>
                  p.id === data.playerId
                    ? { ...p, position: data.position }
                    : p
                )
              )
            }
            break

          case 'player-left':
            if (data.playerId) {
              setOtherPlayers(prev => prev.filter(p => p.id !== data.playerId))
            }
            break

          case 'player-damaged':
            if (data.playerId === playerId && data.health !== undefined && data.health !== null) {
              setPlayerHealth(data.health)
            }
            break

          case 'player-died':
            if (data.playerId === playerId) {
              console.log('你被击杀了！')
              const killerName = data.killerName || '未知玩家'
              alert(`你被 ${killerName} 击杀了！`)
            } else {
              setOtherPlayers(prev => prev.filter(p => p.id !== data.playerId))
            }
            break

          case 'player-respawned':
            if (data.player && data.player.id) {
              if (data.player.id === playerId) {
                setCurrentPlayer(data.player)
                setPlayerHealth(100)
                console.log('重生成功！')
              } else {
                setOtherPlayers(prev => {
                  const exists = prev.some(p => p.id === data.player!.id)
                  if (exists) {
                    return prev.map(p => p.id === data.player!.id ? data.player! : p)
                  } else {
                    return [...prev, data.player!]
                  }
                })
              }
            }
            break
        }
      } catch (error) {
        console.error('消息解析错误:', error)
      }
    }

    ws.onclose = () => {
      console.log('WebSocket 连接关闭')
    }

    ws.onerror = (error) => {
      console.error('WebSocket 错误:', error)
      console.error('WebSocket 状态:', {
        readyState: ws.readyState,
        url: ws.url
      })
    }

    return () => {
      const currentPlayer = playerRef.current
      if (ws.readyState === WebSocket.OPEN && currentPlayer && currentPlayer.id) {
        ws.send(JSON.stringify({
          type: 'leave',
          playerId: currentPlayer.id
        }))
      }
      ws.close()
    }
  }, [player])

  const sendMove = useCallback((position: { x: number; y: number }) => {
    const currentPlayer = playerRef.current
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN && currentPlayer && currentPlayer.id) {
      wsRef.current.send(JSON.stringify({
        type: 'move',
        playerId: currentPlayer.id,
        position
      }))
    }
  }, [])

  const updateLocalPosition = useCallback((position: { x: number; y: number }) => {
    setCurrentPlayer(prev => prev ? { ...prev, position } : null)
  }, [])

  const sendAttack = useCallback((targetId: string) => {
    const currentPlayer = playerRef.current
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN && currentPlayer && currentPlayer.id) {
      wsRef.current.send(JSON.stringify({
        type: 'attack',
        attackerId: currentPlayer.id,
        targetId
      }))
    }
  }, [])

  return { otherPlayers, allPlayers, playerHealth, currentPlayer, sendMove, sendAttack, updateLocalPosition }
}
