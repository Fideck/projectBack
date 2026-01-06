using Application.DTOs;
using AutoMapper;
using Domain.Interfaces;

namespace Application.UseCases.Users
{
    public class GetUsersUseCase
    {
        private readonly IUserRepository _repo;
        private readonly IMapper _mapper;

        public GetUsersUseCase(IUserRepository repo, IMapper mapper)
        {
            _repo = repo;
            _mapper = mapper;
        }

        public async Task<IEnumerable<UserResponseDto>> ExecuteAsync()
        {
            var users = await _repo.GetAllAsync();
            return _mapper.Map<IEnumerable<UserResponseDto>>(users);
        }
    }
}
