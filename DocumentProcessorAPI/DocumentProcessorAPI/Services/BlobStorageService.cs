using Azure.Storage.Blobs;

namespace DocumentProcessorAPI.Services
{
    public class BlobStorageService
    {
        private readonly BlobContainerClient _containerClient;
        public BlobStorageService(IConfiguration configuration)
        {
            var connectionString = configuration["Azure:BlobConnectionString"];
            var containerName = configuration["Azure:BlobContainerName"];

            _containerClient = new BlobContainerClient(
                connectionString, containerName
            );
        }
        public async Task<string> UploadFileAsync(IFormFile file)
        {
            // Unique prefix so two files with the same name don't overwrite each other
            var blobName = $"{Guid.NewGuid()}_{file.FileName}";
            var blobClient = _containerClient.GetBlobClient(blobName);

            using var stream = file.OpenReadStream();
            await blobClient.UploadAsync(stream, overwrite: true);

            return blobClient.Uri.ToString();
        }
    }
}
