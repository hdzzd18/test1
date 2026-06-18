import pymysql

# 提示：请确保这里的密码和你在 MySQL 安装向导中设置的 root 密码一致！
DB_HOST = "localhost"
DB_USER = "root"
DB_PASSWORD = "123456"  # 修改为你在安装时设置的密码
DB_NAME = "library_db"

def init_database():
    try:
        # 连接 MySQL 服务器（不指定具体数据库）
        connection = pymysql.connect(
            host=DB_HOST,
            user=DB_USER,
            password=DB_PASSWORD,
            charset='utf8mb4'
        )
        
        cursor = connection.cursor()
        # 创建数据库
        print(f"正在连接 MySQL，准备创建数据库 `{DB_NAME}`...")
        cursor.execute(f"CREATE DATABASE IF NOT EXISTS {DB_NAME} DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;")
        print(f"数据库 `{DB_NAME}` 创建成功（或已存在）！")
        
        cursor.close()
        connection.close()
        print("初始化数据库完成！你现在可以运行 `python main.py` 启动项目了。")
    except pymysql.err.OperationalError as e:
        print(f"连接 MySQL 失败: {e}")
        print("请检查：\n1. MySQL 服务是否已启动\n2. 账号(root)和密码是否正确")
    except Exception as e:
        print(f"发生错误: {e}")

if __name__ == "__main__":
    init_database()
