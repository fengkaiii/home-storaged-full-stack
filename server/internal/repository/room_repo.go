package repository

import (
	"database/sql"
	"storage-manager/internal/db"
	"storage-manager/internal/model"
)

type RoomRepository struct{}

func NewRoomRepository() *RoomRepository {
	return &RoomRepository{}
}

func (r *RoomRepository) GetAll() ([]model.Room, error) {
	rows, err := db.DB.Query("SELECT id, name, description, created_at, updated_at FROM rooms ORDER BY created_at DESC")
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var rooms []model.Room
	for rows.Next() {
		var room model.Room
		if err := rows.Scan(&room.ID, &room.Name, &room.Description, &room.CreatedAt, &room.UpdatedAt); err != nil {
			return nil, err
		}
		rooms = append(rooms, room)
	}
	return rooms, nil
}

func (r *RoomRepository) GetByID(id int64) (*model.Room, error) {
	var room model.Room
	err := db.DB.QueryRow("SELECT id, name, description, created_at, updated_at FROM rooms WHERE id = ?", id).
		Scan(&room.ID, &room.Name, &room.Description, &room.CreatedAt, &room.UpdatedAt)
	if err == sql.ErrNoRows {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	return &room, nil
}

func (r *RoomRepository) Create(room *model.CreateRoomRequest) (int64, error) {
	result, err := db.DB.Exec("INSERT INTO rooms (name, description) VALUES (?, ?)", room.Name, room.Description)
	if err != nil {
		return 0, err
	}
	return result.LastInsertId()
}

func (r *RoomRepository) Update(id int64, room *model.UpdateRoomRequest) error {
	_, err := db.DB.Exec("UPDATE rooms SET name = ?, description = ? WHERE id = ?", room.Name, room.Description, id)
	return err
}

func (r *RoomRepository) Delete(id int64) error {
	_, err := db.DB.Exec("DELETE FROM rooms WHERE id = ?", id)
	return err
}
