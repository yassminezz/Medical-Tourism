using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace NileCareAPI.Migrations
{
    /// <inheritdoc />
    public partial class AddProfilePictureToUsers : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ProfilePicture",
                table: "AspNetUsers",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.UpdateData(
                table: "AspNetUsers",
                keyColumn: "Id",
                keyValue: "stefan-mueller-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "ProfilePicture", "SecurityStamp" },
                values: new object[] { "df6ef7fb-12d8-4484-83f0-6bd9c86740ab", "AQAAAAIAAYagAAAAEIRmw2NuyP+XipcXRaMD5HbLrdn25/PeJNCPZQiNxD1BnFq0AbwaPIQsjrKq3kZ8Ow==", "https://via.placeholder.com/150?text=Patient", "42398588-a4c2-4627-8a93-3261962619da" });

            migrationBuilder.UpdateData(
                table: "DoctorUsers",
                keyColumn: "Id",
                keyValue: "dr-ahmed-hassan-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "SecurityStamp" },
                values: new object[] { "8ce3ec25-7d6f-46e1-a27b-a183878bb9ec", "AQAAAAIAAYagAAAAEFD/UKkESRK/mhiYEK4aGZazj74BWkjvDr3U/3olfTB27UTbFkWr0phetH3IiPNy5g==", "f802c8d6-4e99-4278-b483-a9461ea88e20" });

            migrationBuilder.UpdateData(
                table: "MedicalProfiles",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 11, 10, 21, 44, 59, 806, DateTimeKind.Utc).AddTicks(9005), new DateTime(2025, 11, 10, 21, 44, 59, 806, DateTimeKind.Utc).AddTicks(9008) });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ProfilePicture",
                table: "AspNetUsers");

            migrationBuilder.UpdateData(
                table: "AspNetUsers",
                keyColumn: "Id",
                keyValue: "stefan-mueller-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "SecurityStamp" },
                values: new object[] { "e606bd0d-7a2c-41f6-912e-030f935d3a1e", "AQAAAAIAAYagAAAAEHvPwdRS1KWEq649ssbfTAFHh8czGB9XXde+9Ubkj3EGWFZSHonHR4HtP8wjAS97FA==", "0c49963b-e55f-4006-80d2-09761b26f4e1" });

            migrationBuilder.UpdateData(
                table: "DoctorUsers",
                keyColumn: "Id",
                keyValue: "dr-ahmed-hassan-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "SecurityStamp" },
                values: new object[] { "a6a317c5-0023-4e25-8358-c60c0de4b45d", "AQAAAAIAAYagAAAAEJvDAKoQ8cbM0hF2Yff/9mBsVrijgX0ttNcS4//l4Nsn4zVkhY0k2xjBmTjNAEi0ZQ==", "8e78b982-8184-4c5a-9909-d2547b55ffae" });

            migrationBuilder.UpdateData(
                table: "MedicalProfiles",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 11, 10, 21, 1, 23, 378, DateTimeKind.Utc).AddTicks(16), new DateTime(2025, 11, 10, 21, 1, 23, 378, DateTimeKind.Utc).AddTicks(17) });
        }
    }
}
