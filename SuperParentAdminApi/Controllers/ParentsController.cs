using Microsoft.AspNetCore.Mvc;
using SuperParentAdminApi.Services;

namespace SuperParentAdminApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ParentsController : ControllerBase
    {
        private readonly SupabaseService _supabase;

        public ParentsController(SupabaseService supabase)
        {
            _supabase = supabase;
        }

        [HttpGet]
        public async Task<IActionResult> GetParents()
        {
            var result = await _supabase.GetTableAsync("Parents");
            return Content(result, "application/json");
        }
    }
}