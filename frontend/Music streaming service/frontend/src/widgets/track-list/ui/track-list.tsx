import type { Track } from '../../../entities/track/model/track.types'

type TrackListProps = {
  tracks: Track[]
  current: Track | null
  playing: boolean
  favorites: number[]
  onPlay: (track: Track) => void
  onFavorite: (track: Track) => void
  onMore: (track: Track) => void
}

export function TrackList({
  tracks,
  current,
  playing,
  favorites,
  onPlay,
  onFavorite,
  onMore,
}: TrackListProps) {
  return (
    <div className="track-list">
      <div className="track-head">
        <span>#</span>
        <span>НАЗВАНИЕ / ИСПОЛНИТЕЛЬ</span>
        <span>ЖАНР · НАСТРОЕНИЕ</span>
        <span />
      </div>

      {tracks.map((track, index) => {
        const isCurrent = current?.id === track.id
        const isFavorite = favorites.includes(track.id)

        return (
          <div
            className={`track-row ${isCurrent && playing ? 'is-playing' : ''}`}
            key={track.id}
          >
            <span className="track-index">{String(index + 1).padStart(2, '0')}</span>
            <button className="row-play" onClick={() => onPlay(track)} aria-label="Воспроизвести">
              {isCurrent && playing ? 'Ⅱ' : '▶'}
            </button>
            <div className="track-meta">
              <b>{track.title}</b>
              <span>{track.artist} · {track.mood}</span>
            </div>
            <span className="track-genre">{track.genre}</span>
            <div className="track-actions">
              <button
                className={isFavorite ? 'favorite active' : 'favorite'}
                onClick={() => onFavorite(track)}
                aria-label="В избранное"
                title="Любимые треки"
              >
                {isFavorite ? '♥' : '♡'}
              </button>
              <button
                className="more-button"
                onClick={() => onMore(track)}
                aria-label={`Дополнительные действия: ${track.title}`}
                title="Дополнительные действия"
              >
                ⋯
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}
