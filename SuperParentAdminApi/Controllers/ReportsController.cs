using Microsoft.AspNetCore.Mvc;
using SuperParentAdminApi.Services;
using System.Text.Json;

namespace SuperParentAdminApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ReportsController : ControllerBase
    {
        private readonly SupabaseService _supabase;

        public ReportsController(SupabaseService supabase)
        {
            _supabase = supabase;
        }

        [HttpGet]
        public async Task<IActionResult> GetReports()
        {
            var activityLogs = JsonDocument.Parse(await _supabase.GetTableAsync("ActivityLog")).RootElement.GetArrayLength();
            var chatbotMessages = JsonDocument.Parse(await _supabase.GetTableAsync("ChatbotMessages")).RootElement.GetArrayLength();
            var insightReports = JsonDocument.Parse(await _supabase.GetTableAsync("BabyInsightReports")).RootElement.GetArrayLength();
            var nutritionReports = JsonDocument.Parse(await _supabase.GetTableAsync("NutritionReports")).RootElement.GetArrayLength();
            var symptomChecks = JsonDocument.Parse(await _supabase.GetTableAsync("SymptomChecks")).RootElement.GetArrayLength();

            return Ok(new
            {
                activityLogs,
                chatbotMessages,
                insightReports,
                nutritionReports,
                symptomChecks
            });
        }
    }
}