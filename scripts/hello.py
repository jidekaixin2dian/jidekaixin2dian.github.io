"""Original 3D handwriting for the portfolio. Run in Blender 5.3 background mode.
blender -b -t 6 -P scripts/hello.py -- 2400 96 images/hello.webp
"""
import sys
from math import cos, sin, pi, tau
from pathlib import Path
import bpy
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).parent))
import studio_light  # Sets up the camera and studio from command-line arguments.


def glass():
    mat = bpy.data.materials.new('Dichroic ink')
    tree = mat.node_tree
    bsdf = tree.nodes['Principled BSDF']
    bsdf.inputs['Transmission Weight'].default_value = .996
    bsdf.inputs['IOR'].default_value = 1.49
    bsdf.inputs['Roughness'].default_value = .064
    bsdf.inputs['Coat Weight'].default_value = .48
    bsdf.inputs['Coat Roughness'].default_value = .065
    ramp = tree.nodes.new('ShaderNodeValToRGB')
    colors = [(0,(.23,.85,1)), (.21,(.006,.119,1)),(.33,(.10,.85,1)),(.44,(.035,.23,1)),(.57,(.45,.08,1)),(.69,(1,.115,.63)),(.81,(1,.18,.064)),(.96,(1,.65,.04))]
    stops = ramp.color_ramp.elements
    stops.remove(stops[1])
    for i,(at, rgb) in enumerate(colors):
        stop = stops.new(at) if i else stops[0]
        stop.color = (*rgb,1)
    tree.links.new(tree.nodes.new('ShaderNodeTexCoord').outputs['Generated'], tree.nodes.new('ShaderNodeSeparateXYZ').inputs[0])
    tree.links.new(tree.nodes['Separate XYZ'].outputs[0],ramp.inputs[0])
    tree.links.new(ramp.outputs[0],bsdf.inputs['Base Color'])
    return mat

# Cubic centre line. The Z coordinate lifts returning strokes over the pen's previous path.
points = []
def stroke(*args):
    a,b,c,d = map(Vector, args)
    for i in range(80):
        t = i/80
        u = 1-t
        points.append(u**3*a + 3*u*u*t*b + 3*u*t*t*c + t**3*d)
    return tuple(d)

p = stroke((.06,.83,-.40), (.82,1.09,-.40), (2.20,2.20,-.37), (2.20,2.92,0))
p = stroke(p,(2.2,3.57,.18),(1.43,3.44,.40),(1.12,2.25,.40))
p = stroke(p,(.91,1.44,.40),(.64,.39,.37),(.53,.02,.36))
points.append(Vector(p))
paths = [points]
points = []
p = stroke((.70,.48,-.27),(1.05,1.15,-.22),(1.56,1.72,0),(1.98,1.60,0))
p = stroke(p,(2.57,1.43,0),(1.48,.01,-.20),(2.35,.01,-.29))
p = stroke(p,(2.86,-.02,-.35),(4.04,.80,-.39),(4.04,1.31,0))
p = stroke(p,(4.04,1.97,.39),(2.89,1.61,.38),(2.89,.60,.38))
p = stroke(p,(2.89,-.19,.38),(3.71,-.16,-.32),(4.32,.37,-.38))
# Twin ascenders
for i in range(2):
    dx = i*1.54
    p = stroke(p,(5.16+dx,1.10,-.38),(5.84+dx,2.18,-.38),(5.84+dx,3.01-i*.24,0))
    p = stroke(p,(5.84+dx,3.78-i*.24,.34),(4.94+dx,3.32-i*.27,.38),(4.62+dx,1.67,.38))
    p = stroke(p,(4.29+dx,.07,.38),(4.99+dx,-.42,0),(5.86+dx,.37,-.38))
p = stroke(p,(7.68,.62,-.50),(7.76,1.24,-.80),(8.15,1.49,-.86))
points.append(Vector(p))
paths.append(points)
points = []
p = (8.28,1.58,-.25)
p = stroke(p,(9.55,1.97,-.34),(8.94,.01,-.21),(8.06,.01,.07))
p = stroke(p,(7.22,.01,.38),(7.71,1.72,.45),(8.53,1.61,.38))
p = stroke(p,(8.94,1.55,.36),(8.85,.82,.38),(9.96,1.45,.18))
points.append(Vector(p))

paths.append(points)

def sweep(points, thickness=None):
    # Ease transitions between hand-drawn segments, preserving both end caps.
    for _ in range(13):
        points = [points[0]] + [(a + 2*b + c)*.25 for a,b,c in zip(points,points[1:],points[2:])] + [points[-1]]
    vertices, faces = [], []
    count, segments = len(points), 64
    def section(center, direction, radius, offset=0):
        normal = Vector((-direction.y, direction.x, 0)).normalized()
        bitangent = direction.cross(normal).normalized()
        for j in range(segments):
            a = j*tau/segments
            v = center + offset*direction + radius*(cos(a)*normal + sin(a)*bitangent)
            vertices.append(v)
    for i,v in enumerate(points):
        tangent = (points[min(i+1,count-1)]-points[max(0,i-1)]).normalized()
        radius = thickness or (.218 - .050*tangent.y)
        if i==0:
            for j in range(-20,0):
                a = j*pi/40
                section(v,tangent,radius*cos(a),radius*sin(a))
        section(v,tangent,radius)
        if i == count-1:
            for j in range(1,21):
                a = j*pi/40
                section(v,tangent,radius*cos(a),radius*sin(a))
    for i in range(0,len(vertices)-segments,segments):
        for j in range(segments):
            a,b = i+j,i+(j+1)%segments
            faces.append((a,b,b+segments,a+segments))
    mesh = bpy.data.meshes.new('hello')
    mesh.from_pydata(vertices,[],faces)
    mesh.polygons.foreach_set('use_smooth',[True]*len(faces))
    return studio_light.place(mesh, (0,0,0))
def signature(winking):
    studio_light.cam.ortho_scale = 6.0
    studio_light.scene.render.resolution_y = int(studio_light.width) * 5 // 6
    studio_light.scene.camera.location = (5,1.48,12)
    def curve(a,b,c,d):
        a,b,c,d = map(Vector,(a,b,c,d))
        return [(1-t)**3*a + 3*(1-t)**2*t*b + 3*(1-t)*t*t*c + t**3*d for t in (i/150 for i in range(151))]
    mouth = curve((2.58,1.56,0),(3.20,-1.01,.08),(6.67,-1.22,-.1),(7.42,1.65,0))
    left = curve((4.05,3.14,0),(4.03,2.94,0),(4.03,2.64,.03),(4.03,2.42,0))
    right = curve((5.53,2.61,0),(5.75,3.16,.12),(6.24,3.16,.04),(6.50,2.66,0)) if winking else curve((5.94,3.14,0),(5.95,2.94,0),(5.97,2.64,.03),(5.97,2.42,0))
    return [(mouth,.285),(left,.323),(right,.226 if winking else .323)]


bpy.ops.object.select_all(action='DESELECT')
strokes = (signature('wink' in studio_light.filename) if 'smile' in studio_light.filename
           else [(path,None) for path in paths])
for path, thickness in strokes:
    obj = sweep(path,thickness)
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
bpy.ops.object.join()
bpy.context.object.data.materials.append(glass())
bpy.ops.render.render(write_still=True)
