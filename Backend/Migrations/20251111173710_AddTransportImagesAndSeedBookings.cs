using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace NileCareAPI.Migrations
{
    /// <inheritdoc />
    public partial class AddTransportImagesAndSeedBookings : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ImageUrl",
                table: "Transports",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.InsertData(
                table: "Appointments",
                columns: new[] { "Id", "AppointmentDate", "AppointmentType", "ConsultationFee", "CreatedAt", "DoctorNotes", "DoctorUserId", "LegacyDoctorId", "PatientNotes", "Status", "UpdatedAt", "UserId" },
                values: new object[,]
                {
                    { 100, new DateTime(2025, 11, 4, 17, 37, 10, 53, DateTimeKind.Utc).AddTicks(9527), "In-Person", 500m, new DateTime(2025, 11, 1, 17, 37, 10, 53, DateTimeKind.Utc).AddTicks(9538), "Patient responding well to medication. ECG shows improvement.", "dr-ahmed-hassan-id", null, "Follow-up for atrial fibrillation treatment", "Completed", new DateTime(2025, 11, 4, 17, 37, 10, 53, DateTimeKind.Utc).AddTicks(9539), "stefan-mueller-id" },
                    { 101, new DateTime(2025, 10, 28, 17, 37, 10, 53, DateTimeKind.Utc).AddTicks(9544), "In-Person", 450m, new DateTime(2025, 10, 25, 17, 37, 10, 53, DateTimeKind.Utc).AddTicks(9545), "Comprehensive cardiac evaluation completed. Recommended specialist referral.", null, 2, "Initial consultation", "Completed", new DateTime(2025, 10, 28, 17, 37, 10, 53, DateTimeKind.Utc).AddTicks(9545), "stefan-mueller-id" },
                    { 102, new DateTime(2025, 11, 16, 17, 37, 10, 53, DateTimeKind.Utc).AddTicks(9547), "In-Person", 500m, new DateTime(2025, 11, 9, 17, 37, 10, 53, DateTimeKind.Utc).AddTicks(9548), "", "dr-ahmed-hassan-id", null, "Pre-procedure consultation", "Confirmed", null, "stefan-mueller-id" }
                });

            migrationBuilder.UpdateData(
                table: "AspNetUsers",
                keyColumn: "Id",
                keyValue: "stefan-mueller-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "SecurityStamp" },
                values: new object[] { "f2e77ff7-d897-4e30-a573-9c340ae4dde9", "AQAAAAIAAYagAAAAEChm/pYHVBwYk7iyx9U9qRFTRCMdNiqVaugDVmq9+NDp1uRpLGExDvxs9O0vQjHRDw==", "1a8a66a4-ca1f-4a39-88e1-556dab28557b" });

            migrationBuilder.UpdateData(
                table: "DoctorUsers",
                keyColumn: "Id",
                keyValue: "dr-ahmed-hassan-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "SecurityStamp" },
                values: new object[] { "b6c971e8-109a-44fa-b6cc-0655262bb60f", "AQAAAAIAAYagAAAAEMl15zSfecvWZTQyw/izBDWwPufQp+hep5OJtRhjvc/tuN/odjUb4FliDxn+eGmVhg==", "2023b1a2-5a8d-40d3-9d5f-6b4c027e8110" });

            migrationBuilder.InsertData(
                table: "HotelBookings",
                columns: new[] { "Id", "CheckInDate", "CheckOutDate", "CreatedAt", "HotelId", "NumberOfGuests", "RoomType", "SpecialRequests", "Status", "TotalPrice", "UserId" },
                values: new object[,]
                {
                    { 100, new DateTime(2025, 11, 1, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1168), new DateTime(2025, 11, 4, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1171), new DateTime(2025, 10, 27, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1175), 1, 2, "Deluxe Accessible Room", "Ground floor room with roll-in shower", "Completed", 360m, "stefan-mueller-id" },
                    { 101, new DateTime(2025, 11, 14, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1178), new DateTime(2025, 11, 18, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1178), new DateTime(2025, 11, 8, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1180), 2, 1, "Standard Accessible Room", "Near elevator", "Confirmed", 380m, "stefan-mueller-id" }
                });

            migrationBuilder.UpdateData(
                table: "MedicalProfiles",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 11, 11, 17, 37, 10, 53, DateTimeKind.Utc).AddTicks(9294), new DateTime(2025, 11, 11, 17, 37, 10, 53, DateTimeKind.Utc).AddTicks(9294) });

            migrationBuilder.InsertData(
                table: "TransportBookings",
                columns: new[] { "Id", "CreatedAt", "DropoffLocation", "NumberOfPassengers", "PickupDateTime", "PickupLocation", "SpecialRequests", "Status", "TotalPrice", "TransportId", "UserId" },
                values: new object[,]
                {
                    { 100, new DateTime(2025, 10, 27, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1357), "Nile Plaza Hotel", 2, new DateTime(2025, 11, 1, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1353), "Cairo International Airport", "Wheelchair assistance needed", "Completed", 50m, 1, "stefan-mueller-id" },
                    { 101, new DateTime(2025, 11, 3, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1361), "Cairo Heart Institute", 1, new DateTime(2025, 11, 4, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1360), "Nile Plaza Hotel", "Wheelchair accessible required", "Completed", 50m, 1, "stefan-mueller-id" },
                    { 102, new DateTime(2025, 11, 9, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1371), "Cairo Heart Institute", 1, new DateTime(2025, 11, 16, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1369), "Cairo Grand Hotel", "", "Confirmed", 30m, 2, "stefan-mueller-id" }
                });

            migrationBuilder.UpdateData(
                table: "Transports",
                keyColumn: "Id",
                keyValue: 1,
                column: "ImageUrl",
                value: "/images/transport/wheelchair-van.jpg");

            migrationBuilder.UpdateData(
                table: "Transports",
                keyColumn: "Id",
                keyValue: 2,
                column: "ImageUrl",
                value: "/images/transport/sedan.jpg");

            migrationBuilder.InsertData(
                table: "Transports",
                columns: new[] { "Id", "Capacity", "Description", "Features", "ImageUrl", "PricePerTrip", "VehicleType", "WheelchairAccessible" },
                values: new object[] { 3, 6, "Premium SUV with extra space", "Leather Seats,Air Conditioning,WiFi,Professional Driver", "/images/transport/suv.jpg", 75m, "Luxury SUV", false });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Appointments",
                keyColumn: "Id",
                keyValue: 100);

            migrationBuilder.DeleteData(
                table: "Appointments",
                keyColumn: "Id",
                keyValue: 101);

            migrationBuilder.DeleteData(
                table: "Appointments",
                keyColumn: "Id",
                keyValue: 102);

            migrationBuilder.DeleteData(
                table: "HotelBookings",
                keyColumn: "Id",
                keyValue: 100);

            migrationBuilder.DeleteData(
                table: "HotelBookings",
                keyColumn: "Id",
                keyValue: 101);

            migrationBuilder.DeleteData(
                table: "TransportBookings",
                keyColumn: "Id",
                keyValue: 100);

            migrationBuilder.DeleteData(
                table: "TransportBookings",
                keyColumn: "Id",
                keyValue: 101);

            migrationBuilder.DeleteData(
                table: "TransportBookings",
                keyColumn: "Id",
                keyValue: 102);

            migrationBuilder.DeleteData(
                table: "Transports",
                keyColumn: "Id",
                keyValue: 3);

            migrationBuilder.DropColumn(
                name: "ImageUrl",
                table: "Transports");

            migrationBuilder.UpdateData(
                table: "AspNetUsers",
                keyColumn: "Id",
                keyValue: "stefan-mueller-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "SecurityStamp" },
                values: new object[] { "be89e5ce-a208-4cc4-9b4a-f97f6f596518", "AQAAAAIAAYagAAAAEPeDViScd9Gb7g8UKi8pXLLpLEJzQYspbrlaC98WuzxAhfq0DAT5jfILWPoLhR3RbQ==", "b1260995-edd9-484a-a10f-0b9491c50889" });

            migrationBuilder.UpdateData(
                table: "DoctorUsers",
                keyColumn: "Id",
                keyValue: "dr-ahmed-hassan-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "SecurityStamp" },
                values: new object[] { "4ce26801-ea33-4390-82f3-2b0c51576003", "AQAAAAIAAYagAAAAEIoMvjh5Aze3vw8MhYCG44sp0SwoUWnE+odJywJxKlv5BeYc4PdKWlOYI61H4uR09Q==", "2961b35e-43ef-47d9-803f-6e39d3cd1784" });

            migrationBuilder.UpdateData(
                table: "MedicalProfiles",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 11, 10, 22, 1, 20, 552, DateTimeKind.Utc).AddTicks(9020), new DateTime(2025, 11, 10, 22, 1, 20, 552, DateTimeKind.Utc).AddTicks(9021) });
        }
    }
}
