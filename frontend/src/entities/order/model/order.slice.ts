import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface OrderState {
    lastOrderNumber: number | null
}

const initialState: OrderState = {
    lastOrderNumber: null
}

const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {
        setLastOrderNumber(state, action: PayloadAction<number>) {
            state.lastOrderNumber = action.payload
        }
    }
})

export const { setLastOrderNumber } = orderSlice.actions
export const orderReducer = orderSlice.reducer