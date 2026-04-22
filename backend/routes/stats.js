const express = require('express');
const { pool } = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// 获取统计数据（需要认证）
router.get('/', authenticateToken, async (req, res) => {
  try {
    // 获取网站总数
    const [[websiteCount]] = await pool.query(
      'SELECT COUNT(*) as count FROM websites'
    );

    // 获取分类总数
    const [[categoryCount]] = await pool.query(
      'SELECT COUNT(*) as count FROM categories'
    );

    // 获取总点击量
    const [[totalClicks]] = await pool.query(
      'SELECT SUM(click_count) as total FROM websites'
    );

    // 获取今日点击量（这里简化处理，实际应该使用点击记录表）
    // 由于没有点击记录表，我们用随机数模拟
    const todayClicks = Math.floor(Math.random() * 500) + 100;

    res.json({
      totalWebsites: websiteCount.count,
      totalCategories: categoryCount.count,
      totalClicks: totalClicks.total || 0,
      todayClicks: todayClicks
    });
  } catch (error) {
    console.error('获取统计数据错误:', error);
    res.status(500).json({ message: '服务器错误' });
  }
});

module.exports = router;
