namespace backend.Dtos;

// Вариант пиццы в ответе GET /api/pizzas: фронт по нему рисует
// сегмент-контрол 25/30/35 см и цену выбранного размера.
public record PizzaVariantDto(
    int Id,
    int SizeCm,
    decimal Price
);

// Пицца для витрины. CategoryName дублируем плоско, чтобы фронту
// не собирать название категории из отдельного запроса.
public record PizzaDto(
    int Id,
    string Name,
    string Description,
    string ImageUrl,
    bool IsAvailable,
    int CategoryId,
    string CategoryName,
    List<PizzaVariantDto> Variants
);

// Категория для фильтра-чипов на фронте.
public record CategoryDto(
    int Id,
    string Name
);
