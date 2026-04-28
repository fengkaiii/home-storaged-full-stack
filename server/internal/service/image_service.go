package service

import (
	"storage-manager/internal/model"
	"storage-manager/internal/repository"
)

type ImageService struct {
	repo *repository.ImageRepository
}

func NewImageService() *ImageService {
	return &ImageService{
		repo: repository.NewImageRepository(),
	}
}

func (s *ImageService) GetByItemID(itemID int64) ([]model.Image, error) {
	return s.repo.GetByItemID(itemID)
}

func (s *ImageService) GetByID(id int64) (*model.Image, error) {
	return s.repo.GetByID(id)
}

func (s *ImageService) Create(itemID int64, base64Data, fileName string, sortOrder int) (int64, error) {
	img := &model.Image{
		ItemID:     itemID,
		Base64Data: base64Data,
		FileName:   fileName,
		SortOrder:  sortOrder,
	}
	return s.repo.Create(img)
}

func (s *ImageService) Delete(id int64) error {
	return s.repo.Delete(id)
}

func (s *ImageService) DeleteByItemID(itemID int64) error {
	return s.repo.DeleteByItemID(itemID)
}