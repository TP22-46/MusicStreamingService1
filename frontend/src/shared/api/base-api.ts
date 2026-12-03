import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { getAuthToken } from '@/shared/lib'

export const baseApi = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({
        baseUrl: '/api',
        prepareHeaders: (headers) => {
            const token = getAuthToken()
            if (token) {
                headers.set('Authorization', `Bearer ${token}`)
            }
            return headers
        } 
    }),
    tagTypes: ['Pizzas', 'Cart', 'Orders', 'Categories', 'User'],
    endpoints: () => ({})
})