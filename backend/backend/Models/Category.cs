using System.ComponentModel.DataAnnotations;

namespace backend.Models;

// Категория пицц («Классические», «Мясные», ...). Вынесена в отдельную таблицу,
// а не строкой в Pizza, чтобы список категорий для фильтра-чипов на фронте
// приходил из GET /api/categories и не дублировался в каждой пицце.
public class Category
{
    public int Id { get; set; }

    [Required, StringLength(100)]
    public string Name { get; set; } = "";

    // Навигационное свойство: все пиццы этой категории.
    public List<Pizza> Pizzas { get; set; } = new();
}
