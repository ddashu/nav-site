const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { testConnection } = require('./config/database');
const { initDatabase } = require('./database/init');

const app = express();
const PORT = process.env.PORT || 3001;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 请求日志
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// 路由
app.use('/api/auth', require('./routes/auth'));
app.use('/api/categories', require('./routes/categories'));
app.use('/api/websites', require('./routes/websites'));
app.use('/api/admin/stats', require('./routes/stats'));

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: '服务器运行正常' });
});

// 错误处理
app.use((err, req, res, next) => {
  console.error('错误:', err);
  res.status(500).json({ message: '服务器内部错误' });
});

// 启动服务器
const startServer = async () => {
  try {
    // 测试数据库连接
    await testConnection();
    
    // 初始化数据库
    await initDatabase();
    
    // 启动服务
    app.listen(PORT, () => {
      console.log(`\n🚀 服务器已启动`);
      console.log(`📍 地址: http://localhost:${PORT}`);
      console.log(`📚 API 文档:`);
      console.log(`   - GET  /api/health        健康检查`);
      console.log(`   - GET  /api/categories    获取分类列表`);
      console.log(`   - GET  /api/websites      获取网站列表`);
      console.log(`   - POST /api/auth/login    登录`);
      console.log(`\n👤 默认管理员: admin / admin\n`);
    });
  } catch (error) {
    console.error('❌ 启动失败:', error.message);
    process.exit(1);
  }
};

startServer();
