using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MovieApp.Api.Models.DTOs;
using MovieApp.Api.Services;
using System.Security.Claims;

namespace MovieApp.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class FavoritesController : ControllerBase
{
    private readonly IFavoriteService _favoriteService;

    public FavoritesController(IFavoriteService favoriteService)
    {
        _favoriteService = favoriteService;
    }

    private int GetUserId()
    {
        var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        return int.Parse(userIdClaim ?? "0");
    }

    [HttpGet]
    public async Task<IActionResult> GetFavorites()
    {
        var userId = GetUserId();
        var favorites = await _favoriteService.GetFavoritesAsync(userId);
        return Ok(favorites);
    }

    [HttpPost]
    public async Task<IActionResult> AddFavorite([FromBody] MovieDto movie)
    {
        if (string.IsNullOrEmpty(movie.ImdbID))
        {
            return BadRequest(new { message = "El ID de la película es requerido" });
        }

        var userId = GetUserId();
        var result = await _favoriteService.AddFavoriteAsync(userId, movie);

        if (!result)
        {
            return BadRequest(new { message = "La película ya está en favoritos" });
        }

        return Ok(new { message = "Película agregada a favoritos" });
    }

    [HttpDelete("{imdbId}")]
    public async Task<IActionResult> RemoveFavorite(string imdbId)
    {
        var userId = GetUserId();
        var result = await _favoriteService.RemoveFavoriteAsync(userId, imdbId);

        if (!result)
        {
            return NotFound(new { message = "Película no encontrada en favoritos" });
        }

        return Ok(new { message = "Película eliminada de favoritos" });
    }

    [HttpGet("check/{imdbId}")]
    public async Task<IActionResult> CheckFavorite(string imdbId)
    {
        var userId = GetUserId();
        var isFavorite = await _favoriteService.IsFavoriteAsync(userId, imdbId);
        return Ok(new { isFavorite });
    }
}

