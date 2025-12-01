using MovieApp.Api.Models.DTOs;

namespace MovieApp.Api.Services;

public interface IMovieService
{
    Task<MovieSearchResponseDto> SearchMoviesAsync(string title);
}

