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
random.seed(93)
start=source.index('lengths=[0]',source.index('# Individual interlocked'))
end=source.index("root['chaine']",start)
pattern=source[start:end]
pattern=pattern.replace('spacing=.19','spacing=.145')
pattern=pattern.replace('radial*.075','radial*.040')
pattern=pattern.replace('.255*math.cos(a)','.230*math.cos(a)')
pattern=pattern.replace('.17*math.sin(a)','.140*math.sin(a)')
pattern=pattern.replace('.060*math.sin(2*a)','.045*math.sin(2*a)')
pattern=pattern.replace('pts,.072,12','pts,.080,12').replace('q=pt+normal*.072','q=pt+normal*.080')
exec(pattern)
root['chaine']='Boucles ovales torsadées plus serrées et imbriquées ; silhouette, caméra, 93 et matériaux inchangés.'
s.render.resolution_x=896;s.render.resolution_y=1344;s.cycles.samples=96
s.render.image_settings.file_format='WEBP';s.render.image_settings.color_mode='RGBA';s.render.image_settings.quality=93
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'source/blender/themiddleman21-93-hero-reference.blend'))
s.render.filepath='/tmp/chain-reference-preview.webp'
bpy.ops.render.render(write_still=True)
