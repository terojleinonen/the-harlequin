import argparse
import math
import os
import sys

import bpy
from mathutils import Vector


def args_after_double_dash():
    args = sys.argv
    return args[args.index("--") + 1 :] if "--" in args else []


parser = argparse.ArgumentParser()
parser.add_argument("--output", required=True)
parser.add_argument("--glb", required=True)
parser.add_argument("--preview", required=True)
parser.add_argument("--skip-render", action="store_true")
opts = parser.parse_args(args_after_double_dash())


def material(name, color, metallic=0.0, roughness=0.65, emission=None):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1.0)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if emission:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = 2.4
    return mat


def _hash_noise(x, y, seed):
    value = math.sin(x * 12.9898 + y * 78.233 + seed * 37.719) * 43758.5453
    return value - math.floor(value)


def texture_pixels(kind, size=128):
    palettes = {
        "plaster": ((0.38, 0.37, 0.32), (0.21, 0.22, 0.20)),
        "brass": ((0.48, 0.31, 0.075), (0.17, 0.10, 0.025)),
        "velvet": ((0.34, 0.025, 0.022), (0.095, 0.008, 0.010)),
        "char": ((0.030, 0.020, 0.014), (0.004, 0.003, 0.002)),
        "board": ((0.30, 0.18, 0.075), (0.12, 0.065, 0.026)),
    }
    light, dark = palettes[kind]
    pixels = []
    for y in range(size):
        for x in range(size):
            u, v = x / size, y / size
            fine = _hash_noise(x, y, len(kind))
            coarse = _hash_noise(x // 8, y // 8, len(kind) + 9)
            if kind == "plaster":
                stain = max(0.0, math.sin(u * 11.0 + coarse * 2.0)) * (0.16 + 0.34 * (1.0 - v))
                amount = 0.54 + (coarse - 0.5) * 0.22 - stain
            elif kind == "brass":
                scratches = 0.18 if (x + int(fine * 5)) % 29 == 0 else 0.0
                patina = 0.22 if coarse > 0.78 else 0.0
                amount = 0.70 + (fine - 0.5) * 0.10 + scratches - patina
            elif kind == "velvet":
                weave = math.sin(x * 1.35) * 0.08 + math.sin(y * 0.72) * 0.035
                amount = 0.62 + weave + (fine - 0.5) * 0.035
            elif kind == "char":
                fissure = 0.34 if abs(math.sin(u * 38.0 + coarse * 5.0)) < 0.09 else 0.0
                amount = 0.58 + (coarse - 0.5) * 0.25 - fissure
            else:
                grain = math.sin((u + fine * 0.015) * 34.0 + math.sin(v * 8.0)) * 0.10
                ply = -0.18 if y % 32 < 2 else 0.0
                amount = 0.64 + grain + ply + (coarse - 0.5) * 0.08
            amount = max(0.0, min(1.0, amount))
            color = tuple(dark[i] + (light[i] - dark[i]) * amount for i in range(3))
            pixels.extend((*color, 1.0))
    return pixels


def apply_compact_texture(mat, kind, size=128):
    image = bpy.data.images.get(f"GM_{kind}_atlas")
    if image is None:
        image = bpy.data.images.new(f"GM_{kind}_atlas", width=size, height=size, alpha=False)
        image.pixels.foreach_set(texture_pixels(kind, size))
        image.pack()
        image.colorspace_settings.name = "sRGB"
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    tex = nodes.new("ShaderNodeTexImage")
    tex.name = f"{kind.title()} compact atlas"
    tex.label = "Embedded 128px procedural atlas"
    tex.image = image
    tex.interpolation = "Linear"
    bsdf = nodes.get("Principled BSDF")
    links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    bump = nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.16 if kind != "char" else 0.28
    bump.inputs["Distance"].default_value = 0.08
    links.new(tex.outputs["Color"], bump.inputs["Height"])
    links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    mat["compactAtlas"] = kind
    mat["atlasSize"] = size
    return image


MAT = {
    "stone": material("Exterior shell", (0.17, 0.19, 0.18), roughness=0.88),
    "stone_trim": material("Art Deco limestone trim", (0.48, 0.43, 0.32), roughness=0.72),
    "brass": material("Aged brass", (0.38, 0.25, 0.07), metallic=0.78, roughness=0.32),
    "gold": material("Marquee gold", (0.68, 0.43, 0.08), metallic=0.55, roughness=0.3, emission=(0.72, 0.38, 0.06)),
    "velvet": material("Oxidized red velvet", (0.28, 0.025, 0.022), roughness=0.92),
    "public": material("Public rooms", (0.31, 0.22, 0.10), roughness=0.74),
    "backstage": material("Backstage", (0.16, 0.19, 0.18), roughness=0.87),
    "restricted": material("Restricted", (0.30, 0.06, 0.05), roughness=0.8),
    "below": material("Below stage", (0.035, 0.12, 0.13), roughness=0.9),
    "room17": material("Room 17", (0.50, 0.26, 0.035), metallic=0.15, roughness=0.58, emission=(0.22, 0.055, 0.01)),
    "mirror": material("Distressed mirror", (0.32, 0.38, 0.40), metallic=0.92, roughness=0.12),
    "wood": material("Dark stained oak", (0.085, 0.043, 0.022), roughness=0.62),
    "fabric": material("Costume cloth", (0.16, 0.08, 0.07), roughness=0.95),
    "black": material("Stage black", (0.008, 0.01, 0.012), roughness=0.95),
    "char": material("Fire-charred timber", (0.018, 0.012, 0.009), roughness=1.0),
    "board": material("Weathered plywood", (0.20, 0.13, 0.065), roughness=0.96),
    "plaster": material("Smoke-stained plaster", (0.28, 0.27, 0.23), roughness=0.9),
    "glass": material("Chandelier glass", (0.42, 0.47, 0.43), metallic=0.15, roughness=0.18, emission=(0.34, 0.20, 0.07)),
    "rope": material("Salt-darkened hemp", (0.115, 0.075, 0.038), roughness=0.98),
    "iron": material("Oxidized stage iron", (0.055, 0.065, 0.062), metallic=0.72, roughness=0.7),
    "water": material("Black tidal water", (0.012, 0.055, 0.062), metallic=0.25, roughness=0.16),
    "linen": material("Archive linen", (0.38, 0.34, 0.27), roughness=0.96),
}

apply_compact_texture(MAT["stone"], "plaster")
apply_compact_texture(MAT["plaster"], "plaster")
apply_compact_texture(MAT["brass"], "brass")
apply_compact_texture(MAT["velvet"], "velvet")
apply_compact_texture(MAT["char"], "char")
apply_compact_texture(MAT["board"], "board")


def tag(obj, room_id, reveal="s01e01", **extra):
    obj["interactive"] = True
    obj["roomId"] = room_id
    obj["revealAfter"] = reveal
    for key, value in extra.items():
        obj[key] = value


def box(name, location, dimensions, mat, room_id="exterior", reveal="s01e01", bevel=0.06, **extra):
    bpy.ops.mesh.primitive_cube_add(location=location)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = dimensions
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bevel:
        mod = obj.modifiers.new("Edge softening", "BEVEL")
        mod.width = bevel
        mod.segments = 2
    obj.data.materials.append(mat)
    tag(obj, room_id, reveal, **extra)
    return obj


def cylinder(name, location, radius, depth, mat, room_id="exterior", reveal="s01e01", vertices=16):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices, radius=radius, depth=depth, location=location)
    obj = bpy.context.object
    obj.name = name
    obj.data.materials.append(mat)
    tag(obj, room_id, reveal)
    return obj


def sphere(name, location, radius, mat, room_id="exterior", reveal="s01e01", **extra):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=6, radius=radius, location=location)
    obj = bpy.context.object
    obj.name = name
    obj.data.materials.append(mat)
    tag(obj, room_id, reveal, **extra)
    return obj


def staircase(name, start, steps, direction, width, rise, run, mat, room_id, reveal="s01e01"):
    x, y, z = start
    dx, dy = direction
    for index in range(steps):
        box(
            f"{name} step {index + 1:02d}",
            (x + dx * run * index, y + dy * run * index, z + rise * index / 2),
            (width if dy else run, run if dy else width, rise * (index + 1)),
            mat,
            room_id=room_id,
            reveal=reveal,
            bevel=0.025,
            detailLevel="high",
        )


def text_mesh(name, body, location, size, depth, mat, rotation=(math.pi / 2, 0, 0)):
    bpy.ops.object.text_add(location=location, rotation=rotation)
    obj = bpy.context.object
    obj.name = name
    obj.data.body = body
    obj.data.align_x = "CENTER"
    obj.data.size = size
    obj.data.extrude = depth
    obj.data.bevel_depth = 0.015
    obj.data.materials.append(mat)
    bpy.ops.object.convert(target="MESH")
    tag(obj, "exterior", "s01e01")
    return obj


# Reset and establish explicit scene settings.
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
for datablocks in (bpy.data.meshes, bpy.data.curves, bpy.data.materials):
    pass
scene = bpy.context.scene
scene.unit_settings.system = "METRIC"
scene.unit_settings.scale_length = 1.0
scene.render.engine = "BLENDER_EEVEE_NEXT"
scene.display.shading.light = "STUDIO"
scene.display.shading.studio_light = "rim.sl"
scene.display.shading.color_type = "MATERIAL"
scene.display.shading.background_type = "VIEWPORT"
scene.display.shading.background_color = (0.035, 0.045, 0.05)
scene.display.shading.show_shadows = True
scene.display.shading.show_cavity = True
scene.display.shading.cavity_type = "BOTH"
scene.display.shading.curvature_ridge_factor = 1.6
scene.display.shading.curvature_valley_factor = 1.2
scene.eevee.taa_render_samples = 4
scene.render.resolution_x = 720
scene.render.resolution_y = 468
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"
scene.render.film_transparent = False
scene.view_settings.look = "AgX - Medium High Contrast"
scene.world.color = (0.035, 0.045, 0.05)

# Architectural shell: open south-east quarter creates an intentional investigative cutaway.
box("North exterior wall", (0, -6.2, 2.5), (18.4, 0.42, 6.8), MAT["stone"])
box("West exterior wall", (-9.0, 0, 2.5), (0.42, 12.8, 6.8), MAT["stone"])
box("East exterior wall", (9.0, -2.9, 2.5), (0.42, 6.6, 6.8), MAT["stone"])
box("Lobby facade left", (-5.7, 5.9, 2.5), (6.3, 0.45, 6.8), MAT["stone"])
box("Lobby facade right", (5.7, 5.9, 2.5), (6.3, 0.45, 6.8), MAT["stone"])
box("Facade crown", (0, 5.85, 5.8), (18.2, 0.6, 0.65), MAT["stone_trim"])
box("Foundation slab", (0, 0, -0.28), (18.0, 12.0, 0.35), MAT["stone"], bevel=0.02)

# Art Deco stepped facade, pilasters and vertical sign tower.
for x in (-8.0, -6.1, 6.1, 8.0):
    box(f"Facade pilaster {x:+.1f}", (x, 6.05, 2.75), (0.52, 0.55, 6.1), MAT["stone_trim"], bevel=0.035)
for width, y, z in ((8.0, 6.22, 5.35), (5.6, 6.38, 6.0), (3.0, 6.54, 6.65)):
    box(f"Facade setback {z}", (0, y, z), (width, 0.58, 0.65), MAT["stone_trim"], bevel=0.05)
box("Vertical marquee tower", (0, 6.55, 8.1), (2.1, 0.65, 4.0), MAT["stone_trim"], bevel=0.08)
box("Vertical marquee inset", (0, 6.92, 8.15), (1.25, 0.12, 3.2), MAT["gold"], bevel=0.04)
text_mesh("Grand Meridian sign", "GRAND\nMERIDIAN", (0, 7.02, 8.15), 0.42, 0.025, MAT["gold"])

# Entrance canopy, ticket booth and doors.
box("Marquee canopy", (0, 6.65, 3.65), (9.2, 2.0, 0.28), MAT["brass"], bevel=0.12)
box("Marquee lightbox", (0, 7.58, 3.38), (8.4, 0.18, 0.55), MAT["gold"], bevel=0.05)
for x in (-3.2, -1.1, 1.1, 3.2):
    box(f"Entrance door {x:+.1f}", (x, 6.18, 1.25), (1.55, 0.15, 2.5), MAT["wood"], room_id="lobby")
box("Ticket booth", (0, 5.15, 1.0), (2.0, 1.4, 2.0), MAT["brass"], room_id="lobby")

# Lobby and auditorium floor volumes retain IDs consumed by the website.
box("Lobby", (0, 4.65, 0.22), (11.8, 2.15, 0.42), MAT["public"], room_id="lobby")
box("Auditorium", (0, 0.75, 0.05), (12.8, 6.1, 0.35), MAT["public"], room_id="auditorium")

# Fan-shaped seating rows and aisles.
for row in range(9):
    y = 3.1 - row * 0.52
    width = 9.2 + row * 0.25
    z = 0.42 + row * 0.10
    for side in (-1, 1):
        x = side * (width * 0.25 + 0.55)
        box(f"Auditorium seats {row:02d} {side:+d}", (x, y, z), (width * 0.46, 0.32, 0.52), MAT["velvet"], room_id="auditorium", bevel=0.09)

# Balcony and brass rail.
box("Auditorium balcony", (0, 3.2, 3.0), (11.6, 2.15, 0.35), MAT["public"], room_id="auditorium")
box("Balcony fascia", (0, 2.1, 3.25), (11.6, 0.22, 0.65), MAT["brass"], room_id="auditorium", bevel=0.08)
for x in (-4.5, -1.5, 1.5, 4.5):
    box(f"Balcony seats {x:+.1f}", (x, 3.35, 3.48), (2.35, 0.6, 0.65), MAT["velvet"], room_id="auditorium", bevel=0.1)

# Proscenium, stage, curtain and fly tower.
box("Stage", (0, -3.35, 0.55), (10.4, 2.75, 1.1), MAT["wood"], room_id="stage")
box("Proscenium left", (-5.35, -2.25, 3.2), (0.65, 0.7, 6.4), MAT["stone_trim"], room_id="stage")
box("Proscenium right", (5.35, -2.25, 3.2), (0.65, 0.7, 6.4), MAT["stone_trim"], room_id="stage")
box("Proscenium header", (0, -2.25, 6.05), (11.3, 0.7, 0.72), MAT["stone_trim"], room_id="stage")
box("Main curtain left", (-2.55, -2.55, 3.2), (4.9, 0.2, 5.25), MAT["velvet"], room_id="stage", bevel=0.12)
box("Main curtain right", (2.55, -2.55, 3.2), (4.9, 0.2, 5.25), MAT["velvet"], room_id="stage", bevel=0.12)
box("Fly tower", (0, -4.75, 5.15), (11.0, 2.4, 10.0), MAT["backstage"], room_id="backstage", bevel=0.04)

# V4 backstage identity: a compact, readable hemp-and-counterweight rigging wall.
for index, x in enumerate((-4.25, -3.55, -2.85, 2.85, 3.55, 4.25)):
    cylinder(f"Backstage hemp line {index:02d}", (x, -5.38, 4.65), 0.035, 8.2, MAT["rope"], room_id="backstage", vertices=8)
    box(f"Backstage counterweight {index:02d}", (x, -5.36, 1.1 + (index % 3) * 0.72), (0.28, 0.22, 0.82), MAT["iron"], room_id="backstage", bevel=0.025)
for z in (1.0, 3.2, 5.4, 7.6):
    box(f"Backstage fly rail {z:.1f}", (0, -5.48, z), (9.5, 0.12, 0.12), MAT["iron"], room_id="backstage", bevel=0.015, detailLevel="high")

# Backstage and dressing rooms.
box("Backstage", (0, -5.15, 0.25), (10.5, 1.5, 0.5), MAT["backstage"], room_id="backstage")
for side in (-1, 1):
    x = side * 6.9
    box(f"{'West' if side < 0 else 'East'} dressing rooms", (x, -3.6, 0.45), (2.25, 4.2, 0.9), MAT["backstage"], room_id="dressing-rooms", reveal="s01e02")
    for index in range(3):
        box(f"Dressing partition {side} {index}", (x, -2.25-index*1.25, 1.5), (2.1, 0.12, 2.2), MAT["wood"], room_id="dressing-rooms", reveal="s01e02")

# Costume Vault below west wing, with rails and hanging garment silhouettes.
box("Costume Vault", (-6.2, -4.3, -1.35), (4.0, 2.9, 0.55), MAT["restricted"], room_id="costume-vault", reveal="s01e02")
for row, y in enumerate((-5.0, -4.25, -3.5)):
    box(f"Costume rail {row}", (-6.2, y, -0.55), (3.1, 0.08, 0.08), MAT["brass"], room_id="costume-vault", reveal="s01e02")
    for index in range(5):
        box(f"Hanging costume {row}-{index}", (-7.4 + index*0.6, y, -1.0), (0.35, 0.14, 0.8), MAT["fabric"], room_id="costume-vault", reveal="s01e02", bevel=0.08)

# V4 vault identity: flat archival drawers and pale garment covers from the still.
for tier in range(3):
    box(f"Costume archive drawer bank {tier}", (-7.78, -4.25, -1.18 + tier*0.38), (0.52, 2.18, 0.30), MAT["wood"], room_id="costume-vault", reveal="s01e02", bevel=0.025)
for index, y in enumerate((-4.78, -4.28, -3.78)):
    box(f"Linen garment cover {index}", (-5.05, y, -0.88), (0.56, 0.12, 1.05), MAT["linen"], room_id="costume-vault", reveal="s01e02", bevel=0.12, detailLevel="high")

# Service tunnels and pipework.
box("Service tunnels", (0, -1.0, -1.75), (11.6, 1.35, 0.5), MAT["below"], room_id="service-tunnels", reveal="s01e03")
for x in (-4.6, -2.3, 0, 2.3, 4.6):
    cylinder(f"Tunnel support {x:+.1f}", (x, -1.0, -1.25), 0.12, 1.4, MAT["brass"], room_id="service-tunnels", reveal="s01e03")

# Mirror Hall: alternating panels create a legible reflective chamber without texture payload.
box("Mirror Hall", (4.3, -3.7, -1.65), (6.1, 2.2, 0.45), MAT["below"], room_id="mirror-hall", reveal="s01e03")
box("Mirror Hall tidal water", (4.3, -3.7, -1.39), (5.85, 1.92, 0.055), MAT["water"], room_id="mirror-hall", reveal="s01e03", bevel=0.015)
for index in range(7):
    x = 1.75 + index * 0.82
    box(f"Mirror panel {index} north", (x, -4.65, -0.55), (0.62, 0.10, 2.05), MAT["mirror"], room_id="mirror-hall", reveal="s01e03", bevel=0.02)
    box(f"Mirror panel {index} south", (x, -2.75, -0.55), (0.62, 0.10, 2.05), MAT["mirror"], room_id="mirror-hall", reveal="s01e03", bevel=0.02)
    for y, suffix in ((-4.59, "north"), (-2.81, "south")):
        box(f"Mirror brass header {index} {suffix}", (x, y, 0.49), (0.75, 0.08, 0.08), MAT["brass"], room_id="mirror-hall", reveal="s01e03", bevel=0.015, detailLevel="high")
        for side in (-1, 1):
            box(f"Mirror brass jamb {index} {suffix} {side:+d}", (x + side*0.36, y, -0.53), (0.07, 0.08, 2.12), MAT["brass"], room_id="mirror-hall", reveal="s01e03", bevel=0.015, detailLevel="high")

# Room 17 is beyond the official east foundation; passage visibly crosses the boundary.
box("Room 17 passage", (9.15, -2.4, -1.65), (2.6, 0.85, 0.5), MAT["room17"], room_id="room-17", reveal="s01e05", impossibleGeometry=True)
box("Room 17", (11.15, -2.4, -1.45), (2.8, 3.0, 0.9), MAT["room17"], room_id="room-17", reveal="s01e05", impossibleGeometry=True)
for side in (-1, 1):
    box(f"Room 17 wall {side:+d}", (11.15, -2.4 + side*1.42, -0.25), (2.8, 0.16, 2.5), MAT["room17"], room_id="room-17", reveal="s01e05", impossibleGeometry=True)
box("Room 17 outer wall", (12.5, -2.4, -0.25), (0.16, 3.0, 2.5), MAT["room17"], room_id="room-17", reveal="s01e05", impossibleGeometry=True)

# V2 circulation: two lobby stairs explain how the audience reaches the balcony.
staircase("West lobby stair", (-4.65, 5.0, 0.15), 10, (0, -1), 1.25, 0.29, 0.28, MAT["wood"], "auditorium")
staircase("East lobby stair", (4.65, 5.0, 0.15), 10, (0, -1), 1.25, 0.29, 0.28, MAT["wood"], "auditorium")
for side in (-1, 1):
    x = side * 4.0
    box(f"Balcony stair brass rail {side:+d}", (x, 3.72, 1.65), (0.09, 2.7, 2.35), MAT["brass"], room_id="auditorium", bevel=0.025, detailLevel="high")

# V2 auditorium sightlines: aisle strips, individual backrests and a central ghost light.
for side in (-1, 1):
    x = side * 0.52
    box(f"Orchestra aisle {side:+d}", (x, 1.0, 0.31), (0.20, 5.75, 0.08), MAT["brass"], room_id="auditorium", bevel=0.02)
for row in range(9):
    y = 3.1 - row * 0.52
    z = 0.78 + row * 0.10
    width = 9.2 + row * 0.25
    for seat in range(12):
        normalized = (seat - 5.5) / 5.5
        x = normalized * width * 0.44
        if abs(x) < 0.72:
            continue
        box(f"Seat back {row:02d}-{seat:02d}", (x, y + 0.12, z), (0.48, 0.12, 0.68), MAT["velvet"], room_id="auditorium", bevel=0.07, detailLevel="high")
cylinder("Ghost light stand", (0, -1.45, 1.08), 0.055, 2.0, MAT["brass"], room_id="stage")
sphere("Ghost light globe", (0, -1.45, 2.12), 0.22, MAT["glass"], room_id="stage", detailLevel="high")

# V2 Art Deco silhouette: stepped side fins, horizontal bands and corner urns.
for side in (-1, 1):
    for level, (x_offset, z, height) in enumerate(((7.35, 6.7, 2.0), (7.75, 7.35, 1.7), (8.12, 7.9, 1.35))):
        box(f"Art Deco wing fin {side:+d}-{level}", (side*x_offset, 6.05, z), (0.34, 0.52, height), MAT["stone_trim"], bevel=0.035, detailLevel="high")
    cylinder(f"Facade urn {side:+d}", (side*7.1, 6.1, 6.42), 0.34, 0.72, MAT["brass"], vertices=12)
for z in (1.1, 2.15, 4.85):
    box(f"Facade brass band {z:.2f}", (0, 6.18, z), (17.1, 0.12, 0.10), MAT["brass"], bevel=0.02, detailLevel="high")

# 1987-only elements: intact illuminated marquee, chandelier and unboarded ceremonial doors.
for row, y in enumerate((7.73, 7.45)):
    for index in range(15):
        x = -3.75 + index * 0.535
        sphere(f"1987 marquee bulb {row:02d}-{index:02d}", (x, y, 3.25 + row*0.18), 0.075, MAT["gold"], variant="1987", detailLevel="high")
for ring, radius in enumerate((0.55, 0.95)):
    for index in range(8 + ring*4):
        angle = index * math.tau / (8 + ring*4)
        sphere(f"1987 chandelier crystal {ring}-{index:02d}", (math.cos(angle)*radius, 0.65 + math.sin(angle)*radius, 4.75-ring*0.22), 0.10, MAT["glass"], room_id="auditorium", variant="1987", detailLevel="high")
cylinder("1987 chandelier stem", (0, 0.65, 5.45), 0.08, 1.4, MAT["brass"], room_id="auditorium")
bpy.context.object["variant"] = "1987"

# 2026-only fire damage and condemnation: readable silhouettes, not dense debris simulation.
for index, (x, y, z, angle) in enumerate((
    (-4.6, -2.7, 2.5, -0.28), (-2.4, -3.0, 3.3, 0.22), (2.7, -2.8, 2.7, -0.35),
    (5.0, -3.2, 2.1, 0.31), (1.2, -5.1, 5.6, -0.18),
)):
    beam = box(f"2026 collapsed beam {index:02d}", (x, y, z), (0.28, 5.0, 0.28), MAT["char"], room_id="stage" if y > -4 else "backstage", bevel=0.035, variant="2026")
    beam.rotation_euler[1] = angle
for index, (x, y, z) in enumerate(((-3.2, 6.28, 1.35), (-1.1, 6.28, 1.35), (1.1, 6.28, 1.35), (3.2, 6.28, 1.35))):
    board = box(f"2026 boarded entrance {index:02d}", (x, y, z), (1.75, 0.10, 0.42), MAT["board"], room_id="exterior", bevel=0.025, variant="2026")
    board.rotation_euler[1] = (-0.09 if index % 2 else 0.08)
for index, (x, y, z) in enumerate(((-5.0, -5.7, 7.8), (-1.8, -5.7, 8.5), (2.1, -5.7, 7.9), (5.0, -5.7, 8.3))):
    fragment = box(f"2026 fly tower breach {index:02d}", (x, y, z), (2.1, 0.35, 1.1), MAT["char"], room_id="backstage", bevel=0.03, variant="2026")
    fragment.rotation_euler[2] = (index - 1.5) * 0.08
for index, x in enumerate((-3.8, 0, 3.8)):
    box(f"2026 smoke scar {index:02d}", (x, -2.68, 4.2), (2.4, 0.08, 2.7), MAT["char"], room_id="stage", bevel=0.15, variant="2026")

# The Room 17 threshold receives a unique nested frame to make the impossible passage legible.
for inset, scale in enumerate((1.0, 0.76, 0.52)):
    box(f"Room 17 threshold top {inset}", (9.05 + inset*0.14, -2.4, -0.15 + inset*0.12), (0.16, 1.35*scale, 0.16), MAT["room17"], room_id="room-17", reveal="s01e05", impossibleGeometry=True, detailLevel="high")
    for side in (-1, 1):
        box(f"Room 17 threshold side {inset}-{side:+d}", (9.05 + inset*0.14, -2.4 + side*0.66*scale, -0.85), (0.16, 0.13, 1.55), MAT["room17"], room_id="room-17", reveal="s01e05", impossibleGeometry=True, detailLevel="high")

# V4 impossible perspective: repeated inner frames recede farther than the shell allows.
for depth_index in range(5):
    x = 9.75 + depth_index * 0.52
    aperture = 1.18 - depth_index * 0.09
    box(f"Room 17 inner lintel {depth_index}", (x, -2.4, 0.02 + depth_index*0.025), (0.11, aperture, 0.11), MAT["brass"], room_id="room-17", reveal="s01e05", impossibleGeometry=True, detailLevel="high")
    for side in (-1, 1):
        box(f"Room 17 inner jamb {depth_index}-{side:+d}", (x, -2.4 + side*aperture/2, -0.82), (0.11, 0.09, 1.72), MAT["brass"], room_id="room-17", reveal="s01e05", impossibleGeometry=True, detailLevel="high")

# Preview-only ground, camera and lighting are excluded from GLB export.
ground = box("Preview ground", (0, 0, -2.18), (32, 26, 0.12), MAT["stone"], room_id="preview", bevel=0)
ground["exportable"] = False

bpy.ops.object.camera_add(location=(24, 21, 18))
camera = bpy.context.object
camera.name = "Preview camera"
scene.camera = camera


def point_camera(obj, target):
    direction = Vector(target) - obj.location
    obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()


point_camera(camera, (0, 0, 1.2))
camera.data.lens = 52

bpy.ops.object.light_add(type="AREA", location=(5, 8, 15))
key = bpy.context.object
key.name = "Warm key"
key.data.energy = 1350
key.data.shape = "DISK"
key.data.size = 9
key.data.color = (1.0, 0.72, 0.38)
point_camera(key, (0, 0, 1.5))

bpy.ops.object.light_add(type="AREA", location=(-12, 2, 8))
fill = bpy.context.object
fill.name = "Cold fill"
fill.data.energy = 850
fill.data.size = 8
fill.data.color = (0.25, 0.46, 0.55)
point_camera(fill, (0, -1, 1))

bpy.ops.object.light_add(type="POINT", location=(0, -2.5, 5.5))
stage_light = bpy.context.object
stage_light.name = "Stage ghost light"
stage_light.data.energy = 650
stage_light.data.color = (1.0, 0.47, 0.12)

# Validate required metadata before saving or exporting.
required_rooms = {"auditorium", "stage", "backstage", "dressing-rooms", "costume-vault", "service-tunnels", "mirror-hall", "room-17"}
actual_rooms = {obj.get("roomId") for obj in bpy.context.scene.objects if obj.type == "MESH"}
missing = required_rooms - actual_rooms
if missing:
    raise RuntimeError(f"Missing required room IDs: {sorted(missing)}")

os.makedirs(os.path.dirname(opts.output), exist_ok=True)
os.makedirs(os.path.dirname(opts.glb), exist_ok=True)
os.makedirs(os.path.dirname(opts.preview), exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=opts.output)

# Browser WebGL is the authoritative visual preview in automated runs. A Blender
# render remains available for local art-direction reviews when explicitly requested.
if not opts.skip_render:
    scene.render.filepath = opts.preview
    bpy.ops.render.render(write_still=True)

# Export only architectural meshes; extras preserve website interaction IDs.
bpy.ops.object.select_all(action="DESELECT")
export_objects = [obj for obj in scene.objects if obj.type == "MESH" and obj.get("exportable", True)]
for obj in export_objects:
    obj.select_set(True)
bpy.context.view_layer.objects.active = export_objects[0]

export_kwargs = dict(
    filepath=opts.glb,
    export_format="GLB",
    use_selection=True,
    export_extras=True,
    export_cameras=False,
    export_lights=False,
    export_apply=True,
    export_yup=True,
)
bpy.ops.export_scene.gltf(**export_kwargs)

if not os.path.exists(opts.glb) or os.path.getsize(opts.glb) == 0:
    raise RuntimeError("GLB export failed")
print(f"Grand Meridian: {len(export_objects)} exported meshes, {len(bpy.data.materials)} materials")
print(f"BLEND={opts.output}")
print(f"GLB={opts.glb}")
print(f"PREVIEW={opts.preview}")
