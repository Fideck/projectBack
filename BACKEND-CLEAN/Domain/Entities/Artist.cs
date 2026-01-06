using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain.Entities
{
    public class Artist
    {
        public Guid Id { get; set; }
        public Guid UserId { get; set; }

        public string StageName { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string City { get; set; } = string.Empty;

        public bool IsVerified { get; set; } = false;

        // Porcentaje de contratos cumplidos
        public double CompletionRate { get; set; } = 0;
    }
}
