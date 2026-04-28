package service

import (
	"storage-manager/internal/model"
	"storage-manager/internal/repository"
)

type LocationService struct {
	repo *repository.LocationRepository
}

func NewLocationService() *LocationService {
	return &LocationService{
		repo: repository.NewLocationRepository(),
	}
}

func (s *LocationService) GetByRoomID(roomID int64) ([]model.Location, error) {
	return s.repo.GetByRoomID(roomID)
}

func (s *LocationService) GetByID(id int64) (*model.Location, error) {
	return s.repo.GetByID(id)
}

func (s *LocationService) Create(req *model.CreateLocationRequest) (int64, error) {
	return s.repo.Create(req)
}

func (s *LocationService) Update(id int64, req *model.UpdateLocationRequest) error {
	return s.repo.Update(id, req)
}

func (s *LocationService) Delete(id int64) error {
	return s.repo.Delete(id)
}
