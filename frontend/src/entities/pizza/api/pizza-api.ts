import { baseApi } from "@/shared/api";
import type { Pizza } from "@/entities/pizza/model/pizza.types";

export const pizzaApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getPizzas: build.query<Pizza[], void>({
      query: () => '/pizzas',
      providesTags: ['Pizza'],
    }),
  }),
});

export const { useGetPizzasQuery } = pizzaApi;
