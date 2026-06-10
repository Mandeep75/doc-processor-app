using DocumentProcessorAPI.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace DocumentProcessorAPI.Controllers
{

    [Route("api/[controller]")]
    [ApiController]
    public class DocumentsController : ControllerBase
    {
        private readonly BlobStorageService _blobService;
        private readonly AIService _aiService;

        public DocumentsController(BlobStorageService blobService,
            AIService aiService)
        {
            _blobService = blobService;
            _aiService=aiService;
        }
        [HttpPost("upload")]
        public async Task<IActionResult> Upload(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return BadRequest(new { error = "No file uploaded." });

            if (!file.ContentType.Contains("text") &&
                !file.FileName.EndsWith(".txt"))
                return BadRequest(new { error = "Please upload a .txt file for now." });

            using var reader = new StreamReader(file.OpenReadStream());
            var content = await reader.ReadToEndAsync();

            // Upload to Azure Blob
            var blobUrl = await _blobService.UploadFileAsync(file);
            // Summarise with Claude
            var summary = await _aiService.SummariseAsync(content);

            return Ok(new
            {
                fileName = file.FileName,
                sizeBytes = file.Length,
                wordCount = content.Split(' ',
                    StringSplitOptions.RemoveEmptyEntries).Length,
                preview = content[..Math.Min(300, content.Length)],
                blobUrl = blobUrl,
                summary = summary
            });
        }
    }
}
