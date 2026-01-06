using System;

namespace Application.DTOs
{
    public class ArtistResponseDto
    {
        public Guid Id { get; set; }
        public string StageName { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string City { get; set; } = string.Empty;
        public bool IsVerified { get; set; }
        public double CompletionRate { get; set; }
    }
}
