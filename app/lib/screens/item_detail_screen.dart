import 'dart:io';
import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';
import '../models/item.dart';
import '../models/image.dart' as model;
import '../services/image_service.dart';

class ItemDetailScreen extends StatefulWidget {
  final Item item;

  const ItemDetailScreen({super.key, required this.item});

  @override
  State<ItemDetailScreen> createState() => _ItemDetailScreenState();
}

class _ItemDetailScreenState extends State<ItemDetailScreen> {
  final ImageService _imageService = ImageService();
  List<model.ImageModel> _images = [];
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _loadImages();
  }

  Future<void> _loadImages() async {
    final images = await _imageService.getByItemId(widget.item.id);
    if (mounted) {
      setState(() {
        _images = images;
        _loading = false;
      });
    }
  }

  Future<void> _pickImage(ImageSource source) async {
    final picker = ImagePicker();
    final pickedFile = await picker.pickImage(source: source);

    if (pickedFile != null) {
      final file = File(pickedFile.path);
      await _imageService.upload(widget.item.id, file);
      _loadImages();
    }
  }

  Future<void> _deleteImage(model.ImageModel image) async {
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('确认删除'),
        content: const Text('确定要删除这张图片吗？'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context, false),
            child: const Text('取消'),
          ),
          TextButton(
            onPressed: () => Navigator.pop(context, true),
            child: const Text('删除', style: TextStyle(color: Colors.red)),
          ),
        ],
      ),
    );

    if (confirmed == true) {
      await _imageService.delete(image.id);
      _loadImages();
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(widget.item.name),
        actions: [
          PopupMenuButton(
            itemBuilder: (context) => [
              const PopupMenuItem(value: 'camera', child: Text('拍照')),
              const PopupMenuItem(value: 'gallery', child: Text('从相册选择')),
            ],
            onSelected: (value) {
              if (value == 'camera') {
                _pickImage(ImageSource.camera);
              } else if (value == 'gallery') {
                _pickImage(ImageSource.gallery);
              }
            },
          ),
        ],
      ),
      body: SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // 物品信息卡片
            Card(
              margin: const EdgeInsets.all(16),
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('名称: ${widget.item.name}', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                    const SizedBox(height: 8),
                    Text('数量: ${widget.item.quantity}'),
                    if (widget.item.description != null) ...[
                      const SizedBox(height: 8),
                      Text('描述: ${widget.item.description}'),
                    ],
                    if (widget.item.tags != null) ...[
                      const SizedBox(height: 8),
                      Text('标签: ${widget.item.tags}'),
                    ],
                  ],
                ),
              ),
            ),
            // 图片标题
            const Padding(
              padding: EdgeInsets.symmetric(horizontal: 16),
              child: Text('图片', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
            ),
            const SizedBox(height: 8),
            // 图片网格
            _loading
                ? const Center(child: CircularProgressIndicator())
                : _images.isEmpty
                    ? const Padding(
                        padding: EdgeInsets.all(32),
                        child: Center(child: Text('暂无图片，点击右上角添加')),
                      )
                    : GridView.builder(
                        shrinkWrap: true,
                        physics: const NeverScrollableScrollPhysics(),
                        padding: const EdgeInsets.all(16),
                        gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                          crossAxisCount: 3,
                          crossAxisSpacing: 8,
                          mainAxisSpacing: 8,
                        ),
                        itemCount: _images.length,
                        itemBuilder: (context, index) {
                          final image = _images[index];
                          return GestureDetector(
                            onTap: () => _showFullImage(image),
                            onLongPress: () => _deleteImage(image),
                            child: ClipRRect(
                              borderRadius: BorderRadius.circular(8),
                              child: Image.network(
                                _imageService.getImageUrl(image.id),
                                fit: BoxFit.cover,
                                errorBuilder: (_, __, ___) => const Icon(Icons.broken_image),
                              ),
                            ),
                          );
                        },
                      ),
          ],
        ),
      ),
    );
  }

  void _showFullImage(model.ImageModel image) {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => Scaffold(
          appBar: AppBar(),
          body: Center(
            child: InteractiveViewer(
              child: Image.network(_imageService.getImageUrl(image.id)),
            ),
          ),
        ),
      ),
    );
  }
}
