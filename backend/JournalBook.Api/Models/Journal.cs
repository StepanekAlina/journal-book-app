namespace JournalBook.Api.Models;

public class Journal
{
    public int Id { get; set; }

    public string Title { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; }

    public DateTime UpdatedAt { get; set; }
    
    public List<JournalElement> Elements { get; set; } = [];
}