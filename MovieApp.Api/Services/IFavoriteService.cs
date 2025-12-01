using MovieApp.Api.Models.DTOs;

namespace MovieApp.Api.Services;

public interface IFavoriteService
{
    Task<List<FavoriteMovieDto>> GetFavoritesAsync(int userId);
    Task<bool> AddFavoriteAsync(int userId, MovieDto movie);
    Task<bool> RemoveFavoriteAsync(int userId, string imdbId);
    Task<bool> IsFavoriteAsync(int userId, string imdbId);
}

