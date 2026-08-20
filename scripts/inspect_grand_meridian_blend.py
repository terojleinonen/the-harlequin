import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector

scene = bpy.context.scene
camera = scene.camera
points = [(0, 0, 1.2), (0, 0, 0), (-9, -6, -2), (12.5, 7, 10)]
print("CAMERA", tuple(round(v, 3) for v in camera.location), tuple(round(v, 3) for v in camera.rotation_euler))
for point in points:
    projected = world_to_camera_view(scene, camera, Vector(point))
    print("PROJECT", point, tuple(round(v, 4) for v in projected))
mesh_objects = [obj for obj in scene.objects if obj.type == "MESH"]
print("MESH_COUNT", len(mesh_objects))
print("VISIBLE_RENDER", sum(not obj.hide_render for obj in mesh_objects))
print("CAMERA_CLIP", camera.data.clip_start, camera.data.clip_end)

room_ids = {obj.get("roomId") for obj in mesh_objects if obj.get("roomId")}
required_rooms = {
    "exterior", "auditorium", "stage", "backstage", "dressing-rooms",
    "costume-vault", "service-tunnels", "mirror-hall", "room-17",
}
variants = {obj.get("variant") for obj in mesh_objects if obj.get("variant")}
high_detail = [obj for obj in mesh_objects if obj.get("detailLevel") == "high"]
invalid_meshes = [obj.name for obj in mesh_objects if len(obj.data.polygons) == 0]
zero_scale = [obj.name for obj in mesh_objects if any(abs(axis) < 1e-6 for axis in obj.scale)]

print("ROOM_IDS", sorted(room_ids))
print("VARIANTS", sorted(variants))
print("HIGH_DETAIL", len(high_detail))
print("INVALID_MESHES", invalid_meshes)
print("ZERO_SCALE", zero_scale)
compact_atlases = sorted({mat.get("compactAtlas") for mat in bpy.data.materials if mat.get("compactAtlas")})
packed_atlases = sorted(image.name for image in bpy.data.images if image.packed_file)
print("COMPACT_ATLASES", compact_atlases)
print("PACKED_IMAGES", packed_atlases)

missing_rooms = required_rooms - room_ids
assert not missing_rooms, f"Missing required room IDs: {sorted(missing_rooms)}"
assert variants == {"1987", "2026"}, f"Unexpected era variants: {sorted(variants)}"
assert high_detail, "No optional high-detail geometry found"
assert not invalid_meshes, f"Meshes without polygons: {invalid_meshes}"
assert not zero_scale, f"Objects with zero scale: {zero_scale}"
assert compact_atlases == ["board", "brass", "char", "plaster", "velvet"], compact_atlases
assert len(packed_atlases) == 5, f"Expected five embedded atlases, got {packed_atlases}"
