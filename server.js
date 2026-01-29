import { WebSocketServer } from 'ws'

const wss = new WebSocketServer({ port: 8080 })

const players = new Map()
const MAP_SIZE = { x: 5000, y: 5000 }

wss.on('connection', (ws) => {
  console.log('新玩家连接')

  ws.on('message', (message) => {
    try {
      const data = JSON.parse(message)

      switch (data.type) {
        case 'join':
          const newPlayer = {
            id: data.playerId,
            name: data.name,
            position: data.position,
            avatar: data.avatar,
            joinTime: Date.now(),
            health: 100,
            kills: 0
          }
          players.set(data.playerId, newPlayer)
          ws.playerId = data.playerId

          const sortedPlayers = Array.from(players.values()).sort((a, b) => a.joinTime - b.joinTime)

          ws.send(JSON.stringify({
            type: 'init',
            players: sortedPlayers
          }))

          broadcast({
            type: 'player-joined',
            player: newPlayer
          }, ws)

          console.log(`玩家 ${data.name} 加入游戏`)
          break

        case 'move':
          const player = players.get(data.playerId)
          if (player) {
            player.position = data.position
            players.set(data.playerId, player)

            broadcast({
              type: 'player-moved',
              playerId: data.playerId,
              position: data.position
            }, ws)
          }
          break

        case 'attack':
          const attacker = players.get(data.attackerId)
          const target = players.get(data.targetId)
          if (attacker && target && attacker.id !== target.id) {
            const distance = Math.sqrt(
              Math.pow(attacker.position.x - target.position.x, 2) +
              Math.pow(attacker.position.y - target.position.y, 2)
            )

            if (distance < 150) {
              const damage = 20
              target.health = (target.health || 100) - damage

              if (target.health <= 0) {
                attacker.kills = (attacker.kills || 0) + 1
                players.set(attacker.id, attacker)

                target.health = 100
                target.position = {
                  x: Math.random() * (MAP_SIZE.x - 200) + 100,
                  y: Math.random() * (MAP_SIZE.y - 200) + 100
                }
                players.set(target.id, target)

                broadcast({
                  type: 'player-died',
                  playerId: target.id,
                  killerId: attacker.id,
                  killerName: attacker.name
                })

                broadcast({
                  type: 'player-respawned',
                  player: target
                })

                console.log(`玩家 ${attacker.name} 击杀了 ${target.name}`)
              } else {
                players.set(target.id, target)
                broadcast({
                  type: 'player-damaged',
                  playerId: target.id,
                  health: target.health,
                  attackerId: attacker.id
                })
              }
            }
          }
          break

        case 'leave':
          const leavingPlayer = players.get(data.playerId)
          if (leavingPlayer) {
            players.delete(data.playerId)
            broadcast({
              type: 'player-left',
              playerId: data.playerId
            }, ws)
            console.log(`玩家 ${leavingPlayer.name} 离开游戏`)
          }
          break
      }
    } catch (error) {
      console.error('消息处理错误:', error)
    }
  })

  ws.on('close', () => {
    if (ws.playerId) {
      const leavingPlayer = players.get(ws.playerId)
      if (leavingPlayer) {
        players.delete(ws.playerId)
        broadcast({
          type: 'player-left',
          playerId: ws.playerId
        })
        console.log(`玩家 ${leavingPlayer.name} 离开游戏`)
      }
    }
  })

  ws.on('error', (error) => {
    console.error('WebSocket 错误:', error)
  })
})

function broadcast(data, excludeWs = null) {
  const message = JSON.stringify(data)
  wss.clients.forEach((client) => {
    if (client.readyState === 1 && client !== excludeWs) {
      client.send(message)
    }
  })
}

console.log('游戏服务器运行在 ws://localhost:8080')
