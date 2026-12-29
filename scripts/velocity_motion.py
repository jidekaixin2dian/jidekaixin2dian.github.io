"""Render the FPS poster. Run from the repository root with Blender 5.3.

blender -b --factory-startup --python-exit-code 1 -P scripts/velocity_motion.py -- 704 64 work/velocity
ffmpeg -framerate 25 -i work/velocity/frame-%03d.png -frames:v 72 -c:v libwebp_anim -pix_fmt bgra -quality 91 -compression_level 5 -loop 1 images/velocity-motion.webp
ffmpeg -i work/velocity/frame-037.png -c:v libwebp -quality 97 -pix_fmt bgra work/velocity/open.webp

For a preview append selected zero-based frame numbers to the Blender command.
"""
import sys
from pathlib import Path
from math import radians
import bpy
from mathutils import Euler, Vector

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).parent))
arg = sys.argv.index('--') + 1
width, samples, folder, *selection = sys.argv[arg:]
folder = Path(folder).resolve()
folder.mkdir(parents=True, exist_ok=True)
# The shared still scene selects its model and visible layers by filename.
sys.argv[arg:] = [width, samples, 'velocity.png']
from sculptures import scene, rig, cam, led

scene.render.use_persistent_data = True
scene.render.image_settings.compression = 10
scene.cycles.denoiser = 'OPENIMAGEDENOISE'
scene.cycles.denoising_use_gpu = True
parts = [(part, part.location.z) for part in rig.children]
count = 72


def ease(t, start, end):
    t = min(1, max(0, (t-start)/(end-start)))
    return t*t*(3-2*t)


def pose(t):
    def sweep(a, b, c, d):
        return ease(t, a, b) - ease(t, c, d)

    turn = sweep(.01, .47, .54, .995)
    opening = sweep(.22, .48, .60, .88)
    lift = sweep(.06, .35, .60, .93)
    wind = sweep(0, .32, .39, .80)
    rig.rotation_euler = tuple(map(radians, (
        -42 + 17*lift - 9*wind, -23 + 86*turn, 12 - 23*turn + 4*wind
    )))
    cam.ortho_scale = 6.1 + 2.20*opening + .20*wind
    led.inputs['Emission Strength'].default_value = 3.8 - 1.30*opening
    led.inputs['Emission Color'].default_value = (.01, .38-.13*opening, 1, 1)
    # Pivot the top glass, blue face and raised mark around the same hinge.
    cap = sweep(.18, .44, .56, .85)
    rig.location = (5 - .16*cap, 1.5 - .12*cap, 0)
    angle = Euler(tuple(map(radians, (5*cap, -18*cap, 6*cap))))
    for part, z in parts:
        if z > .8:
            part.rotation_euler = angle
            offset = angle.to_matrix() @ Vector((0, 0, z - 1.07))
            part.location = Vector((0, .16*cap, 1.07 + 1.91*cap)) + offset
        elif z > 0:
            part.location.z = z + .54*opening
            part.rotation_euler = tuple(map(radians, (-4*opening, 9*cap, -6*wind)))
        elif z > -.5:
            part.location.z = z - .62*opening
        else:
            part.location.z = z + (z+.29)*1.88*opening


for i in map(int, selection or range(count)):
    pose(i/(count-1))
    scene.render.filepath = str(folder / f'frame-{i:03d}.png')
    bpy.ops.render.render(write_still=True)
