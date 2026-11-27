using System.ComponentModel.DataAnnotations;
using backend.Models;

namespace backend.Dtos;

// Тело запроса POST /api/cart/checkout — данные для оформления заказа.
// Enum'ы (DeliveryType, PaymentMethod) приезжают строками ("Delivery", "Cash") —
// это настраивает JsonStringEnumConverter в Program.cs.
public record CheckoutDto(
    [Required, StringLength(100)] string Name,

    // Простой regex телефона: цифры, пробелы, скобки, + и -, всего 10–18 символов.
    // Не пытаемся проверить «настоящий» номер — для учебного проекта достаточно,
    // что строка похожа на телефон.
    [Required, RegularExpression(@"^[\d\s()+-]{10,18}$")] string Phone,

    DeliveryType DeliveryType,

    // Адрес необязателен АТРИБУТОМ: он обязателен только при доставке.
    // Эту проверку делаем руками в контроллере (400 с понятным message) —
    // студентам так читается легче, чем кастомный ValidationAttribute.
    string? Address,

    PaymentMethod PaymentMethod,

    string? Comment
);

// Позиция оформленного заказа (снимок: название, размер и цена на момент покупки).
public record OrderItemDto(
    string PizzaName,
    int SizeCm,
    decimal Price,
    int Quantity
);

// Оформленный заказ — ответ на POST /api/cart/checkout,
// GET /api/orders/{id} и элемент списка GET /api/orders/my.
public record OrderDto(
    int Id,
    DateTime CreatedAt,
    OrderStatus Status,
    string Name,
    string Phone,
    DeliveryType DeliveryType,
    string? Address,
    PaymentMethod PaymentMethod,
    string? Comment,
    decimal TotalPrice,
    List<OrderItemDto> Items
);

// Тело запроса PUT /api/orders/{id}/status — новый статус строкой ("Cooking").
public record UpdateOrderStatusDto(
    [Required] OrderStatus Status
);
