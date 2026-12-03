import { useState, type FormEvent } from "react"
import { skipToken } from "@reduxjs/toolkit/query"
import { useCheckoutMutation } from "@/entities/order"
import type { DeliveryType, Order, PaymentMethod } from "@/entities/order"
import { useGetMeQuery } from "@/entities/user"
import { useAppSelector } from '@/shared/lib'
import { getErrorMessage, formatPhone, isPhoneComplete } from "@/shared/lib"

import { Button } from "@/shared/ui"
import { Modal } from "@/shared/ui"
import { TextInput } from "@/shared/ui"

import './checkout-modal.css'

interface CheckoutModalProps {
    onOrdered: (order: Order) => void
    onClose: () => void
}

export function CheckoutModal({ onOrdered, onClose }: CheckoutModalProps) {
    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [deliveryType, setDeliveryType] = useState<DeliveryType>('Delivery')
    const [address, setAddress] = useState('')
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Online')
    const [comment, setComment] = useState('')

    const token = useAppSelector((state) => state.auth.token)
    const { currentData: me } = useGetMeQuery(token ? undefined : skipToken)

    const [prefilledFor, setPrefilledFor] = useState<number | null>(null)
    if (me && prefilledFor !== me.id) {
        setPrefilledFor(me.id)
        setName((current) => current || me.name)
        setPhone((current) => current || me.phone)
    }

    const [checkout, { isLoading, error }] = useCheckoutMutation()

    const handleSubmit = async (event: FormEvent) => {
        event.preventDefault()
        try {
            const order = await checkout({
                name,
                phone,
                deliveryType,
                address: deliveryType === 'Delivery' ? address : undefined,
                paymentMethod,
                comment: comment.trim() === '' ? undefined : comment,
            }).unwrap()
            onOrdered(order)
        }
        catch {

        }
    }

    return (
        <Modal title="Оформление заказа" onClose={onClose}>
            <form className="checkout-form" onSubmit={handleSubmit}>
                <TextInput
                    label="Имя"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Как к вам обращаться?"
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
                    // Отформатированная маска (18 символов: цифры, пробелы, скобки,
                    // + и −) проходит бэкенд-regex ^[\d\s()+-]{10,18}$ впритык
                    pattern="[\d\s()+-]{10,18}"
                    title="Введите телефон полностью: +7 (999) 123-45-67"
                    required
                />
                {/* Неполный номер — подсказываем и блокируем отправку заказа */}
                {phone !== '' && !isPhoneComplete(phone) && (
                    <p className="checkout-form__error">Введите номер полностью</p>
                )}
                {/* Радио-группа способа получения. Связка name="deliveryType"
            объединяет радиокнопки: выбрать можно только одну. */}
                <fieldset className="checkout-form__group">
                    <legend className="checkout-form__legend">Способ получения</legend>
                    <label className="checkout-form__radio">
                        <input
                            type="radio"
                            name="deliveryType"
                            checked={deliveryType === 'Delivery'}
                            onChange={() => setDeliveryType('Delivery')}
                        />
                        🛵 Доставка
                    </label>
                    <label className="checkout-form__radio">
                        <input
                            type="radio"
                            name="deliveryType"
                            checked={deliveryType === 'Pickup'}
                            onChange={() => setDeliveryType('Pickup')}
                        />
                        🏃 Самовывоз
                    </label>
                </fieldset>

                {/* Адрес нужен только при доставке — при самовывозе поле скрыто,
            поэтому required не помешает отправить форму */}
                {deliveryType === 'Delivery' && (
                    <TextInput
                        label="Адрес доставки"
                        value={address}
                        onChange={(event) => setAddress(event.target.value)}
                        placeholder="Улица, дом, квартира"
                        required
                    />
                )}

                <fieldset className="checkout-form__group">
                    <legend className="checkout-form__legend">Способ оплаты</legend>
                    <label className="checkout-form__radio">
                        <input
                            type="radio"
                            name="paymentMethod"
                            checked={paymentMethod === 'Online'}
                            onChange={() => setPaymentMethod('Online')}
                        />
                        💳 Онлайн на сайте
                    </label>
                    <label className="checkout-form__radio">
                        <input
                            type="radio"
                            name="paymentMethod"
                            checked={paymentMethod === 'Card'}
                            onChange={() => setPaymentMethod('Card')}
                        />
                        💳 Картой курьеру
                    </label>
                    <label className="checkout-form__radio">
                        <input
                            type="radio"
                            name="paymentMethod"
                            checked={paymentMethod === 'Cash'}
                            onChange={() => setPaymentMethod('Cash')}
                        />
                        💵 Наличными
                    </label>
                </fieldset>

                <label className="checkout-form__comment">
                    <span className="checkout-form__legend">Комментарий (необязательно)</span>
                    <textarea
                        className="checkout-form__textarea"
                        value={comment}
                        onChange={(event) => setComment(event.target.value)}
                        placeholder="Например: позвонить за 10 минут"
                        rows={2}
                    />
                </label>

                {error && <p className="checkout-form__error">{getErrorMessage(error)}</p>}
                <div className="checkout-form__actions">
                    <Button type="submit" disabled={isLoading || !isPhoneComplete(phone)}>
                        {isLoading ? 'Оформляем…' : 'Подтвердить заказ'}
                    </Button>
                    <Button type="button" variant="ghost" onClick={onClose}>
                        Отмена
                    </Button>
                </div>
            </form>
        </Modal>
    )
}
