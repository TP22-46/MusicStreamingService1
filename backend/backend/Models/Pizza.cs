using System.ComponentModel.DataAnnotations;

namespace backend.Models;

// Пицца в каталоге. DataAnnotations используем прямо на модели:
// EF Core возьмёт их для схемы БД, а [ApiController] — для автоматической
// валидации (ошибки уйдут клиенту как 400).
public class Pizza
{
    public int Id { get; set; }

    // Required — имя обязательно; StringLength ограничивает и валидацию, и колонку в БД.
    [Required, StringLength(100)]
    public string Name { get; set; } = "";

    [StringLength(500)]
    public string Description { get; set; } = "";

    // Может быть пустым — тогда фронт покажет emoji-заглушку.
    public string ImageUrl { get; set; } = "";

    // По умолчанию пицца доступна к заказу.
    public bool IsAvailable { get; set; } = true;

    // Поля Price здесь больше НЕТ: цена зависит от размера,
    // поэтому она живёт в PizzaVariant (см. Variants ниже).

    // Категория («Классические», «Острые», ...) — по ней фронт фильтрует меню.
    public int CategoryId { get; set; }
    public Category Category { get; set; } = null!;

    // Размеры и цены: обычно 25/30/35 см.
    public List<PizzaVariant> Variants { get; set; } = new();
}
