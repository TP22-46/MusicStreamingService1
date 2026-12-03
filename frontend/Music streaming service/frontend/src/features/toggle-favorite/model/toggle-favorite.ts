import type { Track } from '../../../entities/track/model/track.types'
import type { Account } from '../../../entities/user/model/user.types'

type SetFavorites = (update: (previous: number[]) => number[]) => void

export function toggleFavoriteTrack(
  track: Track,
  user: Account | null,
  setAuthOpen: (open: boolean) => void,
  setNotice: (notice: string) => void,
  setFavorites: SetFavorites,
) {
  if (!user) {
    setAuthOpen(true)
    setNotice('Войди в аккаунт, чтобы сохранять музыку')
    return
  }

  setFavorites(old =>
    old.includes(track.id)
      ? old.filter(id => id !== track.id)
      : [...old, track.id],
  )
}
