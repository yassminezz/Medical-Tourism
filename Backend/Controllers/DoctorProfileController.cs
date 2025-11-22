using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using NileCareAPI.Models;
using System.Security.Claims;

namespace NileCareAPI.Controllers;

[Authorize(Roles = "Doctor")]
[ApiController]
[Route("api/doctor/profile")]
public class DoctorProfileController : ControllerBase
{
    private readonly UserManager<DoctorUser> _userManager;

    public DoctorProfileController(UserManager<DoctorUser> userManager)
    {
        _userManager = userManager;
    }

    [HttpGet]
    public async Task<IActionResult> GetProfile()
    {
        var doctorId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (doctorId == null) return Unauthorized();

        var doctor = await _userManager.FindByIdAsync(doctorId);
        if (doctor == null) return NotFound();

        return Ok(new
        {
            id = doctor.Id,
            email = doctor.Email,
            firstName = doctor.FirstName,
            lastName = doctor.LastName,
            phoneNumber = doctor.PhoneNumber,
            specialty = doctor.Specialty,
            specialtyTags = doctor.SpecialtyTags,
            hospital = doctor.Hospital,
            city = doctor.City,
            languages = doctor.Languages,
            consultationFee = doctor.ConsultationFee,
            yearsOfExperience = doctor.YearsOfExperience,
            bio = doctor.Bio,
            imageUrl = doctor.ImageUrl,
            isAvailable = doctor.IsAvailable
        });
    }

    [HttpPut]
    public async Task<IActionResult> UpdateProfile([FromBody] UpdateDoctorProfileDto dto)
    {
        var doctorId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (doctorId == null) return Unauthorized();

        var doctor = await _userManager.FindByIdAsync(doctorId);
        if (doctor == null) return NotFound();

        doctor.FirstName = dto.FirstName;
        doctor.LastName = dto.LastName;
        doctor.PhoneNumber = dto.PhoneNumber;
        doctor.Specialty = dto.Specialty;
        doctor.SpecialtyTags = dto.SpecialtyTags;
        doctor.Hospital = dto.Hospital;
        doctor.City = dto.City;
        doctor.Languages = dto.Languages;
        doctor.ConsultationFee = dto.ConsultationFee;
        doctor.YearsOfExperience = dto.YearsOfExperience;
        doctor.Bio = dto.Bio;
        doctor.IsAvailable = dto.IsAvailable;
        
        if (!string.IsNullOrWhiteSpace(dto.ImageUrl))
            doctor.ImageUrl = dto.ImageUrl;

        var result = await _userManager.UpdateAsync(doctor);
        if (!result.Succeeded)
            return BadRequest(new { message = "Failed to update profile" });

        return Ok(new { message = "Profile updated successfully" });
    }

    [HttpDelete]
    public async Task<IActionResult> DeleteAccount()
    {
        var doctorId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (doctorId == null) return Unauthorized();

        var doctor = await _userManager.FindByIdAsync(doctorId);
        if (doctor == null) return NotFound();

        var result = await _userManager.DeleteAsync(doctor);
        if (!result.Succeeded)
            return BadRequest(new { message = "Failed to delete account" });

        return Ok(new { message = "Account deleted successfully" });
    }
}

public class UpdateDoctorProfileDto
{
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string PhoneNumber { get; set; } = string.Empty;
    public string Specialty { get; set; } = string.Empty;
    public string SpecialtyTags { get; set; } = string.Empty;
    public string Hospital { get; set; } = string.Empty;
    public string City { get; set; } = string.Empty;
    public string Languages { get; set; } = string.Empty;
    public decimal ConsultationFee { get; set; }
    public int YearsOfExperience { get; set; }
    public string Bio { get; set; } = string.Empty;
    public string ImageUrl { get; set; } = string.Empty;
    public bool IsAvailable { get; set; }
}

