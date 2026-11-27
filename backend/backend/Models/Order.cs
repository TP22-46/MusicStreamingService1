namespace backend.Models;

// Оформленный заказ. Хранится отдельно от корзины: после checkout
// корзина очищается, а заказ остаётся в БД как история.
public class Order
{
    public int Id { get; set; }

    // Фиксируем момент оформления в UTC, чтобы не зависеть от часового пояса сервера.
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // Статус заказа (в БД — строкой, см. AppDbContext): фронт по нему
    // рисует трекинг «Принят → Готовится → Курьер в пути → Доставлен».
    public OrderStatus Status { get; set; } = OrderStatus.New;

    // Контактные данные клиента копируем в заказ (а не ссылаемся на User):
    // гость может заказать вообще без аккаунта, а зарегистрированный
    // пользователь может указать другой телефон/имя для конкретного заказа.
    public string Name { get; set; } = "";
    public string Phone { get; set; } = "";

    // Доставка или самовывоз (в БД строкой).
    public DeliveryType DeliveryType { get; set; }

    // Адрес обязателен только при доставке, поэтому колонка nullable (string?).
    public string? Address { get; set; }

    // Способ оплаты (в БД строкой).
    public PaymentMethod PaymentMethod { get; set; }

    // Комментарий курьеру/кухне — необязательный.
    public string? Comment { get; set; }

    // Итоговая сумма на момент заказа (сумма цен снимков OrderItem).
    public decimal TotalPrice { get; set; }

    // Ссылка на пользователя — NULLABLE: гость заказывает без аккаунта.
    // Заполняется, только если при checkout прислан валидный JWT-токен;
    // по этому полю GET /api/orders/my находит заказы пользователя.
    public int? UserId { get; set; }
    public User? User { get; set; }

    public List<OrderItem> Items { get; set; } = new();
}
