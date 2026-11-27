using backend.Data;
using backend.Dtos;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

// GET /api/categories — список категорий для фильтра-чипов на витрине.
// Отдельный контроллер, потому что категории — самостоятельный ресурс
// (у них может появиться свой CRUD, а фронту нужен только список).
[ApiController]
[Route("api/categories")]
public class CategoriesController : ControllerBase
{
    private readonly AppDbContext _db;

    public CategoriesController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<ActionResult<List<CategoryDto>>> GetAll()
    {
        // Проекция прямо в SQL (Select в запросе, а не после материализации):
        // тянем из базы только id и name, без лишних колонок.
        return await _db.Categories
            .OrderBy(c => c.Id)
            .Select(c => new CategoryDto(c.Id, c.Name))
            .ToListAsync();
    }
}
