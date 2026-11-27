namespace backend.Models;

// Перечисления (enum) для заказа. В БД и в JSON они ходят СТРОКАМИ
// (см. HasConversion<string>() в AppDbContext и JsonStringEnumConverter в Program.cs):
// студенту в Swagger и в таблице SQLite видно "Cooking", а не загадочную цифру 1.

// Статус заказа — по нему фронт рисует шаги «Принят → Готовится → Курьер в пути → Доставлен».
public enum OrderStatus
{
    New,        // Принят
    Cooking,    // Готовится
    Delivering, // Курьер в пути
    Done        // Доставлен
}

// Способ получения заказа.
public enum DeliveryType
{
    Delivery, // Доставка курьером (тогда Address обязателен)
    Pickup    // Самовывоз (адрес не нужен)
}

// Способ оплаты.
public enum PaymentMethod
{
    Online, // Онлайн на сайте
    Card,   // Картой курьеру
    Cash    // Наличными
}
