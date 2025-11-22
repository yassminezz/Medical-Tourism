namespace NileCareAPI.DTOs;

public class ChatMessageDto
{
    public int Id { get; set; }
    public string PatientId { get; set; } = string.Empty;
    public string PatientName { get; set; } = string.Empty;
    public string? PatientProfilePicture { get; set; }
    public string DoctorId { get; set; } = string.Empty;
    public string DoctorName { get; set; } = string.Empty;
    public string? DoctorProfilePicture { get; set; }
    public string Message { get; set; } = string.Empty;
    public string SenderType { get; set; } = string.Empty;
    public bool IsRead { get; set; }
    public DateTime CreatedAt { get; set; }
}

public class SendMessageDto
{
    public string RecipientId { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
}


