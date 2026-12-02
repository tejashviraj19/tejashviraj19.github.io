import re, json, math, sys

src = open(sys.argv[1], encoding='utf8').read()

# --- minimal s-expression parser
def tokenize(s):
    i, n = 0, len(s)
    while i < n:
        c = s[i]
        if c in ' \t\r\n': i += 1
        elif c in '()': yield c; i += 1
        elif c == '"':
            j = i + 1; buf = []
            while s[j] != '"':
                if s[j] == '\\': j += 1
                buf.append(s[j]); j += 1
            yield ('s', ''.join(buf)); i = j + 1
        else:
            j = i
            while j < n and s[j] not in ' \t\r\n()': j += 1
            yield ('a', s[i:j]); i = j

def parse(tokens):
    stack = [[]]
    for t in tokens:
        if t == '(': stack.append([])
        elif t == ')':
            x = stack.pop(); stack[-1].append(x)
        else: stack[-1].append(t[1])
    return stack[0][0]

tree = parse(tokenize(src))
def find(node, key):
    return [c for c in node if isinstance(c, list) and c and c[0] == key]
def f1(node, key):
    r = find(node, key); return r[0] if r else None

OX, OY = 98.0, 54.0  # board outline origin (from Edge.Cuts rect)
W, H = 79.0, 74.5

def rot(x, y, a):
    r = math.radians(a)
    return x*math.cos(r) + y*math.sin(r), -x*math.sin(r) + y*math.cos(r)

def fmt(v): return f"{v:.2f}".rstrip('0').rstrip('.')

layers = {'F': {'tracks': [], 'pads': [], 'zones': []}, 'B': {'tracks': [], 'pads': [], 'zones': []}}
vias, holes, refs = [], [], []

for seg in find(tree, 'segment'):
    s = f1(seg,'start'); e = f1(seg,'end'); ly = f1(seg,'layer')[1]
    key = 'F' if ly == 'F.Cu' else 'B' if ly == 'B.Cu' else None
    if key:
        layers[key]['tracks'].append((float(s[1])-OX, float(s[2])-OY, float(e[1])-OX, float(e[2])-OY))
for arc in find(tree, 'arc'):
    s = f1(arc,'start'); e = f1(arc,'end'); ly = f1(arc,'layer')
    if ly and ly[1] in ('F.Cu','B.Cu'):
        key = 'F' if ly[1]=='F.Cu' else 'B'
        layers[key]['tracks'].append((float(s[1])-OX, float(s[2])-OY, float(e[1])-OX, float(e[2])-OY))
for v in find(tree, 'via'):
    at = f1(v,'at'); sz = float(f1(v,'size')[1]); dr = float(f1(v,'drill')[1])
    vias.append((float(at[1])-OX, float(at[2])-OY, sz, dr))

for fp in find(tree, 'footprint'):
    at = f1(fp,'at'); fx, fy = float(at[1]), float(at[2]); fa = float(at[3]) if len(at) > 3 else 0
    ref = value = ''
    for pr in find(fp, 'property'):
        if pr[1] == 'Reference': ref = pr[2]
        if pr[1] == 'Value': value = pr[2]
    refs.append({'ref': ref, 'value': value, 'x': round(fx-OX,2), 'y': round(fy-OY,2)})
    for pad in find(fp, 'pad'):
        pat = f1(pad,'at'); px, py = float(pat[1]), float(pat[2]); pa = float(pat[3]) if len(pat) > 3 else 0
        rx, ry = rot(px, py, fa)
        cx, cy = fx + rx, fy + ry
        sz = f1(pad,'size'); w, h = float(sz[1]), float(sz[2])
        shape = pad[3]
        lys = f1(pad,'layers')[1:]
        drill = f1(pad,'drill')
        dd = None
        if drill:
            vals = [x for x in drill[1:] if x not in ('oval',)]
            try: dd = float(vals[0])
            except: dd = None
        total = pa
        if abs(((total % 180)) - 90) < 1e-6: w, h = h, w; total = 0
        item = (cx-OX, cy-OY, w, h, shape, total)
        for k, name in (('F','F.Cu'),('B','B.Cu')):
            if name in lys or '*.Cu' in lys: layers[k]['pads'].append(item)
        if dd:
            holes.append((cx-OX, cy-OY, dd))

# zone fills
for z in find(tree, 'zone'):
    if f1(z,'keepout'): continue
    for fpoly in find(z, 'filled_polygon'):
        ly = f1(fpoly,'layer')[1]
        key = 'F' if ly == 'F.Cu' else 'B' if ly == 'B.Cu' else None
        pts = f1(fpoly,'pts')
        if key and pts:
            poly = [(float(p[1])-OX, float(p[2])-OY) for p in find(pts,'xy')]
            layers[key]['zones'].append(poly)

def tracks_d(t):
    return ''.join(f"M{fmt(a)} {fmt(b)}L{fmt(c)} {fmt(d)}" for a,b,c,d in t)
def pads_d(pads):
    out = []
    for cx, cy, w, h, shape, a in pads:
        if shape == 'circle':
            r = w/2
            out.append(f"M{fmt(cx-r)} {fmt(cy)}a{fmt(r)} {fmt(r)} 0 1 0 {fmt(2*r)} 0a{fmt(r)} {fmt(r)} 0 1 0 {fmt(-2*r)} 0Z")
        else:
            pts = []
            for sx, sy in ((-1,-1),(1,-1),(1,1),(-1,1)):
                x, y = rot(sx*w/2, sy*h/2, a)
                pts.append((cx+x, cy+y))
            out.append('M' + 'L'.join(f"{fmt(x)} {fmt(y)}" for x,y in pts) + 'Z')
    return ''.join(out)
def zone_d(zs):
    return ''.join('M' + 'L'.join(f"{fmt(x)} {fmt(y)}" for x,y in p) + 'Z' for p in zs)

res = {
  'width': W, 'height': H,
  'layers': {k: {'tracks': tracks_d(v['tracks']), 'pads': pads_d(v['pads']), 'zones': zone_d(v['zones'])} for k,v in layers.items()},
  'vias': ''.join(f"M{fmt(x-s/2)} {fmt(y)}a{fmt(s/2)} {fmt(s/2)} 0 1 0 {fmt(s)} 0a{fmt(s/2)} {fmt(s/2)} 0 1 0 {fmt(-s)} 0Z" for x,y,s,d in vias),
  'viaHoles': ''.join(f"M{fmt(x-d/2)} {fmt(y)}a{fmt(d/2)} {fmt(d/2)} 0 1 0 {fmt(d)} 0a{fmt(d/2)} {fmt(d/2)} 0 1 0 {fmt(-d)} 0Z" for x,y,s,d in vias),
  'holes': ''.join(f"M{fmt(x-d/2)} {fmt(y)}a{fmt(d/2)} {fmt(d/2)} 0 1 0 {fmt(d)} 0a{fmt(d/2)} {fmt(d/2)} 0 1 0 {fmt(-d)} 0Z" for x,y,d in holes),
  'refs': [r for r in refs if r['ref'] and not r['ref'].startswith('H')],
  'stats': {'trackSegments': len(layers['F']['tracks'])+len(layers['B']['tracks']), 'fTracks': len(layers['F']['tracks']), 'bTracks': len(layers['B']['tracks']), 'vias': len(vias), 'footprints': len(refs)},
}
json.dump(res, open(sys.argv[2],'w'), separators=(',',':'))
print(res['stats'], len(json.dumps(res)))
