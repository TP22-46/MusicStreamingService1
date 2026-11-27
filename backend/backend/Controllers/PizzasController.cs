using backend.Data;
using backend.Dtos;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

// Контракт /api/pizzas — сакральный: фронтенд пишется строго по нему.
// [ApiController] даёт автоматический 400 при ошибках валидации DTO —
// не пишем проверки ModelState руками.
[ApiController]
[Route("api/pizzas")]
public class PizzasController : ControllerBase
{
    private readonly AppDbContext _db;

    public PizzasController(AppDbContext db)
    {
        _db = db;
    }

    // GET /api/pizzas?categoryId={id?} — меню для витрины.
    // categoryId необязателен: без него отдаём все пиццы («Все» на фронте),
    // с ним — только одну категорию (фильтр-чипы).
    [HttpGet]
    public async Task<ActionResult<List<PizzaDto>>> GetAll([FromQuery] int? categoryId)
    {
        // Include нужны, чтобы взять категорию и варианты одним SQL-запросом
        // (JOIN) вместо N запросов на каждую пиццу.
        var query = _db.Pizzas
            .Include(p => p.Category)
            .Include(p => p.Variants)
            .AsQueryable();

        if (categoryId is not null)
        {
            query = query.Where(p => p.CategoryId == categoryId);
        }

        var pizzas = await query.OrderBy(p => p.Id).ToListAsync();
        return pizzas.Select(ToDto).ToList();
    }

    // GET /api/pizzas/5 — одна пицца или 404, если такого Id нет.
    [HttpGet("{id}")]
    public async Task<ActionResult<PizzaDto>> GetById(int id)
    {
        var pizza = await _db.Pizzas
            .Include(p => p.Category)
            .Include(p => p.Variants)
            .FirstOrDefaultAsync(p => p.Id == id);
        if (pizza is null)
        {
            return NotFound();
        }
        return ToDto(pizza);
    }

    // POST /api/pizzas — создаём пиццу из DTO (для демонстрации CRUD в Swagger).
    // CreatedAtAction возвращает 201 с Location-заголовком — так принято в REST.
    [HttpPost]
    public async Task<ActionResult<PizzaDto>> Create(CreatePizzaDto dto)
    {
        // Проверяем, что категория существует, иначе получим «висячий» внешний ключ.
        var category = await _db.Categories.FindAsync(dto.CategoryId);
        if (category is null)
        {
            return BadRequest(new { message = $"Категории с id={dto.CategoryId} не существует." });
        }

        var pizza = new Pizza
        {
            Name = dto.Name,
            Description = dto.Description,
            ImageUrl = dto.ImageUrl,
            IsAvailable = dto.IsAvailable,
            CategoryId = dto.CategoryId
        };

        _db.Pizzas.Add(pizza);
        await _db.SaveChangesAsync();

        pizza.Category = category;
        return CreatedAtAction(nameof(GetById), new { id = pizza.Id }, ToDto(pizza));
    }

    // PUT /api/pizzas/5 — полная замена полей существующей пиццы.
    // 204 No Content: обновлять нечего возвращать, фронт сам перезагрузит список.
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, UpdatePizzaDto dto)
    {
        var pizza = await _db.Pizzas.FindAsync(id);
        if (pizza is null)
        {
            return NotFound();
        }

        if (!await _db.Categories.AnyAsync(c => c.Id == dto.CategoryId))
        {
            return BadRequest(new { message = $"Категории с id={dto.CategoryId} не существует." });
        }

        pizza.Name = dto.Name;
        pizza.Description = dto.Description;
        pizza.ImageUrl = dto.ImageUrl;
        pizza.IsAvailable = dto.IsAvailable;
        pizza.CategoryId = dto.CategoryId;

        await _db.SaveChangesAsync();
        return NoContent();
    }

    // DELETE /api/pizzas/5 — удаление. Тоже 204: тело ответа пустое.
    // Оставлен для Swagger: на витрине фронта кнопки удаления больше нет.
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var pizza = await _db.Pizzas.FindAsync(id);
        if (pizza is null)
        {
            return NotFound();
        }

        _db.Pizzas.Remove(pizza);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    // Перевод Pizza (+ категория и варианты) в плоский DTO для фронта.
    private static PizzaDto ToDto(Pizza p) => new(
        p.Id,
        p.Name,
        p.Description,
        p.ImageUrl,
        p.IsAvailable,
        p.CategoryId,
        p.Category.Name,
        // Сортируем варианты по размеру: сегмент-контрол на фронте
        // всегда рисует 25 → 30 → 35 см слева направо.
        p.Variants
            .OrderBy(v => v.SizeCm)
            .Select(v => new PizzaVariantDto(v.Id, v.SizeCm, v.Price))
            .ToList());
}
