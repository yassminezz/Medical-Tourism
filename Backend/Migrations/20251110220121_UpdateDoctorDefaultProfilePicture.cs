using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace NileCareAPI.Migrations
{
    /// <inheritdoc />
    public partial class UpdateDoctorDefaultProfilePicture : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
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

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "AspNetUsers",
                keyColumn: "Id",
                keyValue: "stefan-mueller-id",
                columns: new[] { "ConcurrencyStamp", "PasswordHash", "SecurityStamp" },
                values: new object[] { "734816cc-63ce-4ef2-9698-568259f10b4e", "AQAAAAIAAYagAAAAEKxD6DJmUWJ1gS/sBCkDDRz8iWj6AH6cn4QV0uw5u3YXMCOu6lTiAmjPWyPpACefoA==", "feb04b90-38de-4bdd-94a6-548cd2ed0602" });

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
    }
}
