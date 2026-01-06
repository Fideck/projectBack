using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Application.DTOs;
using AutoMapper;
using Domain.Interfaces;

namespace Application.UseCases.Users
{
    public class UpdateUserUseCase
    {
        private readonly IUserRepository _repo;
        private readonly IMapper _mapper;

        public UpdateUserUseCase(IUserRepository repo, IMapper mapper)
        {
            _repo = repo;
            _mapper = mapper;
        }

        public async Task ExecuteAsync(Guid id, UpdateUserDto dto)
        {
            var user = await _repo.GetByIdAsync(id)
                ?? throw new Exception("User not found");

            _mapper.Map(dto, user);
            await _repo.UpdateAsync(user);
        }
    }
}
