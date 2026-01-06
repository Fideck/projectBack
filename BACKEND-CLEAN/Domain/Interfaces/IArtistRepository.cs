using Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain.Interfaces
{
    public interface IArtistRepository
    {
        Task<Artist?> GetByIdAsync(Guid id);
        Task<Artist?> GetByUserIdAsync(Guid userId);
        Task<IEnumerable<Artist>> GetAllAsync();

        Task AddAsync(Artist artist);
        Task UpdateAsync(Artist artist); Task DeleteAsync(Guid id);
    }
}
