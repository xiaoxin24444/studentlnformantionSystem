const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const jwt = require('jsonwebtoken');
const { wrapResponse } = require('../utils/response');

// 创建预约
router.post('/create', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.json(wrapResponse(401, '请先登录'));
    }
    
    const decoded = jwt.verify(token, 'secret_key');
    const { doctor_id, appointment_date, appointment_time } = req.body;
    
    // 检查是否已经预约过
    const [appointments] = await pool.execute(
      'SELECT * FROM appointments WHERE user_id = ? AND doctor_id = ? AND appointment_date = ? AND appointment_time = ? AND status != "已取消"',
      [decoded.id, doctor_id, appointment_date, appointment_time]
    );
    
    if (appointments.length > 0) {
      return res.json(wrapResponse(400, '该时间段已预约'));
    }
    
    // 创建预约
    await pool.execute(
      'INSERT INTO appointments (user_id, doctor_id, appointment_date, appointment_time) VALUES (?, ?, ?, ?)',
      [decoded.id, doctor_id, appointment_date, appointment_time]
    );
    
    res.json(wrapResponse(200, '预约成功'));
  } catch (error) {
    console.error('创建预约失败:', error);
    res.json(wrapResponse(500, '创建预约失败'));
  }
});

// 获取用户预约列表
router.get('/user/list', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.json(wrapResponse(401, '请先登录'));
    }
    
    const decoded = jwt.verify(token, 'secret_key');
    const [appointments] = await pool.execute(
      'SELECT a.*, d.name as doctor_name, d.title, de.name as department_name FROM appointments a LEFT JOIN doctors d ON a.doctor_id = d.id LEFT JOIN departments de ON d.department_id = de.id WHERE a.user_id = ? ORDER BY a.created_at DESC',
      [decoded.id]
    );
    
    res.json(wrapResponse(200, '获取预约列表成功', appointments));
  } catch (error) {
    console.error('获取预约列表失败:', error);
    res.json(wrapResponse(500, '获取预约列表失败'));
  }
});

// 获取医生预约列表
router.get('/doctor/list', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.json(wrapResponse(401, '请先登录'));
    }
    
    const decoded = jwt.verify(token, 'secret_key');
    // 假设医生也有用户账号，这里需要根据实际情况调整
    const [appointments] = await pool.execute(
      'SELECT a.*, u.name as user_name, u.gender, u.age, u.phone FROM appointments a LEFT JOIN users u ON a.user_id = u.id WHERE a.doctor_id = ? ORDER BY a.created_at DESC',
      [decoded.id]
    );
    
    res.json(wrapResponse(200, '获取预约列表成功', appointments));
  } catch (error) {
    console.error('获取预约列表失败:', error);
    res.json(wrapResponse(500, '获取预约列表失败'));
  }
});

// 更新预约状态
router.put('/update/status/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    await pool.execute('UPDATE appointments SET status = ? WHERE id = ?', [status, id]);
    res.json(wrapResponse(200, '更新预约状态成功'));
  } catch (error) {
    console.error('更新预约状态失败:', error);
    res.json(wrapResponse(500, '更新预约状态失败'));
  }
});

// 取消预约
router.put('/cancel/:id', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.json(wrapResponse(401, '请先登录'));
    }
    
    const decoded = jwt.verify(token, 'secret_key');
    const { id } = req.params;
    
    // 检查预约是否存在且属于当前用户
    const [appointments] = await pool.execute('SELECT * FROM appointments WHERE id = ? AND user_id = ?', [id, decoded.id]);
    if (appointments.length === 0) {
      return res.json(wrapResponse(400, '预约不存在或不属于当前用户'));
    }
    
    // 只能取消待确认的预约
    if (appointments[0].status !== '待确认') {
      return res.json(wrapResponse(400, '只能取消待确认的预约'));
    }
    
    await pool.execute('UPDATE appointments SET status = "已取消" WHERE id = ?', [id]);
    res.json(wrapResponse(200, '取消预约成功'));
  } catch (error) {
    console.error('取消预约失败:', error);
    res.json(wrapResponse(500, '取消预约失败'));
  }
});

module.exports = router;