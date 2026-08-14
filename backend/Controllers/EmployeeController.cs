using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using MySql.Data.MySqlClient;
using PracticeWeb.DAL;
using PracticeWeb.Models;

namespace PracticeWeb.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeeController : ControllerBase
    {


        private readonly IWebHostEnvironment? _env;
        public EmployeeController (IWebHostEnvironment env)
        {
            _env = env;
        }
        [Route("SaveFile")]
        [HttpPost]
        public JsonResult SaveFile()
        {
            try
            {
                var httpRequest = Request.Form;
                var postedFile = httpRequest.Files[0];
                string filename = postedFile.FileName;
                var physicalPath = Path.Combine(_env.ContentRootPath, "Photos", filename);

                using (var stream = new FileStream(physicalPath, FileMode.Create))
                {
                    postedFile.CopyTo(stream);
                }

                return new JsonResult(filename);
            }
            catch
            {
                return new JsonResult("anonymus.jpg");
            }
        }
        [HttpGet]
        public JsonResult Get()
        {
            string query = @"SELECT * FROM employee";
            using var connection = DatabaseConnector.GetInstance().GetConnection();
            connection.Open();
            using var command = new MySqlCommand(query, connection);
            using var reader = command.ExecuteReader();
            var employees = new List<Employee>();
            while (reader.Read())
            {
                employees.Add(new Employee
                {
                    employee_id = reader.GetInt32("employee_id"),
                    employee_name = reader.GetString("employee_name"),
                    department_id = reader["department_id"].ToString(),
                    date_of_joining = reader.GetDateTime("date_of_joining")
                });
            }
            return new JsonResult(employees);
        }
        [HttpPost]
        public JsonResult Post(Employee emp)
        {
            string query = @"INSERT INTO employee (employee_name,department_id,date_of_joining,profile_pic_filename) VALUES (@EmployeeName,@DepartmentId,@DateOfJoining,@profile_pic_filename)";

            using var connection = DatabaseConnector.GetInstance().GetConnection();
            connection.Open();

            using var command = new MySqlCommand(query, connection);
            command.Parameters.AddWithValue("@EmployeeName", emp.employee_name);
            command.Parameters.AddWithValue("@DepartmentId", emp.department_id);
            command.Parameters.AddWithValue("@DateOfJoining", emp.date_of_joining);
            command.Parameters.AddWithValue("@profile_pic_filename", emp.profile_pic_filename);
            int rowsAffected = command.ExecuteNonQuery();

            return new JsonResult(new { success = rowsAffected > 0, message = "Employee added successfully." });
        }
        [HttpPut("{id}")]
        public JsonResult Put(int id, Employee emp)
        {
            string query = @"UPDATE employee SET employee_name = @EmployeeName, department_id = @DepartmentId, date_of_joining = @DateOfJoining ,profile_pic_filename=@profile_pic_filename WHERE employee_id = @EmployeeId";

            using var connection = DatabaseConnector.GetInstance().GetConnection();
            connection.Open();

            using var command = new MySqlCommand(query, connection);
            command.Parameters.AddWithValue("@EmployeeName", emp.employee_name);
            command.Parameters.AddWithValue("@DepartmentId", emp.department_id);
            command.Parameters.AddWithValue("@DateOfJoining", emp.date_of_joining);
            command.Parameters.AddWithValue("@EmployeeId", id);
            command.Parameters.AddWithValue("@profile_pic_filename", emp.profile_pic_filename);
            int rowsAffected = command.ExecuteNonQuery();

            return new JsonResult(new { success = rowsAffected > 0, message = "Employee updated successfully." });
        }
        [HttpDelete("{id}")]
        public JsonResult Delete(int id)
        {
            string query = @"DELETE FROM employee WHERE employee_id=@EmployeeId";
            using var connection = DatabaseConnector.GetInstance().GetConnection();
            connection.Open();
            using var command = new MySqlCommand(query, connection);
            command.Parameters.AddWithValue("@EmployeeId", id);
            int rowsAffected = command.ExecuteNonQuery();
            return new JsonResult(new { success = rowsAffected > 0, message = "Employee deleted successfully." });
        }

       
    }
}
