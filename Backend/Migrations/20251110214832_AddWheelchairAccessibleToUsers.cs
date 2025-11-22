using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace NileCareAPI.Migrations
{
    /// <inheritdoc />
    public partial class AddWheelchairAccessibleToUsers : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<bool>(
                name: "IsWheelchairAccessible",
                table: "AspNetUsers",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.UpdateData(
                table: "AspNetUsers",
                keyColumn: "Id",
                keyValue: "stefan-mueller-id",
                columns: new[] { "ConcurrencyStamp", "IsWheelchairAccessible", "PasswordHash", "SecurityStamp" },
                values: new object[] { "07c563c9-3777-4232-ab1e-cac9911ad7cd", false, "AQAAAAIAAYagAAAAED2uyokCU0ptiB+IvWSth/akjb1XqNMVZg3MqSpq//QirAzM5EORl88JRFVqWYfbxA==", "1c030002-d991-4657-96e6-cc6dca419e0b" });

            migrationBuilder.UpdateData(
                table: "DoctorUsers",
                keyColumn: "Id",
                keyValue: "dr-ahmed-hassan-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "SecurityStamp" },
                values: new object[] { "b27e8e68-fad3-473d-816c-84336cb920d9", "AQAAAAIAAYagAAAAEDlh47kQY+HXK8I5leImsVXAP+Wx2Hl9UI3JZYOj1bOiR6q3M7NmnsLZNQGlk/C1xw==", "8176bcb5-3bd6-4b0e-a15e-6b4a9fba2378" });

            migrationBuilder.UpdateData(
                table: "MedicalProfiles",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 11, 10, 21, 48, 32, 469, DateTimeKind.Utc).AddTicks(6663), new DateTime(2025, 11, 10, 21, 48, 32, 469, DateTimeKind.Utc).AddTicks(6670) });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IsWheelchairAccessible",
                table: "AspNetUsers");

            migrationBuilder.UpdateData(
                table: "AspNetUsers",
                keyColumn: "Id",
                keyValue: "stefan-mueller-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "SecurityStamp" },
                values: new object[] { "df6ef7fb-12d8-4484-83f0-6bd9c86740ab", "AQAAAAIAAYagAAAAEIRmw2NuyP+XipcXRaMD5HbLrdn25/PeJNCPZQiNxD1BnFq0AbwaPIQsjrKq3kZ8Ow==", "42398588-a4c2-4627-8a93-3261962619da" });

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
    }
}
