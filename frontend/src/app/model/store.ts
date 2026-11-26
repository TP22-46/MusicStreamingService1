import { combineReducers, configureStore } from '@reduxjs/toolkit'

import { baseApi } from '@/shared/api/'

const rootReducer = combineReducers({
    [baseApi.reducerPath]: baseApi.reducer,
})

export const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware)
})

declare global {
    interface RootState extends ReturnType<typeof rootReducer> {}
    type AppDispatch = typeof store.dispatch
}