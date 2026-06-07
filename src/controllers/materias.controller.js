const materiasService = require('../services/materias.service');
const { sendResponse, sendError } = require('../utils/response');

const getAll = async (req, res) => {
  try {
    const materias = await materiasService.getAll();
    sendResponse(res, 200, 'Materias retrieved successfully', materias);
  } catch (error) {
    sendError(res, error);
  }
};

const getById = async (req, res) => {
  try {
    const materia = await materiasService.getById(req.params.id);
    sendResponse(res, 200, 'Materia retrieved successfully', materia);
  } catch (error) {
    sendError(res, error);
  }
};

const create = async (req, res) => {
  try {
    const result = await materiasService.create(req.body);
    sendResponse(res, 201, 'Materia created successfully', result);
  } catch (error) {
    sendError(res, error);
  }
};

const update = async (req, res) => {
  try {
    const result = await materiasService.update(req.params.id, req.body);
    sendResponse(res, 200, 'Materia updated successfully', result);
  } catch (error) {
    sendError(res, error);
  }
};

const delete_ = async (req, res) => {
  try {
    await materiasService.delete(req.params.id);
    sendResponse(res, 200, 'Materia deleted successfully');
  } catch (error) {
    sendError(res, error);
  }
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  delete_,
};
