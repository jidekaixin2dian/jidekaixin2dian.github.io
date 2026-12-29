"""One camera orbit of the original GitHub profile model. See README for the source.
blender -b -t 6 -P scripts/orbit.py -- path/to/cover_blender_scene.py work/orbit
"""
import sys
import math
from pathlib import Path
import bpy
from mathutils import Euler

model, out = sys.argv[sys.argv.index('--')+1:]
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(model).resolve().parent))
import cover_blender_scene as sculpt

scene = sculpt.studio(True)
sculpt.lighting(scene, 'titanium')
frames = [sculpt.frame(math.tau*i/576) for i in range(576)]
for index, materials in enumerate(sculpt.layers('titanium'),start=-3):
    sculpt.ribbon(index, frames, materials)
scene.cycles.samples = 16
scene.cycles.max_bounces = 4
scene.cycles.use_denoising = True
scene.render.use_persistent_data = True
scene.render.resolution_x = scene.render.resolution_y = 1040
scene.render.image_settings.color_depth = '8'
scene.render.image_settings.color_mode = 'RGB'
scene.render.film_transparent = False
# Keep all studio reflections. Only the camera sees pure black.
scene.world.cycles_visibility.camera = False
scene.render.fps = 30
scene.frame_start, scene.frame_end = 1, 120
scene.render.filepath = str(Path(out).resolve() / 'frame-')
objects = [o for o in scene.objects if o.type == 'MESH']
for i in range(1,121):
    t = (i-1)/119
    ease = (1-math.cos(t*math.pi))/2
    swing = 1-ease
    # Move in for a close view of the rim, then ease back to the cover pose.
    angle = (-8+54*math.sin(math.pi*ease), -10+360*swing, 67-38*math.sin(math.pi*ease))
    for obj in objects:
        obj.rotation_euler = Euler(tuple(map(math.radians, angle)), 'XYZ')
        obj.keyframe_insert(data_path='rotation_euler', frame=i)
    scene.camera.data.ortho_scale = 4.25 - 1.68*math.sin(math.pi*ease)**2
    scene.camera.data.keyframe_insert(data_path='ortho_scale',frame=i)
bpy.ops.render.render(animation=True)
