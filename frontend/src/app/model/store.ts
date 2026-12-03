import { combineReducers, configureStore } from '@reduxjs/toolkit'

import { baseApi } from '@/shared/api'

import { orderReducer } from '@/entities/order'
import { authReducer } from '@/entities/user'


const rootReducer = combineReducers({
    [baseApi.reducerPath]: baseApi.reducer,
    order: orderReducer,
    auth: authReducer
})

export const store = configureStore({
    reducer: rootReducer,
    // middleware baseApi обязателен: именно он выполняет запросы,
    // кэширует ответы и перезагружает данные по инвалидации тегов
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware)
})

declare global {
    // Тип всего состояния приложения — вычисляется из rootReducer,
    // поэтому при добавлении новых слайсов обновится сам
    interface RootState extends ReturnType<typeof rootReducer>  {}
    // Тип dispatch с учётом middleware (thunk для async-запросов RTK Query)
    type AppDispatch = typeof store.dispatch
}