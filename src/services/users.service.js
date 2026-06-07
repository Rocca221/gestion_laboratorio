const usersRepository = require('../repositories/users.repository');

const getAll = async () => {
  return await usersRepository.findAll();
};

const getById = async (id) => {
  const user = await usersRepository.findById(id);
  if (!user) throw new Error('User not found');
  return user;
};

const update = async (id, data) => {
  const user = await usersRepository.findById(id);
  if (!user) throw new Error('User not found');
  return await usersRepository.update(id, data);
};

const delete_ = async (id) => {
  const user = await usersRepository.findById(id);
  if (!user) throw new Error('User not found');
  return await usersRepository.delete(id);
};

module.exports = {
  getAll,
  getById,
  update,
  delete_,
};
