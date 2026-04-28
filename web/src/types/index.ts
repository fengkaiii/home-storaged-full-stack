export interface Room {
  id: number;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface Location {
  id: number;
  room_id: number;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface Item {
  id: number;
  location_id: number;
  name: string;
  description: string;
  quantity: number;
  tags: string;
  created_at: string;
  updated_at: string;
}

export interface Image {
  id: number;
  item_id: number;
  base64_data: string;
  file_name: string;
  sort_order: number;
  created_at: string;
}

export interface ImageInput {
  base64_data: string;
  file_name?: string;
}

export interface CreateRoomRequest {
  name: string;
  description?: string;
}

export interface UpdateRoomRequest {
  name: string;
  description?: string;
}

export interface CreateLocationRequest {
  room_id: number;
  name: string;
  description?: string;
}

export interface UpdateLocationRequest {
  name: string;
  description?: string;
}

export interface CreateItemRequest {
  location_id: number;
  name: string;
  description?: string;
  quantity?: number;
  tags?: string;
  images?: ImageInput[];
}

export interface UpdateItemRequest {
  name: string;
  description?: string;
  quantity?: number;
  tags?: string;
  images?: ImageInput[];
}