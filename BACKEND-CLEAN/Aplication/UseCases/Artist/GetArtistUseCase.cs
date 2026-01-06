using Application.DTOs;
using AutoMapper;
using Domain.Interfaces;

namespace Application.UseCases.Artists
{
    public class GetArtistsUseCase
    {
        private readonly IArtistRepository _repo;
        private readonly IMapper _mapper;

        public GetArtistsUseCase(IArtistRepository repo, IMapper mapper)
        {
            _repo = repo;
            _mapper = mapper;
        }

        public async Task<IEnumerable<ArtistResponseDto>> ExecuteAsync()
        {
            var artists = await _repo.GetAllAsync();
            return _mapper.Map<IEnumerable<ArtistResponseDto>>(artists);
        }
    }
}
