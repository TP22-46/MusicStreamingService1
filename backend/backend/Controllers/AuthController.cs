using backend.Data;
using backend.Dtos;
using backend.Models;
using backend.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

// Регистрация и вход по телефону + паролю. Ответ — JWT-токен,
// который фронт кладёт в localStorage и шлёт в заголовке Authorization.
[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly JwtService _jwt;

    // PasswordHasher<User> — готовый хэшер из Microsoft.Extensions.Identity.Core.
    // Почему НЕ голый SHA256: PasswordHasher добавляет СОЛЬ (случайные байты
    // на каждый пароль, поэтому у двух одинаковых паролей разные хэши и
    // радужные таблицы бесполезны) и делает много итераций PBKDF2
    // (подбор пароля перебором становится мучительно медленным).
    private readonly PasswordHasher<User> _hasher = new();

    public AuthController(AppDbContext db, JwtService jwt)
    {
        _db = db;
        _jwt = jwt;
    }

    // POST /api/auth/register — создать аккаунт и сразу выдать токен
    // (не заставляем студента логиниться отдельным запросом после регистрации).
    [HttpPost("register")]
    public async Task<ActionResult<AuthResponseDto>> Register(RegisterDto dto)
    {
        // Телефон — логин, он уникален (см. индекс в AppDbContext).
        // Проверяем заранее, чтобы вернуть понятный 409, а не падать
        // с исключением от базы на уникальном индексе.
        if (await _db.Users.AnyAsync(u => u.Phone == dto.Phone))
        {
            return Conflict(new { message = "Этот телефон уже зарегистрирован." });
        }

        var user = new User { Name = dto.Name, Phone = dto.Phone };
        // Хэшируем пароль ДО сохранения: в базе пароль в открытом виде
        // не появляется никогда, даже на мгновение.
        user.PasswordHash = _hasher.HashPassword(user, dto.Password);

        _db.Users.Add(user);
        await _db.SaveChangesAsync();

        var token = _jwt.CreateToken(user);
        // Location ведёт на «мои данные» — логичный адрес свежесозданного ресурса.
        return CreatedAtAction(nameof(Me), new AuthResponseDto(token, ToDto(user)));
    }

    // POST /api/auth/login — вход по телефону + паролю.
    [HttpPost("login")]
    public async Task<ActionResult<AuthResponseDto>> Login(LoginDto dto)
    {
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Phone == dto.Phone);

        // Одинаковый 401 и для «нет такого телефона», и для «неверный пароль»:
        // не подсказываем злоумышленнику, какие телефоны зарегистрированы.
        if (user is null ||
            _hasher.VerifyHashedPassword(user, user.PasswordHash, dto.Password)
                == PasswordVerificationResult.Failed)
        {
            return Unauthorized(new { message = "Неверный телефон или пароль." });
        }

        var token = _jwt.CreateToken(user);
        return Ok(new AuthResponseDto(token, ToDto(user)));
    }

    // GET /api/auth/me — данные текущего пользователя по токену.
    // Фронт вызывает это при открытии checkout, чтобы предзаполнить имя/телефон.
    [Authorize]
    [HttpGet("me")]
    public async Task<ActionResult<UserDto>> Me()
    {
        // [Authorize] гарантирует валидный токен, так что Id пользователя есть.
        var userId = JwtService.GetUserId(User)!.Value;

        var user = await _db.Users.FindAsync(userId);
        if (user is null)
        {
            // Токен валиден, но пользователя уже удалили из базы.
            return Unauthorized();
        }
        return ToDto(user);
    }

    private static UserDto ToDto(User u) => new(u.Id, u.Name, u.Phone);
}
