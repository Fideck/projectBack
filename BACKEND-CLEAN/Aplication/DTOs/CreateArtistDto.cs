using System;

namespace Application.DTOs
{
    public class CreateArtistDto
    {
        public Guid UserId { get; set; }
        public string StageName { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string City { get; set; } = string.Empty;
    }
}
