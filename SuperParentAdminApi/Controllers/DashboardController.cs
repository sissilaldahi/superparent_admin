using Microsoft.AspNetCore.Mvc;
using SuperParentAdminApi.Services;
using System.Text.Json;

namespace SuperParentAdminApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DashboardController : ControllerBase
    {
        private readonly SupabaseService _supabase;

        public DashboardController(SupabaseService supabase)
        {
            _supabase = supabase;
        }

        [HttpGet]
        public async Task<IActionResult> GetDashboard()
        {
            var parents = JsonDocument.Parse(await _supabase.GetTableAsync("Parents")).RootElement.GetArrayLength();
            var babies = JsonDocument.Parse(await _supabase.GetTableAsync("Babies")).RootElement.GetArrayLength();
            var vaccines = JsonDocument.Parse(await _supabase.GetTableAsync("Vaccines")).RootElement.GetArrayLength();
            var medicines = JsonDocument.Parse(await _supabase.GetTableAsync("Medicines")).RootElement.GetArrayLength();
            var reminders = JsonDocument.Parse(await _supabase.GetTableAsync("Reminders")).RootElement.GetArrayLength();

            return Ok(new
            {
                totalParents = parents,
                totalBabies = babies,
                totalVaccines = vaccines,
                totalMedicines = medicines,
                totalReminders = reminders
            });
        }
    }
}