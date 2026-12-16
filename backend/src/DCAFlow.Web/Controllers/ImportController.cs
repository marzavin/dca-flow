using DCAFlow.Core.Coins;
using DCAFlow.Core.Import;
using Microsoft.AspNetCore.Mvc;

namespace DCAFlow.Web.Controllers;

[ApiController]
[Route("api/import")]
public class ImportController : ControllerBase
{
    private readonly ImportService _importService;

    public ImportController(ImportService importService)
    {
        _importService = importService ?? throw new ArgumentNullException(nameof(importService));
    }

    [HttpPost("csv")]
    public async Task<IActionResult> GetSupportedCoinsAsync(IFormFile file, CancellationToken cancellationToken = default)
    {
        using var stream = file.OpenReadStream();

        await _importService.ImportAsCsvAsync(stream, cancellationToken);

        stream.Close();

        return NoContent();
    }
}
