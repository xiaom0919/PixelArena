import { useEffect, useRef } from 'react'
import { Position } from '../types/game'
import { KeyState } from './useKeyboard'

export function useGameLoop(
  keys: KeyState,
  playerPosition: Position,
  mapSize: Position,
  speed: number = 5,
  onPositionUpdate: (newPosition: Position) => void,
  onAttack?: () => void
) {
  const animationRef = useRef<number>()
  const lastUpdateTimeRef = useRef<number>(0)
  const lastAttackTimeRef = useRef<number>(0)
  const updateInterval = 50
  const attackCooldown = 500

  useEffect(() => {
    const updatePosition = () => {
      const newPosition = { ...playerPosition }
      let moved = false

      if (keys.up && newPosition.y > 32) {
        newPosition.y -= speed
        moved = true
      }
      if (keys.down && newPosition.y < mapSize.y - 32) {
        newPosition.y += speed
        moved = true
      }
      if (keys.left && newPosition.x > 32) {
        newPosition.x -= speed
        moved = true
      }
      if (keys.right && newPosition.x < mapSize.x - 32) {
        newPosition.x += speed
        moved = true
      }

      if (moved) {
        const now = Date.now()
        if (now - lastUpdateTimeRef.current >= updateInterval) {
          onPositionUpdate(newPosition)
          lastUpdateTimeRef.current = now
        }
      }

      if (keys.attack && onAttack) {
        const now = Date.now()
        if (now - lastAttackTimeRef.current >= attackCooldown) {
          onAttack()
          lastAttackTimeRef.current = now
        }
      }

      animationRef.current = requestAnimationFrame(updatePosition)
    }

    animationRef.current = requestAnimationFrame(updatePosition)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [keys, playerPosition, mapSize, speed, onPositionUpdate])
}
