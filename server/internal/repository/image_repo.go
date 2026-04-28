package repository

import (
	"database/sql"
	"storage-manager/internal/db"
	"storage-manager/internal/model"
)

type ImageRepository struct{}

func NewImageRepository() *ImageRepository {
	return &ImageRepository{}
}

func (r *ImageRepository) GetByItemID(itemID int64) ([]model.Image, error) {
	rows, err := db.DB.Query("SELECT id, item_id, base64_data, file_name, sort_order, created_at FROM images WHERE item_id = ? ORDER BY sort_order", itemID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var images []model.Image
	for rows.Next() {
		var img model.Image
		if err := rows.Scan(&img.ID, &img.ItemID, &img.Base64Data, &img.FileName, &img.SortOrder, &img.CreatedAt); err != nil {
			return nil, err
		}
		images = append(images, img)
	}
	return images, nil
}

func (r *ImageRepository) GetByID(id int64) (*model.Image, error) {
	var img model.Image
	err := db.DB.QueryRow("SELECT id, item_id, base64_data, file_name, sort_order, created_at FROM images WHERE id = ?", id).
		Scan(&img.ID, &img.ItemID, &img.Base64Data, &img.FileName, &img.SortOrder, &img.CreatedAt)
	if err == sql.ErrNoRows {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	return &img, nil
}

func (r *ImageRepository) Create(img *model.Image) (int64, error) {
	result, err := db.DB.Exec("INSERT INTO images (item_id, base64_data, file_name, sort_order) VALUES (?, ?, ?, ?)",
		img.ItemID, img.Base64Data, img.FileName, img.SortOrder)
	if err != nil {
		return 0, err
	}
	return result.LastInsertId()
}

func (r *ImageRepository) Delete(id int64) error {
	_, err := db.DB.Exec("DELETE FROM images WHERE id = ?", id)
	return err
}

func (r *ImageRepository) DeleteByItemID(itemID int64) error {
	_, err := db.DB.Exec("DELETE FROM images WHERE item_id = ?", itemID)
	return err
}

func (r *ImageRepository) CountByItemID(itemID int64) (int, error) {
	var count int
	err := db.DB.QueryRow("SELECT COUNT(*) FROM images WHERE item_id = ?", itemID).Scan(&count)
	return count, err
}