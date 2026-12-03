// Типы данных сущности «Пользователь».
// Поля повторяют JSON-контракт бэкенда (camelCase) — см. SPEC-v3.md.

// Публичные данные пользователя (пароль бэкенд никогда не отдаёт).
export interface User {
  id: number
  name: string
  phone: string
}

// Тело POST /api/auth/register
export interface RegisterDto {
  name: string
  phone: string
  password: string
}

// Тело POST /api/auth/login
export interface LoginDto {
  phone: string
  password: string
}

// Ответ register/login: JWT-токен + данные пользователя.
// Токен сохраняем в localStorage (см. shared/lib/auth/auth-token).
export interface AuthResponse {
  token: string
  user: User
}