using System.ComponentModel.DataAnnotations;

namespace backend.Models;

// Вариант пиццы — конкретный размер со своей ценой (25/30/35 см).
// Цена переехала сюда из Pizza, потому что цена зависит от размера:
// одна и та же «Пепперони» в 25 см и 35 см стоит по-разному.
// В корзину и заказ теперь попадает именно вариант, а не пицца «вообще».
public class PizzaVariant
{
    public int Id { get; set; }

    // Внешний ключ на пиццу + навигационное свойство.
    public int PizzaId { get; set; }
    public Pizza Pizza { get; set; } = null!;

    // Диаметр в сантиметрах: 25, 30 или 35.
    [Range(1, 100)]
    public int SizeCm { get; set; }

    // Цена этого размера.
    [Range(0.01, 100000)]
    public decimal Price { get; set; }
}
