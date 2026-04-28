package handler

import (
	"strconv"
	"storage-manager/internal/model"
	"storage-manager/internal/service"
	"storage-manager/pkg/response"

	"github.com/gin-gonic/gin"
)

type ItemHandler struct {
	service *service.ItemService
}

func NewItemHandler() *ItemHandler {
	return &ItemHandler{
		service: service.NewItemService(),
	}
}

func (h *ItemHandler) GetByLocationID(c *gin.Context) {
	locationID, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "Invalid location ID")
		return
	}

	items, err := h.service.GetByLocationID(locationID)
	if err != nil {
		response.ServerError(c, "Failed to get items")
		return
	}
	response.Success(c, items)
}

func (h *ItemHandler) GetByID(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "Invalid item ID")
		return
	}

	item, err := h.service.GetByID(id)
	if err != nil {
		response.ServerError(c, "Failed to get item")
		return
	}
	if item == nil {
		response.NotFound(c, "Item not found")
		return
	}
	response.Success(c, item)
}

func (h *ItemHandler) Search(c *gin.Context) {
	keyword := c.Query("keyword")
	if keyword == "" {
		response.BadRequest(c, "Keyword is required")
		return
	}

	items, err := h.service.Search(keyword)
	if err != nil {
		response.ServerError(c, "Failed to search items")
		return
	}
	response.Success(c, items)
}

func (h *ItemHandler) Create(c *gin.Context) {
	var req model.CreateItemRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return
	}

	if req.Quantity == 0 {
		req.Quantity = 1
	}

	id, err := h.service.Create(&req)
	if err != nil {
		response.ServerError(c, "Failed to create item")
		return
	}
	response.Success(c, gin.H{"id": id})
}

func (h *ItemHandler) Update(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "Invalid item ID")
		return
	}

	var req model.UpdateItemRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return
	}

	if err := h.service.Update(id, &req); err != nil {
		response.ServerError(c, "Failed to update item")
		return
	}
	response.Success(c, nil)
}

func (h *ItemHandler) Delete(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "Invalid item ID")
		return
	}

	if err := h.service.Delete(id); err != nil {
		response.ServerError(c, "Failed to delete item")
		return
	}
	response.Success(c, nil)
}
