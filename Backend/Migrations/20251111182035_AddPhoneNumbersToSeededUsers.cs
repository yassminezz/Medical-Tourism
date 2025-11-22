using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace NileCareAPI.Migrations
{
    /// <inheritdoc />
    public partial class AddPhoneNumbersToSeededUsers : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Appointments",
                keyColumn: "Id",
                keyValue: 100,
                columns: new[] { "AppointmentDate", "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 11, 4, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(1216), new DateTime(2025, 11, 1, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(1228), new DateTime(2025, 11, 4, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(1229) });

            migrationBuilder.UpdateData(
                table: "Appointments",
                keyColumn: "Id",
                keyValue: 101,
                columns: new[] { "AppointmentDate", "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 10, 28, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(1235), new DateTime(2025, 10, 25, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(1237), new DateTime(2025, 10, 28, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(1237) });

            migrationBuilder.UpdateData(
                table: "Appointments",
                keyColumn: "Id",
                keyValue: 102,
                columns: new[] { "AppointmentDate", "CreatedAt" },
                values: new object[] { new DateTime(2025, 11, 16, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(1238), new DateTime(2025, 11, 9, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(1240) });

            migrationBuilder.UpdateData(
                table: "AspNetUsers",
                keyColumn: "Id",
                keyValue: "stefan-mueller-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "PhoneNumber", "SecurityStamp" },
                values: new object[] { "6e2e0cff-d950-46bd-b9a0-d54474b1bab9", "AQAAAAIAAYagAAAAELbCWOTzLt7Ns9DZt0GPh4eFguLTD7H4DJxApDydkXF9VvNrhrgCNDiXkDPjj+rY2g==", "+20 123 456 7890", "ed4b6712-6e0a-40c9-b63c-ac5f9790f289" });

            migrationBuilder.UpdateData(
                table: "DoctorUsers",
                keyColumn: "Id",
                keyValue: "dr-ahmed-hassan-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "PhoneNumber", "SecurityStamp" },
                values: new object[] { "96769749-fef0-4741-9d16-02ed871ccae9", "AQAAAAIAAYagAAAAEIBPIYV0Ey0wtWPvoSzKSPqZUf1vXCT+mmiu2BX+OoFbf7V+W+zKtxuC5gOwHp00Ag==", "+20 100 234 5678", "e1f6ac6c-c6d9-433a-be60-ade4ec6fb8ac" });

            migrationBuilder.UpdateData(
                table: "HotelBookings",
                keyColumn: "Id",
                keyValue: 100,
                columns: new[] { "CheckInDate", "CheckOutDate", "CreatedAt" },
                values: new object[] { new DateTime(2025, 11, 1, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(1283), new DateTime(2025, 11, 4, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(1284), new DateTime(2025, 10, 27, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(1292) });

            migrationBuilder.UpdateData(
                table: "HotelBookings",
                keyColumn: "Id",
                keyValue: 101,
                columns: new[] { "CheckInDate", "CheckOutDate", "CreatedAt" },
                values: new object[] { new DateTime(2025, 11, 14, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(1295), new DateTime(2025, 11, 18, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(1295), new DateTime(2025, 11, 8, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(1297) });

            migrationBuilder.UpdateData(
                table: "MedicalProfiles",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 11, 11, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(931), new DateTime(2025, 11, 11, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(931) });

            migrationBuilder.UpdateData(
                table: "TransportBookings",
                keyColumn: "Id",
                keyValue: 100,
                columns: new[] { "CreatedAt", "PickupDateTime" },
                values: new object[] { new DateTime(2025, 10, 27, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(1344), new DateTime(2025, 11, 1, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(1342) });

            migrationBuilder.UpdateData(
                table: "TransportBookings",
                keyColumn: "Id",
                keyValue: 101,
                columns: new[] { "CreatedAt", "PickupDateTime" },
                values: new object[] { new DateTime(2025, 11, 3, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(1348), new DateTime(2025, 11, 4, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(1346) });

            migrationBuilder.UpdateData(
                table: "TransportBookings",
                keyColumn: "Id",
                keyValue: 102,
                columns: new[] { "CreatedAt", "PickupDateTime" },
                values: new object[] { new DateTime(2025, 11, 9, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(1354), new DateTime(2025, 11, 16, 18, 20, 35, 118, DateTimeKind.Utc).AddTicks(1353) });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Appointments",
                keyColumn: "Id",
                keyValue: 100,
                columns: new[] { "AppointmentDate", "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 11, 4, 17, 37, 10, 53, DateTimeKind.Utc).AddTicks(9527), new DateTime(2025, 11, 1, 17, 37, 10, 53, DateTimeKind.Utc).AddTicks(9538), new DateTime(2025, 11, 4, 17, 37, 10, 53, DateTimeKind.Utc).AddTicks(9539) });

            migrationBuilder.UpdateData(
                table: "Appointments",
                keyColumn: "Id",
                keyValue: 101,
                columns: new[] { "AppointmentDate", "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 10, 28, 17, 37, 10, 53, DateTimeKind.Utc).AddTicks(9544), new DateTime(2025, 10, 25, 17, 37, 10, 53, DateTimeKind.Utc).AddTicks(9545), new DateTime(2025, 10, 28, 17, 37, 10, 53, DateTimeKind.Utc).AddTicks(9545) });

            migrationBuilder.UpdateData(
                table: "Appointments",
                keyColumn: "Id",
                keyValue: 102,
                columns: new[] { "AppointmentDate", "CreatedAt" },
                values: new object[] { new DateTime(2025, 11, 16, 17, 37, 10, 53, DateTimeKind.Utc).AddTicks(9547), new DateTime(2025, 11, 9, 17, 37, 10, 53, DateTimeKind.Utc).AddTicks(9548) });

            migrationBuilder.UpdateData(
                table: "AspNetUsers",
                keyColumn: "Id",
                keyValue: "stefan-mueller-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "PhoneNumber", "SecurityStamp" },
                values: new object[] { "f2e77ff7-d897-4e30-a573-9c340ae4dde9", "AQAAAAIAAYagAAAAEChm/pYHVBwYk7iyx9U9qRFTRCMdNiqVaugDVmq9+NDp1uRpLGExDvxs9O0vQjHRDw==", null, "1a8a66a4-ca1f-4a39-88e1-556dab28557b" });

            migrationBuilder.UpdateData(
                table: "DoctorUsers",
                keyColumn: "Id",
                keyValue: "dr-ahmed-hassan-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "PhoneNumber", "SecurityStamp" },
                values: new object[] { "b6c971e8-109a-44fa-b6cc-0655262bb60f", "AQAAAAIAAYagAAAAEMl15zSfecvWZTQyw/izBDWwPufQp+hep5OJtRhjvc/tuN/odjUb4FliDxn+eGmVhg==", null, "2023b1a2-5a8d-40d3-9d5f-6b4c027e8110" });

            migrationBuilder.UpdateData(
                table: "HotelBookings",
                keyColumn: "Id",
                keyValue: 100,
                columns: new[] { "CheckInDate", "CheckOutDate", "CreatedAt" },
                values: new object[] { new DateTime(2025, 11, 1, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1168), new DateTime(2025, 11, 4, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1171), new DateTime(2025, 10, 27, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1175) });

            migrationBuilder.UpdateData(
                table: "HotelBookings",
                keyColumn: "Id",
                keyValue: 101,
                columns: new[] { "CheckInDate", "CheckOutDate", "CreatedAt" },
                values: new object[] { new DateTime(2025, 11, 14, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1178), new DateTime(2025, 11, 18, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1178), new DateTime(2025, 11, 8, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1180) });

            migrationBuilder.UpdateData(
                table: "MedicalProfiles",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 11, 11, 17, 37, 10, 53, DateTimeKind.Utc).AddTicks(9294), new DateTime(2025, 11, 11, 17, 37, 10, 53, DateTimeKind.Utc).AddTicks(9294) });

            migrationBuilder.UpdateData(
                table: "TransportBookings",
                keyColumn: "Id",
                keyValue: 100,
                columns: new[] { "CreatedAt", "PickupDateTime" },
                values: new object[] { new DateTime(2025, 10, 27, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1357), new DateTime(2025, 11, 1, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1353) });

            migrationBuilder.UpdateData(
                table: "TransportBookings",
                keyColumn: "Id",
                keyValue: 101,
                columns: new[] { "CreatedAt", "PickupDateTime" },
                values: new object[] { new DateTime(2025, 11, 3, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1361), new DateTime(2025, 11, 4, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1360) });

            migrationBuilder.UpdateData(
                table: "TransportBookings",
                keyColumn: "Id",
                keyValue: 102,
                columns: new[] { "CreatedAt", "PickupDateTime" },
                values: new object[] { new DateTime(2025, 11, 9, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1371), new DateTime(2025, 11, 16, 17, 37, 10, 54, DateTimeKind.Utc).AddTicks(1369) });
        }
    }
}
