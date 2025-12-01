namespace MovieApp.Api.Models;

public class FavoriteMovie
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public string ImdbId { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Year { get; set; } = string.Empty;
    public string Poster { get; set; } = string.Empty;
    public DateTime AddedAt { get; set; } = DateTime.UtcNow;

    public User? User { get; set; }
}

