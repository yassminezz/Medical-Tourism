using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace NileCareAPI.Migrations
{
    /// <inheritdoc />
    public partial class UpdateSeededUsersPhoneNumbers : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Appointments",
                keyColumn: "Id",
                keyValue: 100,
                columns: new[] { "AppointmentDate", "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 11, 4, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4358), new DateTime(2025, 11, 1, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4367), new DateTime(2025, 11, 4, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4367) });

            migrationBuilder.UpdateData(
                table: "Appointments",
                keyColumn: "Id",
                keyValue: 101,
                columns: new[] { "AppointmentDate", "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 10, 28, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4372), new DateTime(2025, 10, 25, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4373), new DateTime(2025, 10, 28, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4373) });

            migrationBuilder.UpdateData(
                table: "Appointments",
                keyColumn: "Id",
                keyValue: 102,
                columns: new[] { "AppointmentDate", "CreatedAt" },
                values: new object[] { new DateTime(2025, 11, 16, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4468), new DateTime(2025, 11, 9, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4470) });

            migrationBuilder.UpdateData(
                table: "AspNetUsers",
                keyColumn: "Id",
                keyValue: "stefan-mueller-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "SecurityStamp" },
                values: new object[] { "01ab600c-228f-442c-bfae-d3f3dccc70ac", "AQAAAAIAAYagAAAAEBFQIHlxQIrFvR9Tu6yrYKG/op9AiO+F//lMDyALoA8UkJmV3xxkzF8C2aJCH94U/w==", "de84408d-910a-40dd-a05c-22c6436f1f40" });

            migrationBuilder.UpdateData(
                table: "DoctorUsers",
                keyColumn: "Id",
                keyValue: "dr-ahmed-hassan-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "SecurityStamp" },
                values: new object[] { "690ac38d-013c-4c93-b33b-3b54c1fec5df", "AQAAAAIAAYagAAAAEPs2iyH5WfoVnDQiHG2WaNhaQC7zbTb7y/AKbn4FFPZiJk7GHKgdmIDAON8sQ3enDQ==", "b489c49c-38ad-4d94-af82-39c2393d1219" });

            migrationBuilder.UpdateData(
                table: "HotelBookings",
                keyColumn: "Id",
                keyValue: 100,
                columns: new[] { "CheckInDate", "CheckOutDate", "CreatedAt" },
                values: new object[] { new DateTime(2025, 11, 1, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4496), new DateTime(2025, 11, 4, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4497), new DateTime(2025, 10, 27, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4499) });

            migrationBuilder.UpdateData(
                table: "HotelBookings",
                keyColumn: "Id",
                keyValue: 101,
                columns: new[] { "CheckInDate", "CheckOutDate", "CreatedAt" },
                values: new object[] { new DateTime(2025, 11, 14, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4501), new DateTime(2025, 11, 18, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4502), new DateTime(2025, 11, 8, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4503) });

            migrationBuilder.UpdateData(
                table: "MedicalProfiles",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 11, 11, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4224), new DateTime(2025, 11, 11, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4225) });

            migrationBuilder.UpdateData(
                table: "TransportBookings",
                keyColumn: "Id",
                keyValue: 100,
                columns: new[] { "CreatedAt", "PickupDateTime" },
                values: new object[] { new DateTime(2025, 10, 27, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4534), new DateTime(2025, 11, 1, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4532) });

            migrationBuilder.UpdateData(
                table: "TransportBookings",
                keyColumn: "Id",
                keyValue: 101,
                columns: new[] { "CreatedAt", "PickupDateTime" },
                values: new object[] { new DateTime(2025, 11, 3, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4536), new DateTime(2025, 11, 4, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4535) });

            migrationBuilder.UpdateData(
                table: "TransportBookings",
                keyColumn: "Id",
                keyValue: 102,
                columns: new[] { "CreatedAt", "PickupDateTime" },
                values: new object[] { new DateTime(2025, 11, 9, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4539), new DateTime(2025, 11, 16, 18, 21, 13, 8, DateTimeKind.Utc).AddTicks(4538) });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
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
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "SecurityStamp" },
                values: new object[] { "6e2e0cff-d950-46bd-b9a0-d54474b1bab9", "AQAAAAIAAYagAAAAELbCWOTzLt7Ns9DZt0GPh4eFguLTD7H4DJxApDydkXF9VvNrhrgCNDiXkDPjj+rY2g==", "ed4b6712-6e0a-40c9-b63c-ac5f9790f289" });

            migrationBuilder.UpdateData(
                table: "DoctorUsers",
                keyColumn: "Id",
                keyValue: "dr-ahmed-hassan-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "SecurityStamp" },
                values: new object[] { "96769749-fef0-4741-9d16-02ed871ccae9", "AQAAAAIAAYagAAAAEIBPIYV0Ey0wtWPvoSzKSPqZUf1vXCT+mmiu2BX+OoFbf7V+W+zKtxuC5gOwHp00Ag==", "e1f6ac6c-c6d9-433a-be60-ade4ec6fb8ac" });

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
    }
}
