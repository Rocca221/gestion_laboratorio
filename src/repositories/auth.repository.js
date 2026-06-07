const pool = require('../config/database');

const create = async ({ email, password, name }) => {
  const [result] = await pool.execute(
    'INSERT INTO users (email, password, name) VALUES (?, ?, ?)',
    [email, password, name]
  );
  return result;
};

const findByEmail = async (email) => {
  const [rows] = await pool.execute(
    'SELECT * FROM users WHERE email = ?',
    [email]
  );
  return rows[0];
};

module.exports = {
  create,
  findByEmail,
};
