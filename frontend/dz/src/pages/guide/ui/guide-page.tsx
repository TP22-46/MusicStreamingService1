const guideUrl = import.meta.env.BASE_URL + 'guide.html'

export function GuidePage() {
  return (
    <>
      <div className="page-heading">
        <div><h1>Гайд по проекту</h1><p>Маршрут работы с шаблоном, подсказки и проверки для каждой задачи.</p></div>
        <a className="button button--secondary" href={guideUrl} target="_blank" rel="noreferrer">Открыть отдельно</a>
      </div>
      <iframe className="guide-frame" title="Практикум по PokéAPI" src={guideUrl} />
    </>
  )
}
