using Application.DTOs;
using AutoMapper;
using Domain.Entities;
using Domain.Interfaces;


namespace Application.UseCases.Artists
{
    public class CreateArtistUseCase
    {
        private readonly IArtistRepository _repo;
        private readonly IMapper _mapper;

        public CreateArtistUseCase(IArtistRepository repo, IMapper mapper)
        {
            _repo = repo;
            _mapper = mapper;
        }

        public async Task<ArtistResponseDto> ExecuteAsync(CreateArtistDto dto)
        {
            var artist = _mapper.Map<Artist>(dto);
            artist.Id = Guid.NewGuid();
            await _repo.AddAsync(artist);
            return _mapper.Map<ArtistResponseDto>(artist);
        }
    }
}
