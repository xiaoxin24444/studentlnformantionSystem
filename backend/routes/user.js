const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { wrapResponse } = require('../utils/response');

// 用户注册
router.post('/register', async (req, res) => {
  try {
    const { username, password, name, gender, age, phone, id_card } = req.body;
    
    // 检查用户名是否已存在
    const [users] = await pool.execute('SELECT * FROM users WHERE username = ?', [username]);
    if (users.length > 0) {
      return res.json(wrapResponse(400, '用户名已存在'));
    }
    
    // 检查身份证号是否已存在
    const [idCards] = await pool.execute('SELECT * FROM users WHERE id_card = ?', [id_card]);
    if (idCards.length > 0) {
      return res.json(wrapResponse(400, '身份证号已存在'));
    }
    
    // 密码加密
    const hashedPassword = bcrypt.hashSync(password, 10);
    
    // 插入用户数据
    await pool.execute(
      'INSERT INTO users (username, password, name, gender, age, phone, id_card) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [username, hashedPassword, name, gender, age, phone, id_card]
    );
    
    res.json(wrapResponse(200, '注册成功'));
  } catch (error) {
    console.error('注册失败:', error);
    res.json(wrapResponse(500, '注册失败'));
  }
});

// 用户登录
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // 检查用户是否存在
    const [users] = await pool.execute('SELECT * FROM users WHERE username = ?', [username]);
    if (users.length === 0) {
      return res.json(wrapResponse(400, '用户名或密码错误'));
    }
    
    // 验证密码
    const isPasswordValid = bcrypt.compareSync(password, users[0].password);
    if (!isPasswordValid) {
      return res.json(wrapResponse(400, '用户名或密码错误'));
    }
    
    // 生成 JWT token
    const token = jwt.sign({ id: users[0].id, username: users[0].username }, 'secret_key', { expiresIn: '1h' });
    
    res.json(wrapResponse(200, '登录成功', { token, user: users[0] }));
  } catch (error) {
    console.error('登录失败:', error);
    res.json(wrapResponse(500, '登录失败'));
  }
});

// 获取用户信息
router.get('/info', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.json(wrapResponse(401, '请先登录'));
    }
    
    // 验证 token
    const decoded = jwt.verify(token, 'secret_key');
    const [users] = await pool.execute('SELECT * FROM users WHERE id = ?', [decoded.id]);
    if (users.length === 0) {
      return res.json(wrapResponse(401, '用户不存在'));
    }
    
    res.json(wrapResponse(200, '获取用户信息成功', users[0]));
  } catch (error) {
    console.error('获取用户信息失败:', error);
    res.json(wrapResponse(500, '获取用户信息失败'));
  }
});

module.exports = router;