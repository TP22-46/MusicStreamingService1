import type { ReactNode } from 'react'
import type { PokemonSummary } from '../model/pokemon.types'

type PokemonCardProps = {
  pokemon: PokemonSummary
  actions?: (pokemon: PokemonSummary) => ReactNode
}

export function PokemonCard({ pokemon, actions }: PokemonCardProps) {
  return (
    <article className="detail-card" aria-label={pokemon.name}>
      <div className="detail-accent">
        <span>Запись №{pokemon.id}</span>
        <h2 className="pokemon-name">{pokemon.name}</h2>
      </div>
      <div className="detail-body">
        <dl className="facts">
          <div>
            <dt>Типы</dt>
            <dd className="chips">
              {pokemon.types.length
                ? pokemon.types.map(type => <span className="chip" key={type}>{type}</span>)
                : 'Нет данных'}
            </dd>
          </div>
          <div>
            <dt>HP</dt>
            <dd>{pokemon.hp ?? 'Нет данных'}</dd>
          </div>
        </dl>
        {actions && <div className="detail-controls">{actions(pokemon)}</div>}
      </div>
    </article>
  )
}
