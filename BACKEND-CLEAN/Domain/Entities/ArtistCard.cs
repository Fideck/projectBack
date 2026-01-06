using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain.Entities
{
    public class ArtistCard
    {
        public Guid Id { get; set; }
        public Guid ArtistId { get; set; }

        public string CardNumber { get; set; } = string.Empty;
        public string FullName { get; set; } = string.Empty;

        public DateTime IssueDate { get; set; }

        // PENDING, VERIFIED, REJECTED
        public string Status { get; set; } = "PENDING";
    }
}
