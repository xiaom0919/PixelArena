import { useEffect, useState } from 'react'
import { Player } from '../types/game'

export function usePlayerInterpolation(
  otherPlayers: Player[]
) {
  const [interpolatedPlayers, setInterpolatedPlayers] = useState<Player[]>([])

  useEffect(() => {
    setInterpolatedPlayers(otherPlayers)
  }, [otherPlayers])

  return interpolatedPlayers
}
