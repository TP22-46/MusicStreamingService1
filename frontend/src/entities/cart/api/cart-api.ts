import { baseApi } from "@/shared/api"

import type { Cart, CartItem } from '@/entities/cart'


const cartApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        // GET
        getCart: build.query<Cart, void>({
            query: () => '/cart',
            providesTags: ['Cart']
        }),

        // POST
        addToCart: build.mutation<CartItem, { pizzaVariantId: number }>({
            query: (body) => ({ url: '/cart', method: 'POST', body }),
            invalidatesTags: ['Cart']
        }),

        // PUT
        setCartItemQuantity: build.mutation<void, { id: number; quantity: number }>({
            query: ({ id, quantity }) => ({
                url: `/cart/${id}`,
                method: 'PUT',
                body: { quantity }
            }),
            invalidatesTags: ['Cart']
        }),

        // DELETE
        removeFromCart: build.mutation<void, number>({
            query: (id) => ({ url: `/cart/${id}`, method: 'DELETE' }),
            invalidatesTags: ['Cart']
        })
    })
})

export const {
    useGetCartQuery,
    useAddToCartMutation,
    useSetCartItemQuantityMutation,
    useRemoveFromCartMutation
} = cartApi