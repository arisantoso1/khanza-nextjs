// db.js
import mysql from 'mysql2/promise';

const db = await mysql.createConnection({
  host: '103.136.161.154',
  port: 7979,
  user: 'root',
  password: 'r$tdd##123',
  database: 'sik_rstdd'
});

export default db;