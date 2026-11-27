using System.ComponentModel.DataAnnotations;

namespace backend.Dtos;

// Тело запроса POST /api/cart — клиент присылает Id ВАРИАНТА пиццы
// (конкретного размера), потому что цена и позиция в корзине привязаны к размеру.
public record AddToCartDto(
    [Range(1, int.MaxValue)] int PizzaVariantId
);

// Тело запроса PUT /api/cart/{id} — новое количество.
// Range(1, 99) повторяет правило модели: 0 штук — это DELETE, а не PUT.
public record UpdateCartItemQuantityDto(
    [Range(1, 99)] int Quantity
);

// Позиция корзины для фронта: плоская форма, чтобы фронту не лазить
// во вложенные объекты PizzaVariant.Pizza. SizeCm нужен для подписи
// «Пепперони, 30 см».
public record CartItemDto(
    int Id,
    int PizzaVariantId,
    string PizzaName,
    int SizeCm,
    decimal Price,
    string ImageUrl,
    int Quantity
);

// Вся корзина целиком: список позиций + посчитанный на сервере итог.
// totalPrice считаем на бэке, а не на фронте — серверу видны актуальные цены.
public record CartDto(
    List<CartItemDto> Items,
    decimal TotalPrice
);
