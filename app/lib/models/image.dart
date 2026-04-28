class ImageModel {
  final int id;
  final int itemId;
  final String filePath;
  final String fileName;
  final int fileSize;
  final int sortOrder;
  final DateTime createdAt;

  ImageModel({
    required this.id,
    required this.itemId,
    required this.filePath,
    required this.fileName,
    required this.fileSize,
    required this.sortOrder,
    required this.createdAt,
  });

  factory ImageModel.fromJson(Map<String, dynamic> json) {
    return ImageModel(
      id: json['id'],
      itemId: json['item_id'],
      filePath: json['file_path'],
      fileName: json['file_name'],
      fileSize: json['file_size'],
      sortOrder: json['sort_order'],
      createdAt: DateTime.parse(json['created_at']),
    );
  }
}
