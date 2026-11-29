import {Link,useParams} from 'react-router-dom'
import {useGetPokemonQuery} from '../../../entities/pokemon/api/pokemon-api'
import {PokemonCard} from '../../../entities/pokemon/ui/pokemon-card'
import { NotePanel } from './note-panel'
import {AsyncPanel} from '../../../shared/ui/async-panel'
export function PokemonPage(){const {key}=useParams();const q=useGetPokemonQuery(key??'',{skip:!key});return <><Link className="back-link" to="/">← К каталогу</Link><div className="page-heading"><div><h1>Карточка</h1><p>Характеристики записи.</p></div></div><AsyncPanel view={q.isLoading?{status:'loading'}:q.isError?{status:'error',message:'Не удалось загрузить карточку.'}:q.data?{status:'ready',data:q.data}:{status:'empty',message:'Не указан покемон.'} } onRetry={q.refetch}>{pokemon=><><PokemonCard pokemon={pokemon}/><NotePanel id={pokemon.id}/></>}</AsyncPanel></>}
