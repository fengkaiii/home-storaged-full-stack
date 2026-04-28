package router

import (
	"storage-manager/internal/handler"

	"github.com/gin-gonic/gin"
)

func SetupRouter() *gin.Engine {
	r := gin.Default()

	// CORS中间件
	r.Use(func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}
		c.Next()
	})

	// 静态文件服务
	r.Static("/uploads", "./uploads")

	// API路由
	api := r.Group("/api")
	{
		// 房间管理
		roomHandler := handler.NewRoomHandler()
		api.GET("/rooms", roomHandler.GetAll)
		api.GET("/rooms/:id", roomHandler.GetByID)
		api.POST("/rooms", roomHandler.Create)
		api.PUT("/rooms/:id", roomHandler.Update)
		api.DELETE("/rooms/:id", roomHandler.Delete)

		// 位置管理
		locationHandler := handler.NewLocationHandler()
		api.GET("/rooms/:id/locations", locationHandler.GetByRoomID)
		api.GET("/locations/:id", locationHandler.GetByID)
		api.POST("/locations", locationHandler.Create)
		api.PUT("/locations/:id", locationHandler.Update)
		api.DELETE("/locations/:id", locationHandler.Delete)

		// 物品管理
		itemHandler := handler.NewItemHandler()
		api.GET("/locations/:id/items", itemHandler.GetByLocationID)
		api.GET("/items/search", itemHandler.Search)
		api.GET("/items/:id", itemHandler.GetByID)
		api.POST("/items", itemHandler.Create)
		api.PUT("/items/:id", itemHandler.Update)
		api.DELETE("/items/:id", itemHandler.Delete)

		// 图片管理
		imageHandler := handler.NewImageHandler()
		api.GET("/items/:id/images", imageHandler.GetByItemID)
		api.POST("/items/:id/images", imageHandler.Upload)
		api.GET("/images/:id", imageHandler.GetImage)
		api.DELETE("/images/:id", imageHandler.Delete)
	}

	return r
}
