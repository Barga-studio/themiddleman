"""Collier 93 — V3, reconstruction complète depuis les photos du vrai bijou (décembre 2026).

Pendentif « 93 » en chiffres bloc chanfreinés, face en damier de pavés sur deux niveaux,
pierres fantaisie serties clos (poire, marquise, princesse, baguette, cerf-volant),
chanfrein et flancs pavés ; bélière boîte pavée ; chaîne cubaine glacée en métal blanc.

Unités : largeur d'un chiffre = 1. Le bijou est posé dans le plan XY, face avant vers +Z.

Rendu :
  /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P source/blender/build_93_v3.py
Variables : V3_QUICK=1 (aperçu rapide), V3_VIEWS=front,threequarter,macro, V3_PREVIEW_DIR=dossier.
"""
import bpy, bmesh, math, os, random
from mathutils import Vector, Matrix, geometry
from mathutils.bvhtree import BVHTree

ROOT = os.path.dirname(os.path.abspath(__file__))
OUT_BLEND = os.path.join(ROOT, 'themiddleman21-93-v3.blend')
PREVIEW_DIR = os.environ.get('V3_PREVIEW_DIR', os.path.join(ROOT, 'previews'))
QUICK = os.environ.get('V3_QUICK') == '1'
VIEWS = [v for v in os.environ.get('V3_VIEWS', 'front,threequarter,macro,chain').split(',') if v]
# V3_STUDY=1 : étude du 9 seul (le 3, la bélière et la chaîne ne sont pas rendus), .blend écrit à côté des aperçus.
STUDY = os.environ.get('V3_STUDY') == '1'
if STUDY:
    OUT_BLEND = os.path.join(PREVIEW_DIR, 'etude-9.blend')
rng = random.Random(93)

# ---------------------------------------------------------------- dimensions
H = 1.45            # hauteur d'un chiffre
T = 0.16            # épaisseur du pendentif
BEV = 0.035         # chanfrein du bord avant
INSET = 0.085       # retrait des carreaux surélevés par rapport au contour
HS = 0.03           # hauteur des carreaux surélevés
CELL = 0.25         # pas du damier
GAP = 0.008         # jeu entre carreaux
TILE_R = 0.013      # arrondi des carreaux (coussins)
ROW_D = 0.026       # pierres des rangées du chanfrein et des flancs
D = float(os.environ.get('V3_D', '0.022'))  # diamètre moyen des pierres du pavé (tailles mêlées autour)
C, CS = 0.13, 0.06  # chanfreins des coins (grands / petits)
SEAM = 0.012        # joint entre le 9 et le 3
CHAIN_Z = 0.075     # plan médian de la chaîne


# ---------------------------------------------------------------- géométrie 2D
def left_normal(a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]
    l = math.hypot(dx, dy)
    return (-dy / l, dx / l)


def offset_loop(loop, d):
    """Décale une boucle vers la matière (gauche du parcours) ; d < 0 vers l'extérieur."""
    out = []
    n = len(loop)
    for i in range(n):
        n1 = left_normal(loop[i - 1], loop[i])
        n2 = left_normal(loop[i], loop[(i + 1) % n])
        s = 1 + n1[0] * n2[0] + n1[1] * n2[1]
        mx, my = (n1[0] + n2[0]) / s, (n1[1] + n2[1]) / s
        m = math.hypot(mx, my)
        if m > 2.5:  # pointes aiguës : on borne le biseau
            mx, my = mx * 2.5 / m, my * 2.5 / m
        out.append((loop[i][0] + d * mx, loop[i][1] + d * my))
    return out


def inside(p, loops):
    x, y = p
    c = False
    for loop in loops:
        for i in range(len(loop)):
            x1, y1 = loop[i - 1]
            x2, y2 = loop[i]
            if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
                c = not c
    return c


def seg_dist(p, a, b):
    ax, ay = b[0] - a[0], b[1] - a[1]
    t = max(0.0, min(1.0, ((p[0] - a[0]) * ax + (p[1] - a[1]) * ay) / (ax * ax + ay * ay)))
    return math.hypot(p[0] - a[0] - t * ax, p[1] - a[1] - t * ay)


def edge_dist(p, loops):
    return min(seg_dist(p, loop[i - 1], loop[i]) for loop in loops for i in range(len(loop)))


def translate(loops, dx, dy):
    return [[(x + dx, y + dy) for x, y in loop] for loop in loops]


# ---------------------------------------------------------------- chiffres (relevés sur les photos)
def digit_nine():
    outer = [(C, 0), (1 - C, 0), (1, C), (1, H - C), (1 - C, H), (C, H), (0, H - C),
             (0, 0.59 + CS), (CS, 0.59), (0.57, 0.59), (0.57, 0.43), (0, 0.43), (0, C)]
    counter = [(0.38, 0.93), (0.38, 1.12), (0.57, 1.12), (0.57, 0.93)]  # sens horaire : trou
    return [outer, counter]


def digit_three():
    xm = 0.18
    outer = [(C, 0), (1 - C, 0), (1, C), (1, H - C), (1 - C, H), (C, H), (0, H - C),
             (0, 1.13 + CS), (CS, 1.13), (0.55, 1.13), (0.55, 0.95), (xm + CS, 0.95), (xm, 0.95 - CS),
             (xm, 0.55 + CS), (xm + CS, 0.55), (0.55, 0.55), (0.55, 0.38), (0, 0.38), (0, C)]
    return [outer]


# pierres fantaisie : (forme, x, y, longueur, angle en degrés depuis la verticale)
FANCY_9 = [('pear', 0.22, 1.30, 0.13, -20), ('baguette', 0.20, 1.03, 0.12, 90), ('kite', 0.20, 0.80, 0.12, 200),
           ('marquise', 0.79, 0.80, 0.16, 8), ('baguette', 0.80, 1.22, 0.09, 0), ('pear', 0.24, 0.26, 0.12, 200),
           ('pear', 0.47, 0.17, 0.11, 25), ('baguette', 0.84, 0.22, 0.09, 0)]
FANCY_3 = [('princess', 0.33, 1.29, 0.11, 45), ('baguette', 0.80, 1.04, 0.09, 0), ('kite', 0.47, 0.75, 0.12, 30),
           ('marquise', 0.75, 0.70, 0.15, -15), ('princess', 0.17, 0.22, 0.11, 45), ('baguette', 0.62, 0.17, 0.09, 90),
           ('pear', 0.80, 1.31, 0.11, 160)]


def fancy_outline(shape, L):
    pts = []
    if shape in ('pear', 'marquise'):
        n = 28
        raw = []
        for k in range(n):
            t = 2 * math.pi * k / n
            if shape == 'pear':
                raw.append((math.sin(t) * abs(math.sin(t / 2)), math.cos(t)))
            else:
                raw.append((math.sin(t) * abs(math.sin(t)), math.cos(t)))
        mx = max(abs(x) for x, _ in raw)
        w = 0.62 if shape == 'pear' else 0.42
        pts = [(x / mx * w * L / 2, y * L / 2) for x, y in raw]
    elif shape == 'princess':
        s = L * 0.5
        pts = [(-s, -s), (s, -s), (s, s), (-s, s)]
    elif shape == 'baguette':
        w, h = L * 0.19, L * 0.5
        pts = [(-w, -h), (w, -h), (w, h), (-w, h)]
    elif shape == 'kite':
        pts = [(0, -0.5 * L), (0.3 * L, 0.12 * L), (0, 0.5 * L), (-0.3 * L, 0.12 * L)]
    # sens antihoraire garanti
    area = sum(pts[i - 1][0] * pts[i][1] - pts[i][0] * pts[i - 1][1] for i in range(len(pts)))
    return pts if area > 0 else pts[::-1]


def place_outline(pts, x, y, angle):
    a = math.radians(angle)
    ca, sa = math.cos(a), math.sin(a)
    return [(x + px * ca + py * sa, y - px * sa + py * ca) for px, py in pts]


# ---------------------------------------------------------------- mailles 3D réutilisables
def brilliant_geom():
    v, f = [], []
    for k in range(8):
        a = math.radians(22.5 + 45 * k)
        v.append((0.28 * math.cos(a), 0.28 * math.sin(a), 0.16))
    for z in (0.012, -0.012):
        for j in range(16):
            a = math.radians(22.5 * j)
            v.append((0.5 * math.cos(a), 0.5 * math.sin(a), z))
    v.append((0, 0, -0.43))
    t = lambda k: k % 8
    gt = lambda j: 8 + j % 16
    gb = lambda j: 24 + j % 16
    f.append(tuple(range(8)))
    for k in range(8):
        f += [(t(k), gt(2 * k + 1), gt(2 * k + 2)), (t(k), gt(2 * k + 2), t(k + 1)), (t(k + 1), gt(2 * k + 2), gt(2 * k + 3))]
    for j in range(16):
        f.append((gt(j), gt(j + 1), gb(j + 1), gb(j)))
        f.append((gb(j + 1), gb(j), 40))
    return v, f


def ico_geom():
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=1, radius=1.0)
    v = [tuple(x.co) for x in bm.verts]
    f = [tuple(x.index for x in face.verts) for face in bm.faces]
    bm.free()
    return v, f


BRILLIANT = brilliant_geom()
BEAD = ico_geom()


def add_geom(bm, geom, matrix, mat_index=0, smooth=False):
    verts = [bm.verts.new(matrix @ Vector(co)) for co in geom[0]]
    for face in geom[1]:
        try:
            nf = bm.faces.new([verts[i] for i in face])
            nf.material_index = mat_index
            nf.smooth = smooth
        except ValueError:
            pass


def stone_matrix(pos, normal, size, spin=None):
    q = Vector(normal).normalized().to_track_quat('Z', 'Y')
    spin = rng.uniform(0, math.tau) if spin is None else spin
    return Matrix.Translation(Vector(pos)) @ q.to_matrix().to_4x4() @ Matrix.Rotation(spin, 4, 'Z') @ Matrix.Scale(size, 4)


def add_stone(bm, pos, normal, size=D, lift=0.005):
    n = Vector(normal).normalized()
    add_geom(bm, BRILLIANT, stone_matrix(Vector(pos) + n * lift, n, size))


def add_bead(bm, pos, r=0.0058):
    add_geom(bm, BEAD, Matrix.Translation(Vector(pos)) @ Matrix.Scale(r, 4), smooth=True)


def fancy_geom(outline, L, cut):
    """Pierre taillée depuis son contour : table, couronne, rondiste, culasse."""
    cx = sum(p[0] for p in outline) / len(outline)
    cy = sum(p[1] for p in outline) / len(outline)
    k = 0.66 if cut == 'step' else 0.56
    crown = 0.07 * L if cut == 'step' else 0.11 * L
    v = [(cx + (x - cx) * k, cy + (y - cy) * k, crown) for x, y in outline]
    v += [(x, y, 0.006) for x, y in outline]
    v += [(x, y, -0.006) for x, y in outline]
    v.append((cx, cy, -0.38 * L))
    n = len(outline)
    f = [tuple(range(n))]
    for i in range(n):
        j = (i + 1) % n
        f.append((i, n + i, n + j, j))
        f.append((n + i, 2 * n + i, 2 * n + j, n + j))
        f.append((2 * n + j, 2 * n + i, 3 * n))
    return v, f


def ring_solid(bm, outer, inner, z0, z1, mat_index=0):
    """Anneau plein entre deux contours (serti clos)."""
    rows = [[bm.verts.new((x, y, z)) for x, y in loop] for loop, z in
            ((outer, z0), (outer, z1), (inner, z1), (inner, z0))]
    n = len(outer)
    for a, b in ((0, 1), (1, 2), (2, 3), (3, 0)):
        for i in range(n):
            f = bm.faces.new((rows[a][i - 1], rows[a][i], rows[b][i], rows[b][i - 1]))
            f.material_index = mat_index


def solid_from_layers(bm, layers):
    """layers : liste de (boucles 2D, z). Relie les couches et ferme la première et la dernière."""
    rings = []
    for loops, z in layers:
        rings.append([[bm.verts.new((x, y, z)) for x, y in loop] for loop in loops])
    for k in range(len(rings) - 1):
        for la, lb in zip(rings[k], rings[k + 1]):
            for i in range(len(la)):
                bm.faces.new((la[i - 1], la[i], lb[i], lb[i - 1]))
    for k in (0, len(rings) - 1):
        flat = [v for loop in rings[k] for v in loop]
        tris = geometry.tessellate_polygon([[(v.co.x, v.co.y, 0) for v in loop] for loop in rings[k]])
        for tri in tris:
            try:
                bm.faces.new([flat[i] for i in tri])
            except ValueError:
                pass
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)


# ---------------------------------------------------------------- scène
for o in list(bpy.data.objects):
    bpy.data.objects.remove(o, do_unlink=True)
scene = bpy.context.scene


def collection(name):
    col = bpy.data.collections.new(name)
    scene.collection.children.link(col)
    return col


def obj_from_bm(name, bm, mats, col, smooth_all=False):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    for m in mats:
        me.materials.append(m)
    if smooth_all:
        me.shade_smooth()
    ob = bpy.data.objects.new(name, me)
    col.objects.link(ob)
    return ob


def material_metal():
    m = bpy.data.materials.new('Argent rhodié')
    nt = m.node_tree
    p = nt.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = (0.86, 0.865, 0.875, 1)
    p.inputs['Metallic'].default_value = 1.0
    p.inputs['Roughness'].default_value = 0.085
    # sièges percés : la lumière qui a traversé une pierre ne voit pas le métal où la culasse est enfoncée,
    # elle rebondit dans la pierre comme dans un vrai serti ajouré
    lp = nt.nodes.new('ShaderNodeLightPath')
    gt = nt.nodes.new('ShaderNodeMath')
    gt.operation = 'GREATER_THAN'
    gt.inputs[1].default_value = 0.5
    nt.links.new(lp.outputs['Transmission Depth'], gt.inputs[0])
    mix = nt.nodes.new('ShaderNodeMixShader')
    nt.links.new(gt.outputs[0], mix.inputs['Fac'])
    nt.links.new(p.outputs['BSDF'], mix.inputs[1])
    nt.links.new(nt.nodes.new('ShaderNodeBsdfTransparent').outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], nt.nodes['Material Output'].inputs['Surface'])
    return m


def material_diamond():
    m = bpy.data.materials.new('Diamant')
    nt = m.node_tree
    for n in list(nt.nodes):
        if n.type != 'OUTPUT_MATERIAL':
            nt.nodes.remove(n)
    g = nt.nodes.new('ShaderNodeBsdfGlass')
    g.inputs['IOR'].default_value = 2.417
    g.inputs['Roughness'].default_value = 0.0
    g.inputs['Color'].default_value = (1, 1, 1, 1)
    nt.links.new(g.outputs[0], nt.nodes['Material Output'].inputs['Surface'])
    return m


METAL = material_metal()
DIAMOND = material_diamond()

col_pendant = collection('93 V3 — Pendentif')
col_bail = collection('93 V3 — Bélière')
col_chain = collection('93 V3 — Chaîne cubaine')


# ---------------------------------------------------------------- pendentif
def build_digit(label, loops, fancy, dx):
    loops = translate(loops, dx, 0)
    dy = -H / 2
    loops = translate(loops, 0, dy)
    x0 = dx

    # corps : chanfrein avant et arrière
    bm = bmesh.new()
    inset_bev = [offset_loop(l, BEV) for l in loops]
    solid_from_layers(bm, [(inset_bev, T), (loops, T - BEV), (loops, BEV), (inset_bev, 0)])
    obj_from_bm(f'{label} — corps', bm, [METAL], col_pendant)

    # carreaux surélevés en damier, découpés par le contour retraité
    raised = []
    nrows = int(math.ceil(H / CELL))
    for i in range(4):
        for j in range(nrows):
            if (i + j) % 2 == 1:
                bx0, bx1 = x0 + i * CELL + GAP, x0 + (i + 1) * CELL - GAP
                by1 = H / 2 - j * CELL - GAP
                by0 = H / 2 - (j + 1) * CELL + GAP
                raised.append((bx0, by0, bx1, by1))
    bm = bmesh.new()
    for bx0, by0, bx1, by1 in raised:
        m = Matrix.Translation(((bx0 + bx1) / 2, (by0 + by1) / 2, T + HS / 2 - 0.005)) @ \
            Matrix.Diagonal(((bx1 - bx0), (by1 - by0), HS + 0.01, 1))
        bmesh.ops.create_cube(bm, size=1.0, matrix=m)
    tiles = obj_from_bm(f'{label} — damier', bm, [METAL], col_pendant)

    # pierres fantaisie : sur un coussin si elles y tiennent entières, sinon dans un logement creusé dans les coussins
    fancy_pl = []
    for shape, fx, fy, L, ang in fancy:
        L *= 1.15
        cx, cy = x0 + fx, fy + dy
        outline = place_outline(fancy_outline(shape, L), cx, cy, ang)
        on_tile = any(all(bx0 + TILE_R <= x <= bx1 - TILE_R and by0 + TILE_R <= y <= by1 - TILE_R
                          and edge_dist((x, y), loops) >= INSET + TILE_R
                          for x, y in offset_loop(outline, -0.008)) for bx0, by0, bx1, by1 in raised)
        fancy_pl.append((shape, outline, L, T + HS if on_tile else T))

    def cut_tiles(op, layers_list):
        bm = bmesh.new()
        for layers in layers_list:
            part = bmesh.new()
            solid_from_layers(part, layers)
            me_p = bpy.data.meshes.new('tmp')
            part.to_mesh(me_p)
            part.free()
            bm.from_mesh(me_p)
            bpy.data.meshes.remove(me_p)
        cutter = obj_from_bm(f'{label} — découpe', bm, [METAL], col_pendant)
        mod = tiles.modifiers.new('Découpe', 'BOOLEAN')
        mod.operation = op
        mod.solver = 'EXACT'
        mod.object = cutter
        me = bpy.data.meshes.new_from_object(tiles.evaluated_get(bpy.context.evaluated_depsgraph_get()))
        tiles.modifiers.clear()
        old = tiles.data
        tiles.data = me
        bpy.data.meshes.remove(old)
        bpy.data.objects.remove(cutter, do_unlink=True)

    inset_tiles = [offset_loop(l, INSET) for l in loops]
    cut_tiles('INTERSECT', [[(inset_tiles, T + HS + 0.03), (inset_tiles, T - 0.03)]])
    pockets = [[([offset_loop(o, -0.0105)], T + HS + 0.03), ([offset_loop(o, -0.0105)], T - 0.03)]
               for _, o, _, zs in fancy_pl if zs == T]
    if pockets:
        cut_tiles('DIFFERENCE', pockets)
    # coussins : arêtes largement arrondies, appliquées pour que le pavé épouse le bombé
    bev = tiles.modifiers.new('Coussin', 'BEVEL')
    bev.width = TILE_R
    bev.segments = 5
    bev.limit_method = 'ANGLE'
    me = bpy.data.meshes.new_from_object(tiles.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    tiles.modifiers.clear()
    old = tiles.data
    tiles.data = me
    bpy.data.meshes.remove(old)
    me.shade_smooth()
    tile_bvh = BVHTree.FromPolygons([v.co.copy() for v in me.vertices], [tuple(p.vertices) for p in me.polygons])

    # pierres fantaisie : serti clos fin et brillant, la pierre dépasse à peine du pavé
    bm_f = bmesh.new()
    excl = []
    for shape, outline, L, zs in fancy_pl:
        zg = zs + 0.006
        cut = 'step' if shape in ('baguette', 'princess') else 'brilliant'
        add_geom(bm_f, fancy_geom(outline, L, cut), Matrix.Translation((0, 0, zg)), mat_index=1)
        ring_solid(bm_f, offset_loop(outline, -0.008), offset_loop(outline, 0.002), T - 0.004, zg + 0.007)
        e = offset_loop(outline, -0.012)
        excl.append((e, min(x for x, _ in e), max(x for x, _ in e), min(y for _, y in e), max(y for _, y in e)))
    obj_from_bm(f'{label} — pierres fantaisie', bm_f, [METAL, DIAMOND], col_pendant)

    # pavé de la face : semis aléatoire en trois tailles (grosses pierres, puis comblement des interstices),
    # posé sur le bombé des coussins par lancer de rayons ; grains de métal au centre de chaque trio de pierres.
    bm_s, bm_b = bmesh.new(), bmesh.new()
    up = Vector((0, 0, 1))

    def classify(p, r):
        """(niveau, z, normale) ; niveau = indice du coussin, -1 pour le fond."""
        if not inside(p, loops):
            return None
        de = edge_dist(p, loops)
        if de < BEV + r * 0.6:
            return None
        for e, ex0, ex1, ey0, ey1 in excl:
            if ex0 - r < p[0] < ex1 + r and ey0 - r < p[1] < ey1 + r:
                if inside(p, [e]) or edge_dist(p, [e]) < r * 0.9:
                    return None
        for k, (bx0, by0, bx1, by1) in enumerate(raised):
            dbox = math.hypot(max(bx0 - p[0], 0, p[0] - bx1), max(by0 - p[1], 0, p[1] - by1))
            if dbox > r * 0.9 or de < INSET - r * 0.9:
                continue
            if dbox == 0 and de >= INSET:
                hit, nrm, _, _ = tile_bvh.ray_cast(Vector((p[0], p[1], T + HS + 0.2)), Vector((0, 0, -1)))
                if hit and nrm.z > 0.5 and hit.z > T + HS * 0.5:
                    return (k, hit.z, nrm)
            return None
        return (-1, T, up)

    cell = D * 1.2
    hashgrid = {}
    stones = []

    def free(q, rad):
        cx, cy = int(q.x // cell), int(q.y // cell)
        for gx in range(cx - 1, cx + 2):
            for gy in range(cy - 1, cy + 2):
                for o, orad in hashgrid.get((gx, gy), ()):
                    lim = (rad + orad) * 0.97
                    if (o - q).length_squared < lim * lim:
                        return False
        return True

    def reserve(q, rad):
        hashgrid.setdefault((int(q.x // cell), int(q.y // cell)), []).append((q, rad))

    # la rangée du chanfrein réserve sa place avant le pavé
    for loop in loops:
        path = offset_loop(loop, BEV / 2)
        for k in range(len(path)):
            a_, b_ = path[k - 1], path[k]
            l = math.hypot(b_[0] - a_[0], b_[1] - a_[1])
            for u in range(int(l / 0.012) + 1):
                t_ = u * 0.012 / max(l, 1e-6)
                reserve(Vector((a_[0] + t_ * (b_[0] - a_[0]), a_[1] + t_ * (b_[1] - a_[1]), T - BEV / 2)), ROW_D / 2)

    def place(p, r, region=None):
        c = classify(p, r)
        if c is None or (region is not None and c[0] != region):
            return False
        q = Vector((p[0], p[1], c[1]))
        if not free(q, r):
            return False
        reserve(q, r)
        stones.append((q, c[2], r, c[0]))
        add_stone(bm_s, q, c[2], 2 * r, lift=0.05 * r)
        return True

    # 1) réseau serré, orienté différemment sur chaque coussin et sur le fond (comme un sertisseur)
    pitch = D * 1.0
    hx = pitch * math.sqrt(3) / 2
    regions = [(-1, (x0, -H / 2, x0 + 1, H / 2))] + list(enumerate(raised))
    counts = [0]
    for region, (rx0, ry0, rx1, ry1) in regions:
        ang = rng.uniform(0, math.pi / 3)
        ca, sa = math.cos(ang), math.sin(ang)
        cx, cy = (rx0 + rx1) / 2 + rng.uniform(0, pitch), (ry0 + ry1) / 2 + rng.uniform(0, hx)
        reach = int(math.hypot(rx1 - rx0, ry1 - ry0) / hx / 2) + 2
        for j in range(-reach, reach + 1):
            for i in range(-reach - abs(j), reach + abs(j) + 1):
                u, v = pitch * (i + j / 2), hx * j
                p = (cx + u * ca - v * sa, cy + u * sa + v * ca)
                if rx0 - D < p[0] < rx1 + D and ry0 - D < p[1] < ry1 + D:
                    counts[0] += place(p, D * rng.uniform(0.46, 0.5), region)

    # 2) comblement des interstices par des pierres plus petites
    step = D * 0.2
    cands = [(x0 + (ix + rng.random()) * step, -H / 2 + (jy + rng.random()) * step)
             for jy in range(int(H / step) + 1) for ix in range(int(1 / step) + 1)]
    for lo, hi in ((0.72, 0.85), (0.5, 0.62)):
        rng.shuffle(cands)
        counts.append(sum(place(p, D * rng.uniform(lo, hi) / 2) for p in cands))

    # grains : un par triangle de Delaunay entre trois pierres voisines du même niveau
    beads = 0
    tri = geometry.delaunay_2d_cdt([s[0].to_2d() for s in stones], [], [], 0, 1e-7)
    vmap = [ov[0] if ov else None for ov in tri[3]]
    for face in tri[2]:
        ids = [vmap[i] for i in face]
        if None in ids:
            continue
        trio = [stones[i] for i in ids]
        if len({s[3] for s in trio}) != 1:
            continue
        rmean = sum(s[2] for s in trio) / 3
        if max((trio[a][0] - trio[b][0]).length - trio[a][2] - trio[b][2] for a, b in ((0, 1), (1, 2), (2, 0))) > rmean * 0.9:
            continue
        cen = sum((s[0] for s in trio), Vector()) / 3
        nrm = sum((s[1] for s in trio), Vector()).normalized()
        add_bead(bm_b, cen + nrm * (0.1 * rmean), 0.3 * rmean)
        beads += 1
    print(f'[93 v3] {label} : pierres {counts}, grains {beads}')

    # rangées du chanfrein et des flancs
    def row(loop, inset, z, tilt, size, spacing, beads):
        path = offset_loop(loop, inset) if inset else loop
        segs = []
        total = 0.0
        for k in range(len(path)):
            a, b = path[k - 1], path[k]
            l = math.hypot(b[0] - a[0], b[1] - a[1])
            segs.append((a, b, total, l))
            total += l
        n = int(total / spacing)
        prev = None
        first = None
        for s_i in range(n):
            s = (s_i + 0.5) * total / n
            for a, b, s0, l in segs:
                if s0 <= s <= s0 + l and l > 1e-6:
                    u = (s - s0) / l
                    p = (a[0] + u * (b[0] - a[0]), a[1] + u * (b[1] - a[1]))
                    ln = left_normal(a, b)
                    break
            if prev and math.hypot(p[0] - prev[0], p[1] - prev[1]) < spacing * 0.8:
                continue
            if first and s_i == n - 1 and math.hypot(p[0] - first[0], p[1] - first[1]) < spacing * 0.8:
                continue
            out = Vector((-ln[0], -ln[1], 0))
            nrm = out * math.sin(tilt) + Vector((0, 0, 1)) * math.cos(tilt)
            add_stone(bm_s, (p[0], p[1], z), nrm, size, lift=0.002)
            if beads and prev:
                m = Vector(((p[0] + prev[0]) / 2, (p[1] + prev[1]) / 2, z))
                tang = Vector((p[0] - prev[0], p[1] - prev[1], 0)).normalized()
                side = tang.cross(nrm).normalized()
                for sgn in (-1, 1):
                    add_bead(bm_b, m + side * sgn * size * 0.42 + nrm * 0.004, 0.005)
            prev = p
            first = first or p

    for loop in loops:
        row(loop, BEV / 2, T - BEV / 2, math.radians(45), ROW_D, ROW_D * 1.09, True)
        for zr in (-1, 0, 1):  # flancs : trois rangées serrées, de la taille du pavé
            row(loop, 0, T / 2 + zr * ROW_D * 1.1, math.radians(90), ROW_D, ROW_D * 1.09, False)

    obj_from_bm(f'{label} — pavé', bm_s, [DIAMOND], col_pendant)
    obj_from_bm(f'{label} — grains', bm_b, [METAL], col_pendant, smooth_all=True)
    return len(stones)


n9 = build_digit('9', digit_nine(), FANCY_9, -1 - SEAM / 2)
n3 = 0 if STUDY else build_digit('3', digit_three(), FANCY_3, SEAM / 2)
print(f'[93 v3] pavé face : 9={n9} 3={n3}')

# anneau de liaison dans l'encoche supérieure
bm = bmesh.new()
RM, RT = 0.058, 0.017
ring_c = Vector((0, H / 2 - 0.005, 0.16))
rows = []
for a_i in range(32):
    a = math.tau * a_i / 32
    cen = ring_c + Vector((0, math.cos(a), math.sin(a))) * RM
    radial = Vector((0, math.cos(a), math.sin(a)))
    rows.append([bm.verts.new(cen + (radial * math.cos(b) + Vector((1, 0, 0)) * math.sin(b)) * RT)
                 for b in (math.tau * k / 12 for k in range(12))])
for a_i in range(32):
    ra, rb = rows[a_i - 1], rows[a_i]
    for k in range(12):
        bm.faces.new((ra[k - 1], ra[k], rb[k], rb[k - 1]))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
obj_from_bm('Anneau de liaison', bm, [METAL], col_bail, smooth_all=True)

# ---------------------------------------------------------------- bélière boîte
BW, BTH = 0.15, 0.0325
Y0 = H / 2 + 0.02
YTOP = Y0 + 0.62
ZF, ZB = 0.2075, -0.0575
RR = (ZF - ZB) / 2
ZC = (ZF + ZB) / 2
YS = YTOP - RR
Y_CHAIN = YS - 0.16


def bail_path():
    pts = []
    for k in range(9):
        y = Y0 + (YS - Y0) * k / 8
        pts.append(((y, ZF), (0, 1)))
    for k in range(1, 24):
        th = math.pi * k / 24
        pts.append(((YS + RR * math.sin(th), ZC + RR * math.cos(th)), (0, 0)))
    yb_end = YS - 0.38
    for k in range(9):
        y = YS - (YS - yb_end) * k / 8
        pts.append(((y, ZB), (0, -1)))
    return pts


path = bail_path()
bm = bmesh.new()
secs = []
for k, ((y, z), _) in enumerate(path):
    a = path[max(k - 1, 0)][0]
    b = path[min(k + 1, len(path) - 1)][0]
    ty, tz = b[0] - a[0], b[1] - a[1]
    l = math.hypot(ty, tz)
    ny, nz = -tz / l, ty / l  # normale dans le plan YZ
    secs.append([bm.verts.new((x, y + s * ny * BTH, z + s * nz * BTH)) for x, s in ((-BW, -1), (BW, -1), (BW, 1), (-BW, 1))])
for k in range(len(secs) - 1):
    a, b = secs[k], secs[k + 1]
    for i in range(4):
        bm.faces.new((a[i - 1], a[i], b[i], b[i - 1]))
bm.faces.new(secs[0])
bm.faces.new(secs[-1][::-1])
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
bail = obj_from_bm('Bélière', bm, [METAL], col_bail)
bm_mod = bail.modifiers.new('Arrondi', 'BEVEL')
bm_mod.width = 0.014
bm_mod.segments = 3
bail.modifiers.new('Lissage', 'WEIGHTED_NORMAL')

bm_s = bmesh.new()
bm_b = bmesh.new()
def bail_cols(row):
    # rangées en quinconce pour couvrir toute la largeur de la bélière
    return [x * 0.04 for x in range(-3, 4)] if row % 2 == 0 else [x * 0.04 + 0.02 for x in range(-3, 3)]


y = Y0 + 0.03
row_i = 0
while y < YS:
    for cx in bail_cols(row_i):
        add_stone(bm_s, (cx, y, ZF + BTH), (0, 0, 1), 0.037)
    y += 0.035
    row_i += 1
R_OUT = RR + BTH
arc_n = int((math.pi * 0.85 * R_OUT) / 0.035)
for k in range(arc_n):
    th = (k + 0.5) * (math.pi * 0.85) / arc_n
    nrm = Vector((0, math.sin(th), math.cos(th)))
    pos = Vector((0, YS, ZC)) + nrm * R_OUT
    for cx in bail_cols(row_i + k):
        add_stone(bm_s, pos + Vector((cx, 0, 0)), nrm, 0.037)
obj_from_bm('Bélière — pavé', bm_s, [DIAMOND], col_bail)
bm_b.free()

# ---------------------------------------------------------------- chaîne cubaine glacée
LA, LB, RW = (float(v) for v in os.environ.get('V3_LINK', '0.17,0.075,0.068').split(','))   # demi-longueur, demi-largeur, rayon du fil
TWIST, FLAT = math.pi / 4, float(os.environ.get('V3_FLAT', '0.5'))
LINK_PITCH = float(os.environ.get('V3_PITCH', '0.2'))


def deform(p):
    x, y, z = p
    phi = TWIST * x / LA
    y2 = y * math.cos(phi) - z * math.sin(phi)
    z2 = y * math.sin(phi) + z * math.cos(phi)
    return Vector((x, y2, z2 * FLAT))


def ring_point(t, psi):
    c = Vector((LA * math.cos(t), LB * math.sin(t), 0))
    nr = Vector((LB * math.cos(t), LA * math.sin(t), 0)).normalized()
    return c + (nr * math.cos(psi) + Vector((0, 0, 1)) * math.sin(psi)) * RW, c, nr


bm = bmesh.new()
NT, NP = 56, 16
grid = []
for it in range(NT):
    t = math.tau * it / NT
    grid.append([bm.verts.new(deform(ring_point(t, math.tau * ip / NP)[0])) for ip in range(NP)])
for it in range(NT):
    a, b = grid[it - 1], grid[it]
    for ip in range(NP):
        f = bm.faces.new((a[ip - 1], a[ip], b[ip], b[ip - 1]))
        f.smooth = True
# pavé : on ne sertit que la surface réellement visible de la maille, relevée par lancer de rayons
# sur un tronçon droit de cinq mailles (le motif est périodique)
bm.verts.index_update()
ring_v = [v.co.copy() for v in bm.verts]
ring_f = [tuple(v.index for v in f.verts) for f in bm.faces]
allv, allf, owner = [], [], []
for k in range(-2, 3):
    off = len(allv)
    allv += [Vector((v.x + k * LINK_PITCH, v.y, v.z)) for v in ring_v]
    allf += [tuple(i + off for i in f) for f in ring_f]
    owner += [k] * len(ring_f)
bvh = BVHTree.FromPolygons(allv, allf)


def top_hit(x, y):
    loc, nrm, idx, _ = bvh.ray_cast(Vector((x, y, 2.0)), Vector((0, 0, -1)))
    if loc is None or owner[idx] != 0:
        return None
    return loc, (nrm if nrm.z > 0 else -nrm)


SD = 0.027
ext = LA + RW
chain_st = []


def chain_try(x, y, r):
    hit = top_hit(x, y)
    if not hit or hit[1].z < 0.25:
        return False
    if not all(top_hit(x + r * 0.9 * math.cos(a), y + r * 0.9 * math.sin(a)) for a in (0, 1.05, 2.1, 3.14, 4.19, 5.24)):
        return False
    if any((q - hit[0]).length < (r + qr) * 0.97 for q, qr in chain_st):
        return False
    chain_st.append((hit[0], r))
    add_geom(bm, BRILLIANT, stone_matrix(hit[0] + hit[1] * 0.002, hit[1], 2 * r), mat_index=1)
    return True


# réseau serré, puis comblement des interstices (en 3D, les flancs de la maille s'écartent du réseau projeté)
sp = SD * 1.0
for j in range(-14, 15):
    for i in range(-24, 25):
        x, y = sp * (i + 0.5 * (j % 2)), sp * math.sqrt(3) / 2 * j
        if abs(x) <= ext and abs(y) <= LB + RW:
            chain_try(x, y, SD * rng.uniform(0.46, 0.5))
for lo, hi in ((0.34, 0.42), (0.25, 0.3)):
    for _ in range(4000):
        chain_try(rng.uniform(-ext, ext), rng.uniform(-LB - RW, LB + RW), SD * rng.uniform(lo, hi))
print(f'[93 v3] pierres par maille : {len(chain_st)}')
link_mesh = bpy.data.meshes.new('Maille cubaine')
bm.to_mesh(link_mesh)
bm.free()
link_mesh.materials.append(METAL)
link_mesh.materials.append(DIAMOND)

# tracé : U serré dans la bélière puis deux brins qui s'écartent
RHO, ALPHA, STRAND = 0.22, math.radians(22), 4.2
center = Vector((0, Y_CHAIN + RHO))
samples = []
arc_len = RHO * (math.pi / 2 - ALPHA)
for k in range(200):
    s = arc_len * k / 199
    th = -math.pi / 2 + s / RHO
    samples.append((s, center + Vector((math.cos(th), math.sin(th))) * RHO, Vector((-math.sin(th), math.cos(th)))))
end = samples[-1][1]
direc = Vector((math.sin(ALPHA), math.cos(ALPHA)))


def chain_at(s):
    side = 1 if s >= 0 else -1
    s = abs(s)
    if s <= arc_len:
        k = min(int(s / arc_len * 199), 198)
        p, tg = samples[k][1], samples[k][2]
    else:
        p, tg = end + direc * (s - arc_len), direc
    return Vector((p.x * side, p.y)), Vector((tg.x, tg.y * side))


n_links = int((arc_len + STRAND) / LINK_PITCH)
for k in range(-n_links, n_links + 1):
    p, tg = chain_at(k * LINK_PITCH)
    tg = tg.normalized()
    rot = Matrix(((tg.x, -tg.y, 0), (tg.y, tg.x, 0), (0, 0, 1))).to_4x4()
    ob = bpy.data.objects.new(f'Maille {k:+03d}', link_mesh)
    ob.matrix_world = Matrix.Translation((p.x, p.y, CHAIN_Z)) @ rot
    col_chain.objects.link(ob)
print(f'[93 v3] mailles : {2 * n_links + 1}')

# ---------------------------------------------------------------- lumière & monde
world = bpy.data.worlds.new('Studio bijou')
scene.world = world
wn = world.node_tree
for n in list(wn.nodes):
    wn.nodes.remove(n)
out = wn.nodes.new('ShaderNodeOutputWorld')
env = wn.nodes.new('ShaderNodeTexEnvironment')
env.image = bpy.data.images.load(os.path.join(bpy.utils.system_resource('DATAFILES', path='studiolights/world'), 'studio.exr'))
mapping = wn.nodes.new('ShaderNodeMapping')
mapping.inputs['Rotation'].default_value = (math.radians(90), 0, math.radians(30))
coord = wn.nodes.new('ShaderNodeTexCoord')
wn.links.new(coord.outputs['Generated'], mapping.inputs['Vector'])
wn.links.new(mapping.outputs['Vector'], env.inputs['Vector'])
# tente de prise de vue joaillerie : hémisphère avant blanc et lumineux (le métal reste blanc, les pierres
# renvoient du blanc), assombri vers l'arrière ; le studio HDRI apporte les nuances.
sep = wn.nodes.new('ShaderNodeSeparateXYZ')
wn.links.new(coord.outputs['Generated'], sep.inputs['Vector'])
grad = wn.nodes.new('ShaderNodeMapRange')
grad.interpolation_type = 'SMOOTHSTEP'
grad.inputs['From Min'].default_value = -0.35
grad.inputs['From Max'].default_value = 0.9
grad.inputs['To Min'].default_value = 0.12
wn.links.new(sep.outputs['Z'], grad.inputs['Value'])
tint = wn.nodes.new('ShaderNodeMix')
tint.data_type = 'RGBA'
tint.inputs['Factor'].default_value = 0.55
tint.inputs['B'].default_value = (1, 1, 1, 1)
wn.links.new(env.outputs['Color'], tint.inputs['A'])
# panneaux : boîtes à lumière séparées par des drapeaux noirs, pour le contraste des facettes
az = wn.nodes.new('ShaderNodeMath')
az.operation = 'ARCTAN2'
wn.links.new(sep.outputs['Y'], az.inputs[0])
wn.links.new(sep.outputs['X'], az.inputs[1])
wave = wn.nodes.new('ShaderNodeMath')
wave.operation = 'MULTIPLY_ADD'
wave.inputs[1].default_value = float(os.environ.get('V3_PANELS', '5'))
wave.inputs[2].default_value = 0.4
wn.links.new(az.outputs[0], wave.inputs[0])
sine = wn.nodes.new('ShaderNodeMath')
sine.operation = 'SINE'
wn.links.new(wave.outputs[0], sine.inputs[0])
panel = wn.nodes.new('ShaderNodeMapRange')
panel.interpolation_type = 'SMOOTHSTEP'
panel.inputs['From Min'].default_value = -0.7
panel.inputs['From Max'].default_value = -0.35
panel.inputs['To Min'].default_value = float(os.environ.get('V3_FLAGS', '0.2'))
wn.links.new(sine.outputs[0], panel.inputs['Value'])
# trou de l'objectif au zénith : chaque pierre vue de face renvoie un cœur sombre, d'où le contraste
hole = wn.nodes.new('ShaderNodeMapRange')
hole.interpolation_type = 'SMOOTHSTEP'
hole.inputs['From Min'].default_value = float(os.environ.get('V3_HOLE', '0.93'))
hole.inputs['From Max'].default_value = 0.985
hole.inputs['To Min'].default_value = 1.0
hole.inputs['To Max'].default_value = 0.1
wn.links.new(sep.outputs['Z'], hole.inputs['Value'])
open_ = wn.nodes.new('ShaderNodeMath')
open_.operation = 'MULTIPLY'
wn.links.new(panel.outputs['Result'], open_.inputs[0])
wn.links.new(hole.outputs['Result'], open_.inputs[1])
shade = wn.nodes.new('ShaderNodeMath')
shade.operation = 'MULTIPLY'
wn.links.new(grad.outputs['Result'], shade.inputs[0])
wn.links.new(open_.outputs[0], shade.inputs[1])
tent = wn.nodes.new('ShaderNodeMix')
tent.data_type = 'RGBA'
tent.blend_type = 'MULTIPLY'
tent.inputs['Factor'].default_value = 1.0
wn.links.new(tint.outputs['Result'], tent.inputs['A'])
wn.links.new(shade.outputs[0], tent.inputs['B'])
bg_env = wn.nodes.new('ShaderNodeBackground')
bg_env.inputs['Strength'].default_value = float(os.environ.get('V3_ENV', '1.3'))
wn.links.new(tent.outputs['Result'], bg_env.inputs['Color'])
bg_cam = wn.nodes.new('ShaderNodeBackground')
bg_cam.inputs['Color'].default_value = (0.0056, 0.0052, 0.0044, 1)  # #11100e
lp = wn.nodes.new('ShaderNodeLightPath')
mix = wn.nodes.new('ShaderNodeMixShader')
wn.links.new(lp.outputs['Is Camera Ray'], mix.inputs['Fac'])
wn.links.new(bg_env.outputs[0], mix.inputs[1])
wn.links.new(bg_cam.outputs[0], mix.inputs[2])
wn.links.new(mix.outputs[0], out.inputs['Surface'])

col_light = collection('93 V3 — Studio')


def area(name, loc, size, energy, target=(0, 0.4, 0)):
    ld = bpy.data.lights.new(name, 'AREA')
    ld.shape = 'RECTANGLE'
    ld.size, ld.size_y = size
    ld.energy = energy
    ob = bpy.data.objects.new(name, ld)
    ob.location = loc
    ob.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    col_light.objects.link(ob)
    return ob


area('Bande gauche', (-4.5, 1.0, 5.0), (0.6, 7.0), 2600)
area('Bande droite', (4.5, 1.4, 5.5), (0.6, 7.0), 2200)
area('Bande haute', (0, 6.0, 4.5), (7.0, 0.5), 1500)
area('Bande basse', (0, -4.5, 4.0), (6.0, 0.5), 900)
area('Face douce', (0, 1.0, 16.0), (5.0, 5.0), float(os.environ.get('V3_FRONT', '0')))
for k in range(10):
    a = math.tau * k / 10
    area(f'Étincelle {k}', (2.8 * math.cos(a), 1.0 + 2.8 * math.sin(a), 13.0), (0.12, 0.12), 380)

# ---------------------------------------------------------------- rendu
scene.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type = 'METAL'
prefs.get_devices()
for dev in prefs.devices:
    dev.use = True
cy = scene.cycles
cy.device = 'GPU'
cy.samples = 96 if QUICK else 384
cy.use_denoising = True
cy.max_bounces = 24
cy.transmission_bounces = 16
cy.glossy_bounces = 12
cy.diffuse_bounces = 2
cy.transparent_max_bounces = 24
cy.caustics_reflective = False
cy.caustics_refractive = False
cy.blur_glossy = 0.4
cy.sample_clamp_indirect = 12
scene.view_settings.view_transform = 'AgX'
try:
    scene.view_settings.look = 'AgX - Medium High Contrast'
except TypeError:
    pass
scene.view_settings.exposure = float(os.environ.get('V3_EXPOSURE', '-0.5'))

cam_data = bpy.data.cameras.new('Caméra')
cam = bpy.data.objects.new('Caméra', cam_data)
scene.collection.objects.link(cam)
scene.camera = cam

VIEWS_DEF = {
    'front': dict(loc=(0, 1.3, 14), target=(0, 1.3, 0), lens=110, res=(1200, 1600)),
    'threequarter': dict(loc=(-3.4, -4.6, 8.0), target=(0, 0.25, 0.1), lens=120, res=(1400, 1200)),
    'chain': dict(loc=(-1.5, 1.2, 3.6), target=(-0.62, 2.35, 0.07), lens=100, res=(1400, 1200)),
    'macro': dict(loc=(-1.6, -2.2, 4.4), target=(-0.35, 0.15, 0.12), lens=135, res=(1400, 1200)),
    # étude du 9 : trois-quarts rasant comme la photo de détail, et face
    'nine': dict(loc=(-1.55, -2.7, 4.4), target=(-0.52, 0.0, 0.12), lens=105, res=(1200, 1400)),
    'nine_front': dict(loc=(-0.52, 0.0, 9.0), target=(-0.52, 0.0, 0.0), lens=170, res=(1100, 1400)),
}
if STUDY:
    col_bail.hide_render = col_chain.hide_render = True

bpy.ops.wm.save_as_mainfile(filepath=OUT_BLEND, compress=True)
os.makedirs(PREVIEW_DIR, exist_ok=True)
for name in VIEWS:
    v = VIEWS_DEF[name]
    cam.location = v['loc']
    cam.rotation_euler = (Vector(v['target']) - Vector(v['loc'])).to_track_quat('-Z', 'Y').to_euler()
    cam_data.lens = v['lens']
    scale = 0.5 if QUICK else 1.0
    scene.render.resolution_x = int(v['res'][0] * scale)
    scene.render.resolution_y = int(v['res'][1] * scale)
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = 'PNG'
    scene.render.filepath = os.path.join(PREVIEW_DIR, f'v3-{name}.png')
    bpy.ops.render.render(write_still=True)
    print('[93 v3] rendu', scene.render.filepath)
