const pool = require('../config/database');

const findAll = async () => {
  const [rows] = await pool.execute('SELECT id, email, name, created_at FROM users');
  return rows;
};

const findById = async (id) => {
  const [rows] = await pool.execute(
    'SELECT id, email, name, created_at FROM users WHERE id = ?',
    [id]
  );
  return rows[0];
};

const update = async (id, { email, name }) => {
  const [result] = await pool.execute(
    'UPDATE users SET email = ?, name = ? WHERE id = ?',
    [email, name, id]
  );
  return result;
};

const delete_ = async (id) => {
  const [result] = await pool.execute(
    'DELETE FROM users WHERE id = ?',
    [id]
  );
  return result;
};

module.exports = {
  findAll,
  findById,
  update,
  delete_,
};
