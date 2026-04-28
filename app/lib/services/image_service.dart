import 'dart:io';
import '../models/image.dart';
import 'api_client.dart';
import '../config/api_config.dart';

class ImageService {
  final ApiClient _client = ApiClient();

  Future<List<ImageModel>> getByItemId(int itemId) async {
    final response = await _client.get('/api/items/$itemId/images');
    final List<dynamic> data = response['data'];
    return data.map((json) => ImageModel.fromJson(json)).toList();
  }

  Future<int> upload(int itemId, File file) async {
    final response = await _client.uploadFile('/api/items/$itemId/images', file);
    return response['data']['id'];
  }

  Future<void> delete(int id) async {
    await _client.delete('/api/images/$id');
  }

  String getImageUrl(int imageId) {
    return '${ApiConfig.baseUrl}/api/images/$imageId';
  }

  String getImageUrlByPath(String filePath) {
    return '${ApiConfig.baseUrl}/uploads/$filePath';
  }
}
