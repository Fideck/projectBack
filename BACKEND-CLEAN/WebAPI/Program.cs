using Application.Mapping;
using Application.UseCases.Artists;
using Application.UseCases.Contracts;
using Application.UseCases.Users;
using AutoMapper;
using Domain.Interfaces;
using Infrastructure.Data;
using Infrastructure.Repository;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

#region SERVICES

// Controllers
builder.Services.AddControllers();

// Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// DbContext (SQL Server)
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection")
    )
);

// AutoMapper
builder.Services.AddAutoMapper(typeof(MappingProfile));

// Repositories
builder.Services.AddScoped<IUserRepository, UserRepository>();
builder.Services.AddScoped<IArtistRepository, ArtistRepository>();
builder.Services.AddScoped<IContractRepository, ContractRepository>();

// UseCases: Artists
builder.Services.AddScoped<CreateArtistUseCase>();
builder.Services.AddScoped<UpdateArtistUseCase>();
builder.Services.AddScoped<DeleteArtistUseCase>();
builder.Services.AddScoped<GetArtistsUseCase>();

// UseCases: Users
builder.Services.AddScoped<CreateUserUseCase>();
builder.Services.AddScoped<UpdateUserUseCase>();
builder.Services.AddScoped<DeleteUserUseCase>();
builder.Services.AddScoped<GetUsersUseCase>();

// UseCases: Contracts
builder.Services.AddScoped<CreateContractUseCase>();
builder.Services.AddScoped<DeleteContractUseCase>();
builder.Services.AddScoped<GetContractsUseCase>();

// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll",
        policy =>
        {
            policy.AllowAnyOrigin()
                  .AllowAnyMethod()
                  .AllowAnyHeader();
        });
});

#endregion

var app = builder.Build();

#region MIDDLEWARE

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseCors("AllowAll");

app.UseAuthorization();

app.MapControllers();

#endregion

app.Run();
