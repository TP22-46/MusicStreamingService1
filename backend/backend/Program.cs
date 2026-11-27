using System.Text;
using System.Text.Json.Serialization;
using backend.Data;
using backend.Models;
using backend.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;

var builder = WebApplication.CreateBuilder(args);

// Фиксируем порт: фронтенд и прокси Vite настроены на http://localhost:5000,
// поэтому менять его нельзя, иначе фронт не достучится до API.
builder.WebHost.UseUrls("http://localhost:5000");

// Имя политики вынесено в константу, чтобы UseCors и AddCors не разъехались.
const string DevCorsPolicy = "dev-allow-all";

// JsonStringEnumConverter: enum'ы (статус заказа, тип доставки, оплата)
// ходят в JSON СТРОКАМИ ("Cooking", "Delivery"), а не числами —
// фронту и студентам в Swagger так читается намного легче.
builder.Services.AddControllers()
    .AddJsonOptions(options =>
        options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter()));
builder.Services.AddEndpointsApiExplorer();

// Swagger с кнопкой Authorize: описываем Bearer-схему, чтобы студенты
// могли вставить токен и тестировать защищённые эндпоинты (/api/auth/me,
// /api/orders/my) прямо из Swagger UI.
builder.Services.AddSwaggerGen(options =>
{
    options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        In = ParameterLocation.Header,
        Description = "Вставьте JWT-токен (получен из /api/auth/register или /api/auth/login)."
    });
    options.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type = ReferenceType.SecurityScheme,
                    Id = "Bearer"
                }
            },
            Array.Empty<string>()
        }
    });
});

// EF Core + SQLite. Строка подключения лежит в appsettings.json,
// чтобы её можно было поменять без перекомпиляции.
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));

// Сервис выдачи/чтения JWT-токенов — один на приложение (stateless).
builder.Services.AddSingleton<JwtService>();

// Аутентификация по JWT. Проверка токена УПРОЩЁНА: не валидируем издателя
// (Issuer) и аудиторию (Audience), потому что в учебном монолите токены
// выдаёт и принимает один и тот же сервер — проверять самого себя бессмысленно.
// Важна только подпись (IssuerSigningKey): она гарантирует, что токен выдан
// именно нами и не подделан. В проде Issuer/Audience лучше включить.
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = false,
            ValidateAudience = false,
            ValidateIssuerSigningKey = true,
            ValidateLifetime = true,
            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]!))
        };
    });
builder.Services.AddAuthorization();

// CORS «разрешить всё» — ТОЛЬКО для разработки: фронт на localhost:5173
// иначе не сможет вызывать API. В проде политику нужно сузить до конкретного домена.
builder.Services.AddCors(options =>
{
    options.AddPolicy(DevCorsPolicy, policy =>
        policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader());
});

var app = builder.Build();

// Автоматически применяем миграции при старте: студенту достаточно `dotnet run`,
// база создастся сама, без ручного `dotnet ef database update`.
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.Migrate();

    // Сидим категории и пиццы только в пустую таблицу, чтобы не плодить
    // дубликаты при каждом перезапуске приложения.
    if (!db.Categories.Any())
    {
        SeedMenu(db);
    }
}

// Отдаём статические файлы из wwwroot: там лежат картинки пицц (/images/...),
// чтобы фронт не зависел от внешних сайтов (unsplash может быть недоступен).
app.UseStaticFiles();

// Swagger оставляем включённым всегда: через него студенты тестируют API.
app.UseSwagger();
app.UseSwaggerUI();

app.UseCors(DevCorsPolicy);

// Порядок важен: сначала аутентификация (читает Bearer-токен и заполняет
// HttpContext.User), потом авторизация ([Authorize] решает, пускать ли).
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();

// Начальное наполнение меню: 4 категории, 8 пицц, у каждой 3 размера.
// Вынесено в отдельный метод, чтобы не раздувать код запуска приложения.
static void SeedMenu(AppDbContext db)
{
    var classic = new Category { Name = "Классические" };
    var meat = new Category { Name = "Мясные" };
    var spicy = new Category { Name = "Острые" };
    var vegetarian = new Category { Name = "Вегетарианские" };

    // Локальная функция: собирает пиццу с тремя вариантами размеров.
    // basePrice — цена 30 см (базовая); 25 см дешевле на 100 ₽,
    // 35 см дороже на 150 ₽ — по контракту SPEC-v3.
    static Pizza MakePizza(string name, string description, string image, Category category, decimal basePrice)
    {
        var pizza = new Pizza
        {
            Name = name,
            Description = description,
            ImageUrl = image,
            Category = category
        };
        pizza.Variants.Add(new PizzaVariant { SizeCm = 25, Price = basePrice - 100 });
        pizza.Variants.Add(new PizzaVariant { SizeCm = 30, Price = basePrice });
        pizza.Variants.Add(new PizzaVariant { SizeCm = 35, Price = basePrice + 150 });
        return pizza;
    }

    db.Pizzas.AddRange(
        MakePizza("Маргарита", "Томатный соус, моцарелла, базилик",
            "/images/margherita.jpg", classic, 450),
        MakePizza("Четыре сыра", "Моцарелла, горгонзола, пармезан, чеддер",
            "/images/quattro-formaggi.jpg", classic, 620),
        MakePizza("Пепперони", "Острая пепперони, моцарелла, орегано",
            "/images/pepperoni.jpg", meat, 550),
        MakePizza("Барбекю", "Курица, соус барбекю, красный лук, моцарелла",
            "/images/bbq.jpg", meat, 590),
        MakePizza("Диабло", "Пепперони, халапеньо, острый соус, моцарелла",
            "/images/diablo.jpg", spicy, 570),
        MakePizza("Мексиканская", "Говядина, кукуруза, фасоль, халапеньо, моцарелла",
            "/images/mexican.jpg", spicy, 560),
        MakePizza("Вегетарианская", "Перец, томаты, кукуруза, маслины, моцарелла",
            "/images/vegetarian.jpg", vegetarian, 490),
        MakePizza("Грибная", "Шампиньоны, моцарелла, сливочный соус, укроп",
            "/images/mushroom.jpg", vegetarian, 520)
    );
    db.SaveChanges();
}
