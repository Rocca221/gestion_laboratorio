const authService = require('../services/auth.service');
const { sendResponse, sendError } = require('../utils/response');

const register = async (req, res) => {
  try {
    const result = await authService.register(req.body);
    sendResponse(res, 201, 'User registered successfully', result);
  } catch (error) {
    sendError(res, error);
  }
};

const login = async (req, res) => {
  try {
    const result = await authService.login(req.body);
    sendResponse(res, 200, 'Login successful', result);
  } catch (error) {
    sendError(res, error);
  }
};

module.exports = {
  register,
  login,
};
