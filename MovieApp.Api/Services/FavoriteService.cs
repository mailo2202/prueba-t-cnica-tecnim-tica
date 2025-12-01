using Microsoft.EntityFrameworkCore;
using MovieApp.Api.Data;
using MovieApp.Api.Models;
using MovieApp.Api.Models.DTOs;

namespace MovieApp.Api.Services;

public class FavoriteService : IFavoriteService
{
    private readonly MovieDbContext _context;

    public FavoriteService(MovieDbContext context)
    {
        _context = context;
    }

    public async Task<List<FavoriteMovieDto>> GetFavoritesAsync(int userId)
    {
        return await _context.FavoriteMovies
            .Where(f => f.UserId == userId)
            .OrderByDescending(f => f.AddedAt)
            .Select(f => new FavoriteMovieDto
            {
                Id = f.Id,
                ImdbId = f.ImdbId,
                Title = f.Title,
                Year = f.Year,
                Poster = f.Poster
            })
            .ToListAsync();
    }

    public async Task<bool> AddFavoriteAsync(int userId, MovieDto movie)
    {
        // Check if already favorite
        if (await _context.FavoriteMovies.AnyAsync(f => f.UserId == userId && f.ImdbId == movie.ImdbID))
        {
            return false;
        }

        var favorite = new FavoriteMovie
        {
            UserId = userId,
            ImdbId = movie.ImdbID,
            Title = movie.Title,
            Year = movie.Year,
            Poster = movie.Poster
        };

        _context.FavoriteMovies.Add(favorite);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> RemoveFavoriteAsync(int userId, string imdbId)
    {
        var favorite = await _context.FavoriteMovies
            .FirstOrDefaultAsync(f => f.UserId == userId && f.ImdbId == imdbId);

        if (favorite == null)
        {
            return false;
        }

        _context.FavoriteMovies.Remove(favorite);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> IsFavoriteAsync(int userId, string imdbId)
    {
        return await _context.FavoriteMovies
            .AnyAsync(f => f.UserId == userId && f.ImdbId == imdbId);
    }
}

