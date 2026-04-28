package repository

import (
	"database/sql"
	"storage-manager/internal/db"
	"storage-manager/internal/model"
)

type LocationRepository struct{}

func NewLocationRepository() *LocationRepository {
	return &LocationRepository{}
}

func (r *LocationRepository) GetByRoomID(roomID int64) ([]model.Location, error) {
	rows, err := db.DB.Query("SELECT id, room_id, name, description, created_at, updated_at FROM locations WHERE room_id = ? ORDER BY created_at DESC", roomID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var locations []model.Location
	for rows.Next() {
		var loc model.Location
		if err := rows.Scan(&loc.ID, &loc.RoomID, &loc.Name, &loc.Description, &loc.CreatedAt, &loc.UpdatedAt); err != nil {
			return nil, err
		}
		locations = append(locations, loc)
	}
	return locations, nil
}

func (r *LocationRepository) GetByID(id int64) (*model.Location, error) {
	var loc model.Location
	err := db.DB.QueryRow("SELECT id, room_id, name, description, created_at, updated_at FROM locations WHERE id = ?", id).
		Scan(&loc.ID, &loc.RoomID, &loc.Name, &loc.Description, &loc.CreatedAt, &loc.UpdatedAt)
	if err == sql.ErrNoRows {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	return &loc, nil
}

func (r *LocationRepository) Create(loc *model.CreateLocationRequest) (int64, error) {
	result, err := db.DB.Exec("INSERT INTO locations (room_id, name, description) VALUES (?, ?, ?)", loc.RoomID, loc.Name, loc.Description)
	if err != nil {
		return 0, err
	}
	return result.LastInsertId()
}

func (r *LocationRepository) Update(id int64, loc *model.UpdateLocationRequest) error {
	_, err := db.DB.Exec("UPDATE locations SET name = ?, description = ? WHERE id = ?", loc.Name, loc.Description, id)
	return err
}

func (r *LocationRepository) Delete(id int64) error {
	_, err := db.DB.Exec("DELETE FROM locations WHERE id = ?", id)
	return err
}
