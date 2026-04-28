import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../models/room.dart';
import '../models/location.dart';
import '../providers/location_provider.dart';
import 'location_detail_screen.dart';

class RoomDetailScreen extends StatefulWidget {
  final Room room;

  const RoomDetailScreen({super.key, required this.room});

  @override
  State<RoomDetailScreen> createState() => _RoomDetailScreenState();
}

class _RoomDetailScreenState extends State<RoomDetailScreen> {
  @override
  void initState() {
    super.initState();
    context.read<LocationProvider>().loadLocations(widget.room.id);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(widget.room.name),
      ),
      body: Consumer<LocationProvider>(
        builder: (context, provider, child) {
          if (provider.loading) {
            return const Center(child: CircularProgressIndicator());
          }

          if (provider.error != null) {
            return Center(child: Text('错误: ${provider.error}'));
          }

          if (provider.locations.isEmpty) {
            return const Center(child: Text('暂无位置，点击右下角添加'));
          }

          return ListView.builder(
            itemCount: provider.locations.length,
            itemBuilder: (context, index) {
              final location = provider.locations[index];
              return ListTile(
                leading: const Icon(Icons.place),
                title: Text(location.name),
                subtitle: location.description != null ? Text(location.description!) : null,
                trailing: PopupMenuButton(
                  itemBuilder: (context) => [
                    const PopupMenuItem(value: 'edit', child: Text('编辑')),
                    const PopupMenuItem(value: 'delete', child: Text('删除')),
                  ],
                  onSelected: (value) {
                    if (value == 'edit') {
                      _showLocationDialog(location);
                    } else if (value == 'delete') {
                      _deleteLocation(location);
                    }
                  },
                ),
                onTap: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (_) => LocationDetailScreen(location: location),
                    ),
                  );
                },
              );
            },
          );
        },
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () => _showLocationDialog(),
        child: const Icon(Icons.add),
      ),
    );
  }

  void _showLocationDialog([Location? location]) {
    final nameController = TextEditingController(text: location?.name);
    final descController = TextEditingController(text: location?.description);

    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(location == null ? '添加位置' : '编辑位置'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(
              controller: nameController,
              decoration: const InputDecoration(labelText: '位置名称'),
            ),
            TextField(
              controller: descController,
              decoration: const InputDecoration(labelText: '描述(可选)'),
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('取消'),
          ),
          TextButton(
            onPressed: () async {
              final name = nameController.text.trim();
              if (name.isEmpty) return;

              Navigator.pop(context);
              if (location == null) {
                await context.read<LocationProvider>().createLocation(
                      widget.room.id,
                      name,
                      description: descController.text.trim(),
                    );
              } else {
                await context.read<LocationProvider>().updateLocation(
                      location.id,
                      widget.room.id,
                      name,
                      description: descController.text.trim(),
                    );
              }
            },
            child: const Text('保存'),
          ),
        ],
      ),
    );
  }

  void _deleteLocation(Location location) {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('确认删除'),
        content: Text('确定要删除位置"${location.name}"吗？\n该位置下的所有物品都将被删除。'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('取消'),
          ),
          TextButton(
            onPressed: () {
              Navigator.pop(context);
              context.read<LocationProvider>().deleteLocation(location.id, widget.room.id);
            },
            child: const Text('删除', style: TextStyle(color: Colors.red)),
          ),
        ],
      ),
    );
  }
}
