using Microsoft.EntityFrameworkCore;
using NileCareAPI.Data;
using NileCareAPI.Models;

namespace NileCareAPI.Repositories;

public class ChatMessageRepository : IChatMessageRepository
{
    private readonly NileCareDbContextV2 _context;

    public ChatMessageRepository(NileCareDbContextV2 context)
    {
        _context = context;
    }

    public async Task<List<ChatMessage>> GetConversationAsync(string patientId, string doctorId)
    {
        return await _context.ChatMessages
            .AsNoTracking()
            .Where(cm => cm.PatientId == patientId && cm.DoctorId == doctorId)
            .OrderByDescending(cm => cm.Id)
            .Take(50)
            .OrderBy(cm => cm.Id)
            .ToListAsync();
    }

    public async Task<List<ChatMessage>> GetUserConversationsAsync(string userId, bool isDoctor)
    {
        return await _context.ChatMessages
            .AsNoTracking()
            .Where(cm => isDoctor ? cm.DoctorId == userId : cm.PatientId == userId)
            .OrderByDescending(cm => cm.Id)
            .Take(50)
            .ToListAsync();
    }

    public async Task<ChatMessage> CreateAsync(ChatMessage message)
    {
        message.CreatedAt = DateTime.UtcNow;
        _context.ChatMessages.Add(message);
        await _context.SaveChangesAsync();
        return message;
    }

    public async Task MarkAsReadAsync(int messageId)
    {
        await _context.Database.ExecuteSqlRawAsync(
            "UPDATE ChatMessages SET IsRead = 1 WHERE Id = {0}", messageId);
    }

    public async Task<int> GetUnreadCountAsync(string userId)
    {
        return await _context.ChatMessages
            .AsNoTracking()
            .Where(cm => (cm.PatientId == userId || cm.DoctorId == userId) && !cm.IsRead)
            .CountAsync();
    }
  
    public async Task<List<ChatMessage>> GetConversationAsync(string currentUserId, string otherUserId, int lastMessageId = 0)
    {
        return await _context.ChatMessages
            .Where(m => ((m.PatientId == currentUserId && m.DoctorId == otherUserId) ||
                         (m.PatientId == otherUserId && m.DoctorId == currentUserId)) &&
                         m.Id > lastMessageId)
            .OrderBy(m => m.CreatedAt)
            .ToListAsync();
    }
}


