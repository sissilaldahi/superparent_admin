using Microsoft.AspNetCore.Mvc;
using SuperParentAdminApi.Services;

namespace SuperParentAdminApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BabiesController : ControllerBase
    {
        private readonly SupabaseService _supabase;

        public BabiesController(SupabaseService supabase)
        {
            _supabase = supabase;
        }

        [HttpGet]
        public async Task<IActionResult> GetBabies()
        {
            var result = await _supabase.GetTableAsync("Babies");
            return Content(result, "application/json");
        }
    }
}