"""Build an assembly scene from the approved geometry, preserving the original file."""
import bpy, math
from mathutils import Vector
from pathlib import Path
r=Path(__file__).resolve().parents[2]
s=bpy.context.scene;s.frame_set(1)
chain=bpy.data.objects['Chaine']
links=sorted([o for o in chain.children if o.name.startswith('Maillon torsade')],key=lambda o:int(o.name.split()[-1]))
# Each approved link owns 64 stones (32 vertices each) and 64 six-vertex prongs.
for name,stride in [('Diamants des maillons',2048),('Griffes des maillons',384)]:
 source=bpy.data.objects[name];data=source.data
 assert len(data.vertices)==len(links)*stride,(name,len(data.vertices),len(links)*stride)
 groups=[[] for _ in links]
 for face in data.polygons:
  i=face.vertices[0]//stride;groups[i].append([v-i*stride for v in face.vertices])
 for i,link in enumerate(links):
  mesh=bpy.data.meshes.new(f'{name} {i}');mesh.from_pydata([tuple(v.co) for v in data.vertices[i*stride:(i+1)*stride]],[],groups[i]);mesh.update()
  obj=bpy.data.objects.new(mesh.name,mesh);s.collection.objects.link(obj);obj.parent=chain;mesh.materials.append(data.materials[0])
 bpy.data.objects.remove(source,do_unlink=True)
# Group the metal and stones so each complete link assembles as one piece.
units=[]
for i,link in enumerate(links):
 center=sum((v.co for v in link.data.vertices),Vector())/len(link.data.vertices)
 group=bpy.data.objects.new(f'Assemblage maillon {i:02}',None);s.collection.objects.link(group);group.location=center
 bpy.context.view_layer.update()
 for obj in [link,bpy.data.objects[f'Diamants des maillons {i}'],bpy.data.objects[f'Griffes des maillons {i}']]:
  matrix=obj.matrix_world.copy();obj.parent=group;obj.matrix_world=matrix
 units.append((group,center))
visible=[c.y for _,c in units if c.y<5.8]
maximum=max(visible);minimum=min(visible)
# 50 unique poses over 1.65 seconds: paired magnetic assembly with overlap.
# Author every pose explicitly, avoiding sparse keyframe interpolation.
def ease(t):
 t=max(0,min(1,t));return 1-(1-t)**3
parts=[]
for names,start,duration in [(['Beliere','Dos fixe de la beliere'],27,12),(['Corps','Pavage'],34,14)]:
 for name in names:
  obj=bpy.data.objects[name];obj.animation_data_clear();parts.append((obj,obj.location.copy(),obj.scale.copy(),start,duration))
for frame in range(1,51):
 for group,center in units:
  depth=max(0,min(1,(maximum-center.y)/(maximum-minimum)))
  start=1+depth*20
  t=max(0,min(1,(frame-start)/10));a=ease(t)
  side=-1 if center.x<0 else 1
  group.scale=(max(.0001,min(1,t*3)),)*3
  group.location=center+Vector((side*.32*(1-a),.15*(1-a),.22*(1-a)))
  group.rotation_euler=(.22*(1-a),side*.48*(1-a),side*.30*(1-a))
  for prop in ['scale','location','rotation_euler']:group.keyframe_insert(prop,frame=frame)
 for obj,base,scale,start,duration in parts:
  t=max(0,min(1,(frame-start)/duration));a=ease(t)
  # Small upward arrival and a single restrained settle; final pose stays exact.
  settle=math.sin(t*math.pi*2)*(1-t)*.045 if t>0 else 0
  obj.scale=scale*max(.0001,min(1,t*3))
  obj.location=base+Vector((0,-.30*(1-a)+settle,0))
  obj.keyframe_insert('scale',frame=frame);obj.keyframe_insert('location',frame=frame)
s.frame_start=1;s.frame_end=50;s.render.resolution_x=896;s.render.resolution_y=1344;s.cycles.samples=96
s.render.image_settings.file_format='WEBP';s.render.image_settings.color_mode='RGBA';s.render.image_settings.quality=93
s.frame_set(50)
bpy.ops.wm.save_as_mainfile(filepath=str(r/'source/blender/themiddleman21-93-assembly.blend'))
out=Path('/tmp/hero-magnetic');out.mkdir(exist_ok=True)
for i in range(50):
 s.frame_set(i+1);s.render.filepath=str(out/f'{i:03d}.webp');bpy.ops.render.render(write_still=True)
