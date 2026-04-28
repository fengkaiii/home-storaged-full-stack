package handler

import (
	"strconv"
	"storage-manager/internal/model"
	"storage-manager/internal/service"
	"storage-manager/pkg/response"

	"github.com/gin-gonic/gin"
)

type LocationHandler struct {
	service *service.LocationService
}

func NewLocationHandler() *LocationHandler {
	return &LocationHandler{
		service: service.NewLocationService(),
	}
}

func (h *LocationHandler) GetByRoomID(c *gin.Context) {
	roomID, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "Invalid room ID")
		return
	}

	locations, err := h.service.GetByRoomID(roomID)
	if err != nil {
		response.ServerError(c, "Failed to get locations")
		return
	}
	response.Success(c, locations)
}

func (h *LocationHandler) GetByID(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "Invalid location ID")
		return
	}

	location, err := h.service.GetByID(id)
	if err != nil {
		response.ServerError(c, "Failed to get location")
		return
	}
	if location == nil {
		response.NotFound(c, "Location not found")
		return
	}
	response.Success(c, location)
}

func (h *LocationHandler) Create(c *gin.Context) {
	var req model.CreateLocationRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return
	}

	id, err := h.service.Create(&req)
	if err != nil {
		response.ServerError(c, "Failed to create location")
		return
	}
	response.Success(c, gin.H{"id": id})
}

func (h *LocationHandler) Update(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "Invalid location ID")
		return
	}

	var req model.UpdateLocationRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return
	}

	if err := h.service.Update(id, &req); err != nil {
		response.ServerError(c, "Failed to update location")
		return
	}
	response.Success(c, nil)
}

func (h *LocationHandler) Delete(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "Invalid location ID")
		return
	}

	if err := h.service.Delete(id); err != nil {
		response.ServerError(c, "Failed to delete location")
		return
	}
	response.Success(c, nil)
}
