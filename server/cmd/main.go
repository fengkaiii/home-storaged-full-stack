package main

import (
	"log"
	"storage-manager/config"
	"storage-manager/internal/db"
	"storage-manager/internal/router"

	_ "github.com/go-sql-driver/mysql"
)

func main() {
	// 加载配置
	config.LoadConfig()

	// 初始化数据库
	db.InitDB()
	defer db.DB.Close()

	// 初始化表
	db.InitTables()

	// 启动服务器
	r := router.SetupRouter()
	log.Printf("Server starting on port %s...", config.AppConfig.ServerPort)
	if err := r.Run(":" + config.AppConfig.ServerPort); err != nil {
		log.Fatalf("Failed to start server: %v", err)
	}
}
