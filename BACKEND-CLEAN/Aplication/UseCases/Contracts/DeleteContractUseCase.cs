using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

using Domain.Interfaces;

namespace Application.UseCases.Contracts
{
    public class DeleteContractUseCase
    {
        private readonly IContractRepository _repo;

        public DeleteContractUseCase(IContractRepository repo)
        {
            _repo = repo;
        }

        public async Task ExecuteAsync(Guid id)
        {
            await _repo.DeleteAsync(id);
        }
    }
}
