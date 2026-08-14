using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using MySql.Data.MySqlClient;
using PracticeWeb.DAL;
using PracticeWeb.Models;
using System.Data;

namespace PracticeWeb.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DepartmentController : ControllerBase
    {
        [HttpPost]
        public JsonResult Post(Department dep)
        {
            string query = @"INSERT INTO department (department_name) VALUES (@DepartmentName)";

            using var connection = DatabaseConnector.GetInstance().GetConnection();
            connection.Open();

            using var command = new MySqlCommand(query, connection);
            command.Parameters.AddWithValue("@DepartmentName", dep.department_name);
           int rowsAffected= command.ExecuteNonQuery();

            return new JsonResult(new { success = rowsAffected > 0, message = "Department added successfully." });
        }
        [HttpPut("{id}")]
        public JsonResult Put(int id, Department dep)
        {
            string query = @"UPDATE department SET department_name = @DepartmentName WHERE department_id = @DepartmentId";

            using var connection = DatabaseConnector.GetInstance().GetConnection();
            connection.Open();

            using var command = new MySqlCommand(query, connection);
            command.Parameters.AddWithValue("@DepartmentName", dep.department_name);
            command.Parameters.AddWithValue("@DepartmentId", id);
            int rowsAffected = command.ExecuteNonQuery();

            return new JsonResult(new { success = rowsAffected > 0, message = "Department updated successfully." });
        }
        [HttpGet]
        public JsonResult Get()
        {
            string query = @"SELECT department_id as DepartmentId, department_name as DepartmentName FROM department";

            DataTable table = new DataTable();
            using var connection = DatabaseConnector.GetInstance().GetConnection();
            connection.Open();

            using var command = new MySqlCommand(query, connection);
            using var reader = command.ExecuteReader();
            table.Load(reader);

            return new JsonResult(table);
        }
    }
}
 