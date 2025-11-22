using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using NileCareAPI.DTOs;
using NileCareAPI.Services;

namespace NileCareAPI.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class ChatController : ControllerBase
{
    private readonly IChatService _chatService;

    public ChatController(IChatService chatService)
    {
        _chatService = chatService;
    }

    [HttpPost("send")]
    public async Task<IActionResult> SendMessage([FromBody] SendMessageDto messageDto)
    {
        var isDoctor = User.IsInRole("Doctor");
        await _chatService.SendMessageAsync(messageDto, isDoctor);
        return Ok(new { success = true });
    }

    [HttpGet("conversation/{otherUserId}")]
    public async Task<IActionResult> GetConversation(string otherUserId, [FromQuery] int? lastMessageId)
    {
        var messages = await _chatService.GetConversationAsync(otherUserId, lastMessageId);
        return Ok(messages);
    }

    [HttpGet("conversations")]
    public async Task<IActionResult> GetConversations()
    {
        var messages = await _chatService.GetAllConversationsAsync();
        return Ok(messages);
    }

    [HttpPut("{messageId}/read")]
    public async Task<IActionResult> MarkAsRead(int messageId)
    {
        await _chatService.MarkAsReadAsync(messageId);
        return Ok();
    }
}


