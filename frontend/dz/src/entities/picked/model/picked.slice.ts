import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
const LIMIT=3
type State={ids:number[]}; const initialState:State={ids:load()}
function load():number[]{try{const x=JSON.parse(localStorage.getItem('picked-pokemon')??'null');if(x?.version!==1||!Array.isArray(x.ids))return [];return [...new Set(x.ids.filter((n:unknown)=>Number.isSafeInteger(n)&&Number(n)>0))].slice(0,LIMIT)}catch{return []}}
function persist(ids:number[]){try{localStorage.setItem('picked-pokemon',JSON.stringify({version:1,ids}))}catch{}}
const slice=createSlice({name:'picked',initialState,reducers:{toggle(state,action:PayloadAction<number>){const id=action.payload;state.ids=state.ids.includes(id)?state.ids.filter(x=>x!==id):state.ids.length<LIMIT?[...state.ids,id]:state.ids;persist(state.ids)},remove(state,action:PayloadAction<number>){state.ids=state.ids.filter(x=>x!==action.payload);persist(state.ids)},clear(state){state.ids=[];persist(state.ids)}}})
export const {toggle,remove,clear}=slice.actions;export const pickedReducer=slice.reducer;export const PICKED_LIMIT=LIMIT
