using Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain.Interfaces
{
    public interface IArtistCardRepository
    {
        Task<ArtistCard?> GetByArtistIdAsync(Guid artistId);

        Task AddAsync(ArtistCard artistCard);
        Task UpdateAsync(ArtistCard artistCard);
        Task DeleteAsync(Guid artistId);
    }
}
