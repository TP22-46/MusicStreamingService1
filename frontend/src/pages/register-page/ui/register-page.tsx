import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { useRegisterMutation, setCredentials } from '@/entities/user'

import { baseApi } from '@/shared/api'

import { getErrorMessage, formatPhone, isPhoneComplete, useAppDispatch } from '@/shared/lib'

import { Button, TextInput } from '@/shared/ui'

import './register-page.css'


export function RegisterPage() {
    const dispatch = useAppDispatch()
    const navigate = useNavigate()
    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [password, setPassword] = useState('')
    const [register, { isLoading, error }] = useRegisterMutation()

    const handleSubmit = async (event: FormEvent) => {
        event.preventDefault()
        try {
            const { token } = await register({ name, phone, password }).unwrap()
            dispatch(baseApi.util.resetApiState())
            dispatch(setCredentials(token))
            navigate('/')
        } catch {
        }
    }

    return (
        <div className="register-page">
            <h1 className="register-page__title">Регистрация</h1>

            <form className="register-page__form" onSubmit={handleSubmit}>
                <TextInput
                    label="Имя"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Как к вам обращаться?"
                    autoComplete="name"
                    required
                />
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
                    <p className="register-page__error">Введите номер полностью</p>
                )}
                <TextInput
                    label="Пароль"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    // minLength — встроенная HTML5-валидация: форма не отправится,
                    // пока пароль короче 6 символов
                    minLength={6}
                    title="Пароль — минимум 6 символов"
                    autoComplete="new-password"
                    required
                />

                {/* 409 с бэкенда = телефон уже зарегистрирован */}
                {error && (
                    <p className="register-page__error">
                        {typeof error === 'object' && 'status' in error && error.status === 409
                            ? 'Этот телефон уже зарегистрирован. Попробуйте войти.'
                            : getErrorMessage(error)}
                    </p>
                )}

                <Button type="submit" disabled={isLoading || !isPhoneComplete(phone)}>
                    {isLoading ? 'Регистрируем…' : 'Зарегистрироваться'}
                </Button>
            </form>

            <p className="register-page__hint">
                Уже есть аккаунт? <Link to="/login">Войти</Link>
            </p>
        </div>
    )
}