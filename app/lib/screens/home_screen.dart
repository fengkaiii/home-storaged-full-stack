import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/room_provider.dart';
import '../models/room.dart';
import 'room_detail_screen.dart';
import 'search_screen.dart';
import '../services/api_client.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  @override
  void initState() {
    super.initState();
    _initApp();
  }

  Future<void> _initApp() async {
    await ApiClient().initBaseUrl();
    if (mounted) {
      context.read<RoomProvider>().loadRooms();
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('收纳管理'),
        actions: [
          IconButton(
            icon: const Icon(Icons.search),
            onPressed: () {
              Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => const SearchScreen()),
              );
            },
          ),
          IconButton(
            icon: const Icon(Icons.settings),
            onPressed: _showSettings,
          ),
        ],
      ),
      body: Consumer<RoomProvider>(
        builder: (context, provider, child) {
          if (provider.loading) {
            return const Center(child: CircularProgressIndicator());
          }

          if (provider.error != null) {
            return Center(child: Text('错误: ${provider.error}'));
          }

          if (provider.rooms.isEmpty) {
            return const Center(child: Text('暂无房间，点击右下角添加'));
          }

          return ListView.builder(
            itemCount: provider.rooms.length,
            itemBuilder: (context, index) {
              final room = provider.rooms[index];
              return ListTile(
                leading: const Icon(Icons.home),
                title: Text(room.name),
                subtitle: room.description != null ? Text(room.description!) : null,
                trailing: PopupMenuButton(
                  itemBuilder: (context) => [
                    const PopupMenuItem(value: 'edit', child: Text('编辑')),
                    const PopupMenuItem(value: 'delete', child: Text('删除')),
                  ],
                  onSelected: (value) {
                    if (value == 'edit') {
                      _showRoomDialog(room);
                    } else if (value == 'delete') {
                      _deleteRoom(room);
                    }
                  },
                ),
                onTap: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (_) => RoomDetailScreen(room: room),
                    ),
                  );
                },
              );
            },
          );
        },
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () => _showRoomDialog(),
        child: const Icon(Icons.add),
      ),
    );
  }

  void _showRoomDialog([Room? room]) {
    final nameController = TextEditingController(text: room?.name);
    final descController = TextEditingController(text: room?.description);

    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(room == null ? '添加房间' : '编辑房间'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(
              controller: nameController,
              decoration: const InputDecoration(labelText: '房间名称'),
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
              if (room == null) {
                await context.read<RoomProvider>().createRoom(name, description: descController.text.trim());
              } else {
                await context.read<RoomProvider>().updateRoom(room.id, name, description: descController.text.trim());
              }
            },
            child: const Text('保存'),
          ),
        ],
      ),
    );
  }

  void _deleteRoom(Room room) {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('确认删除'),
        content: Text('确定要删除房间"${room.name}"吗？\n该房间下的所有位置和物品都将被删除。'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('取消'),
          ),
          TextButton(
            onPressed: () {
              Navigator.pop(context);
              context.read<RoomProvider>().deleteRoom(room.id);
            },
            child: const Text('删除', style: TextStyle(color: Colors.red)),
          ),
        ],
      ),
    );
  }

  void _showSettings() {
    final urlController = TextEditingController(text: ApiConfig.baseUrl);

    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('设置'),
        content: TextField(
          controller: urlController,
          decoration: const InputDecoration(
            labelText: '服务器地址',
            hintText: 'http://192.168.1.100:8080',
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('取消'),
          ),
          TextButton(
            onPressed: () async {
              await ApiClient().saveBaseUrl(urlController.text.trim());
              if (mounted) {
                Navigator.pop(context);
                context.read<RoomProvider>().loadRooms();
              }
            },
            child: const Text('保存'),
          ),
        ],
      ),
    );
  }
}
