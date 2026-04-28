import 'package:flutter/foundation.dart';
import '../models/room.dart';
import '../services/room_service.dart';

class RoomProvider with ChangeNotifier {
  final RoomService _service = RoomService();
  List<Room> _rooms = [];
  bool _loading = false;
  String? _error;

  List<Room> get rooms => _rooms;
  bool get loading => _loading;
  String? get error => _error;

  Future<void> loadRooms() async {
    _loading = true;
    _error = null;
    notifyListeners();

    try {
      _rooms = await _service.getAll();
    } catch (e) {
      _error = e.toString();
    }

    _loading = false;
    notifyListeners();
  }

  Future<bool> createRoom(String name, {String? description}) async {
    try {
      await _service.create(name, description: description);
      await loadRooms();
      return true;
    } catch (e) {
      _error = e.toString();
      notifyListeners();
      return false;
    }
  }

  Future<bool> updateRoom(int id, String name, {String? description}) async {
    try {
      await _service.update(id, name, description: description);
      await loadRooms();
      return true;
    } catch (e) {
      _error = e.toString();
      notifyListeners();
      return false;
    }
  }

  Future<bool> deleteRoom(int id) async {
    try {
      await _service.delete(id);
      await loadRooms();
      return true;
    } catch (e) {
      _error = e.toString();
      notifyListeners();
      return false;
    }
  }
}
