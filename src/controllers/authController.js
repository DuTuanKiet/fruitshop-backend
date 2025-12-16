const authService = require('../services/authService');

exports.register = async (req, res) => {
  try {
    const user = await authService.register(req.body);

    res.status(201).json({
      message: 'Đăng ký thành công',
      user
    });
  } catch (err) {
    res.status(400).json({
      error: 'Đăng ký thất bại',
      details: err.message
    });
  }
};

exports.login = async (req, res) => {
  try {
    const result = await authService.login(req.body);

    res.json({
      message: 'Đăng nhập thành công',
      token: result.token,
      user: result.user
    });
  } catch (err) {
    res.status(400).json({
      error: 'Lỗi đăng nhập',
      details: err.message
    });
  }
};