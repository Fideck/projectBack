using Microsoft.AspNetCore.Mvc;
using Application.DTOs;
using Application.UseCases.Users;

namespace WebAPI.Controllers
{
    [ApiController]
    [Route("api/users")]
    public class UserController : ControllerBase
    {
        private readonly CreateUserUseCase _createUser;
        private readonly UpdateUserUseCase _updateUser;
        private readonly DeleteUserUseCase _deleteUser;
        private readonly GetUsersUseCase _getAll;

        public UserController(
            CreateUserUseCase createUser,
            UpdateUserUseCase updateUser,
            DeleteUserUseCase deleteUser,
            GetUsersUseCase getAll)
        {
            _createUser = createUser;
            _updateUser = updateUser;
            _deleteUser = deleteUser;
            _getAll = getAll;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var users = await _getAll.ExecuteAsync();
            return Ok(users);
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateUserDto dto)
        {
            var result = await _createUser.ExecuteAsync(dto);
            return Ok(result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(Guid id, UpdateUserDto dto)
        {
            await _updateUser.ExecuteAsync(id, dto);
            return Ok("Se ha modificado corectamente");
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            await _deleteUser.ExecuteAsync(id);
            return Ok("Se ha eliminado corectamente");
        }
    }
}
