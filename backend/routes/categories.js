const express = require('express');
const { pool } = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// 获取所有分类（公开）
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM categories ORDER BY sort_order ASC, id ASC'
    );
    res.json(rows);
  } catch (error) {
    console.error('获取分类错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

// 创建分类（需要认证）
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { name, icon, color, sort_order } = req.body;

    if (!name) {
      return res.status(400).json({ message: '分类名称不能为空' });
    }

    const [result] = await pool.query(
      'INSERT INTO categories (name, icon, color, sort_order) VALUES (?, ?, ?, ?)',
      [name, icon || 'other', color || '#00d4ff', sort_order || 0]
    );

    const [newCategory] = await pool.query(
      'SELECT * FROM categories WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json(newCategory[0]);
  } catch (error) {
    console.error('创建分类错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

// 更新分类（需要认证）
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, icon, color, sort_order } = req.body;

    await pool.query(
      'UPDATE categories SET name = ?, icon = ?, color = ?, sort_order = ? WHERE id = ?',
      [name, icon, color, sort_order, id]
    );

    const [updated] = await pool.query(
      'SELECT * FROM categories WHERE id = ?',
      [id]
    );

    if (updated.length === 0) {
      return res.status(404).json({ message: '分类不存在' });
    }

    res.json(updated[0]);
  } catch (error) {
    console.error('更新分类错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

// 删除分类（需要认证）
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    // 将该分类下的网站设为未分类
    await pool.query(
      'UPDATE websites SET category_id = NULL WHERE category_id = ?',
      [id]
    );

    const [result] = await pool.query(
      'DELETE FROM categories WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: '分类不存在' });
    }

    res.json({ message: '删除成功' });
  } catch (error) {
    console.error('删除分类错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

module.exports = router;
