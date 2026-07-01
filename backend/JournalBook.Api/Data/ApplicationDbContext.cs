using JournalBook.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace JournalBook.Api.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<Journal> Journals { get; set; }

    public DbSet<JournalElement> JournalElements { get; set; }
}