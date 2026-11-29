import { baseApi } from '../../../shared/api/base-api'
const notes=new Map<number,string>()
export const noteApi=baseApi.injectEndpoints({endpoints:build=>({getNote:build.query<string,{id:number}>({queryFn:async({id})=>({data:notes.get(id)??''}),providesTags:(_r,_e,{id})=>[{type:'Note' as const,id}]}),saveNote:build.mutation<string,{id:number;text:string}>({queryFn:async({id,text})=>{if(text==='__fail__')return {error:{status:500,data:'Тестовый сбой сохранения'}};notes.set(id,text);return {data:text}},invalidatesTags:(_r,_e,{id})=>[{type:'Note' as const,id}]})})})
export const {useGetNoteQuery,useSaveNoteMutation}=noteApi
