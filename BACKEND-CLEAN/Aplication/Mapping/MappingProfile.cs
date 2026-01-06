using Application.DTOs;
using AutoMapper;
using Domain.Entities;



namespace Application.Mapping
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            CreateMap<CreateUserDto, User>();
            CreateMap<UpdateUserDto, User>();
            CreateMap<User, UserResponseDto>();

            CreateMap<CreateArtistDto, Artist>();
            CreateMap<UpdateArtistDto, Artist>();
            CreateMap<Artist, ArtistResponseDto>();

            CreateMap<CreateArtistCardDto, ArtistCard>();
            CreateMap<ArtistCard, ArtistCardResponseDto>();

            CreateMap<CreateContractDto, Contract>();
            CreateMap<Contract, ContractResponseDto>();
        }
    }
}
