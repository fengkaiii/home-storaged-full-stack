package model

import "time"

type Item struct {
	ID          int64     `json:"id"`
	LocationID  int64     `json:"location_id"`
	Name        string    `json:"name"`
	Description string    `json:"description"`
	Quantity    int       `json:"quantity"`
	Tags        string    `json:"tags"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}

type CreateItemRequest struct {
	LocationID  int64             `json:"location_id" binding:"required"`
	Name        string            `json:"name" binding:"required"`
	Description string            `json:"description"`
	Quantity    int               `json:"quantity"`
	Tags        string            `json:"tags"`
	Images      []ImageInput      `json:"images"`
}

type ImageInput struct {
	Base64Data string `json:"base64_data"`
	FileName   string `json:"file_name"`
}

type UpdateItemRequest struct {
	Name        string       `json:"name" binding:"required"`
	Description string       `json:"description"`
	Quantity    int          `json:"quantity"`
	Tags        string       `json:"tags"`
	Images      []ImageInput `json:"images"`
}