namespace NileCareAPI.DTOs;

public class HotelBookingDto
{
    public int Id { get; set; }
    public int HotelId { get; set; }
    public string HotelName { get; set; } = string.Empty;
    public DateTime CheckInDate { get; set; }
    public DateTime CheckOutDate { get; set; }
    public int NumberOfGuests { get; set; }
    public string RoomType { get; set; } = string.Empty;
    public decimal TotalPrice { get; set; }
    public string Status { get; set; } = string.Empty;
    public string SpecialRequests { get; set; } = string.Empty;
}

public class CreateHotelBookingDto
{
    public int HotelId { get; set; }
    public DateTime CheckInDate { get; set; }
    public DateTime CheckOutDate { get; set; }
    public int NumberOfGuests { get; set; }
    public string RoomType { get; set; } = "Standard";
    public string SpecialRequests { get; set; } = string.Empty;
}


