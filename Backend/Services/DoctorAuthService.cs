using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;
using NileCareAPI.DTOs;
using NileCareAPI.Models;

namespace NileCareAPI.Services;

public class DoctorAuthService : IDoctorAuthService
{
    private readonly UserManager<DoctorUser> _userManager;
    private readonly SignInManager<DoctorUser> _signInManager;
    private readonly IConfiguration _configuration;

    public DoctorAuthService(
        UserManager<DoctorUser> userManager,
        SignInManager<DoctorUser> signInManager,
        IConfiguration configuration)
    {
        _userManager = userManager;
        _signInManager = signInManager;
        _configuration = configuration;
    }

    public async Task<DoctorDto?> RegisterAsync(DoctorRegisterDto registerDto)
    {
        var doctor = new DoctorUser
        {
            UserName = registerDto.Email,
            Email = registerDto.Email,
            FirstName = registerDto.FirstName,
            LastName = registerDto.LastName,
            PhoneNumber = registerDto.PhoneNumber,
            Specialty = registerDto.Specialty,
            SpecialtyTags = registerDto.SpecialtyTags,
            Hospital = registerDto.Hospital,
            City = registerDto.City,
            Languages = registerDto.Languages,
            ConsultationFee = registerDto.ConsultationFee,
            YearsOfExperience = registerDto.YearsOfExperience,
            Bio = registerDto.Bio,
            ImageUrl = string.IsNullOrWhiteSpace(registerDto.ImageUrl) 
                ? "https://avatar.iran.liara.run/public/10" 
                : registerDto.ImageUrl,
            IsAvailable = true
        };

        var result = await _userManager.CreateAsync(doctor, registerDto.Password);

        if (!result.Succeeded)
            return null;

        var token = GenerateJwtToken(doctor);

        return new DoctorDto
        {
            Id = doctor.Id,
            Email = doctor.Email ?? string.Empty,
            FirstName = doctor.FirstName,
            LastName = doctor.LastName,
            Specialty = doctor.Specialty,
            Hospital = doctor.Hospital,
            City = doctor.City,
            Languages = doctor.Languages,
            ConsultationFee = doctor.ConsultationFee,
            YearsOfExperience = doctor.YearsOfExperience,
            ImageUrl = doctor.ImageUrl,
            Token = token
        };
    }

    public async Task<DoctorDto?> LoginAsync(LoginDto loginDto)
    {
        var doctor = await _userManager.FindByEmailAsync(loginDto.Email);
        if (doctor == null)
            return null;

        var result = await _signInManager.CheckPasswordSignInAsync(doctor, loginDto.Password, false);
        if (!result.Succeeded)
            return null;

        var token = GenerateJwtToken(doctor);

        return new DoctorDto
        {
            Id = doctor.Id,
            Email = doctor.Email ?? string.Empty,
            FirstName = doctor.FirstName,
            LastName = doctor.LastName,
            Specialty = doctor.Specialty,
            Hospital = doctor.Hospital,
            City = doctor.City,
            Languages = doctor.Languages,
            ConsultationFee = doctor.ConsultationFee,
            YearsOfExperience = doctor.YearsOfExperience,
            ImageUrl = doctor.ImageUrl,
            Token = token
        };
    }

    private string GenerateJwtToken(DoctorUser doctor)
    {
        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, doctor.Id),
            new Claim(ClaimTypes.Email, doctor.Email ?? string.Empty),
            new Claim(ClaimTypes.Name, $"{doctor.FirstName} {doctor.LastName}"),
            new Claim(ClaimTypes.Role, "Doctor")
        };

        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["Jwt:Key"]!));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var token = new JwtSecurityToken(
            issuer: _configuration["Jwt:Issuer"],
            audience: _configuration["Jwt:Audience"],
            claims: claims,
            expires: DateTime.UtcNow.AddDays(7),
            signingCredentials: creds
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}


