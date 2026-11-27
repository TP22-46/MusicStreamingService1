using System.ComponentModel.DataAnnotations;

namespace backend.Dtos;

// Тело запроса POST /api/auth/register.
public record RegisterDto(
    [Required, StringLength(100)] string Name,

    // Телефон = логин, тот же простой regex, что и в CheckoutDto.
    [Required, RegularExpression(@"^[\d\s()+-]{10,18}$")] string Phone,

    // Минимум 4 символа — учебный проект, не пугаем студентов сложными правилами.
    [Required, MinLength(4)] string Password
);

// Тело запроса POST /api/auth/login.
public record LoginDto(
    [Required] string Phone,
    [Required] string Password
);

// Публичные данные пользователя. Пароль и его хэш сюда НЕ входят:
// DTO — это то, что безопасно отдать наружу.
public record UserDto(
    int Id,
    string Name,
    string Phone
);

// Ответ register/login: JWT-токен + данные пользователя.
// Токен фронт кладёт в localStorage и шлёт в заголовке Authorization.
public record AuthResponseDto(
    string Token,
    UserDto User
);
