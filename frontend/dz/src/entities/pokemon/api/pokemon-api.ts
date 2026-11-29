import { baseApi } from '../../../shared/api/base-api'
import type { PokemonDto, PokemonPageResponse, PokemonSummary } from '../model/pokemon.types'
import { toPokemonSummary } from '../model/pokemon.logic'
export const pokemonApi=baseApi.injectEndpoints({endpoints:build=>({
 getPokemonPage:build.query<PokemonPageResponse,{limit:number;offset:number}>({query:({limit,offset})=>`pokemon?limit=${limit}&offset=${offset}`}),
 getPokemon:build.query<PokemonSummary,string>({query:key=>`pokemon/${key}`,transformResponse:(raw:PokemonDto)=>toPokemonSummary(raw)})
})})
export const {useGetPokemonPageQuery,useGetPokemonQuery,useLazyGetPokemonQuery}=pokemonApi
