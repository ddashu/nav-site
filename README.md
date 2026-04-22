# 🧭 我的导航 - 个人网址导航系统

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js" />
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript" />
  <img src="https://img.shields.io/badge/Tailwind-3.0-38B2AC?style=for-the-badge&logo=tailwind-css" />
  <img src="https://img.shields.io/badge/Node.js-18-339933?style=for-the-badge&logo=node.js" />
  <img src="https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql" />
</p>

<p align="center">
  <b>一个绚丽好看的个人网址导航系统，带有完整的后台管理功能</b>
</p>

<p align="center">
  <a href="#-功能特性">功能特性</a> •
  <a href="#-技术栈">技术栈</a> •
  <a href="#-快速开始">快速开始</a> •
  <a href="#-部署指南">部署指南</a> •
  <a href="#-截图预览">截图预览</a>
</p>

---

## ✨ 功能特性

### 🎨 前台展示
- 🌌 **绚丽界面** - 采用玻璃拟态(Glassmorphism)设计，深色主题配合极光动效背景
- 🐱👧 **互动宠物** - 左侧可拖拽互动的宠物女朋友，右侧可爱的宠物猫，点击会对话
- 🔍 **智能搜索** - 支持按名称、描述、URL搜索网站
- 📂 **分类筛选** - 平铺展示分类标签，点击快速筛选
- 🔥 **热门标识** - 显示热门网站，方便快速访问
- 📱 **响应式布局** - 完美适配各种设备屏幕
- 🌓 **主题切换** - 支持深色/浅色主题切换
- 📊 **点击统计** - 记录每个网站的点击次数

### 🔐 后台管理
- 📊 **数据仪表盘** - 显示网站数量、分类数量、点击量等统计
- 📝 **网站管理** - 增删改查网站信息，支持搜索和分页
- 📁 **分类管理** - 管理网站分类，支持图标和颜色自定义
- ⚙️ **系统设置** - 配置网站基本信息和显示选项
- 🔒 **JWT认证** - 安全的登录认证机制

---

## 🛠️ 技术栈

### 前端
| 技术 | 版本 | 说明 |
|------|------|------|
| Next.js | 14.2 | React 全栈框架 |
| React | 18.3 | UI 库 |
| TypeScript | 5.0 | 类型安全 |
| Tailwind CSS | 3.4 | 原子化 CSS |
| Framer Motion | 11.0 | 动画库 |
| Lucide React | 0.363 | 图标库 |
| Axios | 1.6 | HTTP 客户端 |

### 后端
| 技术 | 版本 | 说明 |
|------|------|------|
| Node.js | 18+ | 运行环境 |
| Express | 4.18 | Web 框架 |
| MySQL2 | 3.9 | 数据库驱动 |
| JWT | 9.0 | 身份认证 |
| bcryptjs | 2.4 | 密码加密 |

### 数据库
- **MySQL 8.0+** - 关系型数据库

---

## 📁 项目结构

```
nav-site/
├── 📁 frontend/                 # Next.js 前端项目
│   ├── 📁 src/
│   │   ├── 📁 app/             # Next.js App Router
│   │   │   ├── 📁 admin/       # 后台管理页面
│   │   │   ├── 📁 login/       # 登录页面
│   │   │   ├── 📄 layout.tsx   # 根布局
│   │   │   └── 📄 page.tsx     # 首页
│   │   ├── 📁 components/      # 组件
│   │   │   ├── 📁 pets/        # 宠物组件
│   │   │   │   ├── 📄 PetGirl.tsx
│   │   │   │   └── 📄 PetCat.tsx
│   │   │   ├── 📄 Header.tsx
│   │   │   ├── 📄 CategoryFilter.tsx
│   │   │   ├── 📄 WebsiteCard.tsx
│   │   │   ├── 📄 WebsiteGrid.tsx
│   │   │   ├── 📄 BackToTop.tsx
│   │   │   └── 📁 admin/       # 后台组件
│   │   ├── 📁 lib/             # 工具函数
│   │   │   └── 📄 api.ts       # API 封装
│   │   ├── 📁 types/           # TypeScript 类型
│   │   │   └── 📄 index.ts
│   │   └── 📄 globals.css      # 全局样式
│   ├── 📄 package.json
│   ├── 📄 tailwind.config.js
│   └── 📄 next.config.js
│
├── 📁 backend/                  # Express 后端项目
│   ├── 📁 config/
│   │   └── 📄 database.js      # 数据库配置
│   ├── 📁 database/
│   │   ├── 📄 init.sql         # 数据库初始化脚本
│   │   └── 📄 init.js          # 初始化程序
│   ├── 📁 middleware/
│   │   └── 📄 auth.js          # 认证中间件
│   ├── 📁 routes/
│   │   ├── 📄 auth.js          # 认证路由
│   │   ├── 📄 categories.js    # 分类路由
│   │   ├── 📄 websites.js      # 网站路由
│   │   └── 📄 stats.js         # 统计路由
│   ├── 📄 server.js            # 入口文件
│   ├── 📄 package.json
│   └── 📄 .env                 # 环境变量配置
│
└── 📄 README.md                 # 项目说明
```

---

## 🚀 快速开始

### 环境要求
- Node.js 18.0+
- MySQL 8.0+
- npm 或 yarn

### 1. 克隆项目

```bash
git clone https://github.com/ddashu/nav-site.git
cd nav-site
```

### 2. 配置数据库

创建 MySQL 数据库：

```sql
CREATE DATABASE nav_site CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

编辑 `backend/.env`：

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=nav_site
JWT_SECRET=your-super-secret-key
PORT=3003
```

### 3. 安装依赖

```bash
# 安装后端依赖
cd backend
npm install

# 安装前端依赖
cd ../frontend
npm install
```

### 4. 启动服务

```bash
# 启动后端（端口 3003）
cd backend
npm start

# 启动前端（端口 3000）
cd ../frontend
npm run dev
```

### 5. 访问系统

- 🏠 前台首页: http://localhost:3000
- 🔐 后台登录: http://localhost:3000/login
- 📊 管理后台: http://localhost:3000/admin

**默认账号**: `admin` / `admin`

---

## 📦 部署指南

### 使用 Docker 部署

创建 `docker-compose.yml`：

```yaml
version: '3.8'

services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: your_password
      MYSQL_DATABASE: nav_site
    volumes:
      - mysql_data:/var/lib/mysql
    ports:
      - "3306:3306"

  backend:
    build: ./backend
    environment:
      DB_HOST: mysql
      DB_USER: root
      DB_PASSWORD: your_password
      DB_NAME: nav_site
      JWT_SECRET: your-secret-key
      PORT: 3003
    ports:
      - "3003:3003"
    depends_on:
      - mysql

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    depends_on:
      - backend

volumes:
  mysql_data:
```

### Vercel 部署前端

```bash
cd frontend
vercel --prod
```

### 服务器部署

1. 构建前端：
```bash
cd frontend
npm run build
```

2. 使用 PM2 启动后端：
```bash
cd backend
npm install -g pm2
pm2 start server.js --name nav-backend
```

3. 使用 Nginx 反向代理：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /api {
        proxy_pass http://localhost:3003;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 📸 截图预览

### 深色主题首页
![深色首页](screenshots/dark-home.png)

### 浅色主题首页
![浅色首页](screenshots/light-home.png)

### 后台管理
![后台管理](screenshots/admin.png)

### 宠物互动
![宠物互动](screenshots/pets.png)

---

## 🔌 API 接口

### 公开接口

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/categories` | 获取所有分类 |
| GET | `/api/websites` | 获取所有网站 |
| GET | `/api/websites?category_id=1` | 按分类获取网站 |
| POST | `/api/websites/:id/click` | 记录点击 |

### 认证接口

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/auth/login` | 登录 |
| POST | `/api/auth/logout` | 登出 |

### 管理接口（需要 JWT Token）

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/admin/stats` | 获取统计数据 |
| POST | `/api/admin/websites` | 创建网站 |
| PUT | `/api/admin/websites/:id` | 更新网站 |
| DELETE | `/api/admin/websites/:id` | 删除网站 |
| POST | `/api/admin/categories` | 创建分类 |
| PUT | `/api/admin/categories/:id` | 更新分类 |
| DELETE | `/api/admin/categories/:id` | 删除分类 |

---

## 🎨 自定义配置

### 添加新分类图标

编辑 `frontend/src/components/CategoryFilter.tsx`：

```typescript
const iconMap: Record<string, string> = {
  'custom': '🔥',
  // ...
};
```

### 修改主题色

编辑 `frontend/tailwind.config.js` 中的 colors 配置。

### 修改默认管理员账号

编辑 `backend/database/init.sql` 文件。

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 项目
2. 创建分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

---

## 📝 更新日志

### v1.0.0 (2025-01-XX)
- ✨ 初始版本发布
- 🎨 深色/浅色双主题
- 🐱👧 互动宠物系统
- 📊 完整后台管理
- 🔒 JWT 身份认证

---

## 📄 许可证

[MIT](LICENSE) License © 2025

---

<p align="center">
  Made with ❤️ and ✨
</p>

<p align="center">
  <b>Made by Hugo</b><br>
  有任何开发需求可以联系微信: yework2016
</p>
