const materiasRepository = require('../repositories/materias.repository');

const getAll = async () => {
  return await materiasRepository.findAll();
};

const getById = async (id) => {
  const materia = await materiasRepository.findById(id);
  if (!materia) throw new Error('Materia not found');
  return materia;
};

const create = async (data) => {
  return await materiasRepository.create(data);
};

const update = async (id, data) => {
  const materia = await materiasRepository.findById(id);
  if (!materia) throw new Error('Materia not found');
  return await materiasRepository.update(id, data);
};

const delete_ = async (id) => {
  const materia = await materiasRepository.findById(id);
  if (!materia) throw new Error('Materia not found');
  return await materiasRepository.delete(id);
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  delete_,
};
