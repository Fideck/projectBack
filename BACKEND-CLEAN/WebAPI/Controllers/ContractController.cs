using Microsoft.AspNetCore.Mvc;
using Application.DTOs;
using Application.UseCases.Contracts;

namespace WebAPI.Controllers
{
    [ApiController]
    [Route("api/contracts")]
    public class ContractController : ControllerBase
    {
        private readonly CreateContractUseCase _create;
        private readonly DeleteContractUseCase _delete;
        private readonly GetContractsUseCase _getAll;

        public ContractController(
            CreateContractUseCase create,
            DeleteContractUseCase delete,
            GetContractsUseCase getAll)
        {
            _create = create;
            _delete = delete;
            _getAll = getAll;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var contracts = await _getAll.ExecuteAsync();
            return Ok(contracts);
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateContractDto dto)
        {
            return Ok(await _create.ExecuteAsync(dto));
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            await _delete.ExecuteAsync(id);
            return Ok("Se ha eliminado corectamente");
        }
    }
}
