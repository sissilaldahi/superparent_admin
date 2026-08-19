using Microsoft.AspNetCore.Mvc;

namespace SuperParentAdminApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequest request)
        {
            if (request.Username == "admin" && request.Password == "admin123")
            {
                return Ok(new
                {
                    message = "Login successful",
                    role = "Admin"
                });
            }

            return Unauthorized(new
            {
                message = "Invalid username or password"
            });
        }
    }

    public class LoginRequest
    {
        public string Username { get; set; } = "";
        public string Password { get; set; } = "";
    }
}