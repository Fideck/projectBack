using System;

namespace Application.DTOs
{
    public class ContractResponseDto
    {
        public Guid Id { get; set; }
        public Guid ArtistId { get; set; }
        public Guid ClientId { get; set; }

        public DateTime EventDate { get; set; }
        public TimeSpan StartTime { get; set; }
        public TimeSpan EndTime { get; set; }

        public string City { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
    }
}
