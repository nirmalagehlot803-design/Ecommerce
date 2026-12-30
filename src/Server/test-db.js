
import pool from "./db.js";

async function testConnection() {
  try {
    const result = await pool.query("SELECT NOW()");
    console.log("Database connected successfully!");
    console.log("Current time:", result.rows[0].now);
  } catch (error) {
    console.log("Database connection failed!");
    console.log(error.message);
  } finally {
    await pool.end();
  }
}

testConnection();
