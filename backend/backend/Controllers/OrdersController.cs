using backend.Data;
using backend.Dtos;
using backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

// Заказы: публичный трекинг по номеру, смена статуса и «мои заказы».
[ApiController]
[Route("api/orders")]
public class OrdersController : ControllerBase
{
    private readonly AppDbContext _db;

    public OrdersController(AppDbContext db)
    {
        _db = db;
    }

    // GET /api/orders/5 — публичный трекинг заказа по номеру.
    // Намеренно БЕЗ [Authorize]: гость, оформивший заказ, должен уметь
    // отследить его по номеру из модалки успеха — аккаунта у него нет.
    [HttpGet("{id}")]
    public async Task<ActionResult<OrderDto>> GetById(int id)
    {
        var order = await _db.Orders
            .Include(o => o.Items)
            .FirstOrDefaultAsync(o => o.Id == id);
        if (order is null)
        {
            return NotFound();
        }
        return OrderMapper.ToDto(order);
    }

    // PUT /api/orders/5/status — сменить статус (тело: { "status": "Cooking" }).
    // ВНИМАНИЕ: в проде этот эндпоинт должен быть доступен только сотрудникам
    // (роли/админка). В учебном проекте оставляем открытым, чтобы студенты
    // могли «подвинуть» заказ по шагам трекинга прямо из Swagger.
    [HttpPut("{id}/status")]
    public async Task<IActionResult> UpdateStatus(int id, UpdateOrderStatusDto dto)
    {
        var order = await _db.Orders.FindAsync(id);
        if (order is null)
        {
            return NotFound();
        }

        order.Status = dto.Status;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    // GET /api/orders/my — заказы текущего пользователя, новые сверху.
    // [Authorize] отклонит запрос без валидного токена с 401 автоматически —
    // руками проверять токен не нужно.
    [Authorize]
    [HttpGet("my")]
    public async Task<ActionResult<List<OrderDto>>> GetMy()
    {
        // [Authorize] гарантирует валидный токен, так что Id пользователя есть.
        var userId = JwtService.GetUserId(User)!.Value;

        var orders = await _db.Orders
            .Include(o => o.Items)
            .Where(o => o.UserId == userId)
            .OrderByDescending(o => o.CreatedAt) // новые сверху
            .ToListAsync();

        return orders.Select(OrderMapper.ToDto).ToList();
    }
}
