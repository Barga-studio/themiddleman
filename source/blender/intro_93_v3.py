"""Écran d'entrée « Du croquis au bijou » — production depuis le modèle V3.

Une seule caméra (celle du visuel d'accueil) sert aux trois sorties. Pour le croquis et l'assemblage, son cadre
est prolongé vers le haut (EXT, décentrement) et la chaîne se referme en boucle au-dessus du pendentif ; le bas
2:3 reste identique au visuel d'accueil, qui garde sa chaîne coupée par le haut du cadre :
  1. le croquis : traits projetés depuis le modèle, dessinés à la plume, à la règle et au compas (droites croisées aux coins, cercle au compas, courbes lissées, hachures),
     écrits dans app/(site)/intro-sketch.json et dessinés par le navigateur ;
  2. l'assemblage : les pièces arrivent éclatées en 3D, se posent sur le dessin, puis une ligne de lumière
     sertit les pierres — public/assets/hero-intro/000.webp … 055.webp (768×1728, transparent) ;
  3. le visuel final d'accueil : public/assets/hero-93-v3.webp (1024×1536, transparent), à déposer dans le CMS.

  /Applications/Blender.app/Contents/MacOS/Blender -b source/blender/themiddleman21-93-v3.blend \
      -P source/blender/intro_93_v3.py
Variables : INTRO_STEP=sketch|frames|still|all, INTRO_FRAMES=1,30 (contrôle), INTRO_OUT (dossier des images),
INTRO_SAMPLES (96), INTRO_STILL_SAMPLES (512).
"""
import bpy, math, os, json, random
from mathutils import Vector, Matrix
from bpy_extras.object_utils import world_to_camera_view

ROOT = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(os.path.dirname(ROOT))
OUT = os.environ.get('INTRO_OUT', os.path.join(REPO, 'public', 'assets', 'hero-intro'))
SKETCH_OUT = os.path.join(REPO, 'app', '(site)', 'intro-sketch.json')
STILL_OUT = os.path.join(REPO, 'public', 'assets', 'hero-93-v3.webp')
STEP = os.environ.get('INTRO_STEP', 'all')
STILL_W, STILL_H = 1024, 1536   # visuel du hero, 2:3
EXT = 1.5                       # l'intro montre en plus, au-dessus du cadre du hero, la chaîne qui se referme
W_PX, H_PX = STILL_W, round(STILL_H * EXT)
H, T, BEV, HS = 1.45, 0.16, 0.035, 0.03   # mêmes cotes que build_93_v3.py
rng = random.Random(21)
scene = bpy.context.scene
O = bpy.data.objects
scene.render.fps = 24
scene.render.resolution_x, scene.render.resolution_y = W_PX, H_PX
scene.render.resolution_percentage = 100
scene.render.film_transparent = True

# ---------------------------------------------------------------- caméra du visuel d'accueil
cam = scene.camera
cam.data.sensor_fit = 'AUTO'
cam.data.sensor_width = 36
TARGET = Vector((0, 1.1, 0))
FINAL = (TARGET + Vector((0, 0, 24)), TARGET, 200)   # champ vertical 4,32 : le pendentif occupe 70 % de la largeur


def place_camera(loc, look, lens):
    f = (Vector(look) - Vector(loc)).normalized()
    right = f.cross(Vector((0, 1, 0))).normalized()
    up = right.cross(f)
    cam.location = loc
    cam.rotation_euler = Matrix((right, up, -f)).transposed().to_euler('XYZ', cam.rotation_euler)
    cam.data.lens = lens


def key(target, path, frame, value=None, interp='BEZIER', easing='AUTO'):
    if value is not None:
        setattr(target, path, value)
    target.keyframe_insert(path, frame=frame)
    for curve in _fcurves(target, path):
        for kp in curve.keyframe_points:
            if int(round(kp.co.x)) == frame:
                kp.interpolation, kp.easing = interp, easing


def _fcurves(target, path):
    ad = target.animation_data
    if not ad or not ad.action:
        return []
    action = ad.action
    curves = []
    # Blender 5 : actions en couches ; repli sur l'ancienne API si présente
    if hasattr(action, 'fcurves') and action.fcurves:
        curves = [c for c in action.fcurves if c.data_path == path]
    else:
        for layer in action.layers:
            for strip in layer.strips:
                for bag in strip.channelbags:
                    curves += [c for c in bag.fcurves if c.data_path == path]
    return curves


def cam_key(frame, loc, look, lens, interp='BEZIER', easing='AUTO'):
    place_camera(loc, look, lens)
    key(cam, 'location', frame, interp=interp, easing=easing)
    key(cam, 'rotation_euler', frame, interp=interp, easing=easing)
    key(cam.data, 'lens', frame, interp=interp, easing=easing)


def frame_camera(ext):
    """Cadre agrandi vers le haut : même objectif, décentrement vertical. Le bas 2:3 reste identique au pixel."""
    cam.data.sensor_width = 36 * ext      # AUTO : le capteur couvre la hauteur (cadre portrait)
    cam.data.shift_x, cam.data.shift_y = 0, (ext - 1) / (2 * ext)


place_camera(*FINAL)
frame_camera(EXT)

# ---------------------------------------------------------------- chaîne refermée (intro seulement)
# Le .blend s'arrête sur deux brins droits coupés par le haut du cadre du hero. Les mailles sous Y_KEEP
# ne bougent pas ; au-delà, chaque brin rejoint un arc de cercle tangent qui referme la chaîne au même pas.
Y_KEEP = 3.4
by_k = {int(o.name.split()[1]): o for o in O if o.name.startswith('Maille ')}
K = max(by_k)
pa, pb = by_k[K - 1].matrix_world.translation, by_k[K].matrix_world.translation
PITCH, direc = (pb - pa).length, (pb - pa).normalized()
ALPHA = math.atan2(direc.x, direc.y)
TURN = math.pi / 2 + ALPHA               # demi-tour de l'arc : du brin jusqu'au sommet, sur l'axe


def strand(s):
    return pb + direc * (s - K * PITCH)


def half_len(se):
    return se + strand(se).x / math.cos(ALPHA) * TURN


s_keep = K * PITCH + (Y_KEEP - pb.y) / direc.y
n_half = math.ceil((2 * half_len(s_keep) / PITCH - 1) / 2)   # 2 × demi-longueur = (2n + 1) pas : boucle fermée
assert n_half >= K, "la boucle doit au moins reprendre les mailles existantes"
lo, hi = s_keep, s_keep + PITCH * 2
for _ in range(60):
    mid = (lo + hi) / 2
    lo, hi = (mid, hi) if 2 * half_len(mid) < (2 * n_half + 1) * PITCH else (lo, mid)
S_ARC = lo
P_ARC = strand(S_ARC)
R_ARC = P_ARC.x / math.cos(ALPHA)
C_ARC = Vector((0, P_ARC.y + R_ARC * math.sin(ALPHA), pb.z))
mesh = by_k[K].data
coll = by_k[K].users_collection[0]
for k in range(1, n_half + 1):
    s = k * PITCH
    if s <= S_ARC:
        continue
    ang = -ALPHA + (s - S_ARC) / R_ARC
    p = C_ARC + Vector((math.cos(ang), math.sin(ang), 0)) * R_ARC
    tg = Vector((-math.sin(ang), math.cos(ang)))
    for side in (1, -1):
        t = Vector((tg.x, tg.y * side))   # même convention que build_93_v3.py (brin gauche en miroir)
        rot = Matrix(((t.x, -t.y, 0), (t.y, t.x, 0), (0, 0, 1))).to_4x4()
        name = f'Maille {k * side:+03d}'
        ob = O.get(name) or O.new(name, mesh)
        if not ob.users_collection:
            coll.objects.link(ob)
        ob.matrix_world = Matrix.Translation((p.x * side, p.y, pb.z)) @ rot
CHAIN_TOP = C_ARC.y + R_ARC
print(f'[intro] chaîne : {2 * n_half + 1} mailles, arc R {R_ARC:.3f} depuis y {P_ARC.y:.2f}, sommet {CHAIN_TOP:.2f}')
bpy.context.view_layer.update()

# minutage : la ligne de lumière part du sommet de la boucle, à la vitesse de la version 2:3 (5 unités en 15 images)
SWEEP0 = 31
YTOP, YBOT = CHAIN_TOP + 0.15, -1.6
SWEEP1 = SWEEP0 + round(15 * (YTOP - YBOT) / 5.0)
N_FRAMES = SWEEP1 + 4
scene.frame_start, scene.frame_end = 1, N_FRAMES


def px(co):
    v = world_to_camera_view(scene, cam, Vector(co))
    return (v.x * W_PX, (1 - v.y) * H_PX)


# ---------------------------------------------------------------- 1. croquis
def mesh_loops(obj, face_ok=None, edge_z=None, tol=1e-4):
    """Boucles fermées : arêtes à une hauteur donnée, ou bord d'un ensemble de faces."""
    me = obj.data
    mw = obj.matrix_world
    co = [mw @ v.co for v in me.vertices]
    if face_ok:
        count = {}
        for p in me.polygons:
            if face_ok(p, co):
                for ek in p.edge_keys:
                    count[ek] = count.get(ek, 0) + 1
        edges = [ek for ek, n in count.items() if n == 1]
    else:
        edges = [tuple(e.vertices) for e in me.edges if abs(co[e.vertices[0]].z - edge_z) < tol and abs(co[e.vertices[1]].z - edge_z) < tol]
    adj = {}
    for a, b in edges:
        adj.setdefault(a, []).append(b)
        adj.setdefault(b, []).append(a)
    loops, seen = [], set()
    for start in adj:
        if start in seen:
            continue
        loop, prev, cur = [start], None, start
        seen.add(start)
        while True:
            nxt = [n for n in adj[cur] if n != prev]
            if not nxt or nxt[0] == start:
                break
            prev, cur = cur, nxt[0]
            if cur in seen:
                break
            seen.add(cur)
            loop.append(cur)
        if len(loop) > 2:
            loops.append([co[i] for i in loop])
    return loops


def top_faces(z, nz=0.99, mat=None):
    def ok(p, co):
        if p.normal.z < nz:
            return False
        if mat is not None and p.material_index != mat:
            return False
        return abs(sum((co[i].z for i in p.vertices)) / len(p.vertices) - z) < 2e-3
    return ok


def resample(pts, step=7.0):
    out = [pts[0]]
    for a, b in zip(pts, pts[1:]):
        l = math.dist(a, b)
        n = max(1, int(l / step))
        out += [(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n) for k in range(1, n + 1)]
    return out


def rdp(pts, tol):
    """Simplification de Douglas-Peucker : les arêtes du maillage alignées deviennent un seul trait."""
    if len(pts) < 3:
        return pts
    (ax, ay), (bx, by) = pts[0], pts[-1]
    l = math.hypot(bx - ax, by - ay) or 1
    i, dmax = 0, 0.0
    for k in range(1, len(pts) - 1):
        d = abs((bx - ax) * (ay - pts[k][1]) - (ax - pts[k][0]) * (by - ay)) / l
        if d > dmax:
            i, dmax = k, d
    if dmax <= tol:
        return [pts[0], pts[-1]]
    return rdp(pts[:i + 1], tol)[:-1] + rdp(pts[i:], tol)


def chaikin(pts, closed, n=3):
    for _ in range(n):
        src = pts + pts[:1] if closed else pts
        out = [] if closed else [pts[0]]
        for a, b in zip(src, src[1:]):
            out += [(a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25), (a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75)]
        pts = out if closed else out + [pts[-1]]
    return pts


def hand(pts, amp=0.9, over=(2, 6), closed=False):
    """Plume, règle et compas : droites tirées à la règle (dépassement aux coins, à peine décalées),
    courbes lissées au pistolet, sans tremblé de souris."""
    if closed and math.dist(pts[0], pts[-1]) < 1:
        pts = pts[:-1]
    pts = rdp(pts, 0.9)
    if len(pts) < 2:
        return pts

    def ext(p, q, d):
        l = math.dist(p, q) or 1
        return (p[0] + (p[0] - q[0]) / l * d, p[1] + (p[1] - q[1]) / l * d)
    if len(pts) == 2:   # règle : un seul trait droit, la règle posée à un rien près
        a, b = pts
        l = math.dist(a, b) or 1
        nx, ny = -(b[1] - a[1]) / l, (b[0] - a[0]) / l
        da, db = rng.gauss(0, .25 * amp), rng.gauss(0, .25 * amp)
        a, b = (a[0] + nx * da, a[1] + ny * da), (b[0] + nx * db, b[1] + ny * db)
        return [ext(a, b, rng.uniform(*over)), ext(b, a, rng.uniform(*over))]
    if not closed:
        pts = [ext(pts[0], pts[1], rng.uniform(*over))] + pts[1:-1] + [ext(pts[-1], pts[-2], rng.uniform(*over))]
    pts = chaikin(pts, closed)
    if closed:   # le trait se referme en chevauchant un peu son départ
        k = max(2, len(pts) // 40)
        pts = pts + pts[:k]
    return pts


def compass(c, r, a0=None, overlap=0.08):
    """Cercle au compas : rayon constant, départ quelconque, léger chevauchement à la fermeture."""
    a0 = rng.uniform(0, math.tau) if a0 is None else a0
    n = max(24, int(r * math.tau / 6))
    return [(c[0] + r * math.cos(a0 + (math.tau + overlap) * k / n), c[1] + r * math.sin(a0 + (math.tau + overlap) * k / n)) for k in range(n + 1)]


def split_corners(loop, angle=32):
    """Une boucle devient une suite de traits, coin par coin, comme on dessine un contour."""
    n = len(loop)
    corners = []
    for i in range(n):
        a, b, c = loop[i - 1], loop[i], loop[(i + 1) % n]
        v1 = (b[0] - a[0], b[1] - a[1])
        v2 = (c[0] - b[0], c[1] - b[1])
        l1, l2 = math.hypot(*v1) or 1, math.hypot(*v2) or 1
        cosang = (v1[0] * v2[0] + v1[1] * v2[1]) / (l1 * l2)
        if cosang < math.cos(math.radians(angle)):
            corners.append(i)
    if not corners:
        return [loop + [loop[0]]]
    segs = []
    for k, ci in enumerate(corners):
        cj = corners[(k + 1) % len(corners)]
        seg = [loop[i % n] for i in range(ci, (cj if cj > ci else cj + n) + 1)]
        segs.append(seg)
    return segs


strokes = []


def add(group, pts, w, o, raw=False, **kw):
    pts = pts if raw else hand(pts, **kw)
    if len(pts) > 1 and sum(math.dist(a, b) for a, b in zip(pts, pts[1:])) > 1:
        strokes.append(dict(g=group, pts=pts, w=w, o=o))


def in_poly(p, loops):
    c = False
    for lp in loops:
        for i in range(len(lp)):
            (x1, y1), (x2, y2) = lp[i - 1], lp[i]
            if (y1 > p[1]) != (y2 > p[1]) and p[0] < (x2 - x1) * (p[1] - y1) / (y2 - y1) + x1:
                c = not c
    return c


def loop_px(loop):
    return [px(p) for p in loop]


if STEP in ('sketch', 'all'):
    # construction : axes, cercle guide, lignes de hauteur, croix
    cx, cy = px((0, 0, T))
    top, bot = px((0, H / 2, T))[1], px((0, -H / 2, T))[1]
    left, right = px((-1.006, 0, T))[0], px((1.006, 0, T))[0]
    add('construction', [(cx, px((0, 1.75, T))[1]), (cx, px((0, -1.0, T))[1])], 0.8, 0.32, amp=0.5)
    for yy in (top, bot, cy):
        add('construction', [(left - 70, yy), (right + 70, yy)], 0.8, 0.3, amp=0.5)
    for xx in (left, right):
        add('construction', [(xx, top - 60), (xx, bot + 60)], 0.8, 0.26, amp=0.5)
    r_px = (right - left) / 2 * 1.28
    add('construction', compass((cx, cy), r_px), 0.8, 0.22, raw=True)
    for xx in (left, right):
        for yy in (top, bot):
            add('construction', [(xx - 9, yy), (xx + 9, yy)], 0.8, 0.45, amp=0.2, over=(0, 1))
            add('construction', [(xx, yy - 9), (xx, yy + 9)], 0.8, 0.45, amp=0.2, over=(0, 1))

    # contours des chiffres (bord extérieur), puis ligne haute du chanfrein
    for digit in ('9', '3'):
        body = O[f'{digit} — corps']
        outer = mesh_loops(body, edge_z=T - BEV)
        inner = mesh_loops(body, face_ok=top_faces(T))
        mat_loops = [loop_px(l) for l in outer]
        for loop in outer:
            for seg in split_corners(loop_px(loop)):
                add('nine' if digit == '9' else 'three', seg, 1.8, 0.95)
            # hachures sur le chanfrein, côté ombre (bas et droite)
            lp = loop_px(loop)
            for i in range(len(lp)):
                a, b = lp[i - 1], lp[i]
                l = math.dist(a, b)
                nx, ny = (b[1] - a[1]) / l, -(b[0] - a[0]) / l
                mid = ((a[0] + b[0]) / 2 + nx * 1.5, (a[1] + b[1]) / 2 + ny * 1.5)
                if in_poly(mid, mat_loops):  # la normale doit sortir de la matière
                    nx, ny = -nx, -ny
                if not (nx > 0.4 or ny > 0.4):
                    continue
                band = BEV * (right - left) / 2.012 * 1.0
                for k in range(int(l / 6)):
                    t = (k + 0.5) / int(l / 6)
                    p = (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)
                    q = (p[0] - nx * band + (b[0] - a[0]) / l * band * 0.6, p[1] - ny * band + (b[1] - a[1]) / l * band * 0.6)
                    add('hatch', [p, q], 0.7, 0.42, amp=0.15, over=(0, 1.5))
        for loop in inner:
            for seg in split_corners(loop_px(loop)):
                add('chamfer', seg, 1.0, 0.6, amp=0.7)
        tiles = O[f'{digit} — damier']
        for loop in mesh_loops(tiles, face_ok=top_faces(T + HS)):
            for seg in split_corners(loop_px(loop)):
                add('tiles', seg, 0.8, 0.42, amp=0.6, over=(1, 4))
        fancy = O[f'{digit} — pierres fantaisie']
        # dessus des sertis clos : pierre sur un coussin (T + HS) ou dans un logement (T), serti 0,013 au-dessus
        low, high = top_faces(T + 0.013, mat=0), top_faces(T + HS + 0.013, mat=0)
        for loop in mesh_loops(fancy, face_ok=lambda p, co: low(p, co) or high(p, co)):
            add('fancy', loop_px(loop), 1.0, 0.85, closed=True)

    # bélière, vue de face : plaque, pli de la boucle, anneau
    bail = O['Bélière']
    xs = [v.co.x for v in bail.data.vertices]
    ys = [v.co.y for v in bail.data.vertices]
    zs = [v.co.z for v in bail.data.vertices]
    x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
    zf = max(zs)
    rr = (zf - min(zs)) / 2 - 0.0325
    bl = [px((x0, y0, zf)), px((x0, y1, zf)), px((x1, y1, zf)), px((x1, y0, zf))]
    for seg in split_corners(bl):
        add('bail', seg, 1.5, 0.95)
    add('bail', [px((x0, y1 - rr, zf)), px((x1, y1 - rr, zf))], 0.9, 0.55, amp=0.4)
    ring = O['Anneau de liaison']
    rys = [v.co.y for v in ring.data.vertices]
    rxs = [v.co.x for v in ring.data.vertices]
    rc = px((0, (min(rys) + max(rys)) / 2, 0.2))
    rh = (px((0, min(rys), 0.2))[1] - px((0, max(rys), 0.2))[1]) / 2
    rw = max(2.5, (px((max(rxs), 0, 0.2))[0] - px((min(rxs), 0, 0.2))[0]) / 2)
    add('bail', [(rc[0] + rw * math.sin(a), rc[1] - rh * math.cos(a)) for a in (math.tau * k / 24 for k in range(24))], 1.1, 0.8, closed=True)

    # chaîne : deux bords et une hachure diagonale par maillon, comme une maille esquissée
    links = sorted((o for o in O if o.name.startswith('Maille ')), key=lambda o: int(o.name.split()[1]))
    half = 0.155

    def frame_of(o):
        m = o.matrix_world
        tg = Vector((m[0][0], m[1][0], 0)).normalized()
        if int(o.name.split()[1]) < 0:
            tg = -tg   # tangente orientée en s'éloignant de la bélière : hachures symétriques
        return m.translation, tg, Vector((-tg.y, tg.x, 0))

    for sgn in (-1, 1):
        edge = []
        for o in links:   # un seul trait continu par bord, d'un brin à l'autre en passant par le U
            c, tg, nrm = frame_of(o)
            side = 1 if int(o.name.split()[1]) >= 0 else -1
            p = px(c + nrm * half * sgn * side)
            if -40 < p[1] < H_PX + 40:
                edge.append(p)
        add('chain', edge, 1.3, 0.85, closed=True)   # boucle fermée au sommet
    for o in links:
        c, tg, nrm = frame_of(o)
        side = 1 if int(o.name.split()[1]) >= 0 else -1
        a = px(c - nrm * half * 0.85 * side - tg * 0.07)
        b = px(c + nrm * half * 0.85 * side + tg * 0.07)
        if -20 < a[1] < H_PX + 20:
            add('chainlinks', [a, b], 0.9, 0.6, amp=0.4, over=(0, 2))

    # minutage : fenêtres par groupe (secondes), traits successifs à l'intérieur de chaque fenêtre
    WINDOWS = {'construction': (0.0, 0.5), 'nine': (0.25, 0.9), 'three': (0.45, 1.1), 'bail': (0.6, 0.95),
               'chain': (0.7, 1.25), 'chainlinks': (0.85, 1.45), 'chamfer': (0.75, 1.2), 'tiles': (0.95, 1.4),
               'fancy': (1.05, 1.5), 'hatch': (1.15, 1.65)}
    out = []
    for g, (t0, t1) in WINDOWS.items():
        group = [s for s in strokes if s['g'] == g]
        for i, s in enumerate(group):
            length = sum(math.dist(a, b) for a, b in zip(s['pts'], s['pts'][1:]))
            dur = max(0.06, min(0.32, length / 1600))
            start = t0 + (t1 - t0 - dur) * (i / max(1, len(group) - 1))
            d = 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in s['pts'])
            out.append({'d': d, 'w': s['w'], 'o': s['o'], 't': round(start, 3), 'dur': round(dur, 3)})
    with open(SKETCH_OUT, 'w') as fh:
        json.dump({'width': W_PX, 'height': H_PX, 'duration': 1.65, 'strokes': out}, fh, separators=(',', ':'))
    print(f'[intro] croquis : {len(out)} traits → {SKETCH_OUT}')


# ---------------------------------------------------------------- 2. assemblage éclaté et sertissage
LAND = 30                 # dernière pièce posée ; la caméra est de face


def sock(node, name, out=False):
    return next(s for s in (node.outputs if out else node.inputs) if s.name == name and s.enabled)


def math_node(ng, op, a=None, b=None, c=None):
    n = ng.nodes.new('ShaderNodeMath')
    n.operation = op
    for i, v in enumerate((a, b, c)):
        if v is None:
            continue
        if isinstance(v, (int, float)):
            n.inputs[i].default_value = v
        else:
            ng.links.new(v, n.inputs[i])
    return n.outputs[0]


def reveal_group(name, by_object=False, only_mat=None):
    """Pierres et grains apparaissent au passage de la ligne de lumière (îlot par îlot)."""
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
    center = N.new('ShaderNodeVectorMath')
    center.operation = 'SCALE'
    L(sock(acc_p, 'Total', True), center.inputs[0])
    L(math_node(ng, 'DIVIDE', 1.0, sock(acc_c, 'Total', True)), center.inputs['Scale'])
    sep = N.new('ShaderNodeSeparateXYZ')
    if by_object:
        info = N.new('GeometryNodeObjectInfo')
        L(N.new('GeometryNodeSelfObject').outputs[0], info.inputs['Object'])
        L(info.outputs['Location'], sep.inputs[0])
    else:
        L(center.outputs[0], sep.inputs[0])
    d = N.new('ShaderNodeMapRange')
    L(sep.outputs['Y'], d.inputs[0])
    d.inputs[1].default_value, d.inputs[2].default_value = YTOP, YBOT
    dur = 4.0
    start = math_node(ng, 'MULTIPLY_ADD', d.outputs[0], SWEEP1 - SWEEP0, SWEEP0)
    end = math_node(ng, 'ADD', start, dur)
    s = N.new('ShaderNodeMapRange')
    s.interpolation_type = 'SMOOTHSTEP'
    L(N.new('GeometryNodeInputSceneTime').outputs['Frame'], s.inputs[0])
    L(start, s.inputs[1])
    L(end, s.inputs[2])
    sv = s.outputs[0]
    k = math_node(ng, 'MULTIPLY', sv, math_node(ng, 'MULTIPLY_ADD', math_node(ng, 'SINE', math_node(ng, 'MULTIPLY', sv, math.pi)), 0.3, 1.0))
    rel = N.new('ShaderNodeVectorMath')
    rel.operation = 'SUBTRACT'
    L(pos.outputs[0], rel.inputs[0])
    L(center.outputs[0], rel.inputs[1])
    sc = N.new('ShaderNodeVectorMath')
    sc.operation = 'SCALE'
    L(rel.outputs[0], sc.inputs[0])
    L(k, sc.inputs['Scale'])
    add_v = N.new('ShaderNodeVectorMath')
    add_v.operation = 'ADD'
    L(center.outputs[0], add_v.inputs[0])
    L(sc.outputs[0], add_v.inputs[1])
    setp = N.new('GeometryNodeSetPosition')
    L(gi.outputs[0], setp.inputs['Geometry'])
    L(add_v.outputs[0], setp.inputs['Position'])
    if only_mat is not None:
        cmp = math_node(ng, 'COMPARE', N.new('GeometryNodeInputMaterialIndex').outputs[0], float(only_mat), 0.1)
        L(cmp, setp.inputs['Selection'])
    L(setp.outputs[0], go.inputs[0])
    return ng


def add_gn(obj, group):
    obj.modifiers.new(group.name, 'NODES').node_group = group


def group_empty(name, members):
    e = O.new(name, None)
    scene.collection.objects.link(e)
    for o in members:
        o.parent = e
        o.matrix_parent_inverse = Matrix.Identity(4)
    return e


def fly(obj, land, offset, rot, travel=22):
    """Pose éclatée au départ, arrivée amortie (exponentielle) sur la pose finale."""
    loc0, rot0 = obj.location.copy(), obj.rotation_euler.copy()
    start = max(1, land - travel)
    obj.location = loc0 + Vector(offset)
    obj.rotation_euler = (rot0.x + rot[0], rot0.y + rot[1], rot0.z + rot[2])
    key(obj, 'location', 1)
    key(obj, 'rotation_euler', 1)
    key(obj, 'location', start, interp='CUBIC', easing='EASE_OUT')
    key(obj, 'rotation_euler', start, interp='CUBIC', easing='EASE_OUT')
    obj.location, obj.rotation_euler = loc0, rot0
    key(obj, 'location', land)
    key(obj, 'rotation_euler', land)


if STEP in ('frames', 'still', 'all'):
    e9 = group_empty('Pièce 9', [o for o in O if o.name.startswith('9 — ')])
    e3 = group_empty('Pièce 3', [o for o in O if o.name.startswith('3 — ')])
    eb = group_empty('Pièce bélière', [O['Bélière'], O['Bélière — pavé'], O['Anneau de liaison']])
    fly(e9, 24, (-3.4, -0.7, 4.0), (0.55, -1.0, 0.35), travel=20)
    fly(e3, 27, (3.5, 0.6, 3.2), (-0.45, 1.1, -0.3), travel=19)
    fly(eb, 29, (0.7, 3.6, 5.0), (1.1, 0.3, 0.5), travel=16)
    links = [o for o in O if o.name.startswith('Maille ')]
    links.sort(key=lambda o: abs(int(o.name.split()[1])))
    n = len(links)
    for i, o in enumerate(links):
        k = int(o.name.split()[1])
        side = 1 if k >= 0 else -1
        land = 18 + round(12 * i / max(1, n - 1))
        off = (side * rng.uniform(2.2, 4.0), rng.uniform(-1.0, 1.5), rng.uniform(1.5, 5.0))
        fly(o, land, off, (rng.uniform(-1.6, 1.6), rng.uniform(-1.6, 1.6), rng.uniform(-1.2, 1.2)), travel=14)

    # caméra : légèrement de 3/4, se redresse face au dessin quand les pièces se posent
    yaw, pitch = math.radians(14), math.radians(9)
    start_loc = TARGET + Vector((math.sin(yaw) * math.cos(pitch), -math.sin(pitch), math.cos(yaw) * math.cos(pitch))) * 24
    cam_key(1, start_loc, TARGET, 185)
    cam_key(LAND, *FINAL)

    # ligne de lumière : bande émissive sur toutes les matières, pilotée par un repère
    sweep = O.new('Ligne de lumière', None)
    scene.collection.objects.link(sweep)
    sweep.location.y = 9.0
    key(sweep, 'location', 1, interp='CONSTANT')
    key(sweep, 'location', SWEEP0 - 1, interp='CONSTANT')
    sweep.location.y = YTOP
    key(sweep, 'location', SWEEP0, interp='LINEAR')
    sweep.location.y = YBOT
    key(sweep, 'location', SWEEP1 + 2)
    for mat in [m for m in bpy.data.materials if m.users]:
        nt = mat.node_tree
        outn = next(nd for nd in nt.nodes if nd.type == 'OUTPUT_MATERIAL')
        orig = outn.inputs['Surface'].links[0].from_socket
        tc = nt.nodes.new('ShaderNodeTexCoord')
        tc.object = sweep
        sep = nt.nodes.new('ShaderNodeSeparateXYZ')
        nt.links.new(tc.outputs['Object'], sep.inputs[0])
        absy = nt.nodes.new('ShaderNodeMath')
        absy.operation = 'ABSOLUTE'
        nt.links.new(sep.outputs['Y'], absy.inputs[0])
        band = nt.nodes.new('ShaderNodeMapRange')
        nt.links.new(absy.outputs[0], band.inputs[0])
        band.inputs[1].default_value, band.inputs[2].default_value = 0.0, 0.05
        band.inputs[3].default_value, band.inputs[4].default_value = 9.0, 0.0
        em = nt.nodes.new('ShaderNodeEmission')
        em.inputs['Color'].default_value = (1.0, 0.93, 0.8, 1)
        nt.links.new(band.outputs[0], em.inputs['Strength'])
        tot = nt.nodes.new('ShaderNodeAddShader')
        nt.links.new(orig, tot.inputs[0])
        nt.links.new(em.outputs[0], tot.inputs[1])
        nt.links.new(tot.outputs[0], outn.inputs['Surface'])

    wave = reveal_group('Sertissage')
    for name in ('9 — pavé', '3 — pavé', '9 — grains', '3 — grains', 'Bélière — pavé'):
        add_gn(O[name], wave)
    stones = reveal_group('Sertissage clos', only_mat=1)
    for name in ('9 — pierres fantaisie', '3 — pierres fantaisie'):
        add_gn(O[name], stones)
    link_wave = reveal_group('Sertissage maille', by_object=True, only_mat=1)
    for o in links:
        add_gn(o, link_wave)

    world = scene.world
    # pénombre pendant l'assemblage (le métal nu ne sature pas), la ligne de lumière rend l'éclat
    env_bg = next(nd for nd in world.node_tree.nodes if nd.type == 'BACKGROUND' and nd.inputs['Color'].is_linked)
    strength = env_bg.inputs['Strength']
    full = strength.default_value
    for f, v in ((1, full * 0.12), (SWEEP0, full * 0.12), (SWEEP1, full)):
        strength.default_value = v
        strength.keyframe_insert('default_value', frame=f)
    mapping = next(nd for nd in world.node_tree.nodes if nd.type == 'MAPPING')
    rot = mapping.inputs['Rotation']
    rot.default_value = (math.radians(90), 0, math.radians(14))
    rot.keyframe_insert('default_value', frame=1)
    rot.default_value = (math.radians(90), 0, math.radians(30))
    rot.keyframe_insert('default_value', frame=N_FRAMES)

    scene.render.use_persistent_data = True
    scene.render.image_settings.file_format = 'WEBP'
    scene.render.image_settings.color_mode = 'RGBA'

    if STEP in ('frames', 'all'):
        scene.render.resolution_x, scene.render.resolution_y = 768, round(1152 * EXT)
        scene.cycles.samples = int(os.environ.get('INTRO_SAMPLES', '96'))
        scene.render.image_settings.quality = 82
        os.makedirs(OUT, exist_ok=True)
        sel = os.environ.get('INTRO_FRAMES')
        frames = [int(f) for f in sel.split(',')] if sel else range(1, N_FRAMES + 1)
        for f in frames:
            scene.frame_set(f)
            scene.render.filepath = os.path.join(OUT, f'{f - 1:03d}.webp')
            bpy.ops.render.render(write_still=True)
        print(f'[intro] images : {OUT}')

    if STEP in ('still', 'all'):
        scene.frame_set(N_FRAMES)
        scene.render.resolution_x, scene.render.resolution_y = STILL_W, STILL_H
        frame_camera(1)   # le hero garde son cadre 2:3, chaîne coupée par le haut
        scene.cycles.samples = int(os.environ.get('INTRO_STILL_SAMPLES', '512'))
        scene.render.image_settings.quality = 90
        scene.render.filepath = STILL_OUT
        bpy.ops.render.render(write_still=True)
        print(f'[intro] visuel final : {STILL_OUT}')
