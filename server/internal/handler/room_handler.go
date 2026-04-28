package handler

import (
	"strconv"
	"storage-manager/internal/model"
	"storage-manager/internal/service"
	"storage-manager/pkg/response"

	"github.com/gin-gonic/gin"
)

type RoomHandler struct {
	service *service.RoomService
}

func NewRoomHandler() *RoomHandler {
	return &RoomHandler{
		service: service.NewRoomService(),
	}
}

func (h *RoomHandler) GetAll(c *gin.Context) {
	rooms, err := h.service.GetAll()
	if err != nil {
		response.ServerError(c, "Failed to get rooms")
		return
	}
	response.Success(c, rooms)
}

func (h *RoomHandler) GetByID(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "Invalid room ID")
		return
	}

	room, err := h.service.GetByID(id)
	if err != nil {
		response.ServerError(c, "Failed to get room")
		return
	}
	if room == nil {
		response.NotFound(c, "Room not found")
		return
	}
	response.Success(c, room)
}

func (h *RoomHandler) Create(c *gin.Context) {
	var req model.CreateRoomRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return
	}

	id, err := h.service.Create(&req)
	if err != nil {
		response.ServerError(c, "Failed to create room")
		return
	}
	response.Success(c, gin.H{"id": id})
}

func (h *RoomHandler) Update(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "Invalid room ID")
		return
	}

	var req model.UpdateRoomRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.BadRequest(c, "Invalid request: "+err.Error())
		return
	}

	if err := h.service.Update(id, &req); err != nil {
		response.ServerError(c, "Failed to update room")
		return
	}
	response.Success(c, nil)
}

func (h *RoomHandler) Delete(c *gin.Context) {
	id, err := strconv.ParseInt(c.Param("id"), 10, 64)
	if err != nil {
		response.BadRequest(c, "Invalid room ID")
		return
	}

	if err := h.service.Delete(id); err != nil {
		response.ServerError(c, "Failed to delete room")
		return
	}
	response.Success(c, nil)
}
