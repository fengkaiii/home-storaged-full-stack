import '../models/item.dart';
import 'api_client.dart';

class ItemService {
  final ApiClient _client = ApiClient();

  Future<List<Item>> getByLocationId(int locationId) async {
    final response = await _client.get('/api/locations/$locationId/items');
    final List<dynamic> data = response['data'];
    return data.map((json) => Item.fromJson(json)).toList();
  }

  Future<List<Item>> search(String keyword) async {
    final response = await _client.get('/api/items/search?keyword=$keyword');
    final List<dynamic> data = response['data'];
    return data.map((json) => Item.fromJson(json)).toList();
  }

  Future<int> create(int locationId, String name, {String? description, int quantity = 1, String? tags}) async {
    final response = await _client.post('/api/items', {
      'location_id': locationId,
      'name': name,
      'description': description,
      'quantity': quantity,
      'tags': tags,
    });
    return response['data']['id'];
  }

  Future<void> update(int id, String name, {String? description, int quantity = 1, String? tags}) async {
    await _client.put('/api/items/$id', {
      'name': name,
      'description': description,
      'quantity': quantity,
      'tags': tags,
    });
  }

  Future<void> delete(int id) async {
    await _client.delete('/api/items/$id');
  }
}
