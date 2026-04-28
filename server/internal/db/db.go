package db

import (
	"database/sql"
	"fmt"
	"log"
	"storage-manager/config"
	"time"

	_ "github.com/go-sql-driver/mysql"
)

var DB *sql.DB

func InitDB() {
	cfg := config.AppConfig
	dsn := fmt.Sprintf("%s:%s@tcp(%s:%s)/%s?charset=utf8mb4&parseTime=True&loc=Local",
		cfg.DBUser,
		cfg.DBPassword,
		cfg.DBHost,
		cfg.DBPort,
		cfg.DBName,
	)

	var err error
	DB, err = sql.Open("mysql", dsn)
	if err != nil {
		log.Fatalf("Failed to connect to database: %v", err)
	}

	// 重试连接数据库
	for i := 0; i < 10; i++ {
		if err = DB.Ping(); err == nil {
			log.Println("Database connected successfully")
			return
		}
		log.Printf("Waiting for database... (%d/10)", i+1)
		time.Sleep(2 * time.Second)
	}

	log.Fatalf("Failed to ping database: %v", err)
}

func InitTables() {
	tables := []string{
		`CREATE TABLE IF NOT EXISTS rooms (
			id BIGINT PRIMARY KEY AUTO_INCREMENT,
			name VARCHAR(100) NOT NULL COMMENT '房间名称',
			description VARCHAR(500) COMMENT '描述',
			created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
			updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
		) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
		`CREATE TABLE IF NOT EXISTS locations (
			id BIGINT PRIMARY KEY AUTO_INCREMENT,
			room_id BIGINT NOT NULL COMMENT '所属房间',
			name VARCHAR(100) NOT NULL COMMENT '位置名称',
			description VARCHAR(500) COMMENT '描述',
			created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
			updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
			FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE CASCADE
		) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
		`CREATE TABLE IF NOT EXISTS items (
			id BIGINT PRIMARY KEY AUTO_INCREMENT,
			location_id BIGINT NOT NULL COMMENT '所在位置',
			name VARCHAR(200) NOT NULL COMMENT '物品名称',
			description TEXT COMMENT '详细描述',
			quantity INT DEFAULT 1 COMMENT '数量',
			tags VARCHAR(500) COMMENT '标签，逗号分隔',
			created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
			updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
			FOREIGN KEY (location_id) REFERENCES locations(id) ON DELETE CASCADE
		) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
		`CREATE TABLE IF NOT EXISTS images (
			id BIGINT PRIMARY KEY AUTO_INCREMENT,
			item_id BIGINT NOT NULL COMMENT '所属物品',
			base64_data LONGTEXT NOT NULL COMMENT 'Base64编码的图片数据',
			file_name VARCHAR(200) COMMENT '原始文件名',
			sort_order INT DEFAULT 0 COMMENT '排序',
			created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
			FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE CASCADE
		) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`,
	}

	for _, table := range tables {
		if _, err := DB.Exec(table); err != nil {
			log.Fatalf("Failed to create table: %v", err)
		}
	}
	log.Println("Tables created successfully")
}