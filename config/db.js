
const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

pool.on("error", (err) => {
  console.error("Neon Pool Error:", err.message);
});

pool.query("SELECT NOW()")
  .then(() => console.log("Neon Database Connected Successfully"))
  .catch((err) => console.error("Neon Connection Failed:", err.message));

module.exports = pool;
