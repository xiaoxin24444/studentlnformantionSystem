const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { wrapResponse } = require('../utils/response');

// 获取医生列表
router.get('/list', async (req, res) => {
  try {
    const { department_id } = req.query;
    let query = 'SELECT d.*, de.name as department_name FROM doctors d LEFT JOIN departments de ON d.department_id = de.id';
    const params = [];
    
    if (department_id) {
      query += ' WHERE d.department_id = ?';
      params.push(department_id);
    }
    
    const [doctors] = await pool.execute(query, params);
    res.json(wrapResponse(200, '获取医生列表成功', doctors));
  } catch (error) {
    console.error('获取医生列表失败:', error);
    res.json(wrapResponse(500, '获取医生列表失败'));
  }
});

// 获取医生详情
router.get('/detail/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [doctors] = await pool.execute(
      'SELECT d.*, de.name as department_name FROM doctors d LEFT JOIN departments de ON d.department_id = de.id WHERE d.id = ?',
      [id]
    );
    
    if (doctors.length === 0) {
      return res.json(wrapResponse(400, '医生不存在'));
    }
    
    res.json(wrapResponse(200, '获取医生详情成功', doctors[0]));
  } catch (error) {
    console.error('获取医生详情失败:', error);
    res.json(wrapResponse(500, '获取医生详情失败'));
  }
});

// 管理员添加医生
router.post('/add', async (req, res) => {
  try {
    const { name, gender, age, phone, title, department_id, introduction } = req.body;
    
    await pool.execute(
      'INSERT INTO doctors (name, gender, age, phone, title, department_id, introduction) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, gender, age, phone, title, department_id, introduction]
    );
    
    res.json(wrapResponse(200, '添加医生成功'));
  } catch (error) {
    console.error('添加医生失败:', error);
    res.json(wrapResponse(500, '添加医生失败'));
  }
});

// 管理员更新医生信息
router.put('/update/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, gender, age, phone, title, department_id, introduction } = req.body;
    
    await pool.execute(
      'UPDATE doctors SET name = ?, gender = ?, age = ?, phone = ?, title = ?, department_id = ?, introduction = ? WHERE id = ?',
      [name, gender, age, phone, title, department_id, introduction, id]
    );
    
    res.json(wrapResponse(200, '更新医生信息成功'));
  } catch (error) {
    console.error('更新医生信息失败:', error);
    res.json(wrapResponse(500, '更新医生信息失败'));
  }
});

// 管理员删除医生
router.delete('/delete/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.execute('DELETE FROM doctors WHERE id = ?', [id]);
    res.json(wrapResponse(200, '删除医生成功'));
  } catch (error) {
    console.error('删除医生失败:', error);
    res.json(wrapResponse(500, '删除医生失败'));
  }
});

module.exports = router;