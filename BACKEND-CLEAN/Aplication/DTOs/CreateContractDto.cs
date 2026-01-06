using System;

namespace Application.DTOs
{
    public class CreateContractDto
    {
        public Guid ArtistId { get; set; }
        public Guid ClientId { get; set; }

        public DateTime EventDate { get; set; }
        public TimeSpan StartTime { get; set; }
        public TimeSpan EndTime { get; set; }

        public string City { get; set; } = string.Empty;
    }
}
