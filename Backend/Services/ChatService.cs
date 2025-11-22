using System.Security.Claims;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Memory;
using NileCareAPI.DTOs;
using NileCareAPI.Models;
using NileCareAPI.Repositories;
using NileCareAPI.Data;

namespace NileCareAPI.Services;

public class ChatService : IChatService
{
    private readonly IHttpContextAccessor _httpContextAccessor;
    private readonly IChatMessageRepository _chatMessageRepository;
    private readonly NileCareDbContextV2 _context;
    private readonly IMemoryCache _cache;

    public ChatService(
        IHttpContextAccessor httpContextAccessor,
        IChatMessageRepository chatMessageRepository,
        NileCareDbContextV2 context,
        IMemoryCache cache)
    {
        _httpContextAccessor = httpContextAccessor;
        _chatMessageRepository = chatMessageRepository;
        _context = context;
        _cache = cache;
    }

    private string GetUserId()
    {
        return _httpContextAccessor.HttpContext?.User.FindFirst(ClaimTypes.NameIdentifier)?.Value
            ?? throw new UnauthorizedAccessException();
    }

    private bool IsDoctor()
    {
        return _httpContextAccessor.HttpContext?.User.IsInRole("Doctor") ?? false;
    }

    public async Task SendMessageAsync(SendMessageDto messageDto, bool isDoctor)
    {
        var userId = GetUserId();

        var chatMessage = new ChatMessage
        {
            Message = messageDto.Message,
            IsRead = false,
            CreatedAt = DateTime.UtcNow,
            PatientId = isDoctor ? messageDto.RecipientId : userId,
            DoctorId = isDoctor ? userId : messageDto.RecipientId,
            SenderType = isDoctor ? "Doctor" : "Patient"
        };

        await _chatMessageRepository.CreateAsync(chatMessage);
    }

    public async Task<List<ChatMessageDto>> GetConversationAsync(string otherUserId, int? lastMessageId)
    {
        var userId = GetUserId();
        var isDoctor = IsDoctor();

        var query = _context.ChatMessages.AsNoTracking();

        if (isDoctor)
            query = query.Where(m => m.PatientId == otherUserId && m.DoctorId == userId);
        else
            query = query.Where(m => m.PatientId == userId && m.DoctorId == otherUserId);

        if (lastMessageId.HasValue)
            query = query.Where(m => m.Id > lastMessageId.Value);

        var messages = await query
            .OrderBy(m => m.Id)
            .Take(50)
            .ToListAsync();

        if (!messages.Any())
            return new List<ChatMessageDto>();

        var patientId = messages.First().PatientId;
        var doctorId = messages.First().DoctorId;

        var patient = await _cache.GetOrCreateAsync($"user_{patientId}", async entry =>
        {
            entry.AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(5);
            return await _context.Users.AsNoTracking()
                .Where(u => u.Id == patientId)
                .Select(u => new { u.FirstName, u.LastName, u.ProfilePicture })
                .FirstOrDefaultAsync();
        });

        var doctor = await _cache.GetOrCreateAsync($"doctor_{doctorId}", async entry =>
        {
            entry.AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(5);
            return await _context.DoctorUsers.AsNoTracking()
                .Where(d => d.Id == doctorId)
                .Select(d => new { d.FirstName, d.LastName, d.ImageUrl })
                .FirstOrDefaultAsync();
        });

        return messages.Select(m => new ChatMessageDto
        {
            Id = m.Id,
            PatientId = m.PatientId,
            PatientName = patient != null ? $"{patient.FirstName} {patient.LastName}" : "Patient",
            PatientProfilePicture = patient?.ProfilePicture,
            DoctorId = m.DoctorId,
            DoctorName = doctor != null ? $"Dr. {doctor.FirstName} {doctor.LastName}" : "Doctor",
            DoctorProfilePicture = doctor?.ImageUrl,
            Message = m.Message,
            SenderType = m.SenderType,
            IsRead = m.IsRead,
            CreatedAt = m.CreatedAt
        }).ToList();
    }

    public async Task<List<ChatMessageDto>> GetAllConversationsAsync()
    {
        var messages = await _chatMessageRepository.GetUserConversationsAsync(GetUserId(), IsDoctor());

        return messages.Select(m => new ChatMessageDto
        {
            Id = m.Id,
            PatientId = m.PatientId,
            DoctorId = m.DoctorId,
            Message = m.Message,
            SenderType = m.SenderType,
            IsRead = m.IsRead,
            CreatedAt = m.CreatedAt
        }).ToList();
    }

    public async Task MarkAsReadAsync(int messageId)
    {
        await _chatMessageRepository.MarkAsReadAsync(messageId);
    }
}


