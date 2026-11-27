using backend.Data;
using backend.Dtos;
using backend.Models;
using backend.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

// Контракт /api/cart — сакральный: фронтенд пишется строго по нему.
// Корзина живёт на бэке (в БД), а не в localStorage — в этом смысл урока:
// состояние переживает перезагрузку страницы и одинаково на всех устройствах.
[ApiController]
[Route("api/cart")]
public class CartController : ControllerBase
{
    private readonly AppDbContext _db;

    public CartController(AppDbContext db)
    {
        _db = db;
    }

    // GET /api/cart — вся корзина: позиции + итоговая сумма.
    [HttpGet]
    public async Task<ActionResult<CartDto>> GetCart()
    {
        // Include(PizzaVariant).ThenInclude(Pizza): название и картинка лежат
        // в Pizza, а цена и размер — в PizzaVariant; подтягиваем всё одним
        // SQL-запросом (JOIN) вместо N запросов к таблицам.
        // Сначала материализуем сущности (так работает Include), потом мапим
        // в DTO уже в памяти — метод ToDto EF Core в SQL перевести не может.
        var items = await _db.CartItems
            .Include(c => c.PizzaVariant)
                .ThenInclude(v => v.Pizza)
            .OrderBy(c => c.Id) // стабильный порядок: новые позиции — в конец списка
            .ToListAsync();

        var dtos = items.Select(ToDto).ToList();
        return new CartDto(dtos, dtos.Sum(i => i.Price * i.Quantity));
    }

    // POST /api/cart — добавить вариант пиццы в корзину.
    // Если такой вариант уже есть в корзине, не создаём дубликат строки,
    // а увеличиваем количество — так привычнее пользователю (200, не 201:
    // ресурс не создан, а изменён). Новая позиция — 201.
    [HttpPost]
    public async Task<ActionResult<CartItemDto>> AddToCart(AddToCartDto dto)
    {
        // Ищем уже существующую позицию с этим вариантом.
        var existing = await _db.CartItems
            .Include(c => c.PizzaVariant)
                .ThenInclude(v => v.Pizza)
            .FirstOrDefaultAsync(c => c.PizzaVariantId == dto.PizzaVariantId);

        if (existing is not null)
        {
            // Math.Min, чтобы не выйти за предел Range(1, 99) модели CartItem.
            existing.Quantity = Math.Min(existing.Quantity + 1, 99);
            await _db.SaveChangesAsync();
            return Ok(ToDto(existing));
        }

        // Проверяем, что такой вариант вообще есть, иначе 404.
        var variant = await _db.PizzaVariants
            .Include(v => v.Pizza)
            .FirstOrDefaultAsync(v => v.Id == dto.PizzaVariantId);
        if (variant is null)
        {
            return NotFound();
        }

        var item = new CartItem { PizzaVariantId = variant.Id, Quantity = 1 };
        _db.CartItems.Add(item);
        await _db.SaveChangesAsync();

        item.PizzaVariant = variant;
        // CreatedAtAction на GET /api/cart: отдельного «получить одну позицию» в контракте нет,
        // поэтому Location ведёт на всю корзину — туда фронт и пойдёт за свежими данными.
        return CreatedAtAction(nameof(GetCart), ToDto(item));
    }

    // PUT /api/cart/{id} — задать точное количество (1..99, валидация в DTO).
    // 204: тело не возвращаем, фронт сам перезагрузит корзину.
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateQuantity(int id, UpdateCartItemQuantityDto dto)
    {
        var item = await _db.CartItems.FindAsync(id);
        if (item is null)
        {
            return NotFound();
        }

        item.Quantity = dto.Quantity;
        await _db.SaveChangesAsync();
        return NoContent();
    }

    // DELETE /api/cart/{id} — убрать позицию из корзины. Тоже 204/404.
    [HttpDelete("{id}")]
    public async Task<IActionResult> RemoveFromCart(int id)
    {
        var item = await _db.CartItems.FindAsync(id);
        if (item is null)
        {
            return NotFound();
        }

        _db.CartItems.Remove(item);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    // POST /api/cart/checkout — оформить заказ.
    // Подресурс "checkout" вместо отдельного POST /api/orders, чтобы контракт
    // остался простым: заказы только рождаются из корзины.
    // Эндпоинт ОТКРЫТЫЙ (без [Authorize]): гость тоже может заказать!
    // Но если прислан валидный Bearer-токен, привяжем заказ к пользователю —
    // тогда он увидит его в GET /api/orders/my. Это важный учебный момент:
    // middleware аутентификации заполняет HttpContext.User для ЛЮБОГО запроса
    // с валидным токеном, а [Authorize] лишь ЗАПРЕЩАЕТ анонимов там, где стоит.
    [HttpPost("checkout")]
    public async Task<ActionResult<OrderDto>> Checkout(CheckoutDto dto)
    {
        // Адрес обязателен при доставке. Проверяем руками, а не атрибутом:
        // условная валидация («обязателен, ЕСЛИ...») атрибутами выражается плохо,
        // а такой if студентам читается легче.
        if (dto.DeliveryType == DeliveryType.Delivery && string.IsNullOrWhiteSpace(dto.Address))
        {
            return BadRequest(new { message = "При доставке курьером нужно указать адрес." });
        }

        var cartItems = await _db.CartItems
            .Include(c => c.PizzaVariant)
                .ThenInclude(v => v.Pizza)
            .OrderBy(c => c.Id)
            .ToListAsync();

        // Пустую корзину нельзя оформить — 400, а не пустой заказ в БД.
        if (cartItems.Count == 0)
        {
            return BadRequest(new { message = "Корзина пуста — нечего заказывать." });
        }

        // В OrderItem копируем СНИМОК названия, размера и цены, а не ссылку
        // на каталог: пиццу потом могут переименовать, подорожать или удалить,
        // а оформленный заказ должен остаться таким, каким его оплатил клиент.
        var order = new Order
        {
            CreatedAt = DateTime.UtcNow,
            Status = OrderStatus.New,
            Name = dto.Name,
            Phone = dto.Phone,
            DeliveryType = dto.DeliveryType,
            // При самовывозе адрес не храним вообще, чтобы не путать курьера.
            Address = dto.DeliveryType == DeliveryType.Delivery ? dto.Address : null,
            PaymentMethod = dto.PaymentMethod,
            Comment = dto.Comment,
            // Привязка к аккаунту ТОЛЬКО если токен валиден; у гостя — null.
            UserId = JwtService.GetUserId(User),
            Items = cartItems.Select(c => new OrderItem
            {
                PizzaName = c.PizzaVariant.Pizza.Name,
                SizeCm = c.PizzaVariant.SizeCm,
                Price = c.PizzaVariant.Price,
                Quantity = c.Quantity
            }).ToList()
        };
        order.TotalPrice = order.Items.Sum(i => i.Price * i.Quantity);

        _db.Orders.Add(order);
        // После оформления корзину очищаем: заказ уже сохранён в Orders,
        // повторный checkout этих же позиций невозможен.
        _db.CartItems.RemoveRange(cartItems);
        await _db.SaveChangesAsync();

        // Location ведёт на публичный трекинг заказа по номеру.
        return CreatedAtAction(
            nameof(OrdersController.GetById), "Orders",
            new { id = order.Id }, OrderMapper.ToDto(order));
    }

    // Перевод CartItem (+ вариант и пицца) в плоский DTO для фронта.
    private static CartItemDto ToDto(CartItem c) => new(
        c.Id,
        c.PizzaVariantId,
        c.PizzaVariant.Pizza.Name,
        c.PizzaVariant.SizeCm,
        c.PizzaVariant.Price,
        c.PizzaVariant.Pizza.ImageUrl,
        c.Quantity);
}
