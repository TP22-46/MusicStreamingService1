import {useState} from 'react'
import {Link} from 'react-router-dom'
import {useGetPokemonPageQuery} from '../../../entities/pokemon/api/pokemon-api'
import {AsyncPanel} from '../../../shared/ui/async-panel'
import {Button} from '../../../shared/ui/button'
import {PokemonList} from '../../../widgets/pokemon-list/ui/pokemon-list'
const LIMIT=12
export function CatalogPage(){const [offset,setOffset]=useState(0);const q=useGetPokemonPageQuery({limit:LIMIT,offset});const page=q.data;return <><div className="page-heading"><div><h1>Каталог покемонов</h1><p>Откройте карточку или найдите запись по имени.</p></div><Link className="button button--secondary" to="/search">Перейти к поиску</Link></div><div className="toolbar"><p>{page?.results.length?`${offset+1}–${offset+page.results.length} из ${page.count}`:'Каталог'}</p><span className="status-tag">PokéAPI</span></div><AsyncPanel view={q.isLoading?{status:'loading'}:q.isError?{status:'error',message:'Не удалось загрузить каталог'}:page?.results.length?{status:'ready',data:page}:{status:'empty'} } onRetry={q.refetch}>{x=><PokemonList items={x.results}/>}</AsyncPanel><div className="pager"><Button variant="secondary" disabled={offset===0} onClick={()=>setOffset(Math.max(0,offset-LIMIT))}>Назад</Button><Button disabled={!page?.next} onClick={()=>setOffset(offset+LIMIT)}>Дальше</Button></div></>}
