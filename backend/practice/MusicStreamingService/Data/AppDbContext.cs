using Microsoft.EntityFrameworkCore;
using MusicStreamingService.Models;

namespace MusicStreamingService.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Song> Songs => Set<Song>();
        public DbSet<Mood> Moods => Set<Mood>();
        public DbSet<User> Users => Set<User>();
        public DbSet<Favorite> Favorites => Set<Favorite>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<User>().HasIndex(u => u.Phone).IsUnique();

            modelBuilder.Entity<Mood>().HasData(
                new Mood { Id = 1, Name = "Chill" },
                new Mood { Id = 2, Name = "Workout" },
                new Mood { Id = 3, Name = "Focus" }
            );

            modelBuilder.Entity<Song>().HasData(
                new Song { Id = 1, Title = "Тёплый ветер", Artist = "Тихий берег", Genre = "Инди", MoodId = 1 },
                new Song { Id = 2, Title = "Медленный свет", Artist = "Полюса", Genre = "Инди", MoodId = 1 },
                new Song { Id = 3, Title = "До рассвета", Artist = "Комната 12", Genre = "Инди", MoodId = 3 },
                new Song { Id = 4, Title = "Город внутри", Artist = "Северный двор", Genre = "Альтернатива", MoodId = 1 },
                new Song { Id = 5, Title = "Там, где мы", Artist = "Бумажный самолёт", Genre = "Поп", MoodId = 3 },
                new Song { Id = 6, Title = "Ночной маршрут", Artist = "Luna Park", Genre = "Электроника", MoodId = 1 },
                new Song { Id = 7, Title = "Неоновые окна", Artist = "Тихий шум", Genre = "Электроника", MoodId = 2 },
                new Song { Id = 8, Title = "Тихое утро", Artist = "Маяк", Genre = "Поп", MoodId = 1 },
                new Song { Id = 9, Title = "Cloud Nine", Artist = "Velvet Sky", Genre = "Lo-fi", MoodId = 3 },
                new Song { Id = 10, Title = "Новый день", Artist = "Аврора", Genre = "Поп", MoodId = 2 }
            );
        }
    }
}
