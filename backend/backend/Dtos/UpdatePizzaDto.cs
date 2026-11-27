using System.ComponentModel.DataAnnotations;

namespace backend.Dtos;

// DTO для обновления. Отделён от CreatePizzaDto, чтобы контракты
// читались явно; поля совпадают, но семантика эндпоинтов разная.
// Id по-прежнему не принимаем в теле — он приходит в URL.
public record UpdatePizzaDto(
    [Required, StringLength(100)] string Name,
    [StringLength(500)] string Description,
    string ImageUrl,
    bool IsAvailable,
    [Range(1, int.MaxValue)] int CategoryId
);
