import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../models/location.dart';
import '../models/item.dart';
import '../providers/item_provider.dart';
import 'item_detail_screen.dart';
import 'add_item_screen.dart';

class LocationDetailScreen extends StatefulWidget {
  final Location location;

  const LocationDetailScreen({super.key, required this.location});

  @override
  State<LocationDetailScreen> createState() => _LocationDetailScreenState();
}

class _LocationDetailScreenState extends State<LocationDetailScreen> {
  @override
  void initState() {
    super.initState();
    context.read<ItemProvider>().loadItems(widget.location.id);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(widget.location.name),
      ),
      body: Consumer<ItemProvider>(
        builder: (context, provider, child) {
          if (provider.loading) {
            return const Center(child: CircularProgressIndicator());
          }

          if (provider.error != null) {
            return Center(child: Text('错误: ${provider.error}'));
          }

          if (provider.items.isEmpty) {
            return const Center(child: Text('暂无物品，点击右下角添加'));
          }

          return ListView.builder(
            itemCount: provider.items.length,
            itemBuilder: (context, index) {
              final item = provider.items[index];
              return ListTile(
                leading: const Icon(Icons.inventory_2),
                title: Text(item.name),
                subtitle: Text('数量: ${item.quantity}${item.tags != null ? ' | 标签: ${item.tags}' : ''}'),
                trailing: PopupMenuButton(
                  itemBuilder: (context) => [
                    const PopupMenuItem(value: 'edit', child: Text('编辑')),
                    const PopupMenuItem(value: 'delete', child: Text('删除')),
                  ],
                  onSelected: (value) {
                    if (value == 'edit') {
                      _showEditItemScreen(item);
                    } else if (value == 'delete') {
                      _deleteItem(item);
                    }
                  },
                ),
                onTap: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (_) => ItemDetailScreen(item: item),
                    ),
                  );
                },
              );
            },
          );
        },
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () {
          Navigator.push(
            context,
            MaterialPageRoute(
              builder: (_) => AddItemScreen(locationId: widget.location.id),
            ),
          );
        },
        child: const Icon(Icons.add),
      ),
    );
  }

  void _showEditItemScreen(Item item) {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => AddItemScreen(locationId: widget.location.id, item: item),
      ),
    );
  }

  void _deleteItem(Item item) {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('确认删除'),
        content: Text('确定要删除物品"${item.name}"吗？'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('取消'),
          ),
          TextButton(
            onPressed: () {
              Navigator.pop(context);
              context.read<ItemProvider>().deleteItem(item.id, widget.location.id);
            },
            child: const Text('删除', style: TextStyle(color: Colors.red)),
          ),
        ],
      ),
    );
  }
}
