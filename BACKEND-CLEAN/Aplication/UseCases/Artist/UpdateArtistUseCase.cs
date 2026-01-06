using Application.DTOs;
using AutoMapper;
using Domain.Interfaces;
using System;
using System.Threading.Tasks;

namespace Application.UseCases.Artists
{
    public class UpdateArtistUseCase
    {
        private readonly IArtistRepository _artistRepository;
        private readonly IMapper _mapper;

        public UpdateArtistUseCase(IArtistRepository artistRepository, IMapper mapper)
        {
            _artistRepository = artistRepository;
            _mapper = mapper;
        }

        public async Task ExecuteAsync(Guid artistId, UpdateArtistDto dto)
        {
            var artist = await _artistRepository.GetByIdAsync(artistId);
            if (artist == null)
                throw new Exception("Artist not found");

            _mapper.Map(dto, artist);
            await _artistRepository.UpdateAsync(artist);
        }
    }
}
