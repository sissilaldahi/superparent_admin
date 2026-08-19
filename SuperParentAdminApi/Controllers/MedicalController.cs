using Microsoft.AspNetCore.Mvc;
using SuperParentAdminApi.Services;
using System.Text.Json;

namespace SuperParentAdminApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MedicalController : ControllerBase
    {
        private readonly SupabaseService _supabase;

        public MedicalController(SupabaseService supabase)
        {
            _supabase = supabase;
        }

        [HttpGet]
        public async Task<IActionResult> GetMedical()
        {
            var vaccines = JsonDocument.Parse(await _supabase.GetTableAsync("Vaccines")).RootElement.GetArrayLength();
            var medicines = JsonDocument.Parse(await _supabase.GetTableAsync("Medicines")).RootElement.GetArrayLength();
            var visits = JsonDocument.Parse(await _supabase.GetTableAsync("DoctorVisits")).RootElement.GetArrayLength();
            var conditions = JsonDocument.Parse(await _supabase.GetTableAsync("HealthConditions")).RootElement.GetArrayLength();

            return Ok(new
            {
                vaccines,
                medicines,
                doctorVisits = visits,
                healthConditions = conditions
            });
        }
    }
}