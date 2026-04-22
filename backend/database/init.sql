-- 创建数据库
CREATE DATABASE IF NOT EXISTS nav_site CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE nav_site;

-- 用户表
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 分类表
CREATE TABLE IF NOT EXISTS categories (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL,
  icon VARCHAR(50) DEFAULT 'other',
  color VARCHAR(20) DEFAULT '#00d4ff',
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 网站表
CREATE TABLE IF NOT EXISTS websites (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  url VARCHAR(500) NOT NULL,
  description TEXT,
  icon VARCHAR(500),
  category_id INT,
  click_count INT DEFAULT 0,
  is_hot BOOLEAN DEFAULT FALSE,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 插入默认管理员账号 (密码: admin)
-- 使用 bcryptjs hash
INSERT INTO users (username, password) VALUES 
('admin', '$2a$10$PhbLYxZIkkxx3FZU60paLOQPInmcEa099y8iapN9lzyF/sPYhhPay')
ON DUPLICATE KEY UPDATE password = VALUES(password);

-- 插入默认分类
INSERT INTO categories (name, icon, color, sort_order) VALUES
('开发工具', 'code', '#00d4ff', 1),
('设计资源', 'design', '#f472b6', 2),
('实用工具', 'tool', '#7c3aed', 3),
('娱乐休闲', 'entertainment', '#ef4444', 4),
('学习提升', 'study', '#10b981', 5)
ON DUPLICATE KEY UPDATE name = name;

-- 插入示例网站
INSERT INTO websites (name, url, description, category_id, is_hot, sort_order) VALUES
('GitHub', 'https://github.com', '全球最大的代码托管平台', 1, TRUE, 1),
('Vercel', 'https://vercel.com', '前端部署平台', 1, TRUE, 2),
('Stack Overflow', 'https://stackoverflow.com', '开发者问答社区', 1, FALSE, 3),
('Figma', 'https://figma.com', '协作设计工具', 2, TRUE, 1),
('Dribbble', 'https://dribbble.com', '设计灵感社区', 2, FALSE, 2),
('Notion', 'https://notion.so', '全能工作空间', 3, TRUE, 1),
('YouTube', 'https://youtube.com', '视频分享平台', 4, TRUE, 1),
('Bilibili', 'https://bilibili.com', '哔哩哔哩弹幕视频网', 4, TRUE, 2),
('Coursera', 'https://coursera.org', '在线学习平台', 5, FALSE, 1),
('MDN Web Docs', 'https://developer.mozilla.org', 'Web开发文档', 5, TRUE, 2)
ON DUPLICATE KEY UPDATE name = name;
