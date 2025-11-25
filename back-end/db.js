// require("dotenv").config();
// const sql = require("mssql");

// const config = {
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   server: process.env.DB_SERVER, 
//   database: process.env.DB_NAME,
//   options: {
//     encrypt: false,
//     trustServerCertificate: true
//   }
// };

// const pool = new sql.ConnectionPool(config);
// const poolConnect = pool.connect();

// poolConnect
//   .then(() => console.log("✅ MSSQL Connected Successfully"))
//   .catch(err => console.error("❌ MSSQL Connection Error:", err));

// module.exports = { sql, pool, poolConnect };


require("dotenv").config();
const sql = require("mssql");

// SQL Server configuration
const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_NAME,
  options: {
    encrypt: false, // Set true if using Azure
    trustServerCertificate: true, // For local dev
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000,
  },
};

// Create a connection pool
const pool = new sql.ConnectionPool(config);

// Keep a reference to pool connect promise
const poolConnect = pool.connect()
  .then(() => console.log("✅ MSSQL Connected Successfully"))
  .catch(err => console.error("❌ MSSQL Connection Error:", err));

// Helper function for queries
async function query(sqlQuery, inputs = []) {
  await poolConnect; // Ensure pool is connected
  const request = pool.request();
  
  // Add input parameters if provided
  inputs.forEach(input => {
    request.input(input.name, input.type, input.value);
  });

  return request.query(sqlQuery);
}

module.exports = { sql, pool, poolConnect, query };
