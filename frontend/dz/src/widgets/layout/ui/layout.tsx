import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAppSelector } from '../../../shared/lib/store/hooks'

export function Layout() {
  const pickedCount = useAppSelector(state => state.picked.ids.length)

  return (
    <div className="site">
      <a className="skip-link" href="#main">К содержимому</a>
      <header className="site-header">
        <div className="shell header-inner">
          <Link to="/" className="brand">PokéAPI <span>Каталог</span></Link>
          <nav className="nav" aria-label="Главная навигация">
            <NavLink end to="/">Каталог</NavLink>
            <NavLink to="/search">Поиск</NavLink>
            <NavLink to="/compare">Сравнение <span className="count">{pickedCount}</span></NavLink>
            <NavLink to="/guide">Гайд</NavLink>
          </nav>
        </div>
      </header>
      <main id="main" className="shell content"><Outlet /></main>
      <footer className="site-footer"><div className="shell">Учебный каталог · TypeScript, React и Redux Toolkit</div></footer>
    </div>
  )
}
