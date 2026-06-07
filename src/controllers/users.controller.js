const usersService = require('../services/users.service');
const { sendResponse, sendError } = require('../utils/response');

const getAll = async (req, res) => {
  try {
    const users = await usersService.getAll();
    sendResponse(res, 200, 'Users retrieved successfully', users);
  } catch (error) {
    sendError(res, error);
  }
};

const getById = async (req, res) => {
  try {
    const user = await usersService.getById(req.params.id);
    sendResponse(res, 200, 'User retrieved successfully', user);
  } catch (error) {
    sendError(res, error);
  }
};

const update = async (req, res) => {
  try {
    const result = await usersService.update(req.params.id, req.body);
    sendResponse(res, 200, 'User updated successfully', result);
  } catch (error) {
    sendError(res, error);
  }
};

const delete_ = async (req, res) => {
  try {
    await usersService.delete(req.params.id);
    sendResponse(res, 200, 'User deleted successfully');
  } catch (error) {
    sendError(res, error);
  }
};

module.exports = {
  getAll,
  getById,
  update,
  delete_,
};
