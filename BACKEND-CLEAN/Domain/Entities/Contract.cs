using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain.Entities
{
    public class Contract
    {
        public Guid Id { get; set; }

        public Guid ArtistId { get; set; }
        public Guid ClientId { get; set; }

        public DateTime EventDate { get; set; }
        public TimeSpan StartTime { get; set; }
        public TimeSpan EndTime { get; set; }

        public string City { get; set; } = string.Empty;

        // PENDING, ACCEPTED, COMPLETED, CANCELLED
        public string Status { get; set; } = "PENDING";

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
