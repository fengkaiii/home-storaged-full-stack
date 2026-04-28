import '../models/room.dart';
import 'api_client.dart';

class RoomService {
  final ApiClient _client = ApiClient();

  Future<List<Room>> getAll() async {
    final response = await _client.get('/api/rooms');
    final List<dynamic> data = response['data'];
    return data.map((json) => Room.fromJson(json)).toList();
  }

  Future<int> create(String name, {String? description}) async {
    final response = await _client.post('/api/rooms', {
      'name': name,
      'description': description,
    });
    return response['data']['id'];
  }

  Future<void> update(int id, String name, {String? description}) async {
    await _client.put('/api/rooms/$id', {
      'name': name,
      'description': description,
    });
  }

  Future<void> delete(int id) async {
    await _client.delete('/api/rooms/$id');
  }
}
