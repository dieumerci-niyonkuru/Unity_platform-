// config/database.js
const mysql = require('mysql2/promise');

// Database configuration
const dbConfig = {
  host: 'localhost',
  user: 'root', 
  password: '',
  database: 'unity_platform',
  port: 3306
};

// Create connection pool
const pool = mysql.createPool({
  ...dbConfig,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  acquireTimeout: 60000,
  timeout: 60000,
  reconnect: true
});

// Test database connection
const testConnection = async () => {
  let connection;
  try {
    console.log('🔄 Testing database connection...');
    connection = await mysql.createConnection(dbConfig);
    console.log('✅ MySQL Database Connected Successfully');
    
    // Test query to check if tables exist
    const [rows] = await connection.execute('SELECT COUNT(*) as user_count FROM users');
    console.log(`📊 Database contains ${rows[0].user_count} users`);
    
    // Check if all required tables exist
    const [tables] = await connection.execute(`
      SELECT TABLE_NAME 
      FROM information_schema.tables 
      WHERE table_schema = 'unity_platform'
    `);
    
    console.log('📋 Available tables:');
    tables.forEach(table => {
      console.log(`   - ${table.TABLE_NAME}`);
    });
    
    await connection.end();
    return true;
  } catch (error) {
    console.error('❌ Database Connection Failed:', error.message);
    
    // Provide specific troubleshooting tips
    if (error.code === 'ER_BAD_DB_ERROR') {
      console.log('💡 TIP: Database "unity_platform" does not exist.');
      console.log('   Run the SQL script to create the database and tables.');
    } else if (error.code === 'ECONNREFUSED') {
      console.log('💡 TIP: MySQL server is not running.');
      console.log('   - Start XAMPP/WAMP MySQL');
      console.log('   - Check if MySQL is running on port 3306');
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.log('💡 TIP: MySQL access denied.');
      console.log('   - Check username/password in database.js');
      console.log('   - Make sure MySQL user has proper privileges');
    }
    
    if (connection) {
      await connection.end();
    }
    return false;
  }
};

// Helper function to execute queries
const executeQuery = async (sql, params = []) => {
  let connection;
  try {
    connection = await pool.getConnection();
    const [results] = await connection.execute(sql, params);
    return results;
  } catch (error) {
    console.error('❌ Database Query Error:', error.message);
    throw error;
  } finally {
    if (connection) {
      connection.release();
    }
  }
};

// Helper function to execute queries with connection (for transactions)
const getConnection = async () => {
  return await pool.getConnection();
};

// Check if database exists and create if not
const initializeDatabase = async () => {
  try {
    // First connect without database to check if it exists
    const tempConfig = { ...dbConfig };
    delete tempConfig.database;
    
    const tempConnection = await mysql.createConnection(tempConfig);
    
    // Check if database exists
    const [databases] = await tempConnection.execute(
      `SELECT SCHEMA_NAME FROM information_schema.SCHEMATA WHERE SCHEMA_NAME = ?`,
      [dbConfig.database]
    );
    
    if (databases.length === 0) {
      console.log('📦 Creating database...');
      await tempConnection.execute(`CREATE DATABASE ${dbConfig.database}`);
      console.log('✅ Database created successfully');
    } else {
      console.log('✅ Database already exists');
    }
    
    await tempConnection.end();
    return true;
  } catch (error) {
    console.error('❌ Database initialization failed:', error.message);
    return false;
  }
};

// Export functions and pool
module.exports = {
  pool,
  dbConfig,
  testConnection,
  executeQuery,
  getConnection,
  initializeDatabase
};