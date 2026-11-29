import { combineReducers, configureStore } from '@reduxjs/toolkit'
import { pickedReducer } from '../../entities/picked/model/picked.slice'
import { baseApi } from '../../shared/api/base-api'

const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
  picked: pickedReducer,
})

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(baseApi.middleware),
})

declare global {
  type RootState = ReturnType<typeof store.getState>
  type AppDispatch = typeof store.dispatch
}
