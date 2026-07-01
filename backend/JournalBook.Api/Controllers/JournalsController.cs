using JournalBook.Api.Services;
using Microsoft.AspNetCore.Mvc;
using JournalBook.Api.DTOs;

namespace JournalBook.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class JournalsController : ControllerBase
{
    private readonly JournalService _journalService;

    public JournalsController(JournalService journalService)
    {
        _journalService = journalService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var journals = await _journalService.GetAllAsync();

        return Ok(journals);
    }

    [HttpPost]
    public async Task<IActionResult> Create(CreateJournalDto dto)
    {
        var journal = await _journalService.CreateAsync(dto);

        return CreatedAtAction(nameof(GetAll), new { id = journal.Id }, journal);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await _journalService.DeleteAsync(id);

        if (!deleted)
        {
            return NotFound();
        }

        return NoContent();
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, UpdateJournalDto dto)
    {
        var journal = await _journalService.UpdateAsync(id, dto);

        if (journal == null)
        {
            return NotFound();
        }

        return Ok(journal);
    }
}