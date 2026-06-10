using Anthropic.SDK;
using Anthropic.SDK.Constants;
using Anthropic.SDK.Messaging;

namespace DocumentProcessorAPI.Services
{
    public class AIService
    {
        private readonly AnthropicClient _client;

        public AIService(IConfiguration configuration)
        {
            var apiKey = configuration["Anthropic:ApiKey"];
            _client = new AnthropicClient(apiKey);
        }

        public async Task<string> SummariseAsync(string text)
        {
            // Trim text to avoid sending huge documents
            var trimmed = text[..Math.Min(3000, text.Length)];

            var message = await _client.Messages.GetClaudeMessageAsync(
                new MessageParameters
                {
                    Model = AnthropicModels.Claude45Haiku,
                    MaxTokens = 300,
                    Messages = new List<Message>
                    {
                    new Message
                    {
                        Role = RoleType.User,
                        Content = new List<ContentBase>
                        {
                            new TextContent
                            {
                                Text = $"""
                                    Please summarise the following document in 3-4 
                                    concise sentences. Focus on the key points only.

                                    Document:
                                    {trimmed}
                                    """
                            }
                        }
                    }
                    }
                }
            );

            return message.Content.OfType<TextContent>().FirstOrDefault()?.Text
                   ?? "Could not generate summary.";
        }
    }
}
