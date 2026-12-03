import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import './music-page.css'

import type { Track } from '../../../entities/track/model/track.types'
import { audioUrl, genres, moods, tracks } from '../../../entities/track/model/track.data'
import type { Account } from '../../../entities/user/model/user.types'
import { TrackList } from '../../../widgets/track-list'
import { toggleFavoriteTrack } from '../../../features/toggle-favorite'

type Playlist = {
  id: string
  name: string
  trackIds: number[]
}

const readStorage = <T,>(key: string, fallback: T): T => {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) as T : fallback
  } catch {
    return fallback
  }
}

const formatTime = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

export function MusicPage() {
  // Навигация и поиск
  const [page, setPage] = useState('Главная')
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('Все жанры')
  const [mood, setMood] = useState('Все настроения')

  // Состояние музыкального плеера
  const [current, setCurrent] = useState<Track | null>(null)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(70)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState(false)
  const [queue, setQueue] = useState<Track[]>(tracks)

  // Пользователь, избранное и плейлисты
  const [user, setUser] = useState<Account | null>(() => readStorage('takt-user', null))
  const [accounts, setAccounts] = useState<Account[]>(() => readStorage('takt-accounts', []))
  const [favorites, setFavorites] = useState<number[]>(() => readStorage('takt-favorites', []))
  const [playlists, setPlaylists] = useState<Playlist[]>(() => readStorage('takt-playlists', []))
  const [activePlaylist, setActivePlaylist] = useState<string | null>(null)
  const [newPlaylistName, setNewPlaylistName] = useState('')

  // Окна, меню и уведомления
  const [authOpen, setAuthOpen] = useState(false)
  const [register, setRegister] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [notice, setNotice] = useState('')
  const [menuTrack, setMenuTrack] = useState<Track | null>(null)
  const [detailsTrack, setDetailsTrack] = useState<Track | null>(null)
  const [addToPlaylistTrack, setAddToPlaylistTrack] = useState<Track | null>(null)

  const audio = useRef<HTMLAudioElement>(null)

  // Поиск по названию, исполнителю, жанру и настроению
  const visibleTracks = useMemo(() => tracks.filter((track) => {
    const matchesGenre = genre === 'Все жанры' || track.genre === genre
    const matchesMood = mood === 'Все настроения' || track.mood === mood
    const searchText = `${track.title} ${track.artist} ${track.genre} ${track.mood}`.toLowerCase()
    return matchesGenre && matchesMood && searchText.includes(query.toLowerCase())
  }), [genre, mood, query])

  // Сохраняем данные в браузере
  useEffect(() => localStorage.setItem('takt-accounts', JSON.stringify(accounts)), [accounts])
  useEffect(() => localStorage.setItem('takt-favorites', JSON.stringify(favorites)), [favorites])
  useEffect(() => localStorage.setItem('takt-playlists', JSON.stringify(playlists)), [playlists])

  // Синхронизация громкости и воспроизведения с HTML audio
  useEffect(() => {
    if (audio.current) audio.current.volume = volume / 100
  }, [volume])

  useEffect(() => {
    if (!audio.current || !current) return
    audio.current.load()
    if (playing) {
      audio.current.play().catch(() => {
        setPlaying(false)
        setNotice('Не удалось загрузить аудио. Проверь подключение к интернету.')
      })
    }
  }, [current])

  useEffect(() => {
    if (!audio.current) return
    if (playing) {
      audio.current.play().catch(() => setPlaying(false))
    } else {
      audio.current.pause()
    }
  }, [playing])

  function play(track: Track) {
    if (current?.id === track.id) {
      setPlaying((value) => !value)
      return
    }
    setCurrent(track)
    setPlaying(true)
    setTime(0)
  }

  function playRandomTrack() {
    const candidates = current ? tracks.filter((track) => track.id !== current.id) : tracks
    const randomTrack = candidates[Math.floor(Math.random() * candidates.length)]
    setQueue(tracks)
    play(randomTrack)
    setPage('Поиск')
    setNotice(`Случайный трек: ${randomTrack.title}`)
  }

  function openRandomMoodCollection() {
    const availableMoods = moods.filter((item) => item !== 'Все настроения')
    const randomMood = availableMoods[Math.floor(Math.random() * availableMoods.length)]
    setMood(randomMood)
    setGenre('Все жанры')
    setQuery('')
    setPage('Поиск')
    setNotice(`Подборка по настроению: ${randomMood}`)
  }

  function next(step: number) {
    if (!current) return
    if (repeat && step === 1) {
      if (audio.current) {
        audio.current.currentTime = 0
        void audio.current.play()
      }
      setPlaying(true)
      return
    }

    const source = queue.length ? queue : tracks
    const currentIndex = source.findIndex((track) => track.id === current.id)
    let nextIndex: number

    if (shuffle && step === 1) {
      const candidates = source.filter((track) => track.id !== current.id)
      const randomTrack = candidates[Math.floor(Math.random() * candidates.length)]
      if (randomTrack) {
        play(randomTrack)
        return
      }
    }

    nextIndex = (currentIndex + step + source.length) % source.length
    play(source[nextIndex])
  }

  function toggleFavorite(track: Track) {
    toggleFavoriteTrack(track, user, setAuthOpen, setNotice, setFavorites)
  }

  function createPlaylist(event: FormEvent) {
    event.preventDefault()
    const playlistName = newPlaylistName.trim()
    if (!playlistName) return
    const playlist: Playlist = {
      id: `${Date.now()}`,
      name: playlistName,
      trackIds: [],
    }
    setPlaylists((old) => [...old, playlist])
    setNewPlaylistName('')
    setActivePlaylist(playlist.id)
    setNotice(`Плейлист «${playlistName}» создан`)
  }

  function addTrackToPlaylist(track: Track, playlistId: string) {
    setPlaylists((old) => old.map((playlist) => (
      playlist.id === playlistId && !playlist.trackIds.includes(track.id)
        ? { ...playlist, trackIds: [...playlist.trackIds, track.id] }
        : playlist
    )))
    setAddToPlaylistTrack(null)
    setMenuTrack(null)
    setNotice('Трек добавлен в плейлист')
  }



  function submitAuth(event: FormEvent) {
    event.preventDefault()

    if (register) {
      if (accounts.some((account) => account.phone === phone)) {
        setNotice('Этот телефон уже зарегистрирован')
        return
      }
      const account = { name, phone, password }
      setAccounts((old) => [...old, account])
      setUser(account)
      localStorage.setItem('takt-user', JSON.stringify(account))
      setNotice(`Добро пожаловать, ${name}!`)
    } else {
      const account = accounts.find((item) => item.phone === phone && item.password === password)
      if (!account) {
        setNotice('Неверный телефон или пароль')
        return
      }
      setUser(account)
      localStorage.setItem('takt-user', JSON.stringify(account))
      setNotice(`С возвращением, ${account.name}!`)
    }

    setAuthOpen(false)
    setName('')
    setPhone('')
    setPassword('')
  }

  function logout() {
    setUser(null)
    localStorage.removeItem('takt-user')
    setNotice('Ты вышел из аккаунта')
  }

  const selectedPlaylist = playlists.find((playlist) => playlist.id === activePlaylist)
  const displayedTracks = page === 'Моя музыка'
    ? selectedPlaylist
      ? tracks.filter((track) => selectedPlaylist.trackIds.includes(track.id))
      : tracks.filter((track) => favorites.includes(track.id))
    : visibleTracks

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => setPage('Главная')}>
          <span>✦</span> ТАКТ
        </button>

        <nav>
          {['Главная', 'Поиск', 'Моя музыка'].map((item) => (
            <button
              key={item}
              className={page === item ? 'nav-current' : ''}
              onClick={() => {
                setPage(item)
                setActivePlaylist(null)
              }}
            >
              {item}
            </button>
          ))}
        </nav>

        <input
          className="search"
          value={query}
          onFocus={() => setPage('Поиск')}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Треки и исполнители"
        />
        <button className="login" onClick={() => user ? logout() : setAuthOpen(true)}>
          {user ? `Выйти · ${user.name}` : 'Войти'}
        </button>
      </header>

      {notice && (
        <div className="notice">
          {notice}
          <button onClick={() => setNotice('')} aria-label="Закрыть">×</button>
        </div>
      )}

      <main className="content">
        {page === 'Главная' ? (
          <>
            <section className="hero">
              <div>
                <span className="eyebrow">МУЗЫКА В ТВОЁМ РИТМЕ</span>
                <h1>Найди свой сегодняшний такт.</h1>
                <p>Новые открытия и любимые треки — в одном месте.</p>
                <button className="primary" onClick={playRandomTrack}>Найти музыку</button>
              </div>

              <div className="hero-pick">
                <span className="eyebrow">ПОДБОРКА ДНЯ</span>
                <h2>Настроение на сегодня</h2>
                <p>Случайная подборка под твоё настроение.</p>
                <button className="link-button" onClick={openRandomMoodCollection}>
                  Найти подборку →
                </button>
              </div>
            </section>

            <section>
              <div className="section-heading">
                <h2>Для тебя</h2>
                <span>Подборки ТАКТ</span>
              </div>
              <div className="playlist-grid">
                {[
                  ['Инди на каждый день', 'Независимый звук', '✦', 'Инди'],
                  ['После полуночи', 'Ночная электроника', '☾', 'Электроника'],
                  ['Тихое утро', 'Мягкое начало дня', '☼', 'Поп'],
                  ['В движении', 'Музыка для прогулки', '♫', 'Фанк'],
                  ['Без лишних слов', 'Только инструментал', '◒', 'Lo-fi'],
                ].map(([title, description, icon, selectedGenre], index) => (
                  <button
                    className="playlist-card"
                    key={title}
                    onClick={() => {
                      setGenre(selectedGenre)
                      setMood('Все настроения')
                      setPage('Поиск')
                    }}
                  >
                    <div className={`art art-${index}`}>{icon}</div>
                    <b>{title}</b>
                    <span>{description}</span>
                  </button>
                ))}
              </div>
            </section>

            <section>
              <div className="section-heading">
                <h2>Популярные треки</h2>
                <button className="link-button" onClick={() => setPage('Поиск')}>Все треки →</button>
              </div>
              <TrackList
                tracks={tracks.slice(0, 5)}
                current={current}
                playing={playing}
                favorites={favorites}
                onPlay={play}
                onFavorite={toggleFavorite}
                onMore={setMenuTrack}
              />
            </section>
          </>
        ) : (
          <>
            <span className="eyebrow">{page === 'Поиск' ? 'ПОИСК МУЗЫКИ' : 'ТВОЯ КОЛЛЕКЦИЯ'}</span>
            <h1>{page === 'Поиск' ? 'Найди музыку' : 'Моя музыка'}</h1>
            <p className="muted">
              {page === 'Поиск'
                ? 'Ищи по названию, исполнителю или жанру.'
                : 'Треки, которые ты сохранил.'}
            </p>

            {page === 'Поиск' && (
              <div className="filters">
                <select value={genre} onChange={(event) => setGenre(event.target.value)}>
                  {genres.map((item) => <option key={item}>{item}</option>)}
                </select>
                <select value={mood} onChange={(event) => setMood(event.target.value)}>
                  {moods.map((item) => <option key={item}>{item}</option>)}
                </select>
                <button
                  className="chip"
                  onClick={() => {
                    setGenre('Все жанры')
                    setMood('Все настроения')
                    setQuery('')
                  }}
                >
                  Сбросить
                </button>
              </div>
            )}

            {page === 'Моя музыка' && (
              <section className="user-playlists">
                <form className="create-playlist" onSubmit={createPlaylist}>
                  <input
                    value={newPlaylistName}
                    onChange={(event) => setNewPlaylistName(event.target.value)}
                    placeholder="Название нового плейлиста"
                    aria-label="Название нового плейлиста"
                  />
                  <button className="primary" type="submit">＋ Создать плейлист</button>
                </form>

                <div className="playlist-tabs">
                  <button
                    className={!activePlaylist ? 'chip selected' : 'chip'}
                    onClick={() => setActivePlaylist(null)}
                  >
                    ♥ Любимые треки
                  </button>
                  {playlists.map((playlist) => (
                    <button
                      key={playlist.id}
                      className={activePlaylist === playlist.id ? 'chip selected' : 'chip'}
                      onClick={() => setActivePlaylist(playlist.id)}
                    >
                      ♫ {playlist.name} ({playlist.trackIds.length})
                    </button>
                  ))}
                </div>
              </section>
            )}

            {displayedTracks.length ? (
              <TrackList
                tracks={displayedTracks}
                current={current}
                playing={playing}
                favorites={favorites}
                onPlay={play}
                onFavorite={toggleFavorite}
                onMore={setMenuTrack}
              />
            ) : (
              <p className="empty">
                {page === 'Моя музыка'
                  ? selectedPlaylist
                    ? 'В этом плейлисте пока нет песен. Добавь трек через меню ⋯.'
                    : 'Пока нет сохранённых треков. Нажми ♡ рядом с песней.'
                  : 'Ничего не найдено.'}
              </p>
            )}
          </>
        )}
      </main>

      <footer className="player">
        <div className="now-playing">
          <div className="mini-art">♫</div>
          <div className="now-playing-info">
            <b>{current?.title || 'Выбери трек'}</b>
            <span>{current?.artist || 'ТАКТ'}</span>
          </div>
          <button
            className={current && favorites.includes(current.id) ? 'player-icon active' : 'player-icon'}
            onClick={() => current && toggleFavorite(current)}
            disabled={!current}
            aria-label="Добавить в любимые"
            title="Любимые треки"
          >
            {current && favorites.includes(current.id) ? '♥' : '♡'}
          </button>
        </div>

        <div className="player-controls">
          <div className="control-buttons">
            <button
              className={shuffle ? 'mode-active' : ''}
              onClick={() => setShuffle((value) => !value)}
              aria-label="Перемешать"
              title="Перемешивание"
            >
              ⤨
            </button>
            <button onClick={() => next(-1)} disabled={!current} aria-label="Предыдущий трек">|◀</button>
            <button
              className="play-button"
              onClick={() => current && setPlaying((value) => !value)}
              disabled={!current}
              aria-label={playing ? 'Пауза' : 'Воспроизвести'}
            >
              {playing ? 'Ⅱ' : '▶'}
            </button>
            <button onClick={() => next(1)} disabled={!current} aria-label="Следующий трек">▶|</button>
            <button
              className={repeat ? 'mode-active' : ''}
              onClick={() => setRepeat((value) => !value)}
              aria-label="Повтор трека"
              title="Повтор текущего трека"
            >
              ↻
            </button>
          </div>

          <div className="demo-progress">
            <span>{formatTime(time)}</span>
            <input
              aria-label="Перемотка"
              type="range"
              min="0"
              max={duration || 1}
              value={Math.min(time, duration || 1)}
              onChange={(event) => {
                const nextTime = Number(event.target.value)
                if (audio.current) audio.current.currentTime = nextTime
                setTime(nextTime)
              }}
            />
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <div className="volume">
          <span>♫</span>
          <input
            aria-label="Громкость"
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(event) => setVolume(Number(event.target.value))}
          />
          <button
            className="player-icon volume-more-button"
            onClick={() => current && setMenuTrack(current)}
            disabled={!current}
            aria-label="Дополнительные действия"
            title="Дополнительные действия"
          >
            ⋯
          </button>
        </div>
      </footer>

      <audio
        ref={audio}
        src={current ? audioUrl(current.audio) : undefined}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 0)}
        onEnded={() => next(1)}
        onError={() => setNotice('Аудио временно недоступно. Попробуй другой трек.')}
      />

      {menuTrack && (
        <div className="overlay" onClick={() => setMenuTrack(null)}>
          <div className="action-modal" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setMenuTrack(null)}>×</button>
            <span className="eyebrow">ДЕЙСТВИЯ С ТРЕКОМ</span>
            <h2>{menuTrack.title}</h2>
            <button onClick={() => toggleFavorite(menuTrack)}>
              {favorites.includes(menuTrack.id) ? '♥ Убрать из любимых' : '♡ Добавить в любимые треки'}
            </button>
            <button onClick={() => setAddToPlaylistTrack(menuTrack)}>＋ Добавить в плейлист</button>
            <button onClick={() => {
              setDetailsTrack(menuTrack)
              setMenuTrack(null)
            }}>
              ⓘ Информация о песне
            </button>
          </div>
        </div>
      )}

      {addToPlaylistTrack && (
        <div className="overlay" onClick={() => setAddToPlaylistTrack(null)}>
          <div className="action-modal" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setAddToPlaylistTrack(null)}>×</button>
            <h2>Добавить в плейлист</h2>
            {playlists.length ? playlists.map((playlist) => (
              <button key={playlist.id} onClick={() => addTrackToPlaylist(addToPlaylistTrack, playlist.id)}>
                ♫ {playlist.name}
              </button>
            )) : <p className="muted">У тебя пока нет плейлистов. Создай его в разделе «Моя музыка».</p>}
          </div>
        </div>
      )}

      {detailsTrack && (
        <div className="overlay" onClick={() => setDetailsTrack(null)}>
          <div className="action-modal track-details" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setDetailsTrack(null)}>×</button>
            <span className="eyebrow">ИНФОРМАЦИЯ О ПЕСНЕ</span>
            <h2>{detailsTrack.title}</h2>
            <p><b>Исполнитель:</b> {detailsTrack.artist}</p>
            <p><b>Жанр:</b> {detailsTrack.genre}</p>
            <p><b>Настроение:</b> {detailsTrack.mood}</p>
            <p><b>Длительность:</b> {current?.id === detailsTrack.id && duration ? formatTime(duration) : 'Определяется при загрузке'}</p>
            <p className="muted">{detailsTrack.description}</p>
          </div>
        </div>
      )}

      {authOpen && (
        <div className="overlay" onClick={() => setAuthOpen(false)}>
          <form className="auth-modal" onSubmit={submitAuth} onClick={(event) => event.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setAuthOpen(false)}>×</button>
            <h2>{register ? 'Создать аккаунт' : 'С возвращением'}</h2>
            <p>Войди, чтобы сохранять любимые треки.</p>
            {register && (
              <label>
                Имя
                <input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Как тебя зовут?" />
              </label>
            )}
            <label>
              Телефон
              <input required value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Телефон или логин" />
            </label>
            <label>
              Пароль
              <input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Пароль" />
            </label>
            <button className="primary submit" type="submit">
              {register ? 'Зарегистрироваться' : 'Войти'}
            </button>
            <button type="button" className="link-button switch-auth" onClick={() => setRegister((value) => !value)}>
              {register ? 'Уже есть аккаунт? Войти' : 'Нет аккаунта? Зарегистрироваться'}
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
