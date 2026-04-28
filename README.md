# 家庭收纳管理系统

解决家庭物品收纳后难以查找的问题，提供系统化的物品位置管理。

## 项目结构

```
.
├── server/          # Go 后端
│   ├── cmd/         # 入口
│   ├── config/      # 配置
│   ├── internal/    # 内部代码
│   │   ├── db.go
│   │   ├── model/   # 数据模型
│   │   ├── repository/  # 数据访问层
│   │   ├── service/     # 业务逻辑层
│   │   ├── handler/     # HTTP处理器
│   │   └── router/      # 路由
│   ├── pkg/         # 公共包
│   ├── uploads/     # 图片存储
│   ├── Dockerfile
│   └── .env
├── app/             # Flutter 前端
│   ├── lib/
│   │   ├── main.dart
│   │   ├── config/
│   │   ├── models/
│   │   ├── services/
│   │   ├── providers/
│   │   ├── screens/
│   │   └── widgets/
│   └── pubspec.yaml
└── docker-compose.yml
```

## 快速开始

### 1. 启动后端服务

```bash
# 使用 Docker Compose 启动
docker-compose up -d

# 或者本地运行 Go 服务
cd server
go mod tidy
go run cmd/main.go
```

后端服务将在 `http://localhost:8080` 启动。

### 2. 运行 Flutter 应用

```bash
cd app
flutter pub get
flutter run
```

### 3. 配置服务器地址

在 App 首页点击右上角设置按钮，输入 PC 的局域网 IP 地址（如 `http://192.168.1.100:8080`）。

## 功能

- 房间管理：添加、编辑、删除房间
- 位置管理：在房间下添加位置（柜子、抽屉等）
- 物品管理：添加物品，支持名称、描述、数量、标签
- 图片管理：支持拍照和相册选择上传图片
- 搜索功能：按物品名称或标签搜索
- 级联删除：删除房间/位置时自动删除下级数据

## API 接口

| 方法 | 路径 | 描述 |
|------|------|------|
| GET | /api/rooms | 获取房间列表 |
| POST | /api/rooms | 创建房间 |
| PUT | /api/rooms/:id | 更新房间 |
| DELETE | /api/rooms/:id | 删除房间 |
| GET | /api/rooms/:room_id/locations | 获取位置列表 |
| POST | /api/locations | 创建位置 |
| PUT | /api/locations/:id | 更新位置 |
| DELETE | /api/locations/:id | 删除位置 |
| GET | /api/locations/:location_id/items | 获取物品列表 |
| GET | /api/items/search?keyword=xxx | 搜索物品 |
| POST | /api/items | 创建物品 |
| PUT | /api/items/:id | 更新物品 |
| DELETE | /api/items/:id | 删除物品 |
| POST | /api/items/:item_id/images | 上传图片 |
| GET | /api/images/:id | 获取图片 |
| DELETE | /api/images/:id | 删除图片 |

## 技术栈

- **后端**: Go + Gin + MySQL
- **前端**: Flutter + Provider
- **部署**: Docker
