using NileCareAPI.Models;

namespace NileCareAPI.Repositories;

public interface IAppointmentRepository
{
    Task<List<Appointment>> GetByUserIdAsync(string userId);
    Task<Appointment?> GetByIdAsync(int id);
    Task<Appointment> CreateAsync(Appointment appointment);
    Task<Appointment> UpdateAsync(Appointment appointment);
    Task DeleteAsync(int id);
}


