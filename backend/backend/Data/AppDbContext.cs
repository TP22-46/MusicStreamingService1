using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Data;

// Контекст БД — единая точка доступа EF Core к SQLite.
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Category> Categories => Set<Category>();
    public DbSet<Pizza> Pizzas => Set<Pizza>();
    public DbSet<PizzaVariant> PizzaVariants => Set<PizzaVariant>();
    public DbSet<User> Users => Set<User>();

    // Корзина и заказы. OrderItems выносим в отдельный DbSet, чтобы позиции
    // заказа можно было запрашивать напрямую, а не только через Order.Items.
    public DbSet<CartItem> CartItems => Set<CartItem>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<OrderItem> OrderItems => Set<OrderItem>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Enum'ы храним в БД СТРОКАМИ ("New", "Delivery", "Cash", ...),
        // а не числами: при просмотре таблицы Orders в SQLite сразу понятно,
        // что значит статус, — для учебного проекта читаемость важнее
        // микроэкономии байтов.
        modelBuilder.Entity<Order>()
            .Property(o => o.Status)
            .HasConversion<string>();
        modelBuilder.Entity<Order>()
            .Property(o => o.DeliveryType)
            .HasConversion<string>();
        modelBuilder.Entity<Order>()
            .Property(o => o.PaymentMethod)
            .HasConversion<string>();

        // Телефон — это логин, поэтому индекс уникальный:
        // вторую регистрацию на тот же номер отклонит сама база,
        // даже если два запроса придут одновременно (гонка).
        modelBuilder.Entity<User>()
            .HasIndex(u => u.Phone)
            .IsUnique();
    }
}
