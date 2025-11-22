using NileCareAPI.DTOs;

namespace NileCareAPI.Services;

public interface IChatService
{
    Task SendMessageAsync(SendMessageDto messageDto, bool isDoctor);
    Task<List<ChatMessageDto>> GetConversationAsync(string otherUserId, int? lastMessageId);
    Task<List<ChatMessageDto>> GetAllConversationsAsync();
    Task MarkAsReadAsync(int messageId);
    //Task<MedicalRecordDto> UploadFile(IFormFile file, UploadMedicalRecordDto uploadDto);

}


