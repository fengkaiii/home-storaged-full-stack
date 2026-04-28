import '../models/location.dart';
import 'api_client.dart';

class LocationService {
  final ApiClient _client = ApiClient();

  Future<List<Location>> getByRoomId(int roomId) async {
    final response = await _client.get('/api/rooms/$roomId/locations');
    final List<dynamic> data = response['data'];
    return data.map((json) => Location.fromJson(json)).toList();
  }

  Future<int> create(int roomId, String name, {String? description}) async {
    final response = await _client.post('/api/locations', {
      'room_id': roomId,
      'name': name,
      'description': description,
    });
    return response['data']['id'];
  }

  Future<void> update(int id, String name, {String? description}) async {
    await _client.put('/api/locations/$id', {
      'name': name,
      'description': description,
    });
  }

  Future<void> delete(int id) async {
    await _client.delete('/api/locations/$id');
  }
}
