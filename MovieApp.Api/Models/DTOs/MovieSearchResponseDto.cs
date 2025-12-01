namespace MovieApp.Api.Models.DTOs;

public class MovieSearchResponseDto
{
    public List<MovieDto> Movies { get; set; } = new();
    public int TotalResults { get; set; }
    public bool Response { get; set; }
    public string? Error { get; set; }
}

