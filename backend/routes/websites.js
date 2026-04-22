const express = require('express');
const { pool } = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// 获取所有网站（公开）
router.get('/', async (req, res) => {
  try {
    const { category_id } = req.query;
    
    let query = `
      SELECT w.*, c.name as category_name 
      FROM websites w 
      LEFT JOIN categories c ON w.category_id = c.id
    `;
    const params = [];

    if (category_id) {
      query += ' WHERE w.category_id = ?';
      params.push(category_id);
    }

    query += ' ORDER BY w.sort_order ASC, w.id ASC';

    const [rows] = await pool.query(query, params);
    res.json(rows);
  } catch (error) {
    console.error('获取网站错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

// 获取单个网站
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const [rows] = await pool.query(
      `SELECT w.*, c.name as category_name 
       FROM websites w 
       LEFT JOIN categories c ON w.category_id = c.id 
       WHERE w.id = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: '网站不存在' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error('获取网站错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

// 记录点击（公开）
router.post('/:id/click', async (req, res) => {
  try {
    const { id } = req.params;
    
    await pool.query(
      'UPDATE websites SET click_count = click_count + 1 WHERE id = ?',
      [id]
    );

    res.json({ message: '点击记录成功' });
  } catch (error) {
    console.error('记录点击错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

// 创建网站（需要认证）
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { name, url, description, category_id, is_hot, sort_order } = req.body;

    if (!name || !url) {
      return res.status(400).json({ message: '网站名称和链接不能为空' });
    }

    const [result] = await pool.query(
      `INSERT INTO websites (name, url, description, category_id, is_hot, sort_order) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, url, description || '', category_id || null, is_hot || false, sort_order || 0]
    );

    const [newWebsite] = await pool.query(
      `SELECT w.*, c.name as category_name 
       FROM websites w 
       LEFT JOIN categories c ON w.category_id = c.id 
       WHERE w.id = ?`,
      [result.insertId]
    );

    res.status(201).json(newWebsite[0]);
  } catch (error) {
    console.error('创建网站错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

// 更新网站（需要认证）
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, url, description, category_id, is_hot, sort_order } = req.body;

    await pool.query(
      `UPDATE websites 
       SET name = ?, url = ?, description = ?, category_id = ?, is_hot = ?, sort_order = ? 
       WHERE id = ?`,
      [name, url, description, category_id, is_hot, sort_order, id]
    );

    const [updated] = await pool.query(
      `SELECT w.*, c.name as category_name 
       FROM websites w 
       LEFT JOIN categories c ON w.category_id = c.id 
       WHERE w.id = ?`,
      [id]
    );

    if (updated.length === 0) {
      return res.status(404).json({ message: '网站不存在' });
    }

    res.json(updated[0]);
  } catch (error) {
    console.error('更新网站错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

// 删除网站（需要认证）
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query(
      'DELETE FROM websites WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: '网站不存在' });
    }

    res.json({ message: '删除成功' });
  } catch (error) {
    console.error('删除网站错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

module.exports = router;
