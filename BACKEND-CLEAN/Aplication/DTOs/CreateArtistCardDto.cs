using System;

namespace Application.DTOs
{
    public class CreateArtistCardDto
    {
        public Guid ArtistId { get; set; }
        public string CardNumber { get; set; } = string.Empty;
        public string FullName { get; set; } = string.Empty;
        public DateTime IssueDate { get; set; }
    }
}
