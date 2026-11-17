using Microsoft.AspNetCore.Mvc;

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
        public IActionResult Create(Song song)
        {
            if (string.IsNullOrWhiteSpace(song.Title) || string.IsNullOrWhiteSpace(song.Genre))
            {
                return BadRequest("Нужны название трека и жанр");
            }

            song.Id = _songs.Max(s => s.Id) + 1;
            _songs.Add(song);

            return Created($"/api/Songs/{song.Id}", song);
        }

    }
}