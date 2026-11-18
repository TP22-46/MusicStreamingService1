using MusicStreamingService.Models;
using Microsoft.EntityFrameworkCore;

namespace MusicStreamingService.Data
{
    
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Song> Songs => Set<Song>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Song>().HasData(
                new Song { Id = 1, Title = "Soul", Artist = "Artist 1", Genre = "Pop" },
                new Song { Id = 2, Title = "Fire", Artist = "Artist 2", Genre = "Rock" },
                new Song { Id = 3, Title = "Water", Artist = "Artist 3", Genre = "Jazz" }
            );
        }
    }
}