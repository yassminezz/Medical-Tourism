using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using NileCareAPI.Models;

namespace NileCareAPI.Data;

public class NileCareDbContextV2 : IdentityDbContext<ApplicationUser>
{
    public NileCareDbContextV2(DbContextOptions<NileCareDbContextV2> options) : base(options) { }

    public DbSet<DoctorUser> DoctorUsers { get; set; }
    public DbSet<MedicalProfile> MedicalProfiles { get; set; }
    public DbSet<Doctor> Doctors { get; set; }
    public DbSet<Hotel> Hotels { get; set; }
    public DbSet<Transport> Transports { get; set; }
    public DbSet<Appointment> Appointments { get; set; }
    public DbSet<HotelBooking> HotelBookings { get; set; }
    public DbSet<TransportBooking> TransportBookings { get; set; }
    public DbSet<ChatMessage> ChatMessages { get; set; }
    public DbSet<MedicalRecord> MedicalRecords { get; set; }

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<DoctorUser>().ToTable("DoctorUsers");

        builder.Entity<ApplicationUser>()
            .HasOne(u => u.MedicalProfile)
            .WithOne(m => m.User)
            .HasForeignKey<MedicalProfile>(m => m.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.Entity<Appointment>()
            .HasOne(a => a.User)
            .WithMany(u => u.Appointments)
            .HasForeignKey(a => a.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.Entity<Appointment>()
            .HasOne(a => a.DoctorUser)
            .WithMany(d => d.Appointments)
            .HasForeignKey(a => a.DoctorUserId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.Entity<Appointment>()
            .HasOne(a => a.LegacyDoctor)
            .WithMany(d => d.Appointments)
            .HasForeignKey(a => a.LegacyDoctorId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.Entity<HotelBooking>()
            .HasOne(hb => hb.User)
            .WithMany(u => u.HotelBookings)
            .HasForeignKey(hb => hb.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.Entity<HotelBooking>()
            .HasOne(hb => hb.Hotel)
            .WithMany()
            .HasForeignKey(hb => hb.HotelId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.Entity<TransportBooking>()
            .HasOne(tb => tb.User)
            .WithMany(u => u.TransportBookings)
            .HasForeignKey(tb => tb.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.Entity<TransportBooking>()
            .HasOne(tb => tb.Transport)
            .WithMany()
            .HasForeignKey(tb => tb.TransportId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.Entity<ChatMessage>()
            .HasOne(cm => cm.Patient)
            .WithMany(u => u.ChatMessages)
            .HasForeignKey(cm => cm.PatientId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.Entity<ChatMessage>()
            .HasOne(cm => cm.Doctor)
            .WithMany(d => d.ChatMessages)
            .HasForeignKey(cm => cm.DoctorId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.Entity<MedicalRecord>()
            .HasOne(mr => mr.User)
            .WithMany(u => u.MedicalRecords)
            .HasForeignKey(mr => mr.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        SeedData(builder);
    }

    private void SeedData(ModelBuilder builder)
    {
        var patientHasher = new PasswordHasher<ApplicationUser>();
        var doctorHasher = new PasswordHasher<DoctorUser>();
        var stefanId = "stefan-mueller-id";
        var doctorId = "dr-ahmed-hassan-id";

        var stefan = new ApplicationUser
        {
            Id = stefanId,
            UserName = "stefan.mueller@email.com",
            NormalizedUserName = "STEFAN.MUELLER@EMAIL.COM",
            Email = "stefan.mueller@email.com",
            NormalizedEmail = "STEFAN.MUELLER@EMAIL.COM",
            EmailConfirmed = true,
            FirstName = "Stefan",
            LastName = "Mueller",
            PhoneNumber = "+20 123 456 7890",
            SecurityStamp = Guid.NewGuid().ToString()
        };
        stefan.PasswordHash = patientHasher.HashPassword(stefan, "Password123!");

        var drAhmed = new DoctorUser
        {
            Id = doctorId,
            UserName = "dr.ahmed@nileheart.com",
            NormalizedUserName = "DR.AHMED@NILEHEART.COM",
            Email = "dr.ahmed@nileheart.com",
            NormalizedEmail = "DR.AHMED@NILEHEART.COM",
            EmailConfirmed = true,
            FirstName = "Ahmed",
            LastName = "Hassan",
            PhoneNumber = "+20 100 234 5678",
            Specialty = "Cardiology",
            SpecialtyTags = "Atrial Fibrillation,Cardiac Ablation,Heart Arrhythmia,Cardiovascular",
            Hospital = "Cairo Heart Institute",
            City = "Cairo",
            Languages = "Arabic,English,German",
            ConsultationFee = 500,
            YearsOfExperience = 18,
            Bio = "Leading cardiac electrophysiologist specializing in atrial fibrillation treatment",
            ImageUrl = "/images/doctors/dr-ahmed-hassan.jpg",
            IsAvailable = true,
            SecurityStamp = Guid.NewGuid().ToString()
        };
        drAhmed.PasswordHash = doctorHasher.HashPassword(drAhmed, "Doctor123!");

        builder.Entity<ApplicationUser>().HasData(stefan);
        builder.Entity<DoctorUser>().HasData(drAhmed);

        builder.Entity<MedicalProfile>().HasData(new MedicalProfile
        {
            Id = 1,
            UserId = stefanId,
            MedicalConditions = "Atrial Fibrillation",
            AccessibilityNeeds = "Wheelchair access required",
            TreatmentHistory = "Diagnosed 2023, currently on blood thinners",
            ConsentGiven = true,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        });

        builder.Entity<Doctor>().HasData(
            new Doctor
            {
                Id = 1,
                Name = "Dr. Ahmed Hassan",
                Specialty = "Cardiology",
                SpecialtyTags = "Atrial Fibrillation,Cardiac Ablation,Heart Arrhythmia,Cardiovascular",
                Hospital = "Cairo Heart Institute",
                City = "Cairo",
                Languages = "Arabic,English,German",
                ConsultationFee = 500,
                YearsOfExperience = 18,
                Rating = 4.9,
                Bio = "Leading cardiac electrophysiologist",
                ImageUrl = "/images/doctors/dr-ahmed-hassan.jpg"
            },
            new Doctor
            {
                Id = 2,
                Name = "Dr. Fatima El-Sayed",
                Specialty = "Cardiology",
                SpecialtyTags = "Heart Disease,Cardiology,Preventive Cardiology",
                Hospital = "Nile Medical Center",
                City = "Cairo",
                Languages = "Arabic,English,French",
                ConsultationFee = 450,
                YearsOfExperience = 15,
                Rating = 4.7,
                Bio = "Experienced cardiologist",
                ImageUrl = "/images/doctors/dr-fatima-elsayed.jpg"
            }
        );

        builder.Entity<Hotel>().HasData(
            new Hotel
            {
                Id = 1,
                Name = "Nile Plaza Hotel",
                City = "Cairo",
                Address = "12 Corniche El Nil, Downtown Cairo",
                PricePerNight = 120,
                Rating = 4.5,
                WheelchairAccessible = true,
                RollInShower = true,
                ElevatorAccess = true,
                GrabBars = true,
                Amenities = "Free WiFi,Pool,Gym,Restaurant,Room Service",
                ImageUrl = "/images/hotels/nile-plaza.jpg",
                Description = "Luxury hotel with full accessibility"
            },
            new Hotel
            {
                Id = 2,
                Name = "Cairo Grand",
                City = "Cairo",
                Address = "45 Tahrir Square, Cairo",
                PricePerNight = 95,
                Rating = 4.2,
                WheelchairAccessible = true,
                RollInShower = false,
                ElevatorAccess = true,
                GrabBars = true,
                Amenities = "Free WiFi,Restaurant",
                ImageUrl = "/images/hotels/cairo-grand.jpg",
                Description = "Comfortable hotel in central Cairo"
            }
        );

        builder.Entity<Transport>().HasData(
            new Transport
            {
                Id = 1,
                VehicleType = "Wheelchair Accessible Van",
                WheelchairAccessible = true,
                Capacity = 4,
                PricePerTrip = 50,
                Description = "Spacious van with hydraulic lift",
                Features = "Hydraulic Lift,Wheelchair Locks,Air Conditioning",
                ImageUrl = "/images/transport/wheelchair-van.jpg"
            },
            new Transport
            {
                Id = 2,
                VehicleType = "Standard Sedan",
                WheelchairAccessible = false,
                Capacity = 4,
                PricePerTrip = 30,
                Description = "Comfortable sedan",
                Features = "Air Conditioning,Professional Driver",
                ImageUrl = "/images/transport/sedan.jpg"
            },
            new Transport
            {
                Id = 3,
                VehicleType = "Luxury SUV",
                WheelchairAccessible = false,
                Capacity = 6,
                PricePerTrip = 75,
                Description = "Premium SUV with extra space",
                Features = "Leather Seats,Air Conditioning,WiFi,Professional Driver",
                ImageUrl = "/images/transport/suv.jpg"
            }
        );

        builder.Entity<Appointment>().HasData(
            new Appointment
            {
                Id = 100,
                UserId = stefanId,
                DoctorUserId = doctorId,
                AppointmentDate = DateTime.UtcNow.AddDays(-7),
                Status = "Completed",
                PatientNotes = "Follow-up for atrial fibrillation treatment",
                DoctorNotes = "Patient responding well to medication. ECG shows improvement.",
                AppointmentType = "In-Person",
                ConsultationFee = 500,
                CreatedAt = DateTime.UtcNow.AddDays(-10),
                UpdatedAt = DateTime.UtcNow.AddDays(-7)
            },
            new Appointment
            {
                Id = 101,
                UserId = stefanId,
                LegacyDoctorId = 2,
                AppointmentDate = DateTime.UtcNow.AddDays(-14),
                Status = "Completed",
                PatientNotes = "Initial consultation",
                DoctorNotes = "Comprehensive cardiac evaluation completed. Recommended specialist referral.",
                AppointmentType = "In-Person",
                ConsultationFee = 450,
                CreatedAt = DateTime.UtcNow.AddDays(-17),
                UpdatedAt = DateTime.UtcNow.AddDays(-14)
            },
            new Appointment
            {
                Id = 102,
                UserId = stefanId,
                DoctorUserId = doctorId,
                AppointmentDate = DateTime.UtcNow.AddDays(5),
                Status = "Confirmed",
                PatientNotes = "Pre-procedure consultation",
                DoctorNotes = "",
                AppointmentType = "In-Person",
                ConsultationFee = 500,
                CreatedAt = DateTime.UtcNow.AddDays(-2)
            }
        );

        builder.Entity<HotelBooking>().HasData(
            new HotelBooking
            {
                Id = 100,
                UserId = stefanId,
                HotelId = 1,
                CheckInDate = DateTime.UtcNow.AddDays(-10),
                CheckOutDate = DateTime.UtcNow.AddDays(-7),
                NumberOfGuests = 2,
                RoomType = "Deluxe Accessible Room",
                TotalPrice = 360,
                Status = "Completed",
                SpecialRequests = "Ground floor room with roll-in shower",
                CreatedAt = DateTime.UtcNow.AddDays(-15)
            },
            new HotelBooking
            {
                Id = 101,
                UserId = stefanId,
                HotelId = 2,
                CheckInDate = DateTime.UtcNow.AddDays(3),
                CheckOutDate = DateTime.UtcNow.AddDays(7),
                NumberOfGuests = 1,
                RoomType = "Standard Accessible Room",
                TotalPrice = 380,
                Status = "Confirmed",
                SpecialRequests = "Near elevator",
                CreatedAt = DateTime.UtcNow.AddDays(-3)
            }
        );

        builder.Entity<TransportBooking>().HasData(
            new TransportBooking
            {
                Id = 100,
                UserId = stefanId,
                TransportId = 1,
                PickupDateTime = DateTime.UtcNow.AddDays(-10),
                PickupLocation = "Cairo International Airport",
                DropoffLocation = "Nile Plaza Hotel",
                NumberOfPassengers = 2,
                TotalPrice = 50,
                Status = "Completed",
                SpecialRequests = "Wheelchair assistance needed",
                CreatedAt = DateTime.UtcNow.AddDays(-15)
            },
            new TransportBooking
            {
                Id = 101,
                UserId = stefanId,
                TransportId = 1,
                PickupDateTime = DateTime.UtcNow.AddDays(-7),
                PickupLocation = "Nile Plaza Hotel",
                DropoffLocation = "Cairo Heart Institute",
                NumberOfPassengers = 1,
                TotalPrice = 50,
                Status = "Completed",
                SpecialRequests = "Wheelchair accessible required",
                CreatedAt = DateTime.UtcNow.AddDays(-8)
            },
            new TransportBooking
            {
                Id = 102,
                UserId = stefanId,
                TransportId = 2,
                PickupDateTime = DateTime.UtcNow.AddDays(5),
                PickupLocation = "Cairo Grand Hotel",
                DropoffLocation = "Cairo Heart Institute",
                NumberOfPassengers = 1,
                TotalPrice = 30,
                Status = "Confirmed",
                SpecialRequests = "",
                CreatedAt = DateTime.UtcNow.AddDays(-2)
            }
        );
    }
}


