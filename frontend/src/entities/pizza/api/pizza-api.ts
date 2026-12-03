import { baseApi } from '@/shared/api'
import type { Pizza } from "@/entities/pizza"

const pizzaApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getPizzas: build.query<Pizza[], number | undefined>({
            query: (categoryId) =>
                categoryId === undefined ? '/pizzas' : `/pizzas?categoryId=${categoryId}`,
            providesTags: ['Pizzas'],
        }),
    })
})

export const { useGetPizzasQuery } = pizzaApi