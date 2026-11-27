using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using backend.Models;
using Microsoft.IdentityModel.Tokens;

namespace backend.Services;

// Всё про JWT-токены в одном месте: выдача (при register/login)
// и чтение Id пользователя из токена (в защищённых эндпоинтах).
public class JwtService
{
    private readonly string _key;

    public JwtService(IConfiguration config)
    {
        // Ключ берём из appsettings.json (секция "Jwt"), а не хардкодим:
        // конфиг можно поменять без перекомпиляции, а в проде подставить
        // настоящий секрет через переменные окружения.
        _key = config["Jwt:Key"]
            ?? throw new InvalidOperationException("В конфигурации нет Jwt:Key");
    }

    // Создаёт подписанный JWT для пользователя.
    public string CreateToken(User user)
    {
        // Claims — «вшитые» в токен данные. NameIdentifier = Id пользователя:
        // по нему защищённые эндпоинты понимают, КТО пришёл, без запроса
        // логина/пароля на каждый вызов.
        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Name, user.Name),
            new Claim(ClaimTypes.MobilePhone, user.Phone)
        };

        // Подпись HMAC-SHA256 симметричным ключом: сервер и выдаёт, и проверяет
        // токены одним ключом — для монолита этого достаточно.
        var credentials = new SigningCredentials(
            new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_key)),
            SecurityAlgorithms.HmacSha256);

        var token = new JwtSecurityToken(
            claims: claims,
            // Токен живёт неделю: учебный проект, refresh-токены не делаем.
            expires: DateTime.UtcNow.AddDays(7),
            signingCredentials: credentials);

        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    // Достаёт Id пользователя из ClaimsPrincipal (HttpContext.User).
    // Возвращает null для гостя (нет токена / токен невалиден) —
    // это нормальная ситуация: заказывать можно и без аккаунта.
    public static int? GetUserId(ClaimsPrincipal principal)
    {
        var claim = principal.FindFirst(ClaimTypes.NameIdentifier);
        return claim is not null && int.TryParse(claim.Value, out var id) ? id : null;
    }
}
