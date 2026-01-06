using Application.DTOs;
using AutoMapper;
using Domain.Entities;
using Domain.Interfaces;
using System;
using System.Threading.Tasks;

namespace Application.UseCases.Contracts
{
    public class CreateContractUseCase
    {
        private readonly IContractRepository _contractRepository;
        private readonly IMapper _mapper;

        public CreateContractUseCase(IContractRepository contractRepository, IMapper mapper)
        {
            _contractRepository = contractRepository;
            _mapper = mapper;
        }

        public async Task<ContractResponseDto> ExecuteAsync(CreateContractDto dto)
        {
            var contract = _mapper.Map<Contract>(dto);
            contract.Id = Guid.NewGuid();
            contract.Status = "PENDING";

            await _contractRepository.AddAsync(contract);

            return _mapper.Map<ContractResponseDto>(contract);
        }
    }
}
