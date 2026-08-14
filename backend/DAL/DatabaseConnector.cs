using MySql.Data.MySqlClient;

namespace PracticeWeb.DAL
{
    public class DatabaseConnector
    {

        private static DatabaseConnector? instance;
        private string connectionString;

        private DatabaseConnector()
        {
            connectionString = "Server=localhost;Port=3306;Database=company_db;Uid=root;Pwd=ZunairaAwais2025CS101;";
        }

        public static DatabaseConnector GetInstance()
        {
            if (instance == null)
            {
                instance = new DatabaseConnector();
            }
            return instance;
        }

        public MySqlConnection GetConnection()
        {
            return new MySqlConnection(connectionString);
        }

    }
}
