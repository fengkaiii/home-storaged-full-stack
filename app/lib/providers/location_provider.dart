import 'package:flutter/foundation.dart';
import '../models/location.dart';
import '../services/location_service.dart';

class LocationProvider with ChangeNotifier {
  final LocationService _service = LocationService();
  List<Location> _locations = [];
  bool _loading = false;
  String? _error;

  List<Location> get locations => _locations;
  bool get loading => _loading;
  String? get error => _error;

  Future<void> loadLocations(int roomId) async {
    _loading = true;
    _error = null;
    notifyListeners();

    try {
      _locations = await _service.getByRoomId(roomId);
    } catch (e) {
      _error = e.toString();
    }

    _loading = false;
    notifyListeners();
  }

  Future<bool> createLocation(int roomId, String name, {String? description}) async {
    try {
      await _service.create(roomId, name, description: description);
      await loadLocations(roomId);
      return true;
    } catch (e) {
      _error = e.toString();
      notifyListeners();
      return false;
    }
  }

  Future<bool> updateLocation(int id, int roomId, String name, {String? description}) async {
    try {
      await _service.update(id, name, description: description);
      await loadLocations(roomId);
      return true;
    } catch (e) {
      _error = e.toString();
      notifyListeners();
      return false;
    }
  }

  Future<bool> deleteLocation(int id, int roomId) async {
    try {
      await _service.delete(id);
      await loadLocations(roomId);
      return true;
    } catch (e) {
      _error = e.toString();
      notifyListeners();
      return false;
    }
  }
}
