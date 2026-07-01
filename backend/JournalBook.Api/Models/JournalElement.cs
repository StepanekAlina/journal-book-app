namespace JournalBook.Api.Models;

public class JournalElement
{
    public int Id { get; set; }

    public int JournalId { get; set; }

    public Journal Journal { get; set; } = null!;

    public string Type { get; set; } = string.Empty;

    public string Content { get; set; } = string.Empty;

    public int Page { get; set; }

    public double X { get; set; }

    public double Y { get; set; }

    public double Width { get; set; }

    public double Height { get; set; }
}