import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../shared/lib/store/hooks'
import { toggle } from '../../../entities/picked/model/picked.slice'
import type { PokemonListItem } from '../../../entities/pokemon/model/pokemon.types'

export function PokemonList({ items }: { items: PokemonListItem[] }) {
  const dispatch=useAppDispatch(); const picked=useAppSelector(state=>state.picked.ids)
  return (
    <ul className="pokemon-list">
      {items.map(item => (
        <li key={item.name}>
          <Link to={'/pokemon/' + encodeURIComponent(item.name)} className="catalog-card">
            <span className="pokemon-name">{item.name}</span>
            <span aria-hidden="true">↗</span>
          </Link>
          <button type="button" onClick={()=>dispatch(toggle(Number(item.url.match(/\/(\d+)\/?$/)?.[1]??0)))} aria-label={(picked.includes(Number(item.url.match(/\/(\d+)\/?$/)?.[1]??0))?'Убрать':'Добавить')+' '+item.name}>{picked.includes(Number(item.url.match(/\/(\d+)\/?$/)?.[1]??0))?'Убрать из подборки':'В подборку'}</button>
        </li>
      ))}
    </ul>
  )
}
