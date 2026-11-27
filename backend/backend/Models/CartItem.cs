using System.ComponentModel.DataAnnotations;

namespace backend.Models;

// Позиция корзины. Корзина одна на всех (без привязки к пользователю —
// это учебный шаблон), поэтому никакого UserId тут нет:
// таблица CartItems и есть вся корзина.
public class CartItem
{
    public int Id { get; set; }

    // Внешний ключ на ВАРИАНТ пиццы (размер), а не на саму пиццу:
    // в корзину кладут «Пепперони 30 см», а не абстрактную «Пепперони» —
    // у варианта своя цена, и именно её платит клиент.
    public int PizzaVariantId { get; set; }
    public PizzaVariant PizzaVariant { get; set; } = null!;

    // Range(1, 99) — количество не бывает нулевым: «ноль пицц» — это удаление позиции.
    [Range(1, 99)]
    public int Quantity { get; set; } = 1;
}
