import { baseApi } from "@/shared/api"
import type { Category } from '../model/category.types';

const categoryApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getCategories: build.query<Category[], void>({
            query: () => '/categories',
            providesTags: ['Categories']
        })
    })
})

export const { useGetCategoriesQuery } = categoryApi