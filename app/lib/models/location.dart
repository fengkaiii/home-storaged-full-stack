class Location {
  final int id;
  final int roomId;
  final String name;
  final String? description;
  final DateTime createdAt;
  final DateTime updatedAt;

  Location({
    required this.id,
    required this.roomId,
    required this.name,
    this.description,
    required this.createdAt,
    required this.updatedAt,
  });

  factory Location.fromJson(Map<String, dynamic> json) {
    return Location(
      id: json['id'],
      roomId: json['room_id'],
      name: json['name'],
      description: json['description'],
      createdAt: DateTime.parse(json['created_at']),
      updatedAt: DateTime.parse(json['updated_at']),
    );
  }
}
