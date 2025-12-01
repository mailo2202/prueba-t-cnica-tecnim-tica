using System.Text.Json;
using MovieApp.Api.Models.DTOs;

namespace MovieApp.Api.Services;

public class MovieService : IMovieService
{
    private readonly HttpClient _httpClient;
    private readonly IConfiguration _configuration;
    private readonly ILogger<MovieService> _logger;

    public MovieService(HttpClient httpClient, IConfiguration configuration, ILogger<MovieService> logger)
    {
        _httpClient = httpClient;
        _configuration = configuration;
        _logger = logger;
    }

    public async Task<MovieSearchResponseDto> SearchMoviesAsync(string title)
    {
        try
        {
            var apiKey = _configuration["OmdbApi:ApiKey"];
            var baseUrl = _configuration["OmdbApi:BaseUrl"] ?? "http://www.omdbapi.com/";

            if (string.IsNullOrEmpty(apiKey) || apiKey == "YOUR_OMDB_API_KEY_HERE")
            {
                return new MovieSearchResponseDto
                {
                    Response = false,
                    Error = "OMDb API key no configurada. Por favor, configura tu API key en appsettings.json"
                };
            }

            var url = $"{baseUrl}?apikey={apiKey}&s={Uri.EscapeDataString(title)}&type=movie";

            var response = await _httpClient.GetAsync(url);
            response.EnsureSuccessStatusCode();

            var json = await response.Content.ReadAsStringAsync();
            var omdbResponse = JsonSerializer.Deserialize<OmdbSearchResponse>(json, new JsonSerializerOptions
            {
                PropertyNameCaseInsensitive = true
            });

            if (omdbResponse == null || !omdbResponse.Response)
            {
                return new MovieSearchResponseDto
                {
                    Response = false,
                    Error = omdbResponse?.Error ?? "Error desconocido al buscar películas"
                };
            }

            var movies = omdbResponse.Search?.Select(m => new MovieDto
            {
                ImdbID = m.ImdbID ?? "",
                Title = m.Title ?? "",
                Year = m.Year ?? "",
                Poster = m.Poster ?? "",
                Type = m.Type ?? ""
            }).ToList() ?? new List<MovieDto>();

            return new MovieSearchResponseDto
            {
                Movies = movies,
                TotalResults = int.TryParse(omdbResponse.TotalResults, out var total) ? total : 0,
                Response = true
            };
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error al buscar películas");
            return new MovieSearchResponseDto
            {
                Response = false,
                Error = $"Error al buscar películas: {ex.Message}"
            };
        }
    }

    private class OmdbSearchResponse
    {
        public List<OmdbMovie>? Search { get; set; }
        public string? TotalResults { get; set; }
        public bool Response { get; set; }
        public string? Error { get; set; }
    }

    private class OmdbMovie
    {
        public string? Title { get; set; }
        public string? Year { get; set; }
        public string? ImdbID { get; set; }
        public string? Type { get; set; }
        public string? Poster { get; set; }
    }
}

