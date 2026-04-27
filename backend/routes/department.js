const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { wrapResponse } = require('../utils/response');

// 获取科室列表
router.get('/list', async (req, res) => {
  try {
    const [departments] = await pool.execute('SELECT * FROM departments');
    res.json(wrapResponse(200, '获取科室列表成功', departments));
  } catch (error) {
    console.error('获取科室列表失败:', error);
    res.json(wrapResponse(500, '获取科室列表失败'));
  }
});

// 管理员添加科室
router.post('/add', async (req, res) => {
  try {
    const { name, description } = req.body;
    
    // 检查科室是否已存在
    const [departments] = await pool.execute('SELECT * FROM departments WHERE name = ?', [name]);
    if (departments.length > 0) {
      return res.json(wrapResponse(400, '科室已存在'));
    }
    
    await pool.execute('INSERT INTO departments (name, description) VALUES (?, ?)', [name, description]);
    res.json(wrapResponse(200, '添加科室成功'));
  } catch (error) {
    console.error('添加科室失败:', error);
    res.json(wrapResponse(500, '添加科室失败'));
  }
});

// 管理员更新科室信息
router.put('/update/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    
    await pool.execute('UPDATE departments SET name = ?, description = ? WHERE id = ?', [name, description, id]);
    res.json(wrapResponse(200, '更新科室信息成功'));
  } catch (error) {
    console.error('更新科室信息失败:', error);
    res.json(wrapResponse(500, '更新科室信息失败'));
  }
});

// 管理员删除科室
router.delete('/delete/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.execute('DELETE FROM departments WHERE id = ?', [id]);
    res.json(wrapResponse(200, '删除科室成功'));
  } catch (error) {
    console.error('删除科室失败:', error);
    res.json(wrapResponse(500, '删除科室失败'));
  }
});

module.exports = router;