import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import { getAuthToken, removeAuthToken, setAuthToken } from "@/shared/lib"

interface AuthState {
    token: string | null
}

const initialState: AuthState = {
    token: getAuthToken()
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setCredentials(state, action: PayloadAction<string>) {
            state.token = action.payload
            setAuthToken(action.payload)
        },
        logout(state) {
            state.token = null
            removeAuthToken()
        },
    }
})

export const { setCredentials, logout } = authSlice.actions
export const authReducer = authSlice.reducer