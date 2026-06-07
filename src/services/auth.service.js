const authRepository = require('../repositories/auth.repository');
const { hashPassword, comparePassword } = require('../utils/bcrypt');
const { generateToken } = require('../utils/jwt');

const register = async ({ email, password, name }) => {
  const hashedPassword = await hashPassword(password);
  return await authRepository.create({ email, password: hashedPassword, name });
};

const login = async ({ email, password }) => {
  const user = await authRepository.findByEmail(email);
  if (!user) throw new Error('User not found');

  const isValid = await comparePassword(password, user.password);
  if (!isValid) throw new Error('Invalid password');

  const token = generateToken({ id: user.id, email: user.email });
  return { token, user: { id: user.id, email: user.email, name: user.name } };
};

module.exports = {
  register,
  login,
};
