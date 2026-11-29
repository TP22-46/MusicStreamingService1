import {useState} from 'react'
import {useGetNoteQuery,useSaveNoteMutation} from '../../../entities/pokemon/api/note-api'
import {Button} from '../../../shared/ui/button'
export function NotePanel({id}:{id:number}){const q=useGetNoteQuery({id});const [text,setText]=useState('');const [save,result]=useSaveNoteMutation();return <section className="form-panel"><h2>Учебная заметка</h2><p>{q.data||'Заметок пока нет.'}</p><form onSubmit={e=>{e.preventDefault();save({id,text})}}><label htmlFor="note">Текст заметки</label><textarea id="note" value={text} onChange={e=>setText(e.target.value)}/><Button type="submit" disabled={result.isLoading}>Сохранить</Button></form>{result.isError&&<p role="alert">Не удалось сохранить заметку. Предыдущий текст сохранён.</p>}</section>}
