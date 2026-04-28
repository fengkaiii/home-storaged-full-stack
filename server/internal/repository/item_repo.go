package repository

import (
	"database/sql"
	"storage-manager/internal/db"
	"storage-manager/internal/model"
)

type ItemRepository struct{}

func NewItemRepository() *ItemRepository {
	return &ItemRepository{}
}

func (r *ItemRepository) GetByLocationID(locationID int64) ([]model.Item, error) {
	rows, err := db.DB.Query("SELECT id, location_id, name, description, quantity, tags, created_at, updated_at FROM items WHERE location_id = ? ORDER BY created_at DESC", locationID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var items []model.Item
	for rows.Next() {
		var item model.Item
		var desc, tags sql.NullString
		if err := rows.Scan(&item.ID, &item.LocationID, &item.Name, &desc, &item.Quantity, &tags, &item.CreatedAt, &item.UpdatedAt); err != nil {
			return nil, err
		}
		item.Description = desc.String
		item.Tags = tags.String
		items = append(items, item)
	}
	return items, nil
}

func (r *ItemRepository) GetByID(id int64) (*model.Item, error) {
	var item model.Item
	var desc, tags sql.NullString
	err := db.DB.QueryRow("SELECT id, location_id, name, description, quantity, tags, created_at, updated_at FROM items WHERE id = ?", id).
		Scan(&item.ID, &item.LocationID, &item.Name, &desc, &item.Quantity, &tags, &item.CreatedAt, &item.UpdatedAt)
	if err == sql.ErrNoRows {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	item.Description = desc.String
	item.Tags = tags.String
	return &item, nil
}

func (r *ItemRepository) Search(keyword string) ([]model.Item, error) {
	rows, err := db.DB.Query("SELECT id, location_id, name, description, quantity, tags, created_at, updated_at FROM items WHERE name LIKE ? OR tags LIKE ? ORDER BY created_at DESC", "%"+keyword+"%", "%"+keyword+"%")
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var items []model.Item
	for rows.Next() {
		var item model.Item
		var desc, tags sql.NullString
		if err := rows.Scan(&item.ID, &item.LocationID, &item.Name, &desc, &item.Quantity, &tags, &item.CreatedAt, &item.UpdatedAt); err != nil {
			return nil, err
		}
		item.Description = desc.String
		item.Tags = tags.String
		items = append(items, item)
	}
	return items, nil
}

func (r *ItemRepository) Create(item *model.CreateItemRequest) (int64, error) {
	result, err := db.DB.Exec("INSERT INTO items (location_id, name, description, quantity, tags) VALUES (?, ?, ?, ?, ?)",
		item.LocationID, item.Name, item.Description, item.Quantity, item.Tags)
	if err != nil {
		return 0, err
	}
	return result.LastInsertId()
}

func (r *ItemRepository) Update(id int64, item *model.UpdateItemRequest) error {
	_, err := db.DB.Exec("UPDATE items SET name = ?, description = ?, quantity = ?, tags = ? WHERE id = ?",
		item.Name, item.Description, item.Quantity, item.Tags, id)
	return err
}

func (r *ItemRepository) Delete(id int64) error {
	_, err := db.DB.Exec("DELETE FROM items WHERE id = ?", id)
	return err
}
