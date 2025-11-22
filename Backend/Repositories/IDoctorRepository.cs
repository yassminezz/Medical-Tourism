using NileCareAPI.Models;

namespace NileCareAPI.Repositories;

public interface IDoctorRepository
{
    Task<List<Doctor>> GetAllAsync();
    Task<Doctor?> GetByIdAsync(int id);
    Task<List<Doctor>> SearchAsync(string? city, string? specialty, string? language);
}


