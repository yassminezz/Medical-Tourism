using System.Security.Claims;
using NileCareAPI.DTOs;
using NileCareAPI.Models;
using NileCareAPI.Repositories;

namespace NileCareAPI.Services;

public class BookingService : IBookingService
{
    private readonly IHttpContextAccessor _httpContextAccessor;
    private readonly IAppointmentRepository _appointmentRepository;
    private readonly IHotelBookingRepository _hotelBookingRepository;
    private readonly ITransportBookingRepository _transportBookingRepository;
    private readonly IHotelRepository _hotelRepository;
    private readonly ITransportRepository _transportRepository;
    private readonly IDoctorUserRepository _doctorUserRepository;
    private readonly IDoctorRepository _doctorRepository;

    public BookingService(
        IHttpContextAccessor httpContextAccessor,
        IAppointmentRepository appointmentRepository,
        IHotelBookingRepository hotelBookingRepository,
        ITransportBookingRepository transportBookingRepository,
        IHotelRepository hotelRepository,
        ITransportRepository transportRepository,
        IDoctorUserRepository doctorUserRepository,
        IDoctorRepository doctorRepository)
    {
        _httpContextAccessor = httpContextAccessor;
        _appointmentRepository = appointmentRepository;
        _hotelBookingRepository = hotelBookingRepository;
        _transportBookingRepository = transportBookingRepository;
        _hotelRepository = hotelRepository;
        _transportRepository = transportRepository;
        _doctorUserRepository = doctorUserRepository;
        _doctorRepository = doctorRepository;
    }

    private string GetUserId()
    {
        return _httpContextAccessor.HttpContext?.User.FindFirst(ClaimTypes.NameIdentifier)?.Value 
            ?? throw new UnauthorizedAccessException();
    }

    public async Task<AppointmentDto> BookAppointmentAsync(BookAppointmentDto bookingDto)
    {
        var userId = GetUserId();
        
        var appointment = new Appointment
        {
            UserId = userId,
            AppointmentDate = bookingDto.AppointmentDate,
            PatientNotes = bookingDto.PatientNotes,
            AppointmentType = bookingDto.AppointmentType,
            Status = "Pending"
        };

        if (!string.IsNullOrEmpty(bookingDto.DoctorUserId))
        {
            var doctorUser = await _doctorUserRepository.GetByIdAsync(bookingDto.DoctorUserId);
            if (doctorUser == null)
                throw new ArgumentException("Doctor not found");

            appointment.DoctorUserId = bookingDto.DoctorUserId;
            appointment.ConsultationFee = doctorUser.ConsultationFee;

            await _appointmentRepository.CreateAsync(appointment);

            return new AppointmentDto
            {
                Id = appointment.Id,
                PatientId = userId,
                DoctorId = bookingDto.DoctorUserId,
                DoctorName = $"Dr. {doctorUser.FirstName} {doctorUser.LastName}",
                DoctorPhoneNumber = doctorUser.PhoneNumber ?? "",
                Specialty = doctorUser.Specialty,
                Hospital = doctorUser.Hospital,
                AppointmentDate = appointment.AppointmentDate,
                Status = appointment.Status,
                PatientNotes = appointment.PatientNotes,
                AppointmentType = appointment.AppointmentType,
                ConsultationFee = appointment.ConsultationFee
            };
        }
        else if (bookingDto.LegacyDoctorId.HasValue)
        {
            var legacyDoctor = await _doctorRepository.GetByIdAsync(bookingDto.LegacyDoctorId.Value);
            if (legacyDoctor == null)
                throw new ArgumentException("Doctor not found");

            appointment.LegacyDoctorId = bookingDto.LegacyDoctorId.Value;
            appointment.ConsultationFee = legacyDoctor.ConsultationFee;

            await _appointmentRepository.CreateAsync(appointment);

            return new AppointmentDto
            {
                Id = appointment.Id,
                PatientId = userId,
                DoctorName = legacyDoctor.Name,
                Specialty = legacyDoctor.Specialty,
                Hospital = legacyDoctor.Hospital,
                AppointmentDate = appointment.AppointmentDate,
                Status = appointment.Status,
                PatientNotes = appointment.PatientNotes,
                AppointmentType = appointment.AppointmentType,
                ConsultationFee = appointment.ConsultationFee
            };
        }
        else
        {
            throw new ArgumentException("Either DoctorUserId or LegacyDoctorId must be provided");
        }
    }

    public async Task<List<AppointmentDto>> GetUserAppointmentsAsync()
    {
        var userId = GetUserId();
        var appointments = await _appointmentRepository.GetByUserIdAsync(userId);

        return appointments.Select(a => new AppointmentDto
        {
            Id = a.Id,
            PatientId = userId,
            DoctorId = a.DoctorUserId,
            DoctorName = a.DoctorUser != null ? $"Dr. {a.DoctorUser.FirstName} {a.DoctorUser.LastName}" 
                : (a.LegacyDoctor != null ? a.LegacyDoctor.Name : "Unknown"),
            DoctorPhoneNumber = a.DoctorUser?.PhoneNumber ?? "",
            Specialty = a.DoctorUser?.Specialty ?? a.LegacyDoctor?.Specialty ?? "Unknown",
            Hospital = a.DoctorUser?.Hospital ?? a.LegacyDoctor?.Hospital ?? "Unknown",
            AppointmentDate = a.AppointmentDate,
            Status = a.Status,
            PatientNotes = a.PatientNotes,
            DoctorNotes = a.DoctorNotes,
            AppointmentType = a.AppointmentType,
            ConsultationFee = a.ConsultationFee
        }).ToList();
    }

    public async Task<AppointmentDto?> UpdateAppointmentAsync(int id, BookAppointmentDto updateDto)
    {
        var userId = GetUserId();
        var appointment = await _appointmentRepository.GetByIdAsync(id);

        if (appointment == null || appointment.UserId != userId)
            return null;

        appointment.AppointmentDate = updateDto.AppointmentDate;
        appointment.PatientNotes = updateDto.PatientNotes;
        appointment.AppointmentType = updateDto.AppointmentType;

        await _appointmentRepository.UpdateAsync(appointment);

        return new AppointmentDto
        {
            Id = appointment.Id,
            PatientId = userId,
            DoctorId = appointment.DoctorUserId,
            DoctorName = appointment.DoctorUser != null ? $"Dr. {appointment.DoctorUser.FirstName} {appointment.DoctorUser.LastName}" 
                : (appointment.LegacyDoctor != null ? appointment.LegacyDoctor.Name : "Unknown"),
            DoctorPhoneNumber = appointment.DoctorUser?.PhoneNumber ?? "",
            Specialty = appointment.DoctorUser?.Specialty ?? appointment.LegacyDoctor?.Specialty ?? "Unknown",
            Hospital = appointment.DoctorUser?.Hospital ?? appointment.LegacyDoctor?.Hospital ?? "Unknown",
            AppointmentDate = appointment.AppointmentDate,
            Status = appointment.Status,
            PatientNotes = appointment.PatientNotes,
            DoctorNotes = appointment.DoctorNotes,
            AppointmentType = appointment.AppointmentType,
            ConsultationFee = appointment.ConsultationFee
        };
    }

    public async Task<bool> DeleteAppointmentAsync(int id)
    {
        var userId = GetUserId();
        var appointment = await _appointmentRepository.GetByIdAsync(id);

        if (appointment == null || appointment.UserId != userId)
            return false;

        await _appointmentRepository.DeleteAsync(id);
        return true;
    }

    public async Task<HotelBookingDto> BookHotelAsync(CreateHotelBookingDto bookingDto)
    {
        var userId = GetUserId();
        var hotel = await _hotelRepository.GetByIdAsync(bookingDto.HotelId);
        if (hotel == null)
            throw new ArgumentException("Hotel not found");

        var nights = (bookingDto.CheckOutDate - bookingDto.CheckInDate).Days;
        var totalPrice = hotel.PricePerNight * nights;

        var booking = new HotelBooking
        {
            UserId = userId,
            HotelId = bookingDto.HotelId,
            CheckInDate = bookingDto.CheckInDate,
            CheckOutDate = bookingDto.CheckOutDate,
            NumberOfGuests = bookingDto.NumberOfGuests,
            RoomType = bookingDto.RoomType,
            TotalPrice = totalPrice,
            SpecialRequests = bookingDto.SpecialRequests,
            Status = "Confirmed"
        };

        await _hotelBookingRepository.CreateAsync(booking);

        return new HotelBookingDto
        {
            Id = booking.Id,
            HotelId = hotel.Id,
            HotelName = hotel.Name,
            CheckInDate = booking.CheckInDate,
            CheckOutDate = booking.CheckOutDate,
            NumberOfGuests = booking.NumberOfGuests,
            RoomType = booking.RoomType,
            TotalPrice = booking.TotalPrice,
            Status = booking.Status,
            SpecialRequests = booking.SpecialRequests
        };
    }

    public async Task<List<HotelBookingDto>> GetUserHotelBookingsAsync()
    {
        var userId = GetUserId();
        var bookings = await _hotelBookingRepository.GetByUserIdAsync(userId);

        return bookings.Select(b => new HotelBookingDto
        {
            Id = b.Id,
            HotelId = b.HotelId,
            HotelName = b.Hotel.Name,
            CheckInDate = b.CheckInDate,
            CheckOutDate = b.CheckOutDate,
            NumberOfGuests = b.NumberOfGuests,
            RoomType = b.RoomType,
            TotalPrice = b.TotalPrice,
            Status = b.Status,
            SpecialRequests = b.SpecialRequests
        }).ToList();
    }

    public async Task<HotelBookingDto?> UpdateHotelBookingAsync(int id, CreateHotelBookingDto updateDto)
    {
        var userId = GetUserId();
        var booking = await _hotelBookingRepository.GetByIdAsync(id);

        if (booking == null || booking.UserId != userId)
            return null;

        var hotel = await _hotelRepository.GetByIdAsync(updateDto.HotelId);
        if (hotel == null)
            return null;

        var nights = (updateDto.CheckOutDate - updateDto.CheckInDate).Days;
        var totalPrice = hotel.PricePerNight * nights;

        booking.HotelId = updateDto.HotelId;
        booking.CheckInDate = updateDto.CheckInDate;
        booking.CheckOutDate = updateDto.CheckOutDate;
        booking.NumberOfGuests = updateDto.NumberOfGuests;
        booking.RoomType = updateDto.RoomType;
        booking.TotalPrice = totalPrice;
        booking.SpecialRequests = updateDto.SpecialRequests;

        await _hotelBookingRepository.UpdateAsync(booking);

        return new HotelBookingDto
        {
            Id = booking.Id,
            HotelId = hotel.Id,
            HotelName = hotel.Name,
            CheckInDate = booking.CheckInDate,
            CheckOutDate = booking.CheckOutDate,
            NumberOfGuests = booking.NumberOfGuests,
            RoomType = booking.RoomType,
            TotalPrice = booking.TotalPrice,
            Status = booking.Status,
            SpecialRequests = booking.SpecialRequests
        };
    }

    public async Task<bool> DeleteHotelBookingAsync(int id)
    {
        var userId = GetUserId();
        var booking = await _hotelBookingRepository.GetByIdAsync(id);

        if (booking == null || booking.UserId != userId)
            return false;

        await _hotelBookingRepository.DeleteAsync(id);
        return true;
    }

    public async Task<TransportBookingDto> BookTransportAsync(CreateTransportBookingDto bookingDto)
    {
        var userId = GetUserId();
        var transport = await _transportRepository.GetByIdAsync(bookingDto.TransportId);
        if (transport == null)
            throw new ArgumentException("Transport not found");

        var booking = new TransportBooking
        {
            UserId = userId,
            TransportId = bookingDto.TransportId,
            PickupDateTime = bookingDto.PickupDateTime,
            PickupLocation = bookingDto.PickupLocation,
            DropoffLocation = bookingDto.DropoffLocation,
            NumberOfPassengers = bookingDto.NumberOfPassengers,
            TotalPrice = transport.PricePerTrip,
            SpecialRequests = bookingDto.SpecialRequests,
            Status = "Confirmed"
        };

        await _transportBookingRepository.CreateAsync(booking);

        return new TransportBookingDto
        {
            Id = booking.Id,
            TransportId = transport.Id,
            VehicleType = transport.VehicleType,
            PickupDateTime = booking.PickupDateTime,
            PickupLocation = booking.PickupLocation,
            DropoffLocation = booking.DropoffLocation,
            NumberOfPassengers = booking.NumberOfPassengers,
            TotalPrice = booking.TotalPrice,
            Status = booking.Status
        };
    }

    public async Task<List<TransportBookingDto>> GetUserTransportBookingsAsync()
    {
        var userId = GetUserId();
        var bookings = await _transportBookingRepository.GetByUserIdAsync(userId);

        return bookings.Select(b => new TransportBookingDto
        {
            Id = b.Id,
            TransportId = b.TransportId,
            VehicleType = b.Transport.VehicleType,
            PickupDateTime = b.PickupDateTime,
            PickupLocation = b.PickupLocation,
            DropoffLocation = b.DropoffLocation,
            NumberOfPassengers = b.NumberOfPassengers,
            TotalPrice = b.TotalPrice,
            Status = b.Status
        }).ToList();
    }

    public async Task<TransportBookingDto?> UpdateTransportBookingAsync(int id, CreateTransportBookingDto updateDto)
    {
        var userId = GetUserId();
        var booking = await _transportBookingRepository.GetByIdAsync(id);

        if (booking == null || booking.UserId != userId)
            return null;

        var transport = await _transportRepository.GetByIdAsync(updateDto.TransportId);
        if (transport == null)
            return null;

        booking.TransportId = updateDto.TransportId;
        booking.PickupDateTime = updateDto.PickupDateTime;
        booking.PickupLocation = updateDto.PickupLocation;
        booking.DropoffLocation = updateDto.DropoffLocation;
        booking.NumberOfPassengers = updateDto.NumberOfPassengers;
        booking.TotalPrice = transport.PricePerTrip;
        booking.SpecialRequests = updateDto.SpecialRequests;

        await _transportBookingRepository.UpdateAsync(booking);

        return new TransportBookingDto
        {
            Id = booking.Id,
            TransportId = transport.Id,
            VehicleType = transport.VehicleType,
            PickupDateTime = booking.PickupDateTime,
            PickupLocation = booking.PickupLocation,
            DropoffLocation = booking.DropoffLocation,
            NumberOfPassengers = booking.NumberOfPassengers,
            TotalPrice = booking.TotalPrice,
            Status = booking.Status
        };
    }

    public async Task<bool> DeleteTransportBookingAsync(int id)
    {
        var userId = GetUserId();
        var booking = await _transportBookingRepository.GetByIdAsync(id);

        if (booking == null || booking.UserId != userId)
            return false;

        await _transportBookingRepository.DeleteAsync(id);
        return true;
    }
}


