import { baseApi } from "@/shared/api"
import type { AuthResponse, LoginDto, RegisterDto, User } from "@/entities/user"

const userApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        register: build.mutation<AuthResponse, RegisterDto>({
            query: (body) => ({ url: '/auth/register', method: 'POST', body }),
            invalidatesTags: ['User']
        }),
        login: build.mutation<AuthResponse, LoginDto>({
            query: (body) => ({ url: '/auth/login', method: 'POST', body }),
            invalidatesTags: ['User'],
        }),
        getMe: build.query<User, void>({
            query: () => '/auth/me',
            providesTags: ['User'],
        }),
    })
})

export const { useRegisterMutation, useLoginMutation, useGetMeQuery } = userApi