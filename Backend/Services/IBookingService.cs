using NileCareAPI.DTOs;

namespace NileCareAPI.Services;

public interface IBookingService
{
    Task<AppointmentDto> BookAppointmentAsync(BookAppointmentDto bookingDto);
    Task<List<AppointmentDto>> GetUserAppointmentsAsync();
    Task<AppointmentDto?> UpdateAppointmentAsync(int id, BookAppointmentDto updateDto);
    Task<bool> DeleteAppointmentAsync(int id);
    
    Task<HotelBookingDto> BookHotelAsync(CreateHotelBookingDto bookingDto);
    Task<List<HotelBookingDto>> GetUserHotelBookingsAsync();
    Task<HotelBookingDto?> UpdateHotelBookingAsync(int id, CreateHotelBookingDto updateDto);
    Task<bool> DeleteHotelBookingAsync(int id);
    
    Task<TransportBookingDto> BookTransportAsync(CreateTransportBookingDto bookingDto);
    Task<List<TransportBookingDto>> GetUserTransportBookingsAsync();
    Task<TransportBookingDto?> UpdateTransportBookingAsync(int id, CreateTransportBookingDto updateDto);
    Task<bool> DeleteTransportBookingAsync(int id);
}


