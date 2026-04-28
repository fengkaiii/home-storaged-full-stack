import 'package:flutter/foundation.dart';
import '../models/item.dart';
import '../services/item_service.dart';

class ItemProvider with ChangeNotifier {
  final ItemService _service = ItemService();
  List<Item> _items = [];
  List<Item> _searchResults = [];
  bool _loading = false;
  String? _error;

  List<Item> get items => _items;
  List<Item> get searchResults => _searchResults;
  bool get loading => _loading;
  String? get error => _error;

  Future<void> loadItems(int locationId) async {
    _loading = true;
    _error = null;
    notifyListeners();

    try {
      _items = await _service.getByLocationId(locationId);
    } catch (e) {
      _error = e.toString();
    }

    _loading = false;
    notifyListeners();
  }

  Future<void> searchItems(String keyword) async {
    _loading = true;
    _error = null;
    notifyListeners();

    try {
      _searchResults = await _service.search(keyword);
    } catch (e) {
      _error = e.toString();
    }

    _loading = false;
    notifyListeners();
  }

  Future<bool> createItem(int locationId, String name, {String? description, int quantity = 1, String? tags}) async {
    try {
      await _service.create(locationId, name, description: description, quantity: quantity, tags: tags);
      await loadItems(locationId);
      return true;
    } catch (e) {
      _error = e.toString();
      notifyListeners();
      return false;
    }
  }

  Future<bool> updateItem(int id, int locationId, String name, {String? description, int quantity = 1, String? tags}) async {
    try {
      await _service.update(id, name, description: description, quantity: quantity, tags: tags);
      await loadItems(locationId);
      return true;
    } catch (e) {
      _error = e.toString();
      notifyListeners();
      return false;
    }
  }

  Future<bool> deleteItem(int id, int locationId) async {
    try {
      await _service.delete(id);
      await loadItems(locationId);
      return true;
    } catch (e) {
      _error = e.toString();
      notifyListeners();
      return false;
    }
  }
}
