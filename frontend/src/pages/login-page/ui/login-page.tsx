import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { useLoginMutation, setCredentials } from '@/entities/user'

import { baseApi } from '@/shared/api'

import { getErrorMessage, formatPhone, isPhoneComplete, useAppDispatch } from '@/shared/lib'

import { Button, TextInput } from '@/shared/ui'

import './login-page.css'


export function LoginPage() {
    const dispatch = useAppDispatch()
    const navigate = useNavigate()
    const [phone, setPhone] = useState('')
    const [password, setPassword] = useState('')
    const [login, { isLoading, error }] = useLoginMutation()

    const handleSubmit = async (event: FormEvent) => {
        event.preventDefault()
        try {
            const { token } = await login({ phone, password }).unwrap()
            dispatch(baseApi.util.resetApiState())
            dispatch(setCredentials(token))
            navigate('/')
        } catch {
        }
    }

    return (
    <div className="login-page">
      <h1 className="login-page__title">Вход</h1>

      <form className="login-page__form" onSubmit={handleSubmit}>
        <TextInput
          label="Телефон"
          type="tel"
          value={phone}
          // Маска форматирует номер по мере ввода: 8999… → «+7 (999) …»
          onChange={(event) => setPhone(formatPhone(event.target.value))}
          placeholder="+7 (___) ___-__-__"
          inputMode="tel"
          autoComplete="tel"
          required
        />
        {/* Неполный номер — подсказываем и блокируем отправку формы */}
        {phone !== '' && !isPhoneComplete(phone) && (
          <p className="login-page__error">Введите номер полностью</p>
        )}
        <TextInput
          label="Пароль"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
          required
        />

        {/* 401 с бэкенда = неверный телефон или пароль — говорим об этом
            понятным текстом, а не «Ошибка сервера: 401» */}
        {error && (
          <p className="login-page__error">
            {typeof error === 'object' && 'status' in error && error.status === 401
              ? 'Неверный телефон или пароль'
              : getErrorMessage(error)}
          </p>
        )}

        <Button type="submit" disabled={isLoading || !isPhoneComplete(phone)}>
          {isLoading ? 'Входим…' : 'Войти'}
        </Button>
      </form>

      <p className="login-page__hint">
        Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
      </p>
    </div>
  )
}