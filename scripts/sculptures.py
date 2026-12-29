"""Render the two selected works. Blender 5.3, same CLI as hello.py.
Use velocity-front.webp, velocity-middle.webp, velocity-back.webp or lens-sculpture.webp.
"""
from pathlib import Path
from math import sin, cos, pi, radians, tau
import re
import sys
import bpy

sys.path.insert(0, str(Path(__file__).parent))
from studio_light import scene, width, filename, cam, place, light

scene.render.resolution_y = int(width)*4//5
cam.ortho_scale = 5.35
scene.camera.location = (5, 1.5, 10)
rig = place(bpy.data.meshes.new('Sculpture'), (5,1.5,0))

def finish(name, color, metal=0, rough=.24, coat=.24, glass=0):
    mat = bpy.data.materials.new(name)
    bsdf = mat.node_tree.nodes['Principled BSDF']
    for key, val in [('Base Color',(*color,1)),('Metallic',metal),('Roughness',rough),
                     ('Coat Weight',coat), ('Coat Roughness',.14), ('Transmission Weight',glass)]:
        bsdf.inputs[key].default_value = val
    return mat

def plate(points,z,depth,edge,mat):
    mesh = bpy.data.meshes.new(mat.name)
    n = len(points)
    vertices = [(x,y,h) for h in (-depth/2,depth/2) for x,y in points]
    faces = [(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    faces += [list(reversed(range(n))),list(range(n,2*n))]
    mesh.from_pydata(vertices,[],faces)
    mesh.update()
    mesh.materials.append(mat)
    obj = place(mesh,(0,0,z))
    obj.parent = rig
    for p in mesh.polygons:
        p.use_smooth=True
    if edge:
        bevel = obj.modifiers.new('Polished edges','BEVEL')
        bevel.segments, bevel.width = 9,edge
        bevel.use_clamp_overlap=False
        obj.modifiers.new('Flatten','WEIGHTED_NORMAL')
    return obj

def rounded(w,h,r):
    pts=[]
    for i in range(4):
        x,y = (w/2-r)*(1 if i in [0,3] else -1),(h/2-r)*(1 if i<2 else -1)
        for j in range(41):
            a = (i+j/40)*pi/2
            pts.append((x+r*cos(a),y+r*sin(a)))
    return pts

def logo(d):
    # The two outlines come from the project's own app.svg.
    pts = []
    for key, coords in re.findall(r'([MLQVH])([0-9. ]+)',d):
        v = list(map(float,coords.split()))
        if key in 'ML':
            pts.append(v)
        elif key in 'HV':
            x,y = pts[-1]
            pts.append((x,v[0]) if key=='V' else (v[0],y))
        elif key=='Q':
            x,y = pts[-1]
            a,b,u,w = v
            for i in range(1,17):
                t = i/16
                pts.append(((1-t)**2*x+2*t*(1-t)*a+t*t*u,(1-t)**2*y+2*t*(1-t)*b+t*t*w))
    return [((x-32)*.048,(32-y)*.048) for x,y in reversed(pts)]

def ball(x,y,z,rad,mat):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=96,ring_count=48,radius=rad,location=(x,y,z))
    obj=bpy.context.object
    obj.parent=rig
    obj.data.materials.append(mat)
    bpy.ops.object.shade_smooth()
    return obj

def rod(radius,length,dist,edge,mat):
    bpy.ops.mesh.primitive_cylinder_add(vertices=128,radius=radius,depth=length)
    obj=bpy.context.object
    obj.parent=rig
    obj.location=(dist*.775,-dist*.632,.48)
    obj.rotation_euler=(0,pi/2,-.685)
    obj.data.materials.append(mat)
    bevel=obj.modifiers.new('Edge','BEVEL')
    bevel.width,bevel.segments=edge,8
    bpy.ops.object.shade_smooth()
    obj.modifiers.new('Casing','WEIGHTED_NORMAL')

if 'velocity' in filename:
    # Separate optical glass, anodised aluminium and enamel. Each layer carries
    # the same rounded outline as the original desktop icon.
    rig.rotation_euler = tuple(map(radians,(-42, -23, 12)))
    cam.ortho_scale = 6.1
    scene.render.resolution_y = int(width)
    scene.camera.location = (5,1.5,11)
    edge = finish('Titanium',(.42,.51,.68),.95,.17,.2)
    dark = finish('Slate',(.025,.046,.095),.86,.19)
    cobalt = finish('Ocean',(.006,.062,.70),.47,.23,.5)
    optical = finish('Lens',(.23,.59,1),.03,.077,.4,.93)
    plate(rounded(3.16,3.16,.82),-1.20,.17,.058,edge)
    plate(rounded(3.11,3.11,.81),-1.11,.06,.027,dark)
    strip = finish('Diode',(.03,.35,1),.45,.20)
    led = strip.node_tree.nodes['Principled BSDF']
    led.inputs['Emission Color'].default_value = (.01,.38,1,1)
    led.inputs['Emission Strength'].default_value = 3.8
    plate(rounded(3.08,3.08,.77),-.94,.033,.014,strip)
    for level in (-.76,-.61):
        plate(rounded(3.03,3.03,.77),level,.056,.022,edge)
    plate(rounded(3.20,3.20,.82),-.29,.235,.072,optical)
    plate(rounded(3.15,3.15,.8),.33,.085,.038,finish('Foil',(.09,.30,1),.68,.19))
    plate(rounded(3.22,3.22,.8),1.07,.24,.095,optical)
    plate(rounded(3.10,3.10,.77),1.16,.12,.056,cobalt)
    source = (Path(__file__).parent.parent/'images/fps.svg').read_text(encoding='utf8')
    a,b = re.findall(r'<path d="(.*?)"',source)
    plate(logo(a),1.328,.142,.035,finish('White',(.93,.97,1),.25,.24))
    plate(logo(b),1.323,.132,.032,finish('Ice',(.18,.56,1),.46,.22))
    light((2,-3,1),(5,.33),.5,450,(.07,.33,1))
    light((1,2,-1.5),(7,.2),1.45,420,(.05,.8,1))
    # The plates keep reflecting one another even when rendered separately.
    for part in rig.children:
        z = part.location.z
        layer = 'front' if z > .8 else 'middle' if z > -.5 else 'back'
        if any(name in filename for name in ('front','middle','back')):
            part.visible_camera = layer in filename
elif 'fps' in filename:
    rig.rotation_euler = (radians(22),radians(-26),radians(17))
    rig.location.x -= .04
    plate(rounded(3.16,3.16,.81),-.12,.54,.19,finish('Frame',(.024,.102,.52),.82,.19))
    plate(rounded(3.16,3.16,.81),.085,.24,.105,finish('Edge',(.042,.20,1),.53,.15,.5))
    plate(rounded(3.04,3.04,.75),.204,.155,.074,finish('Face',(.008,.048,.50),.38,.25,.32))
    source = (Path(__file__).parent.parent/'images/fps.svg').read_text(encoding='utf8')
    a,b=re.findall(r'<path d="(.*?)"',source)
    plate(logo(a),.318,.104,.031,finish('White',(.92,.97,1),.16,.25))
    plate(logo(b),.314,.094,.028,finish('Ice',(.16,.52,1),.30,.26))
    light((2,1,-2),(5,.4),0,380,(.31,.66,1))
else:
    rig.rotation_euler=(radians(-12),radians(7),radians(-8))
    rig.location.x += .26
    rig.location.y -= .04
    white = finish('Pearl',(.96,.97,1),.16,.24,.32)
    blue = finish('Blue',(.04,.25,1),.28,.18,.46)
    metal = finish('Aluminium',(.66,.75,.97),.98,.126)
    glass = finish('Crystal',(.50,.68,1),0,.08,.4,.89)
    slate=plate(rounded(3.38,2.08,.49),-.74,.22,.10,glass)
    slate.location.y=.36
    slate.location.x=-.54
    slate.rotation_euler.z=.48
    slab=plate(rounded(3.42,1.98,.51),-.37,.25,.115,white)
    slab.location.x=-.56
    slab.location.y=.34
    slab.rotation_euler.z=.19
    for i in range(3):
        obj=ball(-1.71+i*.66,.102+i*.126,-.22,.139,blue)
        obj.scale.z=.56
    rod(.141,.58,1.02,.044,metal)
    rod(.242,1.22,1.715,.12,blue)
    rod(.244,.12,1.26,.022,metal)
    for z,r,minor,mat in [(.51,1.015,.120,metal),(.535,.902,.032,blue),(.58,1.088,.034,glass)]:
        bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=minor,major_segments=160,minor_segments=56,location=(0,0,z))
        obj=bpy.context.object
        obj.parent=rig
        obj.data.materials.append(mat)
        bpy.ops.object.shade_smooth()
    lens=ball(0,0,.50,.94,finish('Lens',(.89,.95,1),0,.05,.13,1))
    lens.scale.z=.145
if __name__ == '__main__':
    bpy.ops.render.render(write_still=True)
