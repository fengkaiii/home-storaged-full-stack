class Item {
  final int id;
  final int locationId;
  final String name;
  final String? description;
  final int quantity;
  final String? tags;
  final DateTime createdAt;
  final DateTime updatedAt;

  Item({
    required this.id,
    required this.locationId,
    required this.name,
    this.description,
    required this.quantity,
    this.tags,
    required this.createdAt,
    required this.updatedAt,
  });

  factory Item.fromJson(Map<String, dynamic> json) {
    return Item(
      id: json['id'],
      locationId: json['location_id'],
      name: json['name'],
      description: json['description'],
      quantity: json['quantity'] ?? 1,
      tags: json['tags'],
      createdAt: DateTime.parse(json['created_at']),
      updatedAt: DateTime.parse(json['updated_at']),
    );
  }
}
