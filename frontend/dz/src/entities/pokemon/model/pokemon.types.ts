export interface PokemonListItem {
  name: string
  url: string
}

export interface PokemonPageResponse {
  count: number
  next: string | null
  previous: string | null
  results: PokemonListItem[]
}

export interface PokemonDto {
  id: number
  name: string
  types: { slot: number; type: { name: string } }[]
  stats: { base_stat: number; stat: { name: string } }[]
}

export interface PokemonSummary {
  id: number
  name: string
  types: string[]
  hp: number | null
}
