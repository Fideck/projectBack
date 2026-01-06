using Application.DTOs;
using AutoMapper;
using Domain.Interfaces;

namespace Application.UseCases.Contracts
{
    public class GetContractsUseCase
    {
        private readonly IContractRepository _repo;
        private readonly IMapper _mapper;

        public GetContractsUseCase(IContractRepository repo, IMapper mapper)
        {
            _repo = repo;
            _mapper = mapper;
        }

        public async Task<IEnumerable<ContractResponseDto>> ExecuteAsync()
        {
            var contracts = await _repo.GetAllAsync();
            return _mapper.Map<IEnumerable<ContractResponseDto>>(contracts);
        }
    }
}
