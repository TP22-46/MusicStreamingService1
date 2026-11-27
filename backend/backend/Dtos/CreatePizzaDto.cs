using System.ComponentModel.DataAnnotations;

namespace backend.Dtos;

// DTO для создания пиццы. Id здесь нет намеренно:
// его генерирует база данных, а не клиент — так безопаснее и проще.
// Цены тоже нет: цена теперь у вариантов (PizzaVariant), а они добавляются
// отдельно/через сид — эндпоинт оставлен для демонстрации CRUD в Swagger.
public record CreatePizzaDto(
    [Required, StringLength(100)] string Name,
    [StringLength(500)] string Description,
    string ImageUrl,
    bool IsAvailable,
    [Range(1, int.MaxValue)] int CategoryId
);
