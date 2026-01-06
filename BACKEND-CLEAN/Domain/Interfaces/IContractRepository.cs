using Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain.Interfaces
{
    public interface IContractRepository
    {
        Task<Contract?> GetByIdAsync(Guid id);
        Task<IEnumerable<Contract>> GetByArtistIdAsync(Guid artistId);
        Task<IEnumerable<Contract>> GetByClientIdAsync(Guid clientId);
        Task<IEnumerable<Contract>> GetAllAsync();
        Task AddAsync(Contract contract);
        Task UpdateAsync(Contract contract); Task DeleteAsync(Guid id);
    }
}
