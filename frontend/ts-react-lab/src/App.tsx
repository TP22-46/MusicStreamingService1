type PosterProps = {
  title: string
  hall: string
  minutes: number
}

function Poster({ title, hall, minutes }: PosterProps) {
  return (
    <article>
      <h2>{title}</h2>
      <p>{hall} · {minutes} мин</p>
    </article>
  )
}

export default function App() {
  return (
    <main>
      <h1>Ночное кино</h1>
      <Poster title="Ночной трамвай" hall="Зал А" minutes={45} />
      <Poster title="Код кометы" hall="Зал Б" minutes={60} />
    </main>
  )
}
