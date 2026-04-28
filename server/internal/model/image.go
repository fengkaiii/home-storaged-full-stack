package model

import "time"

type Image struct {
	ID         int64     `json:"id"`
	ItemID     int64     `json:"item_id"`
	Base64Data string    `json:"base64_data"`
	FileName   string    `json:"file_name"`
	SortOrder  int       `json:"sort_order"`
	CreatedAt  time.Time `json:"created_at"`
}

type ImageUploadRequest struct {
	Base64Data string `json:"base64_data" binding:"required"`
	FileName   string `json:"file_name"`
}