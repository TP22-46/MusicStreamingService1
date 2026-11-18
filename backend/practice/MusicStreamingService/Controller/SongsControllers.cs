using MusicStreamingService.Models;
using Microsoft.AspNetCore.Mvc;
using MusicStreamingService.DTOS;

namespace MusicStreamingService.Controllers
{
    [ApiController]
    [Route("/api/[controller]")]
    public class SongsController : ControllerBase
    {
        private static readonly List<Song> _songs = new()
        {
            new Song { Id = 1, Title = "Soul", Artist = "Artist 1", Genre = "Pop" },
            new Song { Id = 2, Title = "Fire", Artist = "Artist 2", Genre = "Rock" },
            new Song { Id = 3, Title = "Water", Artist = "Artist 3", Genre = "Jazz" },
        };

        [HttpGet]
        public IActionResult GetAll()
        {
            return Ok(_songs);
        }

        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var song = _songs.FirstOrDefault(s => s.Id == id);

            if (song == null)
                return NotFound();

            return Ok(song);
        }
        [HttpPost]
        public IActionResult Create(SaveSongDto dto)
        {
            var song = new Song
        {
            
        Id = _songs.Any() ? _songs.Max(s => s.Id) + 1 : 1,
        Title = dto.Title,
        Artist = dto.Artist,
        Genre = dto.Genre
        };
        _songs.Add(song);

        return Created($"/api/Songs/{song.Id}", song);
        }
        [HttpPut("{id}")]
        public IActionResult Update(int id, SaveSongDto dto)
        {
            var song = _songs.FirstOrDefault(s => s.Id == id);
            if (song == null)
            {
                return NotFound();
            }

            song.Title = dto.Title;
            song.Artist = dto.Artist;
            song.Genre = dto.Genre;

            return Ok(song);
        }

        // DELETE /api/pizzas/2
        // Удалить пиццу по номеру.
        // Ответы: 204, 404
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var song = _songs.FirstOrDefault(s => s.Id == id);
            if (song == null)
            {
                return NotFound();
            }
            _songs.Remove(song);

            return NoContent();
        }

    }
}