import type {PokemonDto,PokemonSummary} from './pokemon.types'
export function toPokemonSummary(raw:PokemonDto):PokemonSummary {return {id:raw.id,name:raw.name,types:[...raw.types].sort((a,b)=>a.slot-b.slot).map(x=>x.type.name),hp:raw.stats.find(x=>x.stat.name==='hp')?.base_stat??null}}
