using System.ComponentModel.DataAnnotations;

namespace backend.Models;

// Пользователь пиццерии. Регистрация по телефону (он же логин),
// поэтому на Phone стоит уникальный индекс (настраивается в AppDbContext):
// два аккаунта на один номер завести нельзя — база сама не даст.
public class User
{
    public int Id { get; set; }

    [Required, StringLength(100)]
    public string Name { get; set; } = "";

    [Required, StringLength(18)]
    public string Phone { get; set; } = "";

    // Хэш пароля (PasswordHasher<User>), НЕ сам пароль.
    // Пароль в открытом виде не храним нигде: при утечке базы
    // злоумышленник получит только хэши, которые нельзя «разхэшировать».
    public string PasswordHash { get; set; } = "";
}
