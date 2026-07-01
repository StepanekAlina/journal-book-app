using JournalBook.Api.Data;
using JournalBook.Api.DTOs;
using JournalBook.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace JournalBook.Api.Services;

public class JournalService
{
    private readonly ApplicationDbContext _context;

    public JournalService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<List<JournalDto>> GetAllAsync()
    {
        var journals = await _context.Journals
            .Select(j => new JournalDto
            {
                Id = j.Id,
                Title = j.Title,
                CreatedAt = j.CreatedAt,
                UpdatedAt = j.UpdatedAt
            })
            .ToListAsync();

        return journals;
    }

    public async Task<JournalDto> CreateAsync(CreateJournalDto dto)
    {
        var journal = new Journal
        {
            Title = dto.Title,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        _context.Journals.Add(journal);

        await _context.SaveChangesAsync();

        return new JournalDto
        {
            Id = journal.Id,
            Title = journal.Title,
            CreatedAt = journal.CreatedAt,
            UpdatedAt = journal.UpdatedAt
        };
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var journal = await _context.Journals.FindAsync(id);

        if (journal == null)
        {
            return false;
        }

        _context.Journals.Remove(journal);

        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<JournalDto?> UpdateAsync(int id, UpdateJournalDto dto)
    {
        var journal = await _context.Journals.FindAsync(id);

        if (journal == null)
        {
            return null;
        }

        journal.Title = dto.Title;
        journal.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return new JournalDto
        {
            Id = journal.Id,
            Title = journal.Title,
            CreatedAt = journal.CreatedAt,
            UpdatedAt = journal.UpdatedAt
        };
    }
}