using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Domain.Interfaces;

namespace Application.UseCases.Users
{
    public class DeleteUserUseCase
    {
        private readonly IUserRepository _repo;

        public DeleteUserUseCase(IUserRepository repo)
        {
            _repo = repo;
        }

        public async Task ExecuteAsync(Guid id)
        {
            await _repo.DeleteAsync(id);
        }
    }
}
