using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace NileCareAPI.Migrations
{
    /// <inheritdoc />
    public partial class UpdateDefaultProfilePicture : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "AspNetUsers",
                keyColumn: "Id",
                keyValue: "stefan-mueller-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "ProfilePicture", "SecurityStamp" },
                values: new object[] { "734816cc-63ce-4ef2-9698-568259f10b4e", "AQAAAAIAAYagAAAAEKxD6DJmUWJ1gS/sBCkDDRz8iWj6AH6cn4QV0uw5u3YXMCOu6lTiAmjPWyPpACefoA==", "https://avatar.iran.liara.run/public/10", "feb04b90-38de-4bdd-94a6-548cd2ed0602" });

            migrationBuilder.UpdateData(
                table: "DoctorUsers",
                keyColumn: "Id",
                keyValue: "dr-ahmed-hassan-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "SecurityStamp" },
                values: new object[] { "687c34a1-d519-4053-aa9d-568a3e5ee829", "AQAAAAIAAYagAAAAEEVcoCAUwJK84ofrzufjCzT2k6Jjy9iPaAUAx53ozKTdGwXlOVAyzyEcpZhIP2/G9A==", "1854b3f3-8d32-42a7-ac6b-11a801756603" });

            migrationBuilder.UpdateData(
                table: "MedicalProfiles",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 11, 10, 21, 56, 26, 696, DateTimeKind.Utc).AddTicks(2548), new DateTime(2025, 11, 10, 21, 56, 26, 696, DateTimeKind.Utc).AddTicks(2548) });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "AspNetUsers",
                keyColumn: "Id",
                keyValue: "stefan-mueller-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "ProfilePicture", "SecurityStamp" },
                values: new object[] { "07c563c9-3777-4232-ab1e-cac9911ad7cd", "AQAAAAIAAYagAAAAED2uyokCU0ptiB+IvWSth/akjb1XqNMVZg3MqSpq//QirAzM5EORl88JRFVqWYfbxA==", "https://via.placeholder.com/150?text=Patient", "1c030002-d991-4657-96e6-cc6dca419e0b" });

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
    }
}
