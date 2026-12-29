"""Shared transparent Cycles light rig. Coordinates are in the camera plane."""
import sys
from math import cos, sin, tau, pi
from pathlib import Path
import bpy
from mathutils import Vector, Quaternion

width, samples, filename = sys.argv[sys.argv.index('--') + 1:]
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.render.resolution_x, scene.render.resolution_y = int(width), int(width) * 2 // 5
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.render.image_settings.file_format = 'WEBP' if filename.endswith('.webp') else 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.render.image_settings.quality = 97
scene.render.filepath = str(Path(filename).resolve())
scene.cycles.samples = int(samples)
scene.cycles.max_bounces = 14
scene.cycles.transmission_bounces = 10
scene.cycles.glossy_bounces = 6
scene.cycles.use_denoising = True
scene.cycles.adaptive_threshold = .009
devices = bpy.context.preferences.addons['cycles'].preferences
devices.compute_device_type = 'OPTIX'
for device in devices.get_devices_for_type('OPTIX'):
    device.use = device.type == 'OPTIX'
    if device.use:
        scene.cycles.device = 'GPU'
scene.view_settings.view_transform = 'Khronos PBR Neutral'
scene.world = bpy.data.worlds.new('Daylight')
scene.world.node_tree.nodes['Background'].inputs['Color'].default_value = (.18, .21, .35, 1)

def place(data, location):
    obj = bpy.data.objects.new(data.name, data)
    scene.collection.objects.link(obj)
    obj.location = location
    return obj

cam = bpy.data.cameras.new('Front')
cam.type, cam.ortho_scale = 'ORTHO', 10.75
scene.camera = place(cam, (5.05, 1.68, 12))

def light(where, size, angle, power, color):
    data = bpy.data.lights.new('Softbox', 'AREA')
    data.shape = 'RECTANGLE'
    data.size, data.size_y = size
    data.energy, data.color = power, color
    obj = place(data, Vector(where) + Vector((5,1.5,0)))
    obj.rotation_quaternion = (-Vector(where)).to_track_quat('-Z','Y') @ Quaternion((0,0,1), angle)
    obj.rotation_mode = 'QUATERNION'

light((-2,4,3),(11,1.4),-.3,520,(1,1,1))
light((2,-3,1),(9,.35),.4,355,(.97,.99,1))
light((3,1,4),(9,.22),1.2,270,(1,1,1))
light((-4,0,-3),(9,2),-.6,360,(.96,.98,1))
light((3,2,-4),(8,1.5),.5,300,(1,.97,.95))

def panel(loc, size, tilt, brightness):
    bpy.ops.mesh.primitive_plane_add(size=2, location=loc, rotation=tilt)
    obj = bpy.context.object
    obj.scale = (*size,1)
    obj.visible_camera = False
    obj.visible_shadow = False
    mat = bpy.data.materials.new('Reflection')
    tree = mat.node_tree
    emission = tree.nodes.new('ShaderNodeEmission')
    emission.inputs['Strength'].default_value = brightness
    tree.links.new(emission.outputs[0],tree.nodes['Material Output'].inputs['Surface'])
    obj.data.materials.append(mat)

panel((4,1.6,-4),(14,5),(.24,-.1,-.1),1.02)
panel((4,4,-2),(12,.76),(.05,-.05,.3),.32)
panel((4,6,4),(12,2),(.9,0,.13),2)
panel((5,-3,3),(11,1.25),(-.5,.1,.2),1.5)
panel((4,1.9,-3),(13,.27),(.25,.2,.24),3.8)
panel((5,-1,-2),(11,.33),(.1,.1,-.25),4.5)
