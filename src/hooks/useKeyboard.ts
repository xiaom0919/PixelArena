import { useState, useEffect } from 'react'

export interface KeyState {
  up: boolean
  down: boolean
  left: boolean
  right: boolean
  attack: boolean
}

export function useKeyboard() {
  const [keys, setKeys] = useState<KeyState>({
    up: false,
    down: false,
    left: false,
    right: false
  })

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          setKeys((prev) => ({ ...prev, up: true }))
          break
        case 'ArrowDown':
        case 's':
        case 'S':
          setKeys((prev) => ({ ...prev, down: true }))
          break
        case 'ArrowLeft':
        case 'a':
        case 'A':
          setKeys((prev) => ({ ...prev, left: true }))
          break
        case 'ArrowRight':
        case 'd':
        case 'D':
          setKeys((prev) => ({ ...prev, right: true }))
          break
        case ' ':
        case 'Space':
          setKeys((prev) => ({ ...prev, attack: true }))
          break
      }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          setKeys((prev) => ({ ...prev, up: false }))
          break
        case 'ArrowDown':
        case 's':
        case 'S':
          setKeys((prev) => ({ ...prev, down: false }))
          break
        case 'ArrowLeft':
        case 'a':
        case 'A':
          setKeys((prev) => ({ ...prev, left: false }))
          break
        case 'ArrowRight':
        case 'd':
        case 'D':
          setKeys((prev) => ({ ...prev, right: false }))
          break
        case ' ':
        case 'Space':
          setKeys((prev) => ({ ...prev, attack: false }))
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [])

  return keys
}
