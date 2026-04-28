package service

import (
	"storage-manager/internal/model"
	"storage-manager/internal/repository"
)

type RoomService struct {
	repo *repository.RoomRepository
}

func NewRoomService() *RoomService {
	return &RoomService{
		repo: repository.NewRoomRepository(),
	}
}

func (s *RoomService) GetAll() ([]model.Room, error) {
	return s.repo.GetAll()
}

func (s *RoomService) GetByID(id int64) (*model.Room, error) {
	return s.repo.GetByID(id)
}

func (s *RoomService) Create(req *model.CreateRoomRequest) (int64, error) {
	return s.repo.Create(req)
}

func (s *RoomService) Update(id int64, req *model.UpdateRoomRequest) error {
	return s.repo.Update(id, req)
}

func (s *RoomService) Delete(id int64) error {
	return s.repo.Delete(id)
}
