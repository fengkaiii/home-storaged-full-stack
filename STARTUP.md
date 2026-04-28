# 家庭收纳管理系统 - 启动文档

## 目录

- [环境要求](#环境要求)
- [快速启动](#快速启动)
- [详细安装步骤](#详细安装步骤)
- [配置说明](#配置说明)
- [常见问题](#常见问题)

---

## 部署架构说明

```
┌─────────────────────────────────────────────────────────────┐
│                         部署架构                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   ┌─────────────┐         局域网          ┌──────────────┐ │
│   │   手机 App   │ ◄────────────────────► │  PC 后端服务  │ │
│   │  (Flutter)  │     http://IP:8080      │  (Docker)    │ │
│   └─────────────┘                         ├──────────────┤ │
│                                           │  Go Server   │ │
│                                           │  MySQL       │ │
│                                           │  图片存储     │ │
│                                           └──────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

**部署分工：**

| 组件 | 部署方式 | 说明 |
|------|----------|------|
| 后端服务 | Docker 部署在 PC | Go API + MySQL + 图片存储 |
| 手机 App | 安装 APK/IPA | 需要构建后安装到手机 |

## 环境要求

### PC 端（部署后端服务）

| 工具 | 版本要求 | 用途 | 下载地址 |
|------|----------|------|----------|
| Docker | 20.0+ | 容器化部署后端 | https://www.docker.com |
| Docker Compose | 2.0+ | 容器编排 | 随 Docker Desktop 安装 |

### 手机端（安装 App）

需要先构建 App，有两种方式：

| 方式 | 需要环境 | 适用场景 |
|------|----------|----------|
| 构建 APK/IPA | Flutter SDK | 自己编译安装包 |
| 直接下载 | 无 | 项目提供预编译包（推荐）|

---

## 快速启动

### 第一步：部署后端服务（PC 端）

```bash
# 1. 进入项目目录
cd /Users/fengkai/Documents/study/claude-gentral-code

# 2. 启动所有服务（Go + MySQL）
docker-compose up -d

# 3. 查看服务状态
docker-compose ps

# 4. 查看日志
docker-compose logs -f server
```

**服务地址：**
- 后端 API：http://localhost:8080
- MySQL：localhost:3306

**停止服务：**
```bash
docker-compose down
```

### 第二步：安装手机 App

#### 方式一：构建安装包（需要 Flutter 环境）

**Android APK：**
```bash
cd /Users/fengkai/Documents/study/claude-gentral-code/app

# 下载依赖
flutter pub get

# 构建 APK
flutter build apk --release

# APK 输出路径
# build/app/outputs/flutter-apk/app-release.apk
```

**iOS IPA（需要 macOS + Xcode）：**
```bash
flutter build ios --release
# 然后用 Xcode 打开 ios/Runner.xcworkspace 进行打包
```

#### 方式二：调试运行（开发模式）

```bash
cd /Users/fengkai/Documents/study/claude-gentral-code/app

# 下载依赖
flutter pub get

# 连接手机（开启 USB 调试）
flutter devices  # 查看已连接设备

# 运行到手机
flutter run

# 或指定设备
flutter run -d <device_id>
```

### 第三步：配置 App 连接服务器

1. 打开 App
2. 点击首页右上角 **设置** 图标
3. 输入 PC 的局域网 IP 地址

**获取 PC 局域网 IP：**
```bash
# macOS/Linux
ifconfig | grep "inet " | grep -v 127.0.0.1

# Windows
ipconfig
# 找到 "IPv4 地址" 或 "IPv4 Address"
```

**示例配置：**
- PC IP：`192.168.1.100`
- App 填写：`http://192.168.1.100:8080`

### 本地开发模式（可选）

> 如果需要修改代码调试，可使用本地运行方式。

#### 1. 启动 MySQL

```bash
# 使用 Docker 启动 MySQL
docker run -d \
  --name storage_mysql \
  -e MYSQL_ROOT_PASSWORD=root123 \
  -e MYSQL_DATABASE=storage_manager \
  -p 3306:3306 \
  mysql:8.0

# 等待 MySQL 启动（约30秒）
docker logs -f storage_mysql
# 看到 "ready for connections" 表示启动成功
```

#### 2. 启动后端服务（需要 Go 环境）

```bash
# 进入后端目录
cd /Users/fengkai/Documents/study/claude-gentral-code/server

# 下载依赖
go mod tidy

# 运行服务
go run cmd/main.go
```

看到以下输出表示启动成功：
```
Database connected successfully
Tables created successfully
Server starting on port 8080...
```

---

## 详细安装步骤

### Docker 安装

#### macOS
```bash
# 下载 Docker Desktop for Mac
# https://www.docker.com/products/docker-desktop

# 安装后验证
docker --version
docker-compose --version
```

#### Windows
```bash
# 下载 Docker Desktop for Windows
# https://www.docker.com/products/docker-desktop

# 安装后验证
docker --version
docker-compose --version
```

#### Linux (Ubuntu)
```bash
# 安装 Docker
curl -fsSL https://get.docker.com | sh

# 安装 Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# 验证安装
docker --version
docker-compose --version
```

### Go 环境安装

#### macOS
```bash
# 使用 Homebrew
brew install go

# 验证
go version
```

#### Windows
```bash
# 下载安装包
# https://go.dev/dl/

# 验证
go version
```

#### Linux
```bash
# 下载并安装
wget https://go.dev/dl/go1.21.0.linux-amd64.tar.gz
sudo tar -C /usr/local -xzf go1.21.0.linux-amd64.tar.gz

# 添加到 PATH
echo 'export PATH=$PATH:/usr/local/go/bin' >> ~/.bashrc
source ~/.bashrc

# 验证
go version
```

### Flutter 环境安装

#### macOS
```bash
# 使用 Homebrew
brew install flutter

# 或手动下载
# https://flutter.dev/docs/get-started/install/macos

# 验证
flutter doctor
```

#### Windows
```bash
# 下载并解压
# https://flutter.dev/docs/get-started/install/windows

# 添加到 PATH 环境变量

# 验证
flutter doctor
```

---

## 配置说明

### 后端配置 (server/.env)

```bash
# 数据库配置
DB_HOST=localhost          # 数据库地址（Docker 部署时改为 mysql）
DB_PORT=3306              # 数据库端口
DB_USER=root              # 数据库用户名
DB_PASSWORD=root123       # 数据库密码
DB_NAME=storage_manager   # 数据库名称

# 服务器配置
SERVER_PORT=8080          # 服务端口
UPLOAD_DIR=./uploads      # 图片存储目录
```

### Docker Compose 配置 (docker-compose.yml)

```yaml
version: '3.8'

services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: root123      # MySQL root 密码
      MYSQL_DATABASE: storage_manager   # 初始数据库
    ports:
      - "3306:3306"                     # 端口映射
    volumes:
      - mysql_data:/var/lib/mysql       # 数据持久化

  server:
    build: ./server
    ports:
      - "8080:8080"
    volumes:
      - ./uploads:/app/uploads          # 图片存储
    depends_on:
      - mysql
    environment:
      DB_HOST: mysql                    # 容器内使用服务名
      DB_PORT: 3306
      DB_USER: root
      DB_PASSWORD: root123
      DB_NAME: storage_manager
```

### Flutter 配置

在 App 中配置服务器地址：

1. 打开 App
2. 点击首页右上角设置图标
3. 输入服务器地址

**地址格式：**
- 本机访问：`http://localhost:8080`
- 局域网访问：`http://<PC的IP地址>:8080`
  - 例如：`http://192.168.1.100:8080`

**查看本机 IP：**
```bash
# macOS/Linux
ifconfig | grep "inet " | grep -v 127.0.0.1

# Windows
ipconfig
```

---

## 常见问题

### 1. Docker 启动失败

**问题：** `docker-compose up` 报错端口被占用

**解决：**
```bash
# 查看端口占用
lsof -i :8080    # macOS/Linux
netstat -ano | findstr :8080  # Windows

# 修改 docker-compose.yml 中的端口
ports:
  - "8081:8080"  # 改为其他端口
```

### 2. MySQL 连接失败

**问题：** `Error 2003: Can't connect to MySQL server`

**解决：**
```bash
# 检查 MySQL 容器状态
docker-compose ps

# 查看 MySQL 日志
docker-compose logs mysql

# 等待 MySQL 完全启动（首次启动需要初始化，约1-2分钟）
docker-compose logs -f mysql
# 看到 "ready for connections" 后再启动 server
```

### 3. Go 依赖下载失败

**问题：** `go: module ...: read https://proxy.golang.org/...: connection refused`

**解决：**
```bash
# 设置国内代理
go env -w GOPROXY=https://goproxy.cn,direct

# 重新下载
go mod tidy
```

### 4. Flutter 依赖下载失败

**问题：** `flutter pub get` 超时

**解决：**
```bash
# 设置国内镜像（macOS/Linux）
export PUB_HOSTED_URL=https://pub.flutter-io.cn
export FLUTTER_STORAGE_BASE_URL=https://storage.flutter-io.cn

# Windows PowerShell
$env:PUB_HOSTED_URL="https://pub.flutter-io.cn"
$env:FLUTTER_STORAGE_BASE_URL="https://storage.flutter-io.cn"

# 重新获取依赖
flutter pub get
```

### 5. 手机无法连接后端

**问题：** App 提示网络错误

**解决：**
1. 确保手机和 PC 在同一局域网
2. 检查 PC 防火墙是否开放 8080 端口
3. 使用 PC 的局域网 IP 地址（不是 localhost）

```bash
# macOS 关闭防火墙或添加端口例外
# 系统偏好设置 -> 安全性与隐私 -> 防火墙

# Linux 开放端口
sudo ufw allow 8080

# Windows 防火墙添加入站规则
# 控制面板 -> Windows Defender 防火墙 -> 高级设置
```

### 6. 图片上传失败

**问题：** 图片上传后无法显示

**解决：**
```bash
# 检查 uploads 目录权限
chmod -R 755 server/uploads

# Docker 部署时检查卷挂载
docker-compose exec server ls -la /app/uploads
```

---

## 验证安装

### 1. 验证后端 API

```bash
# 获取房间列表（应返回空数组）
curl http://localhost:8080/api/rooms

# 创建房间
curl -X POST http://localhost:8080/api/rooms \
  -H "Content-Type: application/json" \
  -d '{"name":"客厅"}'

# 再次获取房间列表
curl http://localhost:8080/api/rooms
```

### 2. 验证数据库

```bash
# 连接 MySQL
docker-compose exec mysql mysql -uroot -proot123 storage_manager

# 查看表结构
SHOW TABLES;

# 退出
exit
```

### 3. 验证 Flutter

```bash
flutter doctor -v
```

确保所有检查项通过（✓）或警告可忽略。

---

## 开发建议

### 推荐开发工具

| 工具 | 用途 | 下载 |
|------|------|------|
| VS Code | 代码编辑器 | https://code.visualstudio.com |
| Go 扩展 | Go 开发 | VS Code 扩展商店 |
| Flutter 扩展 | Flutter 开发 | VS Code 扩展商店 |
| Postman | API 测试 | https://www.postman.com |
| DBeaver | 数据库管理 | https://dbeaver.io |

### 项目结构

```
claude-gentral-code/
├── server/                    # Go 后端
│   ├── cmd/main.go           # 入口
│   ├── config/               # 配置
│   ├── internal/             # 内部代码
│   │   ├── model/            # 数据模型
│   │   ├── repository/       # 数据访问层
│   │   ├── service/          # 业务逻辑层
│   │   ├── handler/          # HTTP 处理器
│   │   └── router/           # 路由
│   ├── pkg/                  # 公共包
│   └── uploads/              # 图片存储
├── app/                      # Flutter 前端
│   └── lib/
│       ├── models/           # 数据模型
│       ├── services/         # API 服务
│       ├── providers/        # 状态管理
│       ├── screens/          # 页面
│       └── widgets/          # 组件
└── docker-compose.yml        # Docker 编排
```

---

## 联系支持

如遇到其他问题，请检查：
1. Docker 日志：`docker-compose logs -f`
2. 后端日志：控制台输出
3. Flutter 日志：`flutter run` 的调试输出
