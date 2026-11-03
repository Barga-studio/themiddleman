"""Reshape only the chain; keep the approved pendant, bail, materials and animation."""
import bpy, math, random, ast, os
from pathlib import Path
from mathutils import Vector
OUT=Path(__file__).resolve().parents[2]
s=bpy.context.scene
s.frame_set(1)
chain=bpy.data.objects['Chaine']
root=bpy.data.objects['Pendentif_93_Blender']
metal=bpy.data.materials['Metal · Or champagne poli']
edge=bpy.data.materials['Metal · Sertissage']
gem=bpy.data.materials['Pierres · Taille brillant']
source=(OUT/'source/blender/build_hero_v2.py').read_text()
# Reuse the approved link construction, without rebuilding the 93 or its stones.
for node in ast.parse(source).body:
 if isinstance(node,ast.FunctionDef) and node.name in {'mesh','tube','stone','bead'}:
  exec(compile(ast.Module(body=[node],type_ignores=[]),'<approved geometry>','exec'))
for obj in list(chain.children):
 if obj.name.startswith('Maillon torsade') or obj.name in {'Diamants des maillons','Griffes des maillons'}:
  bpy.data.objects.remove(obj,do_unlink=True)
# Preserve the approved U silhouette exactly; change only the link pattern.
path=[Vector((1.80*(-1+i/2000),1.98+4.5*(-1+i/2000)**2,0)) for i in range(4001)]
# New flattened, twisted curb links. Each link is a closed bevelled oval,
# all diagonally aligned rather than rings rotated into a cable-like helix.
import bisect
random.seed(93)
lengths=[0]
for i in range(1,len(path)):lengths.append(lengths[-1]+(path[i]-path[i-1]).length)
number=int(lengths[-1]/.265)+1
sv=[];sf=[];prv=[];prf=[]
for link in range(number):
 distance=link*lengths[-1]/(number-1)
 idx=max(1,min(len(path)-2,bisect.bisect_left(lengths,distance)))
 center=path[idx];axis=(path[idx+1]-path[idx-1]).normalized()
 side=Vector((axis.y,-axis.x,0));front=Vector((0,0,1))
 theta=math.radians(34)
 long=axis*math.cos(theta)+side*math.sin(theta)
 short=-axis*math.sin(theta)+side*math.cos(theta)
 pts=[]
 for j in range(96):
  a=j*math.tau/96
  pts.append(center+long*(.265*math.cos(a))+short*(.124*math.sin(a))+front*(.078*math.sin(2*a)))
 vs=[];fs=[]
 for j,pt in enumerate(pts):
  tangent=(pts[(j+1)%96]-pts[(j-1)%96]).normalized()
  lateral=tangent.cross(front).normalized()
  normal=lateral.cross(tangent).normalized()
  # Flat, softly bevelled section instead of a round wire.
  for k in range(12):
   a=k*math.tau/12
   vs.append(tuple(pt+lateral*(.050*math.cos(a))+normal*(.037*math.sin(a))))
 for j in range(96):
  for k in range(12):
   fs.append((j*12+k,j*12+(k+1)%12,((j+1)%96)*12+(k+1)%12,((j+1)%96)*12+k))
 obj=mesh('Maillon torsade %02d'%link,vs,fs,metal,chain)
 for face in obj.data.polygons:face.use_smooth=True
 for j in range(0,96,3):
  tangent=(pts[(j+1)%96]-pts[(j-1)%96]).normalized()
  lateral=tangent.cross(front).normalized();normal=lateral.cross(tangent).normalized()
  for offset in [-.022,.022]:
   q=pts[j]+lateral*offset+normal*.035
   start=len(sv);stone(sv,sf,0,0,0,.018,random.random()*6)
   for k in range(start,len(sv)):
    x,y,z=sv[k];sv[k]=tuple(q+lateral*x+tangent*y+normal*z)
   bead(prv,prf,*(q+lateral*.017+normal*.002),.005)
mesh('Diamants des maillons',sv,sf,gem,chain);mesh('Griffes des maillons',prv,prf,edge,chain)
root['chaine']='Étude : maillons fermés aplatis, diagonaux, vrillés individuellement, deux rangées de pavage.'
s.render.resolution_x=896;s.render.resolution_y=1344;s.cycles.samples=128
s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'source/blender/themiddleman21-93-chain-study.blend'))
s.render.filepath='/tmp/necklace-chain-study.png'
bpy.ops.render.render(write_still=True)
