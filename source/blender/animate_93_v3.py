"""Animations d'entrée du collier 93 V3 — propositions.

V3_ANIM=sertissage : le métal s'éclaire, le damier monte, le pavé se pose en vague du haut vers le bas,
                     les pierres fantaisie tombent dans leurs sertis, la chaîne se forme depuis la bélière.
V3_ANIM=dessin     : le collier est d'abord un tracé technique ; une ligne de lumière descend et laisse
                     le bijou fini derrière elle.

  /Applications/Blender.app/Contents/MacOS/Blender -b source/blender/themiddleman21-93-v3.blend \
      -P source/blender/animate_93_v3.py
Variables : V3_ANIM, V3_FRAMES_DIR (images PNG), V3_FRAMES=1-80 ou liste 20,44 (images de contrôle),
V3_SAMPLES (40 par défaut), V3_SCALE (0.5 = 600×800).
"""
import bpy, math, os, re
from mathutils import Vector, Matrix

ANIM = os.environ.get('V3_ANIM', 'sertissage')
OUT = os.environ.get('V3_FRAMES_DIR', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'previews', f'anim-{ANIM}'))
FRAMES = os.environ.get('V3_FRAMES', '1-80')
scene = bpy.context.scene
scene.render.fps = 24
scene.frame_start, scene.frame_end = 1, 80
O = bpy.data.objects
YTOP, YBOT = 1.5, -0.75   # du haut de la bélière au bas du pendentif


# ---------------------------------------------------------------- outils
def key(target, path, frame, value, index=-1):
    if index >= 0:
        getattr(target, path)[index] = value
    else:
        setattr(target, path, value)
    target.keyframe_insert(path, frame=frame, index=index)


def sock(node, name, out=False):
    return next(s for s in (node.outputs if out else node.inputs) if s.name == name and s.enabled)


def math_node(ng, op, a=None, b=None):
    n = ng.nodes.new('ShaderNodeMath')
    n.operation = op
    for i, v in enumerate((a, b)):
        if v is None:
            continue
        if isinstance(v, (int, float)):
            n.inputs[i].default_value = v
        else:
            ng.links.new(v, n.inputs[i])
    return n.outputs[0]


def reveal_group(name, f0, span, dur, drop=0.0, only_mat=None, pop=0.35):
    """Chaque îlot (pierre, grain) apparaît par mise à l'échelle autour de son centre, en vague verticale."""
    ng = bpy.data.node_groups.new(name, 'GeometryNodeTree')
    ng.interface.new_socket('Geometry', in_out='INPUT', socket_type='NodeSocketGeometry')
    ng.interface.new_socket('Geometry', in_out='OUTPUT', socket_type='NodeSocketGeometry')
    N, L = ng.nodes, ng.links.new
    gi, go = N.new('NodeGroupInput'), N.new('NodeGroupOutput')
    pos, isl = N.new('GeometryNodeInputPosition'), N.new('GeometryNodeInputMeshIsland')
    acc_p = N.new('GeometryNodeAccumulateField')
    acc_p.data_type = 'FLOAT_VECTOR'
    L(pos.outputs[0], sock(acc_p, 'Value'))
    L(isl.outputs['Island Index'], sock(acc_p, 'Group ID'))
    acc_c = N.new('GeometryNodeAccumulateField')
    acc_c.data_type = 'FLOAT'
    sock(acc_c, 'Value').default_value = 1.0
    L(isl.outputs['Island Index'], sock(acc_c, 'Group ID'))
    inv = math_node(ng, 'DIVIDE', 1.0, sock(acc_c, 'Total', True))
    center = N.new('ShaderNodeVectorMath')
    center.operation = 'SCALE'
    L(sock(acc_p, 'Total', True), center.inputs[0])
    L(inv, center.inputs['Scale'])
    sep = N.new('ShaderNodeSeparateXYZ')
    L(center.outputs[0], sep.inputs[0])
    d = N.new('ShaderNodeMapRange')
    L(sep.outputs['Y'], d.inputs[0])
    d.inputs[1].default_value, d.inputs[2].default_value = YTOP, YBOT
    start = math_node(ng, 'MULTIPLY_ADD', d.outputs[0], span - dur)
    start.node.inputs[2].default_value = f0
    end = math_node(ng, 'ADD', start, dur)
    t = N.new('GeometryNodeInputSceneTime')
    s = N.new('ShaderNodeMapRange')
    s.interpolation_type = 'SMOOTHSTEP'
    L(t.outputs['Frame'], s.inputs[0])
    L(start, s.inputs[1])
    L(end, s.inputs[2])
    sv = s.outputs[0]
    bump = math_node(ng, 'SINE', math_node(ng, 'MULTIPLY', sv, math.pi))
    # k = s * (1 + pop * sin(pi s)) : léger dépassement avant de se poser
    k = math_node(ng, 'MULTIPLY', sv, math_node(ng, 'ADD', math_node(ng, 'MULTIPLY', bump, pop), 1.0))
    rel = N.new('ShaderNodeVectorMath')
    rel.operation = 'SUBTRACT'
    L(pos.outputs[0], rel.inputs[0])
    L(center.outputs[0], rel.inputs[1])
    sc = N.new('ShaderNodeVectorMath')
    sc.operation = 'SCALE'
    L(rel.outputs[0], sc.inputs[0])
    L(k, sc.inputs['Scale'])
    add = N.new('ShaderNodeVectorMath')
    add.operation = 'ADD'
    L(center.outputs[0], add.inputs[0])
    L(sc.outputs[0], add.inputs[1])
    final = add.outputs[0]
    if drop:
        comb = N.new('ShaderNodeCombineXYZ')
        L(math_node(ng, 'MULTIPLY', math_node(ng, 'SUBTRACT', 1.0, sv), drop), comb.inputs['Z'])
        add2 = N.new('ShaderNodeVectorMath')
        add2.operation = 'ADD'
        L(final, add2.inputs[0])
        L(comb.outputs[0], add2.inputs[1])
        final = add2.outputs[0]
    setp = N.new('GeometryNodeSetPosition')
    L(gi.outputs[0], setp.inputs['Geometry'])
    L(final, setp.inputs['Position'])
    if only_mat is not None:
        mi = N.new('GeometryNodeInputMaterialIndex')
        cmp = math_node(ng, 'COMPARE', mi.outputs[0], float(only_mat))
        cmp.node.inputs[2].default_value = 0.1
        L(cmp, setp.inputs['Selection'])
    L(setp.outputs[0], go.inputs[0])
    return ng


def add_gn(obj, group):
    m = obj.modifiers.new(group.name, 'NODES')
    m.node_group = group


# ---------------------------------------------------------------- caméra suivie
cam = scene.camera


def camera(frame, loc, look, lens):
    # repère construit avec +Y pour le haut de l'image : la visée est quasi verticale, le haut automatique serait arbitraire
    f = (Vector(look) - Vector(loc)).normalized()
    right = f.cross(Vector((0, 1, 0))).normalized()
    up = right.cross(f)
    rot = Matrix((right, up, -f)).transposed().to_euler('XYZ', cam.rotation_euler)
    key(cam, 'location', frame, Vector(loc))
    key(cam, 'rotation_euler', frame, rot)
    key(cam.data, 'lens', frame, lens)


# reflets qui glissent : rotation lente de l'environnement (fait scintiller les facettes)
world = scene.world
mapping = next(n for n in world.node_tree.nodes if n.type == 'MAPPING')
rot = mapping.inputs['Rotation']
rot.default_value = (math.radians(90), 0, math.radians(10))
rot.keyframe_insert('default_value', frame=1)
rot.default_value = (math.radians(90), 0, math.radians(55))
rot.keyframe_insert('default_value', frame=80)
lights = [o for o in O if o.type == 'LIGHT']

# ---------------------------------------------------------------- variante 1 : sertissage
if ANIM == 'sertissage':
    env_bg = next(n for n in world.node_tree.nodes if n.type == 'BACKGROUND' and n.inputs['Color'].is_linked)
    base_env = env_bg.inputs['Strength'].default_value
    for f, k in ((1, 0.0), (16, 1.0)):
        env_bg.inputs['Strength'].default_value = base_env * k
        env_bg.inputs['Strength'].keyframe_insert('default_value', frame=f)
        for lo in lights:
            lo.data['base'] = lo.data.get('base', lo.data.energy)
            key(lo.data, 'energy', f, lo.data['base'] * k)
    for name in ('9 — damier', '3 — damier'):
        key(O[name], 'location', 3, -0.03, 2)
        key(O[name], 'location', 18, 0.0, 2)
    wave = reveal_group('Vague pavé', 14, 34, 10)
    for name in ('9 — pavé', '3 — pavé', '9 — grains', '3 — grains', 'Bélière — pavé'):
        add_gn(O[name], wave)
    drops = reveal_group('Chute pierres', 42, 16, 8, drop=0.9, only_mat=1, pop=0.15)
    for name in ('9 — pierres fantaisie', '3 — pierres fantaisie'):
        add_gn(O[name], drops)
    links = sorted((o for o in O if o.name.startswith('Maille ')), key=lambda o: abs(int(o.name.split()[1])))
    n_side = max(abs(int(o.name.split()[1])) for o in links)
    for o in links:
        st = 22 + abs(int(o.name.split()[1])) * 30 / n_side
        key(o, 'scale', 1, Vector((0, 0, 0)))
        key(o, 'scale', st, Vector((0, 0, 0)))
        key(o, 'scale', st + 4, Vector((1.12, 1.12, 1.12)))
        key(o, 'scale', st + 7, Vector((1, 1, 1)))
    camera(1, (-1.8, -2.6, 13.5), (0, 0.05, 0.1), 170)
    camera(64, (0, 1.3, 14), (0, 1.3, 0), 110)

# ---------------------------------------------------------------- variante 3 : du dessin au bijou
elif ANIM == 'dessin':
    sweep = O.new('Balayage', None)
    scene.collection.objects.link(sweep)
    key(sweep, 'location', 6, 3.9, 1)
    key(sweep, 'location', 62, -0.95, 1)
    ivory = (0.63, 0.50, 0.31, 1)
    for mat in [m for m in bpy.data.materials if m.users]:
        nt = mat.node_tree
        outn = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL')
        orig = outn.inputs['Surface'].links[0].from_socket
        tc = nt.nodes.new('ShaderNodeTexCoord')
        tc.object = sweep
        sep = nt.nodes.new('ShaderNodeSeparateXYZ')
        nt.links.new(tc.outputs['Object'], sep.inputs[0])
        fac = nt.nodes.new('ShaderNodeMapRange')
        nt.links.new(sep.outputs['Y'], fac.inputs[0])
        fac.inputs[1].default_value, fac.inputs[2].default_value = -0.05, 0.05
        lw = nt.nodes.new('ShaderNodeLayerWeight')
        lw.inputs['Blend'].default_value = 0.3
        edge = nt.nodes.new('ShaderNodeMapRange')
        nt.links.new(lw.outputs['Facing'], edge.inputs[0])
        edge.inputs[1].default_value, edge.inputs[2].default_value = 0.25, 0.8
        edge.inputs[4].default_value = 2.4
        em = nt.nodes.new('ShaderNodeEmission')
        em.inputs['Color'].default_value = ivory
        nt.links.new(edge.outputs[0], em.inputs['Strength'])
        tr = nt.nodes.new('ShaderNodeBsdfTransparent')
        draw = nt.nodes.new('ShaderNodeAddShader')
        nt.links.new(tr.outputs[0], draw.inputs[0])
        nt.links.new(em.outputs[0], draw.inputs[1])
        mix = nt.nodes.new('ShaderNodeMixShader')
        nt.links.new(fac.outputs[0], mix.inputs['Fac'])
        nt.links.new(draw.outputs[0], mix.inputs[1])
        nt.links.new(orig, mix.inputs[2])
        # la ligne de lumière elle-même
        absy = nt.nodes.new('ShaderNodeMath')
        absy.operation = 'ABSOLUTE'
        nt.links.new(sep.outputs['Y'], absy.inputs[0])
        band = nt.nodes.new('ShaderNodeMapRange')
        nt.links.new(absy.outputs[0], band.inputs[0])
        band.inputs[1].default_value, band.inputs[2].default_value = 0.0, 0.04
        band.inputs[3].default_value, band.inputs[4].default_value = 14.0, 0.0
        bem = nt.nodes.new('ShaderNodeEmission')
        bem.inputs['Color'].default_value = (1.0, 0.92, 0.78, 1)
        nt.links.new(band.outputs[0], bem.inputs['Strength'])
        tot = nt.nodes.new('ShaderNodeAddShader')
        nt.links.new(mix.outputs[0], tot.inputs[0])
        nt.links.new(bem.outputs[0], tot.inputs[1])
        nt.links.new(tot.outputs[0], outn.inputs['Surface'])
    scene.cycles.transparent_max_bounces = 48
    camera(1, (0, 1.35, 15.2), (0, 1.3, 0), 104)
    camera(80, (0, 1.25, 14), (0, 1.25, 0), 112)
else:
    raise SystemExit(f'animation inconnue : {ANIM}')

# ---------------------------------------------------------------- rendu des images
scale = float(os.environ.get('V3_SCALE', '0.5'))
scene.render.resolution_x, scene.render.resolution_y = int(1200 * scale), int(1600 * scale)
scene.cycles.samples = int(os.environ.get('V3_SAMPLES', '40'))
scene.render.image_settings.file_format = 'PNG'
os.makedirs(OUT, exist_ok=True)
if '-' in FRAMES:
    a, b = map(int, FRAMES.split('-'))
    frames = range(a, b + 1)
else:
    frames = [int(f) for f in FRAMES.split(',')]
for f in frames:
    scene.frame_set(f)
    scene.render.filepath = os.path.join(OUT, f'{f:04d}.png')
    bpy.ops.render.render(write_still=True)
print('[93 anim] images :', OUT)
