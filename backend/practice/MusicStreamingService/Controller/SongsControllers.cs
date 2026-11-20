using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MusicStreamingService.Models;
using MusicStreamingService.DTOS;
using MusicStreamingService.Data;

namespace MusicStreamingService.Controllers
{
    [ApiController]
    [Route("/api/[controller]")]
    public class SongsController : ControllerBase
    {
        private readonly AppDbContext _db;

        public SongsController(AppDbContext db)
        {
            _db = db;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll(
            string? search, int? moodId)
        {
            var query = _db.Songs
                .Include(s => s.Mood)
                .AsQueryable();
            if (moodId != null)
            {
                query= query.Where(s => s.MoodId == moodId);
            }
            var songs = await query.ToListAsync();
                
            if (!string.IsNullOrWhiteSpace(search))
            {
                var text = search.Trim();
                songs = songs
                    .Where(s => s.Title.Contains(search, StringComparison.OrdinalIgnoreCase) 
                    || s.Artist.Contains(text, StringComparison.OrdinalIgnoreCase))
                    .ToList();
            }

            return Ok(songs);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var song = await _db.Songs
                .Include(s => s.Mood)
                .FirstOrDefaultAsync(s => s.Id == id);
            if (song == null)
                return NotFound();

            return Ok(song);
        }

        // /*
        // private static readonly List<Song> _songs = new()
        // {
        //     // new Song { Id = 1, Title = "Soul", Artist = "Artist 1", Genre = "Pop" },
        //     // new Song { Id = 2, Title = "Fire", Artist = "Artist 2", Genre = "Rock" },
        //     // new Song { Id = 3, Title = "Water", Artist = "Artist 3", Genre = "Jazz" },
        // };
        [Authorize(Roles = Roles.Admin)]
        [HttpPost]
        public async Task<IActionResult> Create(SaveSongDto dto)
        {
            var MoodExist = await _db.Moods.AnyAsync(m => m.Id == dto.MoodId);
            if (!MoodExist) return BadRequest("Категория не найдена");


            var song = new Song
            {
                Title = dto.Title,
                Artist = dto.Artist,
                Genre = dto.Genre,
                MoodId = dto.MoodId,
                CoverUrl = dto.CoverUrl
            };

            _db.Songs.Add(song);
            await _db.SaveChangesAsync();

            return Created($"/api/Songs/{song.Id}", song);
        }
        [Authorize(Roles = Roles.Admin)]
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, SaveSongDto dto)
        {
            var song = await _db.Songs.FindAsync(id);
            if (song == null)
            {
                return NotFound();
            }


            var moodExists = await _db.Moods
                .AnyAsync(m => m.Id == dto.MoodId);

            if (!moodExists)
                return BadRequest("Настроение не найдено");

            song.Title = dto.Title;
            song.Artist = dto.Artist;
            song.Genre = dto.Genre;
            song.MoodId = dto.MoodId;
            song.CoverUrl = dto.CoverUrl;

            await _db.SaveChangesAsync();

            return Ok(song);
        }
        [Authorize(Roles = Roles.Admin)]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var song = await _db.Songs.FindAsync(id);
            if (song == null)
            {
                return NotFound();
            }

            _db.Songs.Remove(song);
            await _db.SaveChangesAsync();

            return NoContent();
        }
    }
}
