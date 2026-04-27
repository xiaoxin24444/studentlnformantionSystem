const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { wrapResponse } = require('../utils/response');

// 管理员登录
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // 检查管理员是否存在
    const [admins] = await pool.execute('SELECT * FROM admins WHERE username = ?', [username]);
    if (admins.length === 0) {
      return res.json(wrapResponse(400, '用户名或密码错误'));
    }
    
    // 验证密码
    const isPasswordValid = bcrypt.compareSync(password, admins[0].password);
    if (!isPasswordValid) {
      return res.json(wrapResponse(400, '用户名或密码错误'));
    }
    
    // 生成 JWT token
    const token = jwt.sign({ id: admins[0].id, username: admins[0].username }, 'secret_key', { expiresIn: '1h' });
    
    res.json(wrapResponse(200, '登录成功', { token, admin: admins[0] }));
  } catch (error) {
    console.error('登录失败:', error);
    res.json(wrapResponse(500, '登录失败'));
  }
});

// 获取管理员信息
router.get('/info', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.json(wrapResponse(401, '请先登录'));
    }
    
    // 验证 token
    const decoded = jwt.verify(token, 'secret_key');
    const [admins] = await pool.execute('SELECT * FROM admins WHERE id = ?', [decoded.id]);
    if (admins.length === 0) {
      return res.json(wrapResponse(401, '管理员不存在'));
    }
    
    res.json(wrapResponse(200, '获取管理员信息成功', admins[0]));
  } catch (error) {
    console.error('获取管理员信息失败:', error);
    res.json(wrapResponse(500, '获取管理员信息失败'));
  }
});

// 获取所有预约列表（管理员）
router.get('/appointments', async (req, res) => {
  try {
    const [appointments] = await pool.execute(
      'SELECT a.*, u.name as user_name, d.name as doctor_name, d.title, de.name as department_name FROM appointments a LEFT JOIN users u ON a.user_id = u.id LEFT JOIN doctors d ON a.doctor_id = d.id LEFT JOIN departments de ON d.department_id = de.id ORDER BY a.created_at DESC'
    );
    
    res.json(wrapResponse(200, '获取预约列表成功', appointments));
  } catch (error) {
    console.error('获取预约列表失败:', error);
    res.json(wrapResponse(500, '获取预约列表失败'));
  }
});

module.exports = router;