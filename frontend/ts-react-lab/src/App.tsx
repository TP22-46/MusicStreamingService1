import { useState } from 'react'

// 1. Ночное кино
type PosterProps = {
  title: string
  hall: string
  minutes: number
}

function Poster({ title, hall, minutes }: PosterProps) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{hall} · {minutes} мин</p>
    </article>
  )
}

// 2. Мини-фестиваль
type FestivalEvent = {
  id: string
  title: string
  time: string
  soldOut: boolean
}

const festivalEvents: FestivalEvent[] = [
  { id: 'robot', title: 'Битва роботов', time: '14:00', soldOut: true },
  { id: 'photo', title: 'Фотоохота', time: '15:30', soldOut: false },
  { id: 'music', title: 'Тихий концерт', time: '17:00', soldOut: false },
]

// 3. Посадка на рейс
const capacity = 4

// 4. Поиск по медиатеке
const episodes = [
  { id: 'space', title: 'Космос рядом' },
  { id: 'lift', title: 'Космический лифт' },
  { id: 'forest', title: 'Ночная жизнь леса' },
  { id: 'city', title: 'Город на слух' },
]

// 5. Рюкзак для вылазки
const gear = [
  { id: 'map', title: 'Карта' },
  { id: 'water', title: 'Фляга' },
  { id: 'lamp', title: 'Фонарь' },
]

// 6. Финал: Своя программа фестиваля
type EventItem = { id: string; title: string }
type CardProps = {
  item: EventItem
  selected: boolean
  onToggle: (id: string) => void
}

const programEvents: EventItem[] = [
  { id: 'bike', title: 'Ночной велозаезд' },
  { id: 'photo', title: 'Фотоохота' },
  { id: 'sound', title: 'Тихий концерт' },
]

function EventCard({ item, selected, onToggle }: CardProps) {
  return (
    <li>
      {item.title}{' '}
      <button type="button" onClick={() => onToggle(item.id)}>
        {selected ? 'Убрать из программы' : 'В программу'}
      </button>
    </li>
  )
}

export default function App() {
  // Состояние для посадки на рейс
  const [booked, setBooked] = useState(0)

  // Состояние и фильтрация для медиатеки
  const [mediaQuery, setMediaQuery] = useState('')
  const normalizedMediaQuery = mediaQuery.trim().toLowerCase()
  const filteredEpisodes = episodes.filter((episode) =>
    episode.title.toLowerCase().includes(normalizedMediaQuery)
  )

  // Состояние и логика для рюкзака
  const [packedIds, setPackedIds] = useState<string[]>([])
  function toggleGear(id: string) {
    setPackedIds((current) =>
      current.includes(id)
        ? current.filter((itemId) => itemId !== id)
        : [...current, id]
    )
  }
  const packedItems = gear.filter((item) => packedIds.includes(item.id))

  // Состояние и логика для финальной программы фестиваля
  const [programQuery, setProgramQuery] = useState('')
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  function toggleEvent(id: string) {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((itemId) => itemId !== id)
        : [...current, id]
    )
  }

  const normalizedProgramQuery = programQuery.trim().toLowerCase()
  const filteredCatalog = programEvents.filter((event) =>
    event.title.toLowerCase().includes(normalizedProgramQuery)
  )
  const myProgram = programEvents.filter((event) =>
    selectedIds.includes(event.id)
  )

  return (
    <main>
      <section>
        <h1>Ночное кино</h1>
        <Poster title="Ночной трамвай" hall="Зал А" minutes={45} />
        <Poster title="Код кометы" hall="Зал Б" minutes={60} />
      </section>

      <hr />

      <section>
        <h1>Мини-фестиваль</h1>
        <p>Событий в программе: {festivalEvents.length}</p>
        <ul>
          {festivalEvents.map((event) => (
            <li key={event.id}>
              {event.title} — {event.time} ({event.soldOut ? 'Мест нет' : 'Есть места'})
            </li>
          ))}
        </ul>
      </section>

      <hr />

      <section>
        <h1>Посадка на рейс</h1>
        <p>
          Занято: {booked} из {capacity}
        </p>
        <p>{booked === capacity ? 'Рейс заполнен' : 'Есть места'}</p>

        <button
          type="button"
          disabled={booked >= capacity}
          onClick={() => setBooked((current) => Math.min(capacity, current + 1))}
        >
          Занять
        </button>

        <button
          type="button"
          disabled={booked <= 0}
          onClick={() => setBooked((current) => Math.max(0, current - 1))}
        >
          Освободить
        </button>
      </section>

      <hr />

      <section>
        <h1>Медиатека</h1>
        <label>
          Поиск по названию{' '}
          <input
            type="text"
            value={mediaQuery}
            onChange={(event) => setMediaQuery(event.target.value)}
          />
        </label>

        <p>Найдено: {filteredEpisodes.length}</p>

        {filteredEpisodes.length > 0 ? (
          <ul>
            {filteredEpisodes.map((episode) => (
              <li key={episode.id}>{episode.title}</li>
            ))}
          </ul>
        ) : (
          <p>Ничего не найдено</p>
        )}
      </section>

      <hr />

      <section>
        <h1>Снаряжение</h1>
        <ul>
          {gear.map((item) => {
            const isPacked = packedIds.includes(item.id)
            return (
              <li key={item.id}>
                {item.title}{' '}
                <button type="button" onClick={() => toggleGear(item.id)}>
                  {isPacked ? 'Убрать' : 'Упаковать'}
                </button>
              </li>
            )
          })}
        </ul>

        <h2>Рюкзак</h2>
        {packedItems.length > 0 ? (
          <>
            <p>Упаковано: {packedItems.length}</p>
            <ul>
              {packedItems.map((item) => (
                <li key={item.id}>{item.title}</li>
              ))}
            </ul>
          </>
        ) : (
          <p>Рюкзак пуст</p>
        )}
      </section>

      <hr />

      <section>
        <h1>Моя фестивальная программа</h1>
        <label>
          Поиск{' '}
          <input
            type="text"
            value={programQuery}
            onChange={(event) => setProgramQuery(event.target.value)}
          />
        </label>

        <ul>
          {filteredCatalog.map((event) => (
            <EventCard
              key={event.id}
              item={event}
              selected={selectedIds.includes(event.id)}
              onToggle={toggleEvent}
            />
          ))}
        </ul>

        <h2>Моя программа</h2>
        {myProgram.length > 0 ? (
          <>
            <p>Выбрано событий: {myProgram.length}</p>
            <ul>
              {myProgram.map((event) => (
                <li key={event.id}>
                  {event.title}{' '}
                  <button type="button" onClick={() => toggleEvent(event.id)}>
                    Удалить
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p>Программа пока пуста. Выберите события из каталога выше.</p>
        )}
      </section>
    </main>
  )
}