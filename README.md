# 图书管理系统 (Library Management System)

本项目是一个基于 **Python (FastAPI)** + **MySQL** + **原生 HTML/CSS/JS** 搭建的轻量级图书管理系统。

## 功能特性
- 添加新图书（包含书名、作者、ISBN）
- 图书列表展示
- 借阅/归还图书状态切换
- 删除图书记录

## 环境准备
1. 安装 Python 3.8+ 
2. 安装并启动 MySQL 数据库

## 快速开始

### 1. 数据库配置
在 MySQL 中创建一个数据库（例如 `library_db`）：
```sql
CREATE DATABASE library_db DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

然后，打开项目中的 `database.py` 文件，修改数据库连接配置，填入您自己的 MySQL 用户名和密码：
```python
# 默认配置如下，请将 root:123456 修改为您本地的配置
SQLALCHEMY_DATABASE_URL = "mysql+pymysql://root:123456@localhost:3306/library_db"
```

### 2. 安装依赖
在项目根目录下打开终端，执行以下命令安装所需的 Python 包：
```bash
pip install -r requirements.txt
```

### 3. 运行项目
执行以下命令启动 FastAPI 后端服务（程序启动时会自动在 MySQL 中创建对应的数据表）：
```bash
python main.py
```

### 4. 访问系统
打开浏览器，访问以下地址即可使用系统：
- **前端页面**: http://127.0.0.1:8000/
- **API 接口文档 (Swagger UI)**: http://127.0.0.1:8000/docs
