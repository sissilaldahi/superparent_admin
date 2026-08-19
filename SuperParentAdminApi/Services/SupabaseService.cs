using System.Net.Http.Headers;

namespace SuperParentAdminApi.Services
{
    public class SupabaseService
    {
        private readonly HttpClient _httpClient;
        private readonly IConfiguration _config;

        public SupabaseService(HttpClient httpClient, IConfiguration config)
        {
            _httpClient = httpClient;
            _config = config;
        }

        public async Task<string> GetTableAsync(string tableName)
        {
            var url = _config["Supabase:Url"];
            var key = _config["Supabase:Key"];

            var request = new HttpRequestMessage(
                HttpMethod.Get,
                $"{url}/rest/v1/{tableName}?select=*"
            );

            request.Headers.Add("apikey", key);
            request.Headers.Authorization =
                new AuthenticationHeaderValue("Bearer", key);

            var response = await _httpClient.SendAsync(request);
            return await response.Content.ReadAsStringAsync();
        }
    }
}