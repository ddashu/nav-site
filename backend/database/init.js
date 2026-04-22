const fs = require('fs');
const path = require('path');
const { pool } = require('../config/database');

const initDatabase = async () => {
  try {
    console.log('🔄 正在初始化数据库...');
    
    const sqlPath = path.join(__dirname, 'init.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');
    
    // 分割 SQL 语句并执行
    const statements = sql.split(';').filter(s => s.trim());
    
    const connection = await pool.getConnection();
    
    for (const statement of statements) {
      if (statement.trim()) {
        await connection.query(statement);
      }
    }
    
    connection.release();
    console.log('✅ 数据库初始化完成');
    console.log('👤 默认管理员账号: admin / admin');
  } catch (error) {
    console.error('❌ 数据库初始化失败:', error.message);
    process.exit(1);
  }
};

module.exports = { initDatabase };

// 如果直接运行此文件
if (require.main === module) {
  initDatabase().then(() => process.exit(0));
}
