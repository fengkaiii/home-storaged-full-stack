package handler

import (
	"strconv"
	"storage-manager/internal/model"
	"storage-manager/internal/service"
	"storage-manager/pkg/response"

	"github.com/gin-gonic/gin"
)

type ImageHandler struct {
	service *service.ImageService
}

func NewImageHandler() *ImageHandler {
	return &ImageHandler{
		service: service.NewImageService(),
	}
}

func (h *ImageHandler) GetByItemID(c *gin.Context) {
	itemID, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "Invalid item ID")
		return
	}

	images, err := h.service.GetByItemID(itemID)
	if err != nil {
		response.ServerError(c, "Failed to get images")
		return
	}
	response.Success(c, images)
}

func (h *ImageHandler) Upload(c *gin.Context) {
	itemID, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "Invalid item ID")
		return
	}

	var req model.ImageUploadRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return
	}

	if req.Base64Data == "" {
		response.BadRequest(c, "Base64 data is required")
		return
	}

	// 获取当前排序号
	images, _ := h.service.GetByItemID(itemID)
	sortOrder := len(images)

	id, err := h.service.Create(itemID, req.Base64Data, req.FileName, sortOrder)
	if err != nil {
		response.ServerError(c, "Failed to upload image")
		return
	}
	response.Success(c, gin.H{"id": id})
}

func (h *ImageHandler) GetImage(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "Invalid image ID")
		return
	}

	img, err := h.service.GetByID(id)
	if err != nil {
		response.ServerError(c, "Failed to get image")
		return
	}
	if img == nil {
		response.NotFound(c, "Image not found")
		return
	}

	response.Success(c, img)
}

func (h *ImageHandler) Delete(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "Invalid image ID")
		return
	}

	if err := h.service.Delete(id); err != nil {
		response.ServerError(c, "Failed to delete image")
		return
	}
	response.Success(c, nil)
}