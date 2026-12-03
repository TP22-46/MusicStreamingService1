import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

import { skipToken } from '@reduxjs/toolkit/query'
import { useGetMeQuery, logout } from '@/entities/user'

import { baseApi } from '@/shared/api'

import { useAppDispatch, useAppSelector } from '@/shared/lib'

import './header.css'

export function Header() {
    const dispatch = useAppDispatch()
    const navigate = useNavigate()

    const [menuOpen, setMenuOpen] = useState(false)

    const token = useAppSelector((state) => state.auth.token)

    const { currentData: user } = useGetMeQuery(token ? undefined : skipToken)

    const handleLogout = () => {
        dispatch(logout())
        dispatch(baseApi.util.resetApiState())
        setMenuOpen(false)
        navigate('/')
    }

    const navLinks = (
        <>
            <NavLink to="/" onClick={() => setMenuOpen(false)}>
                Меню
            </NavLink>
            <NavLink to="/track" onClick={() => setMenuOpen(false)}>
                Отследить заказ
            </NavLink>
            <NavLink to="/my-orders" onClick={() => setMenuOpen(false)}>
                Мои заказы
            </NavLink>
        </>
    )

    return (
        <header className="app-header">
            <div className="app-header__inner">
                <Link to="/" className="app-header__logo">
                    🍕 Пиццерия
                </Link>

                {/* Десктопная навигация (на мобильном скрыта медиазапросом) */}
                <nav className="app-header__nav">{navLinks}</nav>

                <div className="app-header__auth">
                    {token && user ? (
                        <>
                            <span className="app-header__user">👤 {user.name}</span>
                            <button type="button" className="app-header__logout" onClick={handleLogout}>
                                Выйти
                            </button>
                        </>
                    ) : (
                        <Link to="/login" className="app-header__login">
                            Войти
                        </Link>
                    )}
                </div>

                {/* Кнопка бургер-меню — видна только на экранах ≤768px */}
                <button
                    type="button"
                    className="app-header__burger"
                    aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    {menuOpen ? '✕' : '☰'}
                </button>
            </div>

            {/* Выпадающая панель бургер-меню: те же пункты + вход/выход.
          Клик по любому пункту закрывает панель (см. onClick выше). */}
            {menuOpen && (
                <nav className="app-header__mobile-nav">
                    {navLinks}
                    {token && user ? (
                        <button type="button" className="app-header__logout" onClick={handleLogout}>
                            Выйти ({user.name})
                        </button>
                    ) : (
                        <Link to="/login" onClick={() => setMenuOpen(false)}>
                            Войти
                        </Link>
                    )}
                </nav>
            )}
        </header>
    )
}