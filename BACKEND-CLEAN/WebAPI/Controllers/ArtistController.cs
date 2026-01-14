using Microsoft.AspNetCore.Mvc;
using Application.DTOs;
using Application.UseCases.Artists;

namespace WebAPI.Controllers
{
    [ApiController]
    [Route("api/artists")]
    public class ArtistController : ControllerBase
    {
        private readonly CreateArtistUseCase _create;
        private readonly UpdateArtistUseCase _update;
        private readonly DeleteArtistUseCase _delete;
        private readonly GetArtistsUseCase _getAll;

        public ArtistController(
            CreateArtistUseCase create,
            UpdateArtistUseCase update,
            DeleteArtistUseCase delete,
            GetArtistsUseCase getAll)
        {
            _create = create;
            _update = update;
            _delete = delete;
            _getAll = getAll;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var artists = await _getAll.ExecuteAsync();
            return Ok(artists);
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateArtistDto dto)
        {
            return Ok(await _create.ExecuteAsync(dto));
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(Guid id, UpdateArtistDto dto)
        {
            await _update.ExecuteAsync(id, dto);
            return Ok("Se ha modificado corectamente");
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            await _delete.ExecuteAsync(id);
            return Ok("Se ha eliminado corectamente");
        }
    }
}
