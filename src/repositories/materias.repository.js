const pool = require('../config/database');

const findAll = async () => {
  const [rows] = await pool.execute('SELECT * FROM materias');
  return rows;
};

const findById = async (id) => {
  const [rows] = await pool.execute(
    'SELECT * FROM materias WHERE id = ?',
    [id]
  );
  return rows[0];
};

const create = async ({ name, description, credits }) => {
  const [result] = await pool.execute(
    'INSERT INTO materias (name, description, credits) VALUES (?, ?, ?)',
    [name, description, credits]
  );
  return result;
};

const update = async (id, { name, description, credits }) => {
  const [result] = await pool.execute(
    'UPDATE materias SET name = ?, description = ?, credits = ? WHERE id = ?',
    [name, description, credits, id]
  );
  return result;
};

const delete_ = async (id) => {
  const [result] = await pool.execute(
    'DELETE FROM materias WHERE id = ?',
    [id]
  );
  return result;
};

module.exports = {
  findAll,
  findById,
  create,
  update,
  delete_,
};
