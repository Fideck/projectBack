using Application.DTOs;
using AutoMapper;
using Domain.Entities;
using Domain.Interfaces;

namespace Application.UseCases.Users
{
    public class CreateUserUseCase
    {
        private readonly IUserRepository _repo;
        private readonly IMapper _mapper;

        public CreateUserUseCase(IUserRepository repo, IMapper mapper)
        {
            _repo = repo;
            _mapper = mapper;
        }

        public async Task<UserResponseDto> ExecuteAsync(CreateUserDto dto)
        {
            var user = _mapper.Map<User>(dto);
            user.Id = Guid.NewGuid();
            await _repo.AddAsync(user);
            return _mapper.Map<UserResponseDto>(user);
        }
    }
}
