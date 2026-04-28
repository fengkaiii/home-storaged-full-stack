package service

import (
	"storage-manager/internal/model"
	"storage-manager/internal/repository"
)

type ItemService struct {
	repo       *repository.ItemRepository
	imageRepo  *repository.ImageRepository
}

func NewItemService() *ItemService {
	return &ItemService{
		repo:      repository.NewItemRepository(),
		imageRepo: repository.NewImageRepository(),
	}
}

func (s *ItemService) GetByLocationID(locationID int64) ([]model.Item, error) {
	return s.repo.GetByLocationID(locationID)
}

func (s *ItemService) GetByID(id int64) (*model.Item, error) {
	return s.repo.GetByID(id)
}

func (s *ItemService) Search(keyword string) ([]model.Item, error) {
	return s.repo.Search(keyword)
}

func (s *ItemService) Create(req *model.CreateItemRequest) (int64, error) {
	// 创建物品
	itemID, err := s.repo.Create(req)
	if err != nil {
		return 0, err
	}

	// 保存图片
	for i, img := range req.Images {
		if img.Base64Data != "" {
			image := &model.Image{
				ItemID:     itemID,
				Base64Data: img.Base64Data,
				FileName:   img.FileName,
				SortOrder:  i,
			}
			s.imageRepo.Create(image)
		}
	}

	return itemID, nil
}

func (s *ItemService) Update(id int64, req *model.UpdateItemRequest) error {
	// 更新物品
	if err := s.repo.Update(id, req); err != nil {
		return err
	}

	// 如果有图片，删除旧图片并保存新图片
	if req.Images != nil {
		s.imageRepo.DeleteByItemID(id)
		for i, img := range req.Images {
			if img.Base64Data != "" {
				image := &model.Image{
					ItemID:     id,
					Base64Data: img.Base64Data,
					FileName:   img.FileName,
					SortOrder:  i,
				}
				s.imageRepo.Create(image)
			}
		}
	}

	return nil
}

func (s *ItemService) Delete(id int64) error {
	// 删除关联图片
	s.imageRepo.DeleteByItemID(id)
	// 删除物品
	return s.repo.Delete(id)
}