using backend.Models;

namespace backend.Dtos;

// Перевод Order (+ позиции) в OrderDto. Вынесен в отдельный статический класс,
// потому что маппинг нужен сразу в двух контроллерах (CartController.Checkout
// и OrdersController), а дублировать его — рассадник расхождений.
public static class OrderMapper
{
    // EF Core не умеет переводить вызовы методов в SQL, поэтому вызывать
    // только над уже материализованными сущностями (после ToListAsync/Include).
    public static OrderDto ToDto(Order order) => new(
        order.Id,
        order.CreatedAt,
        order.Status,
        order.Name,
        order.Phone,
        order.DeliveryType,
        order.Address,
        order.PaymentMethod,
        order.Comment,
        order.TotalPrice,
        order.Items
            .Select(i => new OrderItemDto(i.PizzaName, i.SizeCm, i.Price, i.Quantity))
            .ToList());
}
