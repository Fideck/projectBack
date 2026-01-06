using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Domain.Entities;
using Domain.Interfaces;
using Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Repository
{
    public class ContractRepository : IContractRepository
    {
        private readonly AppDbContext _context;

        public ContractRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task AddAsync(Contract contract)
        {
            await _context.Contracts.AddAsync(contract);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(Guid id)
        {
            var contract = await _context.Contracts.FindAsync(id);
            if (contract != null)
            {
                _context.Contracts.Remove(contract);
                await _context.SaveChangesAsync();
            }
        }

        public async Task<IEnumerable<Contract>> GetAllAsync()
        {
            return await _context.Contracts.ToListAsync();
        }

        public async Task<Contract?> GetByIdAsync(Guid id)
        {
            return await _context.Contracts.FindAsync(id);
        }

        Task<IEnumerable<Contract>> IContractRepository.GetByArtistIdAsync(Guid artistId)
        {
            throw new NotImplementedException();
        }

        Task<IEnumerable<Contract>> IContractRepository.GetByClientIdAsync(Guid clientId)
        {
            throw new NotImplementedException();
        }

        Task IContractRepository.UpdateAsync(Contract contract)
        {
            throw new NotImplementedException();
        }
    }
}
