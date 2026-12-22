function h(tag, props, ...children) {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(props || {}))
        el.setAttribute(key, String(value));
    el.append(...children.flat());
    return el;
}
// Everything you see on top of the 3D view
function Panels() {
    return (h("div", null,
        h("canvas", { id: "view" }),
        h("div", { class: "box", id: "tele" }),
        h("canvas", { id: "map", width: "340", height: "340", "aria-label": "Orbit map" }),
        h("div", { class: "box", id: "help" },
            h("b", null, "H"),
            " engines, ",
            h("b", null, "W / S"),
            " (French keyboard: ",
            h("b", null, "Z / S"),
            ") accelerate or slow, ",
            h("b", null, "Shift"),
            " boost, ",
            h("b", null, "X"),
            " cut",
            h("br", null),
            h("b", null, "E"),
            " roll left, ",
            h("b", null, "A"),
            " roll right, ",
            h("b", null, "\u2191 \u2193"),
            " pitch, ",
            h("b", null, "Q D"),
            " turn",
            h("br", null),
            h("b", null, "Space / C"),
            " lift thrusters, ",
            h("b", null, "J"),
            " hover hold, ",
            h("b", null, "K"),
            " stability assist",
            h("br", null),
            h("b", null, "O"),
            " orbit autopilot, ",
            h("b", null, "1\u20134"),
            " time warp, ",
            h("b", null, "V"),
            " view",
            h("br", null),
            h("b", null, "U"),
            " explore Earth, ",
            h("b", null, "T"),
            " telescope, ",
            h("b", null, "F"),
            " filter, ",
            h("b", null, "N"),
            " fly to Sun, ",
            h("b", null, "+ / \u2212"),
            " light drive level (",
            h("b", null, "X"),
            " drop out)",
            h("br", null),
            h("b", null, "Y"),
            " pick target, ",
            h("b", null, "P"),
            " fly there",
            h("br", null),
            h("b", null, "B"),
            " Moon orbit, ",
            h("b", null, "Backspace"),
            " restart, ",
            h("b", null, "I"),
            " hide help"),
        h("div", { id: "touch" }),
        h("div", { id: "msg" }),
        h("div", { class: "box", id: "drive", style: "left:50%;transform:translateX(-50%);bottom:calc(var(--lift,10px) + env(safe-area-inset-bottom,0px));width:min(320px,80vw);text-align:center" },
            h("label", { for: "lvl", id: "lvlText", style: "white-space:pre-line;font-variant-numeric:tabular-nums" }),
            h("input", { id: "lvl", type: "range", min: "0", max: "1000", value: "0", style: "width:100%;accent-color:#ffb454" }),
            h("div", { style: "display:flex;gap:6px;justify-content:center" },
                h("button", { id: "navNext" }, "Next target"),
                h("button", { id: "navGo" }, "Fly there"),
                h("button", { id: "flareBtn" }, "Solar flare"),
                h("button", { id: "toRock" }, "Find a rock"),
                h("button", { id: "topoBtn" }, "Elevation map"),
                h("button", { id: "toEarth" }, "Jump to Earth"),
                h("button", { id: "toView" }, "Explore Earth"),
                h("button", { id: "toSun" }, "Jump to Sun"),
                h("button", { id: "toDive" }, "Enter Sun"),
                h("button", { id: "toEye" }, "Eye view"),
                h("button", { id: "toOrbit" }, "Moon orbit"),
                h("button", { id: "toGround" }, "Moon surface")))));
}
document.body.prepend(...Array.from(Panels().childNodes));
// Buttons for the "Explore Earth" view
function ExplorePanel(places) {
    const labels = [['tilt', 'Tilt'], ['turn', 'Turn'], ['north', 'North'], ['sun', 'Real sunlight'], ['map', 'Elevation'], ['exit', 'Back to ship']];
    return (h("div", { class: "box", id: "gvUI" },
        h("div", { id: "gvInfo" }),
        h("div", { class: "gvRow" },
            h("select", { id: "gvPlace", "aria-label": "Fly to a place" },
                h("option", { value: "" }, "Fly to\u2026"),
                places.map((p, i) => h("option", { value: i }, p[0]))),
            h("button", { "data-a": "in", "aria-label": "Zoom in" }, "\uFF0B"),
            h("button", { "data-a": "out", "aria-label": "Zoom out" }, "\u2212"),
            labels.map(([action, text]) => h("button", { "data-a": action }, text))),
        h("div", { class: "gvHint" }, "Drag to move \u00B7 scroll or pinch to zoom \u00B7 right-drag or Shift-drag to tilt and turn")));
}
// The "Sunlight here" panel, shown near Earth
function SunPanel() {
    const buttons = [['look', 'Look at Sun (Y)'], ['air', 'Air: on (P)'], ['hour', '+1 hour'], ['min', '+10 min']];
    return (h("div", { class: "box", id: "sunPanel" },
        h("div", { id: "sunText" }),
        h("div", { class: "gvRow" }, buttons.map(([action, text]) => h("button", { "data-s": action }, text)))));
}
// Built-in low-detail Earth maps, used until the live tiles arrive
const EARTH_MAPS = {
    day: 'textures/day.jpg',
    night: 'textures/night.png',
    cloud: 'textures/cloud.png',
    water: 'textures/water.jpg',
    height: 'textures/height.png',
};
const R = 1737400, MU = 4.9048695e12, GEAR = 3, N = 24, MAXL = 15;
const V3 = THREE.Vector3, $ = (id) => document.getElementById(id);
// ---------- terrain ----------
function hash(x, y, z, s) { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177) ^ Math.imul(s, 1103515245); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function noise(x, y, z, s) {
    const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
    let a = x - X, b = y - Y, c = z - Z;
    a = a * a * (3 - 2 * a);
    b = b * b * (3 - 2 * b);
    c = c * c * (3 - 2 * c);
    const l = (p, q, t) => p + (q - p) * t, k = (i, j, m) => hash(X + i, Y + j, Z + m, s);
    return l(l(l(k(0, 0, 0), k(1, 0, 0), a), l(k(0, 1, 0), k(1, 1, 0), a), b), l(l(k(0, 0, 1), k(1, 0, 1), a), l(k(0, 1, 1), k(1, 1, 1), a), b), c) * 2 - 1;
}
const SCALES = [400e3, 150e3, 52e3, 17e3, 5500, 1700, 520, 150, 45];
let shade = 0;
function height(nx, ny, nz, res) {
    const x = nx * R, y = ny * R, z = nz * R;
    const m = noise(nx * 2.1, ny * 2.1, nz * 2.1, 7) + .5 * noise(nx * 5, ny * 5, nz * 5, 8);
    const mare = Math.min(1, Math.max(0, (m - .15) * 3));
    let h = -1800 * mare, sh = .56 - .23 * mare;
    for (const [w, a, s] of [[200e3, 2200, 1], [32e3, 550, 2], [4500, 90, 3], [600, 12, 4], [70, 1.2, 5]]) {
        if (w < res * 2)
            break;
        const v = noise(x / w, y / w, z / w, s);
        h += v * a * (1 - .7 * mare);
        sh += v * .025;
    }
    for (let s = 0; s < SCALES.length; s++) {
        const c = SCALES[s];
        if (c * .3 < res)
            break;
        const fx = x / c, fy = y / c, fz = z / c, bx = Math.floor(fx - .5), by = Math.floor(fy - .5), bz = Math.floor(fz - .5);
        for (let i = bx; i < bx + 2; i++)
            for (let j = by; j < by + 2; j++)
                for (let k = bz; k < bz + 2; k++) {
                    const p = hash(i, j, k, 20 + s);
                    if (p > .7)
                        continue;
                    const r = .07 + .23 * p * p * 2;
                    const dx = fx - i - hash(i, j, k, 40 + s), dy = fy - j - hash(i, j, k, 60 + s), dz = fz - k - hash(i, j, k, 80 + s);
                    const t = Math.sqrt(dx * dx + dy * dy + dz * dz) / r;
                    if (t >= 1.6)
                        continue;
                    const rm = r * c, depth = Math.min(1, Math.sqrt(7000 / rm)) * (1 - .5 * mare);
                    const prof = t < 1 ? -.2 + .25 * t * t : .05 * ((1.6 - t) / .6) ** 2;
                    h += rm * depth * prof;
                    sh += (t < 1 ? .03 * t * t : .05 * (1.6 - t)) * (p < .12 ? 2.5 : .7);
                }
    }
    shade = sh;
    return h;
}
// ---------- scene ----------
const renderer = new THREE.WebGLRenderer({ canvas: $('view'), antialias: true, logarithmicDepthBuffer: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(65, 1, .5, 3e11);
function resize() { renderer.setSize(innerWidth, innerHeight); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); }
addEventListener('resize', resize);
resize();
const lamp = new THREE.DirectionalLight(0xfff6e8, 1.35);
scene.add(lamp, new THREE.HemisphereLight(0x8899bb, 0x222222, .02));
const sp = [];
for (let i = 0; i < 2500; i++) {
    const v = new V3(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize().multiplyScalar(2.5e11);
    sp.push(v.x, v.y, v.z);
}
const sg = new THREE.BufferGeometry();
sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ size: 1.3, sizeAttenuation: false, color: 0x50545c })));
// ---------- level-of-detail cube sphere ----------
const ground = new THREE.MeshLambertMaterial({ vertexColors: true });
const FACES = [[[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]]];
function dir(f, a, b) {
    const [n, u, v] = FACES[f];
    a = Math.tan(a * Math.PI / 4);
    b = Math.tan(b * Math.PI / 4);
    return new V3(n[0] + a * u[0] + b * v[0], n[1] + a * u[1] + b * v[1], n[2] + a * u[2] + b * v[2]).normalize();
}
function node(f, a, b, s, l) { const d = dir(f, a + s / 2, b + s / 2); return { f, a, b, s, l, d, c: d.clone().multiplyScalar(R + height(d.x, d.y, d.z, R * s / 60)), size: R * s * .8, mesh: null, kids: null, used: 0 }; }
function build(n) {
    const W = N + 3, pos = new Float32Array(W * W * 3), col = new Float32Array(W * W * 3), idx = [], res = n.size / N;
    for (let j = 0; j < W; j++)
        for (let i = 0; i < W; i++) {
            const d = dir(n.f, n.a + n.s * (i - 1) / N, n.b + n.s * (j - 1) / N), h = height(d.x, d.y, d.z, res), k = (j * W + i) * 3, r = R + h;
            pos[k] = d.x * r - n.c.x;
            pos[k + 1] = d.y * r - n.c.y;
            pos[k + 2] = d.z * r - n.c.z;
            const g = shade + (hash(i, j, n.l, 99) - .5) * .035;
            col[k] = g * 1.02;
            col[k + 1] = g;
            col[k + 2] = g * .97;
            if (i < W - 1 && j < W - 1) {
                const q = j * W + i;
                idx.push(q, q + 1, q + W, q + 1, q + W + 1, q + W);
            }
        }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    // turn the outer ring into a skirt that hides seams between detail levels
    const nor = g.attributes.normal.array, cl = v => Math.max(1, Math.min(W - 2, v)), drop = res * 1.5;
    for (let j = 0; j < W; j++)
        for (let i = 0; i < W; i++) {
            if (i && j && i < W - 1 && j < W - 1)
                continue;
            const k = (j * W + i) * 3, e = (cl(j) * W + cl(i)) * 3;
            for (let c = 0; c < 3; c++) {
                pos[k + c] = pos[e + c] - n.d.getComponent(c) * drop;
                nor[k + c] = nor[e + c];
                col[k + c] = col[e + c];
            }
        }
    g.computeBoundingSphere();
    n.mesh = new THREE.Mesh(g, ground);
    n.mesh.visible = false;
    n.mesh.receiveShadow = true;
    scene.add(n.mesh);
}
const roots = FACES.map((_, f) => node(f, -1, -1, 2, 0));
roots.forEach(build);
let budget = 0, frame = 0, shown = [];
function visit(n, p, up, horizon) {
    n.used = frame;
    const near = p.distanceTo(n.c) - n.size * .75;
    const inView = Math.acos(Math.max(-1, Math.min(1, up.dot(n.d)))) - n.size / R < horizon;
    if (n.l < MAXL && inView && near < n.size * 1.6) {
        if (!n.kids) {
            const h = n.s / 2;
            n.kids = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => node(n.f, n.a + i * h, n.b + j * h, h, n.l + 1));
        }
        let ready = true;
        for (const k of n.kids) {
            if (!k.mesh) {
                if (budget > 0) {
                    budget--;
                    build(k);
                }
                else
                    ready = false;
            }
            k.used = frame;
        }
        if (ready) {
            n.kids.slice().sort((a, b) => p.distanceToSquared(a.c) - p.distanceToSquared(b.c)).forEach(k => visit(k, p, up, horizon));
            return;
        }
    }
    n.mesh.position.copy(n.c).sub(p);
    n.mesh.visible = true;
    shown.push(n.mesh);
}
function prune(n) {
    if (!n.kids)
        return;
    n.kids.forEach(prune);
    if (n.kids.every(k => frame - k.used > 240 && !k.kids)) {
        n.kids.forEach(k => { if (k.mesh) {
            scene.remove(k.mesh);
            k.mesh.geometry.dispose();
        } });
        n.kids = null;
    }
}
function terrain(p) {
    frame++;
    shown.forEach(m => m.visible = false);
    shown = [];
    const r = p.length(), up = p.clone().divideScalar(r), horizon = Math.acos(Math.min(1, (R - 6000) / r)) + .12;
    roots.slice().sort((a, b) => p.distanceToSquared(a.c) - p.distanceToSquared(b.c)).forEach(n => visit(n, p, up, horizon));
    if (frame % 120 === 0)
        roots.forEach(prune);
}
// ---------- ship: smooth flying wing, 52.4 m span ----------
const ship = new THREE.Group();
scene.add(ship);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
lamp.castShadow = true;
lamp.shadow.mapSize.set(2048, 2048);
lamp.shadow.bias = -.0005;
scene.add(lamp.target);
Object.assign(lamp.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 1, far: 700 });
lamp.shadow.camera.updateProjectionMatrix();
const skin = document.createElement('canvas');
skin.width = 1024;
skin.height = 512;
{
    const c = skin.getContext('2d');
    c.fillStyle = '#454b53';
    c.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 260; i++) {
        c.fillStyle = `rgba(${i % 2 ? '0,0,0' : '160,170,185'},.07)`;
        c.fillRect(Math.random() * 1000, Math.random() * 500, 15 + Math.random() * 60, 8 + Math.random() * 30);
    }
    c.strokeStyle = '#252a31';
    c.lineWidth = 2;
    for (let k = -600; k < 1100; k += 90)
        for (const m of [.65, -.65]) {
            c.beginPath();
            c.moveTo(0, k);
            c.lineTo(512, k + m * 512);
            c.moveTo(1024, k);
            c.lineTo(512, k + m * 512);
            c.stroke();
        }
}
const hull = new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(skin), metalness: .35, roughness: .5 });
const plain = (color, metalness, roughness) => new THREE.MeshStandardMaterial({ color, metalness, roughness });
const dark = plain(0x07090d, .9, .12), metal = plain(0x777d86, .8, .35), tyre = plain(0x111111, 0, .9);
const TE = [[0, 10.5], [4, 7.9], [8, 10.5], [15, 5.95], [24, 11.8], [26.2, 7]];
function trail(x) { let i = 1; while (x > TE[i][0])
    i++; const [a, b] = TE[i - 1], [c, d] = TE[i]; return b + (d - b) * (x - a) / (c - a); }
const half = [0, .7, 1.4, 2.2, 3, 4, 5, 5.8, 6.5, 7.2, 8, 9.5, 11, 13, 15, 17, 19, 21, 24, 25, 26.2];
const xs = [...half.slice(1).reverse().map(x => -x), ...half], K = 28, W = K + 1;
for (const side of [1, -1]) {
    const v = [], uv = [], ix = [];
    xs.forEach((x, i) => {
        const a = Math.abs(x), le = -10.5 + a * .65, te = trail(a);
        for (let j = 0; j < W; j++) {
            const t = .5 - .5 * Math.cos(Math.PI * j / K), f = 2.6 * Math.sqrt(t) * (1 - t), z = le + (te - le) * t;
            const th = side > 0 ? .25 + .35 * (1 - a / 26.2) + 1.6 * Math.exp(-((a / 3.6) ** 2)) + .6 * Math.exp(-(((a - 6.5) / 1.7) ** 2)) : .15 + .2 * (1 - a / 26.2) + .9 * Math.exp(-((a / 4.5) ** 2));
            v.push(x, side * f * th, z);
            uv.push((x + 26.2) / 52.4, 1 - (z + 10.5) / 23);
            if (i < xs.length - 1 && j < K) {
                const q = i * W + j;
                side > 0 ? ix.push(q, q + 1, q + W, q + 1, q + W + 1, q + W) : ix.push(q, q + W, q + 1, q + 1, q + W, q + W + 1);
            }
        }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(ix);
    g.computeVertexNormals();
    ship.add(new THREE.Mesh(g, hull));
}
function part(geo, mat, x, y, z, parent = ship) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m; }
const box = (a, b, c) => new THREE.BoxGeometry(a, b, c);
// details are draped over the hull so they follow its curves
function surf(x, z, side) {
    const a = Math.abs(x), le = -10.5 + a * .65, t = Math.max(0, Math.min(1, (z - le) / (trail(a) - le)));
    const th = side > 0 ? .25 + .35 * (1 - a / 26.2) + 1.6 * Math.exp(-((a / 3.6) ** 2)) + .6 * Math.exp(-(((a - 6.5) / 1.7) ** 2)) : .15 + .2 * (1 - a / 26.2) + .9 * Math.exp(-((a / 4.5) ** 2));
    return 2.6 * Math.sqrt(t) * (1 - t) * th;
}
function patch(c, color, lift = .09, side = 1, rough = .5, n = 10) {
    const v = [], ix = [], mix = (a, b, t) => a + (b - a) * t;
    for (let j = 0; j <= n; j++)
        for (let i = 0; i <= n; i++) {
            const u = i / n, w = j / n, x = mix(mix(c[0][0], c[1][0], u), mix(c[3][0], c[2][0], u), w), z = mix(mix(c[0][1], c[1][1], u), mix(c[3][1], c[2][1], u), w);
            v.push(x, side * (surf(x, z, side) + (lift.call ? lift(u, w) : lift)), z);
            if (i < n && j < n) {
                const q = j * (n + 1) + i;
                ix.push(q, q + 1, q + n + 1, q + 1, q + n + 2, q + n + 1);
            }
        }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    g.setIndex(ix);
    g.computeVertexNormals();
    const m = plain(color, .6, rough);
    m.side = THREE.DoubleSide;
    ship.add(new THREE.Mesh(g, m));
}
function line(x1, z1, x2, z2, side = 1, w = .09) { patch([[x1, z1], [x2, z2], [x2, z2 + w], [x1, z1 + w]], 0x14171c, .08, side, .7, 16); }
for (const s of [-1, 1]) {
    // framed cockpit windows
    for (const q of [[[.06, -7.7], [1.08, -7.45], [1.25, -6.5], [.06, -6.65]], [[1.14, -7.38], [2.25, -6.55], [2.3, -5.75], [1.33, -6.45]]]) {
        const mx = q.reduce((a, p) => a + p[0] / 4, 0), mz = q.reduce((a, p) => a + p[1] / 4, 0);
        patch(q.map(([x, z]) => [s * x, z]), 0x8a9099, .08);
        patch(q.map(([x, z]) => [s * (mx + (x - mx) * .82), mz + (z - mz) * .8]), 0x1a2b3f, .12, 1, .05);
    }
    // saw-tooth engine intakes with raised cowls
    const lip = [[5.1, -3.6], [5.8, -4.4], [6.5, -3.6], [7.2, -4.4], [7.9, -3.6]];
    for (let i = 0; i < 4; i++) {
        const [x1, z1] = lip[i], [x2, z2] = lip[i + 1], a = [s * x1, z1], b = [s * x2, z2];
        patch([a, b, [s * x2, -.4], [s * x1, -.4]], 0x3b4149, (u, w) => .09 + .65 * (1 - w));
        patch([a, b, b, a], 0x020304, (u, w) => .05 + .64 * w, 1, 1);
        patch([a, b, b, a], 0xaab0b8, (u, w) => .68 + .08 * w, 1, .3);
    }
    for (const x of [5.1, 7.9])
        patch([[s * x, -3.6], [s * x, -.4], [s * x, -.4], [s * x, -3.6]], 0x2c3138, (u, w) => .09 + .65 * (1 - u) * w);
    // heat-shielded exhaust troughs
    patch([[s * 5, 4], [s * 7.9, 4], [s * 8.4, 8.6], [s * 4.7, 8]], 0x57504a, .09, 1, .35);
    patch([[s * 5.1, 4], [s * 7.8, 4], [s * 7.8, 4], [s * 5.1, 4]], 0x050505, (u, w) => .08 + .3 * w, 1, 1);
    for (const x of [5.7, 6.45, 7.2])
        line(s * x, 4.3, s * (x + .1), 8, 1, .12);
    // radar-absorbing leading edge
    patch([[s * .3, -10.3], [s * 26, 6.4], [s * 26, 6.85], [s * .3, -9.75]], 0x22262d, .05, 1, .75, 48);
    // elevons and split drag rudders
    for (const [a, b] of [[4.3, 7.8], [8.3, 14.8], [15.3, 23.7]]) {
        const za = trail(a) - 1.3, zb = trail(b) - 1.3;
        line(s * a, za, s * b, zb);
        line(s * a, za, s * a, za + 1.2, 1, .1);
        line(s * b, zb, s * b, zb + 1.2, 1, .1);
    }
    // weapon bay and gear doors underneath
    for (const [a, b, c, d] of [[.4, 3.2, -2.5, 4], [5, 7, -.5, 3]]) {
        for (const z of [c, d]) {
            line(s * a, z, s * (a + b) / 2, z - .5, -1);
            line(s * (a + b) / 2, z - .5, s * b, z, -1);
        }
        line(s * a, c, s * a, d, -1);
        line(s * b, c, s * b, d, -1);
    }
}
// aerial refuelling receptacle and access panels
patch([[-.55, -2.6], [.55, -2.6], [.35, -.6], [-.35, -.6]], 0x23272e);
line(-.55, -2.6, .55, -2.6);
line(0, -.6, 0, 6);
for (const [x, c] of [[-26.2, 0xff2222], [26.2, 0x22ff55], [0, 0xffffff]])
    part(new THREE.SphereGeometry(.16, 8, 6), new THREE.MeshBasicMaterial({ color: c }), x, .1, x ? 6.8 : 10.5);
const glowMat = new THREE.MeshBasicMaterial({ color: 0x66bbff, transparent: true, depthWrite: false });
// rocket nozzles and flames
const fire = (color, opacity) => new THREE.MeshBasicMaterial({ color, opacity, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
function flame(r, h, color, opacity, parent) { const g = new THREE.ConeGeometry(r, h, 18, 1, true); g.rotateX(Math.PI / 2); g.translate(0, 0, h / 2); return part(g, fire(color, opacity), 0, 0, 0, parent); }
function plume(x, y, z, k, down) {
    const p = new THREE.Group();
    p.position.set(x, y, z);
    p.scale.setScalar(k);
    if (down)
        p.rotation.x = Math.PI / 2;
    ship.add(p);
    const f = new THREE.Group();
    p.add(f);
    flame(.6, 7, 0xff5a14, .4, f);
    flame(.42, 4.6, 0xffb040, .6, f);
    flame(.26, 2.6, 0xbfe0ff, .95, f);
    for (let i = 1; i < 5; i++)
        part(new THREE.OctahedronGeometry(.24 - i * .035), fire(0xfff1cc, .8), 0, 0, i * .85, f).scale.z = 1.6;
    return f;
}
const bell = new THREE.LatheGeometry([[.3, 0], [.36, .35], [.48, 1], [.58, 1.7], [.64, 2.2]].map(a => new THREE.Vector2(...a)), 24);
bell.rotateX(Math.PI / 2);
const bellMat = plain(0x8a6f5c, .9, .3);
bellMat.side = THREE.DoubleSide;
const jets = [], lifts = [];
for (const x of [-7.15, -5.65, 5.65, 7.15]) {
    part(bell, bellMat, x, .55, 8.4);
    for (const [z, r] of [[8.45, .38], [9.4, .5], [10.55, .65]])
        part(new THREE.TorusGeometry(r, .05, 6, 24), metal, x, .55, z);
    part(new THREE.CircleGeometry(.34, 18), glowMat, x, .55, 8.5);
    jets.push(plume(x, .55, 10.5, 1));
}
for (const [x, z] of [[0, -4.5], [-5, 3], [5, 3]]) {
    part(new THREE.TorusGeometry(.6, .14, 8, 24), metal, x, -surf(x, z, -1) - .05, z).rotation.x = Math.PI / 2;
    lifts.push(plume(x, -surf(x, z, -1) - .1, z, .6, true));
}
const burn = new THREE.PointLight(0xff8a30, 0, 90, 2);
burn.position.set(0, 1, 14);
ship.add(burn);
function effects() {
    const len = power * thrust * 1.6, up = power * liftOut, flick = () => .9 + Math.random() * .2;
    jets.forEach(f => { f.visible = len > .02; f.scale.set(flick(), flick(), len * flick()); });
    lifts.forEach(f => { f.visible = up > .02; f.scale.set(flick(), flick(), up * .6 * flick()); });
    glowMat.opacity = power;
    burn.intensity = len * 2.5 * flick();
}
const gear = new THREE.Group();
ship.add(gear);
for (const [x, z] of [[0, -7], [-6, 1], [6, 1]]) {
    part(new THREE.CylinderGeometry(.16, .16, 2.4, 8), metal, x, -1.5, z, gear);
    for (const d of [-.4, .4]) {
        part(new THREE.CylinderGeometry(.55, .55, .4, 18), tyre, x + d, -2.45, z, gear).rotation.z = Math.PI / 2;
        part(new THREE.CylinderGeometry(.22, .22, .46, 10), metal, x + d, -2.45, z, gear).rotation.z = Math.PI / 2;
    }
    part(box(.12, 1.9, .12), metal, x, -1.6, z + .55, gear).rotation.x = .55;
    for (const d of [-1, 1])
        part(box(.07, 1.1, 2), hull, x + d * 1.05, -1.3, z, gear).rotation.z = d * .15;
}
ship.traverse(m => { if (m.isMesh && !m.material.transparent)
    m.castShadow = true; });
// ---------- cockpit interior, built around the pilot's eyes ----------
const cabin = new THREE.Group();
scene.add(cabin);
cabin.visible = false;
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
const [grain, gc] = canvas(256, 256);
gc.fillStyle = '#808080';
gc.fillRect(0, 0, 256, 256);
for (let i = 0; i < 9000; i++) {
    gc.fillStyle = i % 2 ? '#999' : '#666';
    gc.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
}
const grainTex = new THREE.CanvasTexture(grain);
grainTex.wrapS = grainTex.wrapT = THREE.RepeatWrapping;
grainTex.repeat.set(4, 4);
const mat = (color, roughness = .75, metalness = .2) => new THREE.MeshStandardMaterial({ color, roughness, metalness, bumpMap: grainTex, bumpScale: .004, roughnessMap: null });
const shellMat = mat(0x2a2f36), trimMat = mat(0x15181d, .9), steel = mat(0x8c939c, .35, .8), grip = mat(0x101114, .6);
function poly(p) { return new THREE.Shape(p.map(a => new THREE.Vector2(...a))); }
function slab(shape, depth, m, x, y, z, bevel = .02, parent = cabin) { return part(new THREE.ExtrudeGeometry(shape, { depth, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3 }), m, x, y, z, parent); }
function rect(w, h, r) { const q = new THREE.Shape(), x = w / 2, y = h / 2; q.moveTo(-x + r, -y); q.lineTo(x - r, -y); q.quadraticCurveTo(x, -y, x, -y + r); q.lineTo(x, y - r); q.quadraticCurveTo(x, y, x - r, y); q.lineTo(-x + r, y); q.quadraticCurveTo(-x, y, -x, y - r); q.lineTo(-x, -y + r); q.quadraticCurveTo(-x, -y, -x + r, -y); return q; }
// window frame with rounded sealing around each pane
const wall = poly([[-2, -1.5], [2, -1.5], [2, 1.1], [-2, 1.1]]);
const panes = [[[-.62, -.22], [.62, -.22], [.47, .5], [-.47, .5]]];
for (const k of [-1, 1])
    panes.push([[k * .72, -.22], [k * 1.65, -.16], [k * 1.35, .36], [k * .57, .49]]);
for (const p of panes) {
    wall.holes.push(new THREE.Path(p.map(a => new THREE.Vector2(...a))));
    const c = p.reduce((a, v) => [a[0] + v[0] / 4, a[1] + v[1] / 4], [0, 0]);
    p.forEach((a, i) => {
        const b = p[(i + 1) % 4], A = new V3(a[0], a[1], -1.27), B = new V3(b[0], b[1], -1.27);
        part(new THREE.TubeGeometry(new THREE.LineCurve3(A, B), 1, .022, 10), grip, 0, 0, 0, cabin);
        part(new THREE.SphereGeometry(.022, 10, 8), grip, A.x, A.y, A.z, cabin);
        for (let j = 1; j < 6; j++) {
            const q = A.clone().lerp(B, j / 6), d = new V3(q.x - c[0], q.y - c[1], 0).setLength(.05);
            part(new THREE.SphereGeometry(.009, 8, 6), steel, q.x + d.x, q.y + d.y, -1.265, cabin);
        }
    });
}
slab(wall, .05, shellMat, 0, 0, -1.36);
// closed hull around the pilot
for (const [w, h, d, x, y, z] of [[.1, 2.6, 2.6, -2, -.2, 0], [.1, 2.6, 2.6, 2, -.2, 0], [4, .1, 2.6, 0, 1.1, 0], [4, .1, 2.6, 0, -1.5, 0], [4, 2.6, .1, 0, -.2, 1.3]])
    part(box(w, h, d), shellMat, x, y, z, cabin);
for (const k of [-1, 1]) {
    for (let i = 0; i < 4; i++)
        part(box(.08, 2.2, .07), trimMat, k * 1.93, -.2, -1 + i * .6, cabin);
    slab(rect(.5, 1.5, .1), .08, trimMat, k * 1.25, -1.02, -.5, .03).rotation.x = -Math.PI / 2;
}
// glareshield and instrument panel
slab(rect(2.5, .07, .03), .2, trimMat, 0, -.255, -1.3, .025);
const [dash, d] = canvas(1536, 432), dashTex = new THREE.CanvasTexture(dash);
dashTex.anisotropy = 8;
slab(rect(2.34, .68, .09), .05, shellMat, 0, -.62, -1.23).rotation.x = -.22;
part(new THREE.PlaneGeometry(2.2, .62), new THREE.MeshBasicMaterial({ map: dashTex }), 0, -.615, -1.135, cabin).rotation.x = -.22;
// switch panels: centre pedestal and overhead
const [sw, w] = canvas(512, 512);
w.fillStyle = '#22272e';
w.fillRect(0, 0, 512, 512);
for (let j = 0; j < 5; j++) {
    w.strokeStyle = '#59626d';
    w.lineWidth = 2;
    w.strokeRect(10, 8 + j * 100, 492, 92);
    for (let i = 0; i < 8; i++) {
        const x = 42 + i * 61, y = 48 + j * 100;
        w.fillStyle = '#0b0d10';
        w.beginPath();
        w.arc(x, y, 17, 0, 7);
        w.fill();
        const g = w.createLinearGradient(x - 6, y - 18, x + 6, y + 8);
        g.addColorStop(0, '#eef1f5');
        g.addColorStop(1, '#59606a');
        w.fillStyle = g;
        w.fillRect(x - 5, y - ((i + j) % 3 ? 20 : 0), 10, 20);
        w.fillStyle = (i * 3 + j) % 7 ? '#aab2bd' : '#ffb454';
        w.fillRect(x - 16, y + 27, 32, 5);
    }
}
const swMat = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sw), color: 0xbbbbbb });
for (const [W, H, y, z, rx] of [[.62, .55, -.99, -.92, -1.15], [1.1, .4, .72, -1.1, .95]]) {
    const g = new THREE.Group();
    g.position.set(0, y, z);
    g.rotation.x = rx;
    cabin.add(g);
    slab(rect(W + .08, H + .08, .05), .04, trimMat, 0, 0, -.07, .02, g);
    part(new THREE.PlaneGeometry(W, H), swMat, 0, 0, .001, g);
}
// sidestick and throttle
function handle(x, isStick) {
    const g = new THREE.Group();
    g.position.set(x, -.9, -.98);
    cabin.add(g);
    part(new THREE.SphereGeometry(.09, 18, 12), grip, x, -.9, -.98, cabin).scale.y = .6;
    part(new THREE.CylinderGeometry(.022, .028, .26, 14), steel, 0, .14, 0, g);
    if (isStick) {
        part(new THREE.CylinderGeometry(.048, .038, .19, 18), grip, 0, .34, 0, g);
        part(new THREE.SphereGeometry(.05, 18, 12), grip, 0, .435, 0, g);
        part(new THREE.SphereGeometry(.018, 10, 8), new THREE.MeshBasicMaterial({ color: 0xd9342b }), 0, .47, .025, g);
    }
    else
        for (const k of [-.055, .055]) {
            part(new THREE.CylinderGeometry(.048, .048, .09, 18), grip, k, .3, 0, g).rotation.z = Math.PI / 2;
        }
    return g;
}
const lever = handle(-.93, false), stick = handle(.93, true);
const lampIn = new THREE.PointLight(0xbfd4ff, .7, 4, 1.5);
lampIn.position.set(0, .55, -.4);
cabin.add(lampIn);
const warm = new THREE.PointLight(0xffa860, .45, 2, 2);
warm.position.set(0, -.35, -.8);
cabin.add(warm);
// live instruments
function text(t, x, y, size = 22, color = '#cfe') { d.fillStyle = color; d.font = `600 ${size}px sans-serif`; d.textAlign = 'center'; d.fillText(t, x, y); }
function mfdBay(x) {
    d.fillStyle = '#0b0d10';
    d.fillRect(x - 200, 24, 400, 384);
    for (let i = 0; i < 6; i++) {
        d.fillStyle = '#4a525c';
        d.fillRect(x - 166 + i * 59, 30, 34, 15);
        d.fillRect(x - 166 + i * 59, 388, 34, 15);
    }
    d.fillStyle = '#03131a';
    d.fillRect(x - 180, 54, 360, 324);
}
function mfd() {
    const up = pos.clone().normalize(), alt = Math.max(0, pos.length() - ground_at(pos) - 3), o = orbit();
    const g = d.createLinearGradient(0, 0, 0, 432);
    g.addColorStop(0, '#3a414a');
    g.addColorStop(1, '#1b1f25');
    d.fillStyle = g;
    d.fillRect(0, 0, 1536, 432);
    [268, 768, 1268].forEach(mfdBay);
    // attitude
    d.save();
    d.beginPath();
    d.rect(88, 54, 360, 324);
    d.clip();
    d.translate(268, 216);
    d.rotate(bank);
    d.translate(0, pitch * 230);
    d.fillStyle = '#10253f';
    d.fillRect(-500, -600, 1000, 600);
    d.fillStyle = '#4b4742';
    d.fillRect(-500, 0, 1000, 600);
    d.fillStyle = '#fff';
    d.fillRect(-500, -2, 1000, 4);
    for (let a = -60; a <= 60; a += 10)
        if (a) {
            const y = -a * Math.PI / 180 * 230;
            d.fillRect(-45, y, 90, 2);
            text(a, -68, y + 6, 16, '#fff');
        }
    d.restore();
    d.fillStyle = '#ffb454';
    d.fillRect(188, 213, 55, 6);
    d.fillRect(293, 213, 55, 6);
    d.fillRect(264, 212, 8, 8);
    for (const [x, label, v] of [[136, 'Speed m/s', vel.length()], [400, 'Height m', alt]]) {
        d.fillStyle = 'rgba(0,0,0,.65)';
        d.fillRect(x - 46, 190, 92, 52);
        text(Math.round(v), x, 225, 26);
        text(label, x, 262, 16);
    }
    // orbit display
    const k = 115 / Math.max(R * 1.15, o.ec < 1 && vel.length() > 50 ? o.ap + R : pos.length());
    const m = d.createRadialGradient(748, 196, 5, 768, 216, R * k);
    m.addColorStop(0, '#aaa');
    m.addColorStop(1, '#333');
    d.fillStyle = m;
    d.beginPath();
    d.arc(768, 216, R * k, 0, 7);
    d.fill();
    d.strokeStyle = '#1d5560';
    d.lineWidth = 2;
    for (const r of [95, 140]) {
        d.beginPath();
        d.arc(768, 216, r, 0, 7);
        d.stroke();
    }
    d.fillStyle = '#ffb454';
    d.beginPath();
    d.arc(768, 216 - pos.length() * k, 8, 0, 7);
    d.fill();
    text(landed ? 'Landed' : o.pe > 10000 && o.ec < 1 ? 'In orbit' : 'Flying', 768, 88, 26);
    text('Orbit speed ' + Math.round(Math.sqrt(MU / pos.length())) + ' m/s', 768, 362, 20);
    // engines
    text('Engines ' + (engine ? 'on' : 'off'), 1268, 92, 26, engine ? '#6f8' : '#f76');
    [fuel / FUEL, power, thrust, liftOut].forEach((v, i) => {
        const x = 1142 + i * 84;
        d.strokeStyle = '#6aa';
        d.strokeRect(x - 20, 120, 40, 200);
        d.fillStyle = v > .85 ? '#ffb454' : '#38c9b8';
        d.fillRect(x - 17, 317 - 194 * v, 34, 194 * v);
        text(['Fuel', 'Power', 'Thrust', 'Lift'][i], x, 350, 18);
    });
    // bezel lamps, screws and glass glare
    for (const x of [518, 1018])
        for (let i = 0; i < 5; i++) {
            d.fillStyle = '#0c0e11';
            d.fillRect(x - 30, 48 + i * 68, 60, 46);
            d.fillStyle = [engine ? '#3e6' : '#533', auto ? '#fb4' : '#543', landed ? '#3e6' : '#353', warp > 1 ? '#4cf' : '#345', '#667'][i];
            d.fillRect(x - 20, 56 + i * 68, 40, 7);
            text(['Eng', 'Auto', 'Gnd', 'Warp', 'Aux'][i], x, 86 + i * 68, 17);
        }
    for (const x of [24, 1512])
        for (const y of [22, 410]) {
            d.fillStyle = '#8b929b';
            d.beginPath();
            d.arc(x, y, 9, 0, 7);
            d.fill();
            d.fillStyle = '#222';
            d.fillRect(x - 7, y - 1, 14, 3);
        }
    const sheen = d.createLinearGradient(0, 0, 500, 432);
    sheen.addColorStop(0, 'rgba(255,255,255,.09)');
    sheen.addColorStop(.5, 'rgba(255,255,255,0)');
    d.fillStyle = sheen;
    d.fillRect(0, 0, 1536, 432);
    dashTex.needsUpdate = true;
}
// ---------- the Sun: true radius and distance ----------
const SUN_R = 6.957e8, AU = 1.495978707e11, sun = new THREE.Group();
scene.add(sun);
let scope = false, zoom = 1, filter = 1, clock = 0, flareT = 0;
const U = { time: { value: 0 }, dark: { value: new THREE.Color() }, hot: { value: new THREE.Color() }, spot: { value: new V3(0, 1, 0) }, flare: { value: 0 }, glow: { value: 1 }, detail: { value: 0 } };
const VS = '#include <common>\n#include <logdepthbuf_pars_vertex>\nvarying vec3 p;varying vec3 vn;varying vec3 vv;void main(){p=position;vn=normalMatrix*normal;vec4 m=modelViewMatrix*vec4(position,1.);vv=-m.xyz;gl_Position=projectionMatrix*m;\n#include <logdepthbuf_vertex>\n}';
const NOISE = '#include <logdepthbuf_pars_fragment>\nuniform float time,flare,glow,detail;uniform vec3 dark,hot,spot;varying vec3 p;varying vec3 vn;varying vec3 vv;float h(vec3 q){q=fract(q*.1031);q+=dot(q,q.zyx+31.32);return fract((q.x+q.y)*q.z);}float n(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}vec2 vor(vec3 q){vec3 i=floor(q),f=fract(q);float a=8.,b=8.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(x,y,z),c=i+g;vec3 r=g+vec3(h(c),h(c+19.1),h(c+47.3))+.15*sin(time*.6+6.28*vec3(h(c+5.),h(c+9.),h(c+13.)))-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(sqrt(a),sqrt(b));}float fbm(vec3 q){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(q);q*=2.1;a*=.5;}return s;}';
function shader(body, extra) { return new THREE.ShaderMaterial(Object.assign({ uniforms: U, vertexShader: VS, fragmentShader: NOISE + 'void main(){\n#include <logdepthbuf_fragment>\n' + body + '}' }, extra)); }
sun.add(new THREE.Mesh(new THREE.SphereGeometry(SUN_R, 128, 96), shader(`vec3 q=p/6.957e8;
  vec3 flow=vec3(fbm(q*9.+time*.05),fbm(q*9.+7.-time*.04),fbm(q*9.+13.));
  vec2 g=vor((q+(flow-.5)*.008)*120.);
  float gran=mix(.55,smoothstep(.0,.4,g.y-g.x)*(1.15-.5*g.x),detail),cells=fbm(q*14.+flow*4.);
  float band=smoothstep(.62,.35,abs(q.y));
  float s=fbm(q*5.5+31.)*band;
  float pen=smoothstep(.56,.62,s),umb=smoothstep(.63,.67,s);
  float mu=max(dot(normalize(vn),normalize(vv)),0.);
  float v=.2+.75*gran+(cells-.47)*.8;
  vec3 c=mix(dark,hot,clamp(v,0.,1.));
  c=mix(c,dark*.45,pen*(.35+.9*n(q*260.+flow*40.)));c=mix(c,dark*.08,umb);
  c+=hot*smoothstep(.5,.6,s)*(1.-pen)*(1.-mu)*.5;
  c+=hot*smoothstep(.55,.75,fbm(q*45.))*smoothstep(.45,.6,cells)*(1.-mu)*.6*detail;
  c*=1.-vec3(.45,.62,.78)*(1.-mu)*mix(.6,1.,detail);
  float d=distance(q,spot);c+=vec3(1.,.95,.8)*flare*exp(-d*d*240./(.4+fbm(q*40.+time)));
  gl_FragColor=vec4(c,1.);`)));
const corona = new THREE.Mesh(new THREE.PlaneGeometry(SUN_R * 8, SUN_R * 8), shader(`vec2 q=p.xy/6.957e8;float r=length(q);if(r<1.||r>4.)discard;vec2 a=q/r;
  float ray=fbm(vec3(a*5.,r*.7-time*.12)),fine=fbm(vec3(a*22.,r*2.-time*.3));
  float i=pow(r,-4.)*(.25+1.6*ray*ray+.5*fine)*smoothstep(4.,2.,r)*glow;
  gl_FragColor=vec4(mix(hot,vec3(1.),.35)*i,1.);`, { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
sun.add(corona);
const loopMat = fire(0xff4418, .55), proms = new THREE.Group();
sun.add(proms);
function aroundLimb() { const a = new V3().crossVectors(lampDir, new V3(0, 1, 0)).normalize(); return a.applyAxisAngle(lampDir, Math.random() * 7).addScaledVector(lampDir, -Math.random() * .2).normalize(); }
function makeProms() {
    for (let i = 0; i < 9; i++) {
        const n = aroundLimb(), g = new THREE.Group(), r = SUN_R * (.04 + Math.random() * .11);
        g.position.copy(n).multiplyScalar(SUN_R * .995);
        g.quaternion.setFromUnitVectors(new V3(0, 1, 0), n).multiply(new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), Math.random() * 3));
        for (let j = 0; j < 7; j++) {
            const m = part(new THREE.TorusGeometry(r * (.75 + Math.random() * .4), r * (.008 + Math.random() * .022), 5, 48, Math.PI), loopMat, 0, 0, 0, g);
            m.rotation.x = (Math.random() - .5) * .5;
            m.position.x = (Math.random() - .5) * r * .3;
        }
        proms.add(g);
    }
}
function cloud(count, size) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    const m = new THREE.Points(g, new THREE.PointsMaterial({ size, sizeAttenuation: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    m.frustumCulled = false;
    sun.add(m);
    m.seeds = Array.from({ length: count }, () => ({ d: new V3(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize(), t: Math.random(), v: .4 + Math.random() }));
    return m;
}
const wind = cloud(1800, 1.5), blast = cloud(1400, 2.5);
function sunFrame(dt) {
    if (!proms.children.length)
        makeProms();
    clock += dt;
    flareT -= dt;
    U.time.value = clock;
    if (flareT <= 0) {
        flareT = 11;
        U.spot.value.copy(aroundLimb()).addScaledVector(lampDir, -.45).normalize();
    }
    const age = 11 - flareT;
    U.flare.value = Math.max(0, Math.min(1, age * 2) * Math.exp(-age * .55)) * 2.5;
    const f = scope ? filter : 0, [lo, hi] = [[0xd9781e, 0xfff6d8], [0x5a0800, 0xff6a28], [0x2a1600, 0xffcf40]][f];
    U.dark.value.set(lo);
    U.hot.value.set(hi);
    U.glow.value = scope ? [.25, .45, 1.3][f] : .1;
    const close = sun.position.length() < 2e10;
    U.detail.value = scope || close ? 1 : 0;
    if (!scope && !close) {
        U.dark.value.set(0xfff4e6);
        U.hot.value.set(0xffffff);
    } // to the naked eye the Sun is white
    sun.children[0].rotation.y = skyTime * 2 * Math.PI / (25.38 * 86400);
    proms.visible = scope && f > 0;
    loopMat.color.set(f === 2 ? 0xffa820 : 0xff3a14);
    loopMat.opacity = .4 + .15 * Math.sin(clock * 1.7);
    proms.children.forEach((g, i) => g.scale.y = 1 + .25 * Math.sin(clock * .3 + i * 2));
    wind.visible = blast.visible = scope && f === 2;
    wind.material.color.set(0x8a6a30);
    blast.material.color.set(0xffb050);
    blast.material.opacity = Math.max(0, 1 - age / 10);
    const wp = wind.geometry.attributes.position, bp = blast.geometry.attributes.position, v = new V3();
    wind.seeds.forEach((s, i) => { v.copy(s.d).multiplyScalar(SUN_R * (1.02 + ((s.t + clock * .03 * s.v) % 1) * 2.5)); wp.setXYZ(i, v.x, v.y, v.z); });
    blast.seeds.forEach((s, i) => { v.copy(U.spot.value).addScaledVector(s.d, .28 + s.t * .12).normalize().multiplyScalar(SUN_R * (1 + age * .13 * s.v)); bp.setXYZ(i, v.x, v.y, v.z); });
    wp.needsUpdate = bp.needsUpdate = true;
    sun.position.copy(lampDir).multiplyScalar(AU).sub(pos);
    const fov = scope ? Math.min(65, 2 * Math.asin(Math.min(1, SUN_R / sun.position.length())) * 97 * zoom / Math.min(1, cam.aspect)) : eye ? 2 * Math.atan(innerHeight * .0002646 / (innerWidth < 800 ? .35 : .6) / 2) * 57.2958 : 65 + fovKick;
    if (cam.fov !== fov) {
        cam.fov = fov;
        cam.updateProjectionMatrix();
    }
    if (scope || eye) {
        ship.visible = cabin.visible = false;
        const up = pos.clone().normalize();
        cam.position.copy(up).multiplyScalar(8);
        cam.up.copy(up);
        cam.lookAt(sun.position);
    }
    corona.lookAt(cam.position);
}
// ---------- smart light drive: one setting 1000 levels up to light speed ----------
// The level (+ / -) is the speed limit, the accelerator picks the speed inside it, and Shift
// boosts 50% past it for as long as you hold it. The flight computer brakes near worlds, so time to arrive
// stays readable at any distance, and can also fly the ship to a chosen target.
const C = 299792458, DRIVE_MIN = 1e5, DRIVE_MAX = C, DRIVE_FLOOR = 1, TAU_IN = 2.3, TAU_OUT = .5;
// SAFE is the top speed close to any world (5% of light). ARRIVE is fly-to assist's final approach speed.
const SAFE = .05 * C, ARRIVE = .001 * C;
// 1000 levels: 1-500 climb evenly to 0.01% of light, 501-1000 climb evenly on to light speed
const driveDir = new V3();
let level = 0, cruise = 0, nav = -1, assist = false, limitBy = '', fovKick = 0;
const BOOST = 1.5, boosting = () => !!keys.shift;
const LEVELS = 1000, MID = .0001 * C;
let holdTime = 0, holdSteps = 0;
const speedFor = n => n <= 500 ? MID * n / 500 : MID + (C - MID) * (n - 500) / 500;
// tap + or - for one level; keep holding to sweep, faster the longer you hold
function holdLevels(dt) {
    const h = held('+') - held('-');
    if (!h) {
        holdTime = holdSteps = 0;
        return;
    }
    holdTime += dt;
    if (holdTime < .35)
        return;
    holdSteps += h * dt * Math.min(300, 10 + 80 * (holdTime - .35) ** 2);
    const n = Math.trunc(holdSteps);
    if (n) {
        holdSteps -= n;
        setLevel(Math.max(1, level + n));
    }
}
// stop = radius of the safety sphere, park = where fly-to assist ends
const bodies = () => [
    { name: 'the Moon', label: 'Moon', c: new V3(), body: R, stop: R + 5e4, park: R + 1e5 },
    { name: 'Earth', label: 'Earth', c: earthPos.clone(), body: RE, stop: RE + 4e5, park: RE + 4e5 },
    { name: 'the Sun', label: 'Sun', c: sunPos(), body: SUN_R, stop: 0, park: SUN_R * 3 }
];
const fmtSpeed = v => Math.round(v * 3.6).toLocaleString('en') + ' km/h (' + (v / C * 100).toFixed(v < .001 * C ? 4 : 2) + '% light)';
const fmtDist = d => d >= 1e9 ? (d / 1e9).toFixed(1) + ' million km' : Math.round(d / 1000).toLocaleString('en') + ' km';
function setLevel(n) {
    n = n > 0 ? Math.max(1, Math.min(LEVELS, Math.round(n))) : 0;
    if (n && !level) {
        if (pos.length() - ground_at(pos) < 5000) {
            say('Climb above 5 km before using the light drive.');
            n = 0;
        }
        else {
            driveDir.copy(orient());
            start(true);
            cruise = Math.max(DRIVE_FLOOR, vel.length());
            warp = 1;
        }
    }
    else if (!n && level) {
        coast();
        throttle = 0;
        cruise = 0;
        assist = false;
        limitBy = '';
    }
    level = n;
    $('lvl').value = level;
    showDrive();
}
$('lvl').oninput = e => setLevel(+e.target.value);
$('lvl').onchange = e => e.target.blur();
function nextTarget() { nav = nav >= 2 ? -1 : nav + 1; if (nav < 0)
    assist = false; say(nav < 0 ? 'Target cleared.' : 'Target: ' + bodies()[nav].label + '. Press P to fly there.'); showDrive(); }
function flyTo() {
    if (assist) {
        assist = false;
        say('Fly-to assist off. You have control.');
        return;
    }
    if (nav < 0)
        nav = pos.length() < 1e8 ? 1 : 0;
    const t = bodies()[nav];
    if (pos.distanceTo(t.c) < t.park * 1.02) {
        say('You are already at ' + t.name + '.');
        return;
    }
    if (!level)
        setLevel(LEVELS);
    if (level) {
        throttle = 1;
        assist = true;
        say('Flying to ' + t.name + '. Steer at any time to take over.');
    }
}
$('navNext').onclick = e => { e.target.blur(); nextTarget(); };
$('navGo').onclick = e => { e.target.blur(); flyTo(); };
// where assist points the nose: straight at the target, or around a world that is in the way
function courseTo(t) {
    const dir = t.c.clone().sub(pos), far = dir.length();
    dir.normalize();
    for (const b of bodies()) {
        if (b.label === t.label)
            continue;
        const to = b.c.clone().sub(pos), d = to.length(), safe = (b.stop || b.body * 1.5) * 1.05;
        to.divideScalar(d);
        const half = d > safe ? Math.asin(safe / d) : 1.75, angle = Math.acos(Math.max(-1, Math.min(1, dir.dot(to))));
        if (d < far && angle < half) {
            const side = dir.clone().addScaledVector(to, -dir.dot(to));
            if (side.lengthSq() < 1e-8)
                side.crossVectors(to, new V3(0, 1, 0));
            return to.multiplyScalar(Math.cos(half)).addScaledVector(side.normalize(), Math.sin(half));
        }
    }
    return dir;
}
function driveStep(dt) {
    warp = 1;
    power = 1;
    const t = nav >= 0 ? bodies()[nav] : null;
    let course = null, onTarget = false;
    if (assist && ['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'a', 'd'].some(k => keys[k])) {
        assist = false;
        say('You have control.');
    }
    if (assist) {
        const up = new V3(0, 1, 0).applyQuaternion(quat);
        course = courseTo(t);
        quat.slerp(facing(course, up), 1 - Math.exp(-dt * 3));
        omega.set(0, 0, 0);
    }
    holdLevels(dt);
    driveDir.copy(orient());
    // close to a world the limit is SAFE; further out it rises with distance
    const boost = boosting(), wanted = speedFor(level) * (boost ? BOOST : throttle);
    let limit = Infinity, gap = Infinity;
    limitBy = '';
    if (course && driveDir.dot(course) < .995)
        limit = DRIVE_MIN; // turn first, then go
    for (const b of bodies()) {
        const rel = pos.clone().sub(b.c), d = rel.length(), target = assist && t && b.label === t.label, stop = target ? b.park : b.stop;
        let cap;
        if (!stop)
            cap = Math.max(SAFE, Math.abs(d - SUN_R) * .12); // the Sun can be entered by hand
        else {
            const closing = Math.max(0, -driveDir.dot(rel) / d), brake = Math.max(0, d - stop) / (TAU_OUT + (TAU_IN - TAU_OUT) * closing);
            cap = target ? brake + ARRIVE : Math.max(SAFE, brake);
            if (target) {
                const along = rel.dot(driveDir), q = along * along - (d * d - stop * stop);
                if (along < 0 && q >= 0)
                    gap = Math.max(0, -along - Math.sqrt(q));
            }
        }
        if (cap < limit) {
            limit = cap;
            limitBy = b.label;
        }
    }
    if (boost)
        limit *= BOOST; // boost also pushes past the safe limit near worlds (you still cannot hit them)
    // speed up and slow down by ratios, so it feels equally smooth at every level
    cruise = Math.max(DRIVE_FLOOR, cruise);
    const aim = Math.max(DRIVE_FLOOR, wanted);
    cruise *= Math.pow(aim / cruise, 1 - Math.exp(-dt * (aim > cruise ? 1.3 : 3)));
    const v = !wanted && cruise < 10 ? 0 : Math.min(cruise, limit), arrived = gap <= v * dt + 1000, move = arrived ? gap : v * dt, from = pos.clone();
    if (limit < cruise)
        cruise = limit; // spool up again gently after passing a world
    pos.addScaledVector(driveDir, move);
    // never fly through a world: skim around its safety sphere instead, with the drive still on
    for (const b of bodies()) {
        if (!b.stop || (assist && t && b.label === t.label))
            continue;
        const p = from.clone().sub(b.c), d = p.length(), r = Math.max(Math.min(d, b.stop), b.body + 1e4), along = p.dot(driveDir), q = along * along - (d * d - r * r);
        if (along >= 0 || q < 0)
            continue;
        const s = Math.max(0, -along - Math.sqrt(q));
        if (s > move)
            continue;
        p.addScaledVector(driveDir, s);
        const n = p.clone().normalize();
        p.addScaledVector(driveDir.clone().addScaledVector(n, -driveDir.dot(n)), move - s).setLength(r);
        pos.copy(b.c).add(p);
        limitBy = b.label;
    }
    vel.copy(pos).sub(from).divideScalar(dt || 1);
    if (arrived) {
        const name = t.name;
        setLevel(0);
        start(false);
        throttle = 0;
        say('Arrived at ' + name + '. Light drive off.');
    }
}
// seconds left: cruise first, then the braking curve
function eta(dist, set) { const edge = set * TAU_IN; return Math.max(0, dist - edge) / set + TAU_IN * Math.log1p(Math.min(dist, edge) / (ARRIVE * TAU_IN)); }
let driveText = '';
function showDrive() {
    const t = nav >= 0 ? bodies()[nav] : null, lines = [];
    if (level) {
        lines.push(`Light drive level ${level} of ${LEVELS}: ${fmtSpeed(vel.length())}${boosting() ? ' · BOOST' : ''}`);
        lines.push(`limit ${fmtSpeed(speedFor(level))} · throttle ${Math.round(throttle * 100)}%${limitBy ? ` · safe limit near ${limitBy}` : ''}`);
    }
    else
        lines.push('Light drive off. + raises the level, - lowers it.');
    if (t) {
        const left = Math.max(0, pos.distanceTo(t.c) - t.park);
        lines.push(`${assist ? 'Flying to' : 'Target'} ${t.label}: ${fmtDist(left)}${assist ? ` · ${Math.ceil(eta(left, speedFor(level)))} s` : ''}`);
    }
    const text = lines.join('\n');
    if (text !== driveText)
        $('lvlText').textContent = driveText = text;
}
// speed you can feel: star streaks and a wider view
const streakGeo = new THREE.BufferGeometry(), streakPts = new Float32Array(160 * 6);
const seeds = Array.from({ length: 160 }, () => ({ a: Math.random() * Math.PI * 2, r: 8 + Math.random() * 60, z: Math.random() * 400 }));
streakGeo.setAttribute('position', new THREE.BufferAttribute(streakPts, 3));
const streaks = new THREE.LineSegments(streakGeo, new THREE.LineBasicMaterial({ color: 0xaecbff, transparent: true, depthWrite: false }));
streaks.frustumCulled = false;
scene.add(streaks);
const navTag = document.createElement('div');
navTag.style.cssText = 'position:fixed;transform:translate(-50%,-50%);color:#7fe0ff;text-align:center;text-shadow:0 0 4px #000;pointer-events:none;white-space:nowrap';
document.body.appendChild(navTag);
function driveFx(dt) {
    const rush = level ? Math.max(0, Math.log(Math.max(1, vel.length() / DRIVE_MIN)) / Math.log(DRIVE_MAX / DRIVE_MIN)) : 0;
    fovKick += (rush * 18 - fovKick) * Math.min(1, dt * 4);
    streaks.visible = rush > .02 && !gv.on && !scope;
    if (streaks.visible) {
        streaks.material.opacity = Math.min(.8, rush);
        streaks.position.copy(cam.position);
        streaks.quaternion.copy(quat);
        seeds.forEach((s, i) => {
            s.z = (s.z + dt * (60 + rush * 700)) % 400;
            const x = Math.cos(s.a) * s.r, y = Math.sin(s.a) * s.r, z = s.z - 320;
            streakPts.set([x, y, z, x, y, z - rush * rush * 60], i * 6);
        });
        streakGeo.attributes.position.needsUpdate = true;
    }
    navTag.style.display = nav >= 0 && !gv.on ? 'block' : 'none';
    if (nav >= 0) {
        const t = bodies()[nav];
        cam.updateMatrixWorld();
        const v = t.c.clone().sub(pos).applyMatrix4(cam.matrixWorldInverse), behind = v.z > 0;
        v.applyMatrix4(cam.projectionMatrix);
        let x = behind ? -v.x : v.x, y = behind ? -v.y : v.y;
        if (behind || Math.abs(x) > .85 || Math.abs(y) > .75) {
            const m = Math.max(Math.abs(x) / .85, Math.abs(y) / .75) || 1;
            x /= m;
            y /= m;
        }
        navTag.style.left = (x + 1) * 50 + '%';
        navTag.style.top = (1 - y) * 50 + '%';
        navTag.textContent = '◎ ' + t.label;
    }
}
function goHome() {
    setLevel(0);
    pos.copy(spawn).multiplyScalar(R + 1e5);
    head.set(1, 0, 0).addScaledVector(spawn, -spawn.x).normalize();
    start(false);
    landed = false;
    quat.copy(facing(head, spawn));
    camQ.copy(quat);
    omega.set(0, 0, 0);
    fuel = FUEL;
    throttle = 0;
    vel.copy(head).multiplyScalar(Math.sqrt(MU / pos.length()));
    say('Back in a 100 km orbit around the Moon.');
}
function goSun() {
    setLevel(0);
    const target = lampDir.clone().multiplyScalar(AU), to = target.clone().sub(pos).normalize();
    // start from the sunward side if we are low or the Moon is in the way
    if (pos.length() - ground_at(pos) < 6000 || (pos.dot(to) < 0 && pos.clone().cross(to).length() < R + 3e4)) {
        pos.copy(lampDir).multiplyScalar(R + 2e4);
        to.copy(lampDir);
    }
    nav = -1;
    setLevel(LEVELS);
    throttle = 1;
    driveDir.copy(to);
    quat.copy(facing(to, new V3(0, 1, 0)));
    camQ.copy(quat);
    omega.set(0, 0, 0);
    yawL = 0;
    pitchL = .22;
    say('Diving to the Sun at up to light speed: about 9 minutes. Watch the distance on the Sun marker.');
}
const tagEl = document.createElement('div');
tagEl.style.cssText = 'position:fixed;transform:translate(-50%,14px);color:#ffd27a;text-align:center;text-shadow:0 0 4px #000;pointer-events:none;white-space:nowrap';
document.body.appendChild(tagEl);
function sunMarker() {
    cam.updateMatrixWorld();
    const d = sun.position.length(), v = sun.position.clone().applyMatrix4(cam.matrixWorldInverse), behind = v.z > 0;
    v.applyMatrix4(cam.projectionMatrix);
    let x = behind ? -v.x : v.x, y = behind ? -v.y : v.y;
    if (behind || Math.abs(x) > .85 || Math.abs(y) > .75) {
        const m = Math.max(Math.abs(x) / .85, Math.abs(y) / .75) || 1;
        x /= m;
        y /= m;
    }
    tagEl.style.left = (x + 1) * 50 + '%';
    tagEl.style.top = (1 - y) * 50 + '%';
    tagEl.textContent = `▲ Sun ${(d / 1e9).toFixed(d < 1e10 ? 2 : 1)} million km, looks ${(Math.asin(Math.min(1, SUN_R / d)) * 114.6).toFixed(2)}° wide`;
}
// ---------- flight ----------
const pos = new V3(), vel = new V3(), head = new V3(), quat = new THREE.Quaternion(), keys = {}, lampDir = new V3();
let engine = false, power = 0, speed = 0, pitch = 0, bank = 0, auto = false, warp = 1, landed = true, view = 0, yawL = 0, pitchL = .22, dist = 85, msgT = 0;
function say(t) { $('msg').textContent = t; msgT = 6; }
const ground_at = p => { const n = p.clone().normalize(); return R + height(n.x, n.y, n.z, 0); };
const nearEarth = (p = pos) => earthPos.lengthSq() > 0 && p.distanceTo(earthPos) < RE + 2e5;
const localUp = (p = pos) => nearEarth(p) ? p.clone().sub(earthPos).normalize() : p.clone().normalize();
function earthFloor(p) { const g = toLatLon(p.clone().sub(earthPos).applyQuaternion(earthBall.quaternion.clone().invert())); return RE + groundElev(g.lat, g.lon); }
const altNow = () => nearEarth() ? pos.distanceTo(earthPos) - earthFloor(pos) : pos.length() - ground_at(pos);
function slopeUp() {
    const u = localUp(), a = new V3(0, 1, 0).cross(u).normalize(), b = u.clone().cross(a), at = (v, d) => earthFloor(pos.clone().addScaledVector(v, d));
    return u.addScaledVector(a, (at(a, -10) - at(a, 10)) / 20).addScaledVector(b, (at(b, -10) - at(b, 10)) / 20).normalize();
}
const spawn = new V3(.3, .5, .81).normalize();
// points on the ship that can never pass through the ground
const HULL = [[0, -3, -7], [-6, -3, 1], [6, -3, 1], [0, 0, -10.5], [0, 0, 10.5], [-26.2, 0, 6.8], [26.2, 0, 6.8], [-24, 0, 11.8], [24, 0, 11.8], [0, -1.8, -3], [-8, -.6, 10], [8, -.6, 10]].map(a => new V3(...a));
function collide() {
    const earthly = nearEarth();
    if (earthly && altNow() > 100)
        return false;
    let d = 0;
    for (const h of HULL) {
        const w = h.clone().applyQuaternion(quat).add(pos);
        d = Math.max(d, earthly ? earthFloor(w) + .02 - w.distanceTo(earthPos) : ground_at(w) + .05 - w.length());
    }
    if (d > 0)
        pos.addScaledVector(localUp(), d);
    return d > 0;
}
// ---------- physics: real gravity, mass, thrust and momentum ----------
const GMS = 1.32712e20, DRY = 72000, FUEL = 100000, MAIN = 4.8e6, LIFT = 7e5, ISP = 450;
let fuel = FUEL, throttle = 0, thrust = 0, liftOut = 0, sas = true, hover = false, gNow = 1.62;
const omega = new V3(), camQ = new THREE.Quaternion();
const sunPos = () => lampDir.clone().multiplyScalar(AU);
// Moon-centred frame: the Moon also falls towards the Sun, so subtract its pull
function gravity(p) {
    const r = p.length(), a = p.clone().multiplyScalar(-MU / (r * r * r)), q = sunPos().sub(p), d = q.length();
    return a.addScaledVector(q, GMS / Math.max(d, SUN_R) ** 3).addScaledVector(lampDir, -GMS / (AU * AU)).add(earthPull(p));
}
function earthPull(p) { if (!earthPos.lengthSq())
    return new V3(); const q = earthPos.clone().sub(p), d = q.length(); return q.multiplyScalar(MUE / Math.max(d, RE) ** 3).addScaledVector(earthPos, -MUE / earthPos.length() ** 3); }
const facing = (dir, up) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(new V3(), dir, up));
function orient() {
    const up = localUp(), nose = new V3(0, 0, -1).applyQuaternion(quat), right = new V3(1, 0, 0).applyQuaternion(quat), top = new V3(0, 1, 0).applyQuaternion(quat);
    const flat = nose.clone().addScaledVector(up, -nose.dot(up));
    if (flat.length() > .05)
        head.copy(flat.normalize());
    pitch = Math.asin(Math.max(-1, Math.min(1, nose.dot(up))));
    bank = Math.atan2(right.dot(up), top.dot(up));
    return nose;
}
function coast() {
    const nose = orient();
    let c = new V3(), gm = MU;
    if (sunPos().distanceTo(pos) < 2e10) {
        c = sunPos();
        gm = GMS;
    }
    else if (earthPos.lengthSq() && pos.distanceTo(earthPos) < 5e7) {
        c = earthPos.clone();
        gm = MUE;
    }
    else if (pos.length() > 6.6e7) {
        vel.set(0, 0, 0);
        return;
    }
    const r = pos.clone().sub(c), d = r.length();
    r.divideScalar(d);
    const t = nose.clone().addScaledVector(r, -nose.dot(r));
    if (t.length() < .05)
        t.crossVectors(r, new V3(0, 1, 0));
    vel.copy(t.normalize()).multiplyScalar(Math.sqrt(gm / d));
}
// real rotation periods, the eye view and the inside of the Sun
const W_MOON = 2 * Math.PI / (27.3217 * 86400);
let skyTime = 0, eye = false;
function spinSky(sim) {
    skyTime += sim;
    const before = sunPos();
    sunAt();
    if (pos.distanceTo(before) < 2e10)
        pos.add(sunPos().sub(before));
}
const core = document.createElement('div');
core.style.cssText = 'position:fixed;inset:0;pointer-events:none;display:none;background:radial-gradient(circle,rgba(255,200,80,.25),rgba(255,90,0,.92));color:#fff;text-align:center;padding-top:30vh;font-size:20px;text-shadow:0 0 6px #000';
document.body.insertBefore(core, $('tele'));
function inside() { const r = pos.distanceTo(sunPos()) / SUN_R; core.style.display = r < 1 ? 'block' : 'none'; if (r < 1)
    core.textContent = `Inside the Sun, ${(r * 100).toFixed(0)}% of the way out from the centre: ${r < .25 ? 'core, up to 15.7 million K' : r < .71 ? 'radiative zone, millions of K' : 'convective zone, up to 2 million K'}`; }
// ---------- detailed Sun: photosphere, limb and interior ----------
Object.assign(U, { mode: { value: 0 }, lim: { value: 1 }, depth: { value: 2 }, ar: { value: [] } });
function sunMat(main, extra) { return new THREE.ShaderMaterial(Object.assign({ uniforms: U, vertexShader: VS, fragmentShader: NOISE + 'uniform float mode,lim,depth;uniform vec4 ar[5];void main(){\n#include <logdepthbuf_fragment>\n' + main + '}' }, extra)); }
function buildSun() {
    // active regions on the face turned towards the Moon: direction and radius
    const a = new V3().crossVectors(lampDir, new V3(0, 1, 0)).normalize(), b = new V3().crossVectors(a, lampDir);
    U.ar.value = [[-.35, .2, .075], [-.22, .24, .035], [.4, -.25, .055], [.5, -.2, .022], [.05, .45, .03]].map(([x, y, s]) => { const d = lampDir.clone().negate().addScaledVector(a, x).addScaledVector(b, y).normalize(); return new THREE.Vector4(d.x, d.y, d.z, s); });
    sun.children[0].material = sunMat(`vec3 q=normalize(p);float mu=clamp(dot(normalize(vn),normalize(vv)),0.,1.);
  vec3 warp=vec3(fbm(q*30.+time*.04),fbm(q*30.+9.),fbm(q*30.+17.-time*.03))-.5;
  vec2 g=vor(q*130.+warp*2.2);float cell=smoothstep(0.,.3,g.y-g.x)*(1.1-.45*g.x);
  float fine=fbm(q*420.+warp*5.+time*.1),big=fbm(q*11.+warp);
  float v=mix(.6,.3+.5*cell+(fine-.45)*.25,detail)+(big-.47)*.5;
  float umb=0.,pen=0.,fil=0.,act=0.,swirl=0.;
  for(int i=0;i<5;i++){vec3 c0=ar[i].xyz,d3=q-c0;float d=length(d3)/ar[i].w;act+=exp(-d*d*.12);
    if(d<5.){vec3 e1=normalize(cross(c0,vec3(0.,1.,0.))),e2=cross(c0,e1);float an=atan(dot(d3,e2),dot(d3,e1));
      vec3 ring=vec3(cos(an),sin(an),0.);d*=1.+(n(q*55.)-.5)*.6+(n(q*140.)-.5)*.25;
      float u=1.-smoothstep(.34,.46,d),pn=(1.-smoothstep(.92,1.08,d))*(1.-u);
      umb=max(umb,u);if(pn>pen){pen=pn;fil=n(ring*26.+vec3(0.,0.,d*3.));}
      swirl+=n(ring*14.+vec3(0.,0.,d*1.3+time*.05))*exp(-d*d*.1);}}
  vec3 c=mix(dark,hot,clamp(v,0.,1.));
  if(mode>.5){vec2 nv=vor(q*32.+warp);float net=smoothstep(.12,0.,nv.y-nv.x);
    float strands=fbm(q*vec3(60.,190.,60.)+warp*9.);
    c=mix(dark,hot,clamp(.25+(strands-.45)*1.2+net*.3+(swirl-.35*act)*.8+(big-.47),0.,1.));
    float lane=smoothstep(.035,0.,abs(fbm(q*5.+warp*.6)-.5))*smoothstep(.45,.6,fbm(q*3.+4.));
    if(mode<1.5)c=mix(c,dark*.35,lane*(.5+fine*.6));
    c+=mix(hot,vec3(1.),.5)*min(act,1.)*smoothstep(.45,.75,fbm(q*75.+warp*4.))*(mode>1.5?1.6:.9);}
  if(mode>.5&&mode<1.5){c=mix(c,dark*.55,smoothstep(.53,.38,fbm(q*16.+warp*5.+time*.02))*.8);c+=hot*smoothstep(.55,.72,fbm(q*34.+warp*6.))*.45+vec3(1.,.55,.15)*pow(1.-mu,2.5)*1.3;}
  float shade=mode>1.5?0.:1.;
  c=mix(c,hot*(.18+.75*fil*fil),pen*shade*.92);c=mix(c,dark*(.08+.12*fine),umb*shade);
  c+=hot*smoothstep(.52,.72,fbm(q*60.+warp*3.))*min(act*1.5,1.)*pow(1.-mu,1.5)*.8*detail*(1.-umb);
  if(mode<.5)c*=1.-vec3(.42,.6,.78)*(1.-pow(mu,.7))*mix(.6,1.,detail);
  else if(mode<1.5)c*=.55+.45*pow(mu,.5);else c*=1.+1.3*pow(1.-mu,3.);
  float fd=distance(q,spot);c+=vec3(1.,.95,.85)*flare*exp(-fd*fd*500./(.3+2.*fbm(q*70.+time*.6)));
  gl_FragColor=vec4(c,1.);`);
    corona.material = sunMat(`vec2 q=p.xy/6.957e8;float r=length(q)/lim;if(r<.985||r>3.9)discard;vec2 a=q/length(q);
  vec3 s=vec3(a*3.,0.);float hgt=max(r-1.,0.);
  float w=fbm(vec3(a*9.,hgt*14.-time*.08));
  float ray=fbm(vec3(a*6.+w,r*.6-time*.05)),thin=fbm(vec3(a*38.+w*2.,r*1.5-time*.1));
  vec3 col=mix(hot,vec3(1.),.4)*pow(r,-5.)*(.1+2.2*ray*ray*ray+.9*thin*thin)*smoothstep(3.9,2.,r)*glow;
  if(mode>.5){float spic=n(vec3(a*420.,time*.6));col+=hot*(1.-smoothstep(.002,.006+.014*spic,hgt))*.9;
    float zone=smoothstep(.52,.68,fbm(s*1.7+2.));
    float t=fbm(vec3(a*28.,hgt*30.)+vec3(w*5.,w*4.,-time*.15));
    float arch=smoothstep(.09,0.,abs(t-.5))+smoothstep(.55,.75,t)*.6;
    col+=mix(dark*2.2,hot,t)*arch*zone*(1.-smoothstep(.03,.06+.2*w,hgt))*1.3;}
  if(mode>.5&&mode<1.5){float flick=fbm(vec3(a*55.,hgt*40.-time*.7));col+=vec3(1.,.62,.2)*exp(-hgt*(22.+40.*(1.-flick)))*1.2+vec3(.55,.07,0.)*exp(-hgt*2.6)*.7*step(1.,r);}
  gl_FragColor=vec4(col,1.);`, { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    sun.remove(proms);
}
// plasma that leaps off the surface, arcs, and rains back down
const leapVS = '#include <common>\n#include <logdepthbuf_pars_vertex>\nvarying vec2 st;varying float sd;void main(){st=uv;sd=position.z*1e-7;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);\n#include <logdepthbuf_vertex>\n}';
const leapFS = '#include <logdepthbuf_pars_fragment>\nuniform float life,time;varying vec2 st;varying float sd;void main(){\n#include <logdepthbuf_fragment>\nfloat head=smoothstep(0.,.6,life)*1.15,tail=smoothstep(.35,1.,life)*1.15;float a=smoothstep(tail-.12,tail+.05,st.x)*(1.-smoothstep(head-.08,head+.01,st.x));float f=.6+.4*sin(st.x*38.-time*5.+sd*9.)*sin(st.x*15.-time*3.+sd*4.);float tip=exp(-pow((st.x-head)*14.,2.));vec3 c=mix(vec3(1.,.16,0.),vec3(1.,.8,.35),f*f*f+tip);gl_FragColor=vec4(c*a*(f*.8+tip),1.);}';
const leaps = [], rnd = (a, b) => a + Math.random() * (b - a);
// every leap gets a new place anywhere on the Sun, a new size and a new shape
function spawnLeap(l, first) {
    l.g.children.forEach(m => m.geometry.dispose());
    l.g.clear();
    const h = SUN_R * (.02 + Math.pow(Math.random(), 2.5) * .3), w = h * rnd(.25, 1.3), skew = rnd(.5, 1.9), lean = rnd(-.6, .6) * h, twist = rnd(-.5, .5) * w, open = Math.random() < .3 ? rnd(.45, .8) : 1, strands = Math.round(rnd(4, 14));
    for (let j = 0; j < strands; j++) {
        const k = rnd(.6, 1.2), x = rnd(-.2, .2) * w, z = rnd(-.25, .25) * w, f = rnd(4, 13), ph = rnd(0, 7), rough = rnd(.01, .07) * h, pts = [];
        for (let i = 0; i <= 20; i++) {
            const s = i / 20 * open, b = Math.sin(Math.PI * s), q = Math.pow(s, skew);
            pts.push(new V3(-Math.cos(Math.PI * q) * w * k + x * (1 - b) + Math.sin(s * f + ph) * rough * b, Math.pow(b, .75) * h * k + Math.sin(s * f * 1.7 + ph) * rough * b, z * (.3 + b) + lean * b * b + twist * Math.sin(s * 6.28) + Math.cos(s * f + ph) * rough * b));
        }
        l.g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, SUN_R * rnd(.0007, .0042), 5), l.m));
    }
    const y = rnd(-1, 1), a = rnd(0, 6.2832), c = Math.sqrt(1 - y * y), n = new V3(c * Math.cos(a), y, c * Math.sin(a));
    l.g.position.copy(n).multiplyScalar(SUN_R * .995);
    l.g.quaternion.setFromUnitVectors(new V3(0, 1, 0), n).multiply(new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), rnd(0, 6.2832)));
    l.time = rnd(5, 18);
    l.start = first ? clock - rnd(0, l.time) : clock + rnd(0, 4);
}
function leapFrame(show, d) {
    if (!leaps.length)
        for (let i = 0; i < 44; i++) {
            const l = { g: new THREE.Group(), m: new THREE.ShaderMaterial({ uniforms: { life: { value: 0 }, time: U.time }, vertexShader: leapVS, fragmentShader: leapFS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }) };
            sun.add(l.g);
            spawnLeap(l, true);
            leaps.push(l);
        }
    let renewed = false;
    leaps.forEach(l => {
        let life = (clock - l.start) / l.time;
        if (life > 1 && !renewed) {
            renewed = true;
            spawnLeap(l);
            life = (clock - l.start) / l.time;
        }
        l.g.visible = show && d > 1.01 && life > 0 && life < 1;
        l.m.uniforms.life.value = life;
    });
}
// inside the Sun: churning gas, then a radiation fog, then the blazing core
const interior = new THREE.Mesh(new THREE.SphereGeometry(4000, 48, 32), sunMat(`vec3 q=normalize(p);float t=time*.25;
  vec3 w=vec3(fbm(q*3.+t*.3),fbm(q*3.+5.-t*.25),fbm(q*3.+11.+t*.2))-.5;
  vec2 g=vor(q*5.+w*4.+vec3(0.,-t*.4,0.));float cell=smoothstep(0.,.55,g.y-g.x);
  float turb=fbm(q*9.+w*7.-t*.5),wisps=fbm(q*26.+w*16.+t);
  float conv=smoothstep(.6,.75,depth),core=1.-smoothstep(.2,.35,depth);
  float v=clamp((turb-.47)*2.2+(wisps-.47)*1.3+.5,0.,1.);
  vec3 outer=mix(vec3(.28,.02,0.),vec3(1.,.55,.08),v)+vec3(1.,.8,.35)*cell*turb*.8;
  vec3 rad=mix(vec3(.95,.45,.05),vec3(1.,.93,.6),smoothstep(.25,.75,fbm(q*4.+w*3.+t*.4)));
  rad+=vec3(1.,.95,.8)*pow(n(q*90.+t*9.),9.)*1.5;
  vec3 c=mix(rad,outer,conv);
  vec3 hotc=mix(vec3(1.,.9,.65),vec3(1.),v)+vec3(.5,.7,1.)*pow(n(q*45.+t*14.),7.)*2.;
  gl_FragColor=vec4(mix(c,hotc,core),1.);`, { side: THREE.BackSide }));
interior.frustumCulled = false;
interior.visible = false;
scene.add(interior);
let built = false;
function sunLook() {
    if (!built) {
        built = true;
        buildSun();
    }
    const d = sun.position.length() / SUN_R;
    U.depth.value = d;
    interior.visible = d < 1;
    if (d < 1)
        interior.position.copy(cam.position);
    const close = d < 30, f = scope ? filter : (close ? 1 : 0);
    U.mode.value = f;
    if (f === 1) {
        U.dark.value.set(0x9c1e00);
        U.hot.value.set(0xffe2a0);
        U.glow.value = .5;
        U.detail.value = 1;
    }
    leapFrame(f === 1 || f === 2, d);
    U.lim.value = d > 1.01 ? 1 / Math.sqrt(1 - 1 / (d * d)) : 1;
    corona.visible = d > 1.01;
    core.style.background = 'none';
    core.style.paddingTop = '14vh';
}
// ---------- starlight: glare, light travel time, rocks and dust ----------
function glareTexture() {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const g = c.getContext('2d');
    g.translate(256, 256);
    g.globalCompositeOperation = 'lighter';
    const aura = g.createRadialGradient(0, 0, 0, 0, 0, 256);
    [[0, 'rgba(255,255,255,1)'], [.05, 'rgba(255,250,230,.95)'], [.12, 'rgba(255,210,130,.35)'], [.4, 'rgba(255,140,60,.07)'], [1, 'rgba(0,0,0,0)']].forEach((s) => aura.addColorStop(s[0], s[1]));
    g.fillStyle = aura;
    g.fillRect(-256, -256, 512, 512);
    function spike(a, len, w, alpha) { g.save(); g.rotate(a); const l = g.createLinearGradient(0, 0, len, 0); l.addColorStop(0, `rgba(255,245,220,${alpha})`); l.addColorStop(1, 'rgba(255,180,90,0)'); g.fillStyle = l; g.beginPath(); g.moveTo(0, -w); g.lineTo(len, 0); g.lineTo(0, w); g.fill(); g.restore(); }
    for (let i = 0; i < 4; i++) {
        spike(i * Math.PI / 2 + .12, 254, 3.5, .9);
        spike(i * Math.PI / 2 + .905, 150, 2, .5);
    }
    for (let i = 0; i < 90; i++)
        spike(Math.random() * 7, 40 + Math.random() * 110, 1, .22);
    return new THREE.CanvasTexture(c);
}
const glareTex = glareTexture(), glare = new THREE.Sprite(new THREE.SpriteMaterial({ map: glareTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
scene.add(glare);
const near = [];
for (let i = 0; i < 70; i++) {
    const v = new V3(Math.random() - .5, Math.random() - .5, Math.random() - .5).setLength(2.4e11);
    near.push(v.x, v.y, v.z);
}
const bg = new THREE.BufferGeometry();
bg.setAttribute('position', new THREE.Float32BufferAttribute(near, 3));
scene.add(new THREE.Points(bg, new THREE.PointsMaterial({ map: glareTex, size: 14, sizeAttenuation: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .55 })));
const BOX = 4000, rand = () => (Math.random() - .5) * BOX;
const shapes = Array.from({ length: 6 }, () => {
    const g = new THREE.IcosahedronGeometry(1, 2), p = g.attributes.position, k = [Math.random() * 9, Math.random() * 9, Math.random() * 9], s = [.6 + Math.random(), .5 + Math.random() * .6, .6 + Math.random() * .8];
    for (let i = 0; i < p.count; i++) {
        const v = new V3().fromBufferAttribute(p, i), r = 1 + .35 * Math.sin(v.x * 2.3 + k[0]) * Math.sin(v.y * 2.9 + k[1]) + .25 * Math.sin(v.z * 4.7 + k[2] + v.x * 3) + .1 * Math.sin(v.y * 11 + v.z * 9);
        p.setXYZ(i, v.x * r * s[0], v.y * r * s[1], v.z * r * s[2]);
    }
    g.computeVertexNormals();
    return g;
});
const rockMat = new THREE.MeshStandardMaterial({ color: 0x6d675f, roughness: 1, flatShading: true });
const rocks = Array.from({ length: 0 }, (_, i) => { const m = new THREE.Mesh(shapes[i % 6], rockMat); m.position.set(rand(), rand(), rand()); m.scale.setScalar(.8 + Math.pow(Math.random(), 4) * 35); m.turn = (Math.random() - .5) * .5; scene.add(m); return m; });
const motes = new Float32Array(6000).map(rand), dg = new THREE.BufferGeometry();
dg.setAttribute('position', new THREE.BufferAttribute(motes, 3));
const dust = new THREE.Points(dg, new THREE.PointsMaterial({ size: 1, sizeAttenuation: false, color: 0x8a8074, transparent: true, opacity: .6, depthWrite: false }));
dust.frustumCulled = false;
scene.add(dust);
const LIGHT = 299792458, wrap = v => v - BOX * Math.round(v / BOX);
let pending = null, beat = 0;
const mins = s => s < 60 ? s.toFixed(1) + ' s' : Math.floor(s / 60) + ' min ' + Math.floor(s % 60) + ' s';
function flareTest() { const t = sun.position.length() / LIGHT; pending = skyTime + t; say(`A flare just erupted on the Sun. Its light reaches you in ${mins(t)}.`); }
function spaceFrame(dt) {
    beat += dt;
    const d = sun.position.length(), toSun = sun.position.clone().divideScalar(d), power = Math.pow(AU / d, 2);
    if (pending !== null && skyTime >= pending) {
        pending = null;
        flareT = 11;
        U.spot.value.copy(aroundLimb()).addScaledVector(lampDir, -.45).normalize();
        say('The light of the flare has arrived.');
    }
    // sunlight: comes from the Sun and weakens with the square of distance (exposure is limited)
    lamp.position.copy(toSun).multiplyScalar(300);
    lamp.intensity = 1.6 * Math.min(3, power);
    // the star's aura and spikes, hidden when the Moon is in front
    const b = pos.dot(toSun), hidden = b < 0 && pos.lengthSq() - b * b < R * R, apparent = 2 * Math.asin(Math.min(1, SUN_R / d)) * 57.3;
    const fade = Math.max(0, Math.min(1, (12 - apparent) / 10)), pulse = 1 + .07 * Math.sin(beat * 2.1) + .04 * Math.sin(beat * 5.3) + U.flare.value * .15;
    glare.visible = !scope && !hidden && fade > 0;
    glare.position.copy(cam.position).addScaledVector(toSun, 1e5);
    glare.scale.setScalar(2e5 * Math.tan(cam.fov / 114.59) * (eye ? .45 : .55) * pulse);
    glare.material.opacity = fade * (.9 + .1 * Math.sin(beat * 3.7));
    // rocks and dust drift past the ship once it is well above the Moon
    dust.visible = false;
    rockFrame(dt);
    tagEl.textContent += ` · seen as it was ${mins(d / LIGHT)} ago · ${Math.round(1361 * power).toLocaleString('en')} W/m² · surface 5,772 K`;
    tagEl.style.whiteSpace = 'normal';
    tagEl.style.width = 'min(320px,70vw)';
}
// ---------- the real Earth: size, position, spin, tilt and maps ----------
const RE = 6378137, MUE = 3.986004418e14, DEG = Math.PI / 180, T0 = Date.now(), J2000 = Date.UTC(2000, 0, 1, 12), Y = new V3(0, 1, 0);
const earthPos = new V3(), earthAxes = new THREE.Matrix4();
let moonLon = 0;
// low-precision lunar and solar ephemeris, in the Moon's own frame (+z faces the mean Earth)
function sunAt() {
    const t = T0 + skyTime * 1000, n = (t - J2000) / 864e5, L = 218.316 + 13.176396 * n, M = (134.963 + 13.064993 * n) * DEG, F = (93.272 + 13.22935 * n) * DEG, g = (357.529 + .98560028 * n) * DEG;
    moonLon = L;
    const lon = 6.289 * Math.sin(M) * DEG, lat = -5.128 * Math.sin(F) * DEG, dist = (385001 - 20905 * Math.cos(M)) * 1000;
    const before = earthPos.clone();
    earthPos.set(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)).multiplyScalar(dist);
    if (before.lengthSq() && pos.distanceTo(before) < 5e7)
        pos.add(earthPos.clone().sub(before));
    const sa = (280.459 + .98564736 * n + 1.915 * Math.sin(g) - L - 180) * DEG;
    lampDir.set(Math.sin(sa), 0, Math.cos(sa));
    // Earth's spin (sidereal time) and 23.44 degree tilt
    const G = (280.46061837 + 360.98564736629 * n) * DEG, c = Math.cos(G), si = Math.sin(G), ce = Math.cos(23.439 * DEG), se = Math.sin(23.439 * DEG);
    const img = (x, y, z) => { const X = x * c - y * si, Yq = x * si + y * c; return new V3(Yq * ce + z * se, -Yq * se + z * ce, X).applyAxisAngle(Y, -(L + 180) * DEG); };
    earthAxes.makeBasis(img(1, 0, 0), img(0, 0, 1), img(0, -1, 0));
}
const loadMap = u => { const t = new THREE.TextureLoader().load(u); t.anisotropy = 8; return t; };
const EU = { sunDir: { value: new V3() }, time: U.time, topo: { value: 0 }, clouds: { value: 1 } };
for (const k in EARTH_MAPS)
    EU[k] = { value: loadMap(EARTH_MAPS[k]) };
const earthBall = new THREE.Object3D(), prevSpin = new THREE.Quaternion();
let spinReady = false;
// ---------- streamed Earth: map tiles and real terrain that sharpen as you get closer ----------
const IMG_URL = (z, x, y) => `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}?blankTile=false`;
const DEM_URL = (z, x, y) => `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`;
const G = 32, ZMIN = 2, ZMAX = 19, MLAT = 85.05112878;
const camE = { value: new V3() }, camAlt = { value: 1e9 };
const shipInv = { value: new THREE.Matrix3() }, shipSun = { value: new V3() }, shipOn = { value: 0 };
const sunTint = { value: new V3(1, 1, 1) }, airK = { value: 1 };
const ATMO = `
uniform vec3 sunDir,camE;
const float RG=6378137.,RT=6478137.;
float dens(vec3 p){return exp(-max(length(p)-RG,0.)/8500.);}
`;
const TVS = `#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec2 ll;attribute float elev;attribute vec3 dp;
uniform vec4 uvT;uniform vec3 off;
varying vec3 S;
varying vec2 st,tuv;varying vec3 N,Ng,W,P;varying float el;
uniform vec3 camE;
void main(){
  st=ll;el=elev;tuv=vec2(uvT.x+uv.x*uvT.z,1.-(uvT.y+uv.y*uvT.z));
  N=normalize(mat3(modelMatrix)*normal);P=off+dp;
  vec4 w=modelMatrix*vec4(position,1.);S=w.xyz;W=w.xyz-cameraPosition;Ng=normalize(W+camE);
  gl_Position=projectionMatrix*viewMatrix*w;
  #include <logdepthbuf_vertex>
}`;
const TFS = `#include <logdepthbuf_pars_fragment>
uniform sampler2D map,night,cloud,water;uniform float time,topo,useBase,grain,camAlt,clouds;
varying vec2 st,tuv;varying vec3 N,Ng,W,P,S;varying float el;
uniform mat3 shipInv;uniform vec3 shipSun;uniform float shipOn;uniform vec3 sunTint;uniform float airK;
float wing(vec2 q,float soft){float a=abs(q.x);
  float te=a<4.?mix(10.5,7.9,a/4.):a<8.?mix(7.9,10.5,(a-4.)/4.):a<15.?mix(10.5,5.95,(a-8.)/7.):a<24.?mix(5.95,11.8,(a-15.)/9.):mix(11.8,7.,(a-24.)/2.2);
  float le=-10.5+a*.65;return smoothstep(-soft,soft,q.y-le)*smoothstep(-soft,soft,te-q.y)*smoothstep(-soft,soft,26.2-a);}
${ATMO}
float hs(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float ns(vec3 p,float per){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  #define K(a,b,c) hs(mod(i+vec3(a,b,c),per))
  return mix(mix(mix(K(0,0,0),K(1,0,0),f.x),mix(K(0,1,0),K(1,1,0),f.x),f.y),mix(mix(K(0,0,1),K(1,0,1),f.x),mix(K(0,1,1),K(1,1,1),f.x),f.y),f.z);}
void main(){
  #include <logdepthbuf_fragment>
  vec3 V=-normalize(W);float dist=length(W);
  vec3 base=texture2D(map,useBase>.5?st:tuv).rgb;
  float sea=texture2D(water,st).r;
  // generated grain, only where no sharp picture is available
  if(grain>0.){
    float g=(ns(P/512.,8.)-.5)*.22*(1.-smoothstep(3e4,9e4,dist))
      +(ns(P/64.,64.)-.5)*.18*(1.-smoothstep(4e3,12e3,dist))
      +(ns(P/8.,512.)-.5)*.14*(1.-smoothstep(500.,1500.,dist));
    base*=1.+grain*g*(1.-sea*.8);
  }
  // close up: soil and leaf texture so the ground reads as a solid surface
  float nearW=(1.-smoothstep(150.,900.,dist))*(1.-sea);
  if(nearW>0.){
    float a1=ns(P/8.,512.),a2=ns(P/2.,2048.),a3=ns(P*2.,8192.);
    base*=1.+nearW*((a1-.5)*.3+(a2-.5)*.35+(a3-.5)*.3*(1.-smoothstep(40.,160.,dist))+(a2-ns(P/2.+vec3(.3),2048.))*.45);
  }
  if(topo>.5){
    vec3 land=mix(vec3(.12,.42,.18),vec3(.8,.72,.3),smoothstep(0.,1000.,el));
    land=mix(land,vec3(.55,.3,.14),smoothstep(1000.,3500.,el));land=mix(land,vec3(1.),smoothstep(4000.,6500.,el));
    base=el<=0.?mix(vec3(.05,.22,.46),vec3(.01,.06,.2),smoothstep(0.,6000.,-el)):land;
  }
  float flatL=dot(Ng,sunDir),lit=smoothstep(-.08,.2,flatL);
  float relief=clamp(dot(N,sunDir)-flatL,-.6,.4);
  vec3 c=base*(max(flatL,0.)*.35+.75*lit+relief*.8+.02);
  c+=vec3(1.,.9,.7)*pow(max(dot(reflect(-sunDir,Ng),V),0.),80.)*sea*.5*lit*smoothstep(2e3,4e4,camAlt);
  float cl=topo>.5?0.:texture2D(cloud,st+vec2(time*.000002,0.)).a*clouds;
  c=mix(c,vec3(max(flatL,0.)*1.05+.02),cl*.85);
  c*=sunTint;
  c+=texture2D(night,st).rgb*(1.-lit)*(1.-cl*.8)*1.1;
  if(shipOn>.5&&length(S)<3000.){
    vec3 l=shipInv*S;
    if(shipSun.y>.05){float k=-l.y/shipSun.y;if(k>0.)c*=1.-.55*lit*wing((l+shipSun*k).xz,.25+k*.012);}
    c*=1.-.5*wing(l.xz,2.5)*exp(-max(abs(l.y)-3.,0.)/5.);
  }
  // air between the eye and the ground
  float tau=0.;for(int i=0;i<6;i++){float t=(float(i)+.5)/6.;tau+=dens(camE-V*dist*t);}
  tau*=min(dist,4e5)/6./110000.;
  float haze=(1.-exp(-tau))*airK;
  c=mix(c,mix(vec3(.3,.52,.9),vec3(.7,.8,.95),haze)*smoothstep(-.15,.25,flatL),haze);
  gl_FragColor=vec4(c,1.);
}`;
const SKYVS = `#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 W;void main(){vec4 w=modelMatrix*vec4(position,1.);W=w.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*w;
#include <logdepthbuf_vertex>
}`;
const SKYFS = `#include <logdepthbuf_pars_fragment>
varying vec3 W;${ATMO}
const vec3 BR=vec3(5.8e-6,13.5e-6,33.1e-6),BO=vec3(.65e-6,1.88e-6,.085e-6);
void main(){
  #include <logdepthbuf_fragment>
  vec3 d=normalize(W);float b=dot(camE,d),r=length(camE);
  float disc=b*b-(r-RT)*(r+RT);if(disc<0.)discard;
  float t0=max(0.,-b-sqrt(disc)),t1=-b+sqrt(disc);if(t1<=t0)discard;
  float nu=dot(d,sunDir),g=.76;
  float pr=.0597*(1.+nu*nu),pm=.0796*(1.-g*g)/pow(1.+g*g-2.*g*nu,1.5);
  vec3 sum=vec3(0.),tv=vec3(0.);float prev=0.;
  for(int i=1;i<=24;i++){
    float f=float(i)/24.,cur=(t1-t0)*f*f,ds=cur-prev;
    vec3 p=camE+d*(t0+(cur+prev)*.5);prev=cur;
    float h=max(length(p)-RG,0.),hr=exp(-h/8500.),hm=exp(-h/1200.);
    vec3 ext=(BR*hr+vec3(4.4e-6*hm))*ds;tv+=ext*.5;
    // sunlight that survives the trip down to this point
    float mu=dot(normalize(p),sunDir),dip=-sqrt(max(0.,1.-pow(RG/(RG+h),2.)));
    float z=degrees(acos(clamp(mu,-1.,1.))),am=1./(max(mu,0.)+.15*pow(max(93.885-z,1.),-1.253));
    vec3 ts=(BR*8500.*hr+BO*15000.+vec3(4.4e-6*1200.*hm))*am;
    sum+=exp(-tv-ts)*(BR*hr*pr+vec3(4e-6*hm*pm))*ds*smoothstep(dip-.08,dip+.02,mu);
    tv+=ext*.5;
  }
  vec3 col=1.-exp(-sum*32.);
  float a=clamp(dot(col,vec3(.25,.55,.2))*2.2,0.,1.);
  gl_FragColor=vec4(col,a);
}`;
const earth = new THREE.Group();
scene.add(earth);
const halo = new THREE.Mesh(new THREE.SphereGeometry(RE + 2e5, 128, 96), new THREE.ShaderMaterial({ uniforms: { sunDir: EU.sunDir, camE }, vertexShader: SKYVS, fragmentShader: SKYFS, transparent: true, depthWrite: false, side: THREE.BackSide, premultipliedAlpha: true }));
halo.frustumCulled = false;
earth.add(halo);
// the small built-in height map, used until (or unless) detailed terrain arrives
let baseH = null;
{
    const im = new Image();
    im.onload = () => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); baseH = { w: im.width, h: im.height, d: x.getImageData(0, 0, im.width, im.height).data }; demStamp++; };
    im.src = EARTH_MAPS.height;
}
function baseElev(lat, lon) {
    if (!baseH)
        return 0;
    const { w, h, d } = baseH, x = Math.max(0, Math.min(w - 1.001, (lon + 180) / 360 * w - .5)), y = Math.max(0, Math.min(h - 1.001, (90 - lat) / 180 * h - .5)), i = x | 0, j = y | 0, a = x - i, b = y - j, k = (j * w + i) * 4;
    return ((d[k] * (1 - a) + d[k + 4] * a) * (1 - b) + (d[k + w * 4] * (1 - a) + d[k + w * 4 + 4] * a) * b) / 255 * 8848;
}
// ----- downloads -----
const net = { busy: 0, ok: 0, fail: 0, queue: new Map() };
function want(key, prio, start) { const q = net.queue.get(key); if (!q || prio < q.prio)
    net.queue.set(key, { prio, start }); }
function pump() {
    const list = [...net.queue.values()].sort((a, b) => a.prio - b.prio);
    net.queue.clear();
    for (const q of list) {
        if (net.busy >= 12)
            break;
        q.start();
    }
}
function getImage(url, done, bad) {
    net.busy++;
    const im = new Image();
    im.crossOrigin = 'anonymous';
    let over = false;
    const end = ok => { if (over)
        return; over = true; clearTimeout(t); net.busy--; ok ? (net.ok++, done(im)) : (net.fail++, bad()); };
    const t = setTimeout(() => end(false), 15000);
    im.onload = () => end(true);
    im.onerror = () => end(false);
    im.src = url;
}
const imgCache = new Map(), demCache = new Map();
let demStamp = 0;
function imagery(z, x, y, prio) {
    const key = z + '/' + x + '/' + y;
    let e = imgCache.get(key);
    if (!e)
        imgCache.set(key, e = { tex: null, state: 0, used: frameE, retry: 0 });
    e.used = frameE;
    if (e.state === 0 && performance.now() > e.retry)
        want('i' + key, prio, () => {
            e.state = 1;
            getImage(IMG_URL(z, x, y), im => {
                const t = new THREE.Texture(im);
                t.anisotropy = renderer.capabilities.getMaxAnisotropy();
                t.needsUpdate = true;
                e.tex = t;
                e.state = 2;
            }, () => { e.state = (e.tries = (e.tries || 0) + 1) > 1 ? 3 : 0; e.retry = performance.now() + 4000; });
        });
    return e;
}
function dem(z, x, y, prio) {
    const key = z + '/' + x + '/' + y;
    let e = demCache.get(key);
    if (!e)
        demCache.set(key, e = { data: null, state: 0, used: frameE, retry: 0 });
    e.used = frameE;
    if (e.state === 0 && performance.now() > e.retry)
        want('d' + key, prio - .5, () => {
            e.state = 1;
            getImage(DEM_URL(z, x, y), im => {
                try {
                    const c = document.createElement('canvas');
                    c.width = c.height = 256;
                    const g = c.getContext('2d');
                    g.drawImage(im, 0, 0);
                    const p = g.getImageData(0, 0, 256, 256).data, out = new Float32Array(65536);
                    for (let i = 0; i < 65536; i++)
                        out[i] = p[i * 4] * 256 + p[i * 4 + 1] + p[i * 4 + 2] / 256 - 32768;
                    e.data = out;
                    e.state = 2;
                    demStamp++;
                }
                catch (err) {
                    e.state = 3;
                }
            }, () => { e.state = (e.tries = (e.tries || 0) + 1) > 1 ? 3 : 0; e.retry = performance.now() + 4000; });
        });
    return e;
}
function sampleDem(d, fx, fy) {
    const x = Math.max(0, Math.min(254.999, fx * 256 - .5)), y = Math.max(0, Math.min(254.999, fy * 256 - .5)), i = x | 0, j = y | 0, a = x - i, b = y - j, k = j * 256 + i;
    return (d[k] * (1 - a) + d[k + 1] * a) * (1 - b) + (d[k + 256] * (1 - a) + d[k + 257] * a) * b;
}
const mercY = lat => { const s = Math.sin(Math.max(-MLAT, Math.min(MLAT, lat)) * DEG); return .5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI); };
const latOf = my => Math.atan(Math.sinh(Math.PI * (1 - 2 * my))) / DEG;
// best known height of the real surface at a place (sea floor counts as sea level)
function groundElev(lat, lon) {
    if (Math.abs(lat) < MLAT) {
        const mx = ((lon + 180) / 360 % 1 + 1) % 1, my = mercY(lat);
        const drawn = drawnElev(mx, my);
        if (drawn !== null)
            return drawn;
        for (let z = 13; z >= 0; z--) {
            const n = 2 ** z, X = Math.min(n - 1, (mx * n) | 0), Y_ = Math.min(n - 1, (my * n) | 0), e = demCache.get(z + '/' + X + '/' + Y_);
            if (e && e.data) {
                e.used = frameE;
                return Math.max(0, sampleDem(e.data, mx * n - X, my * n - Y_));
            }
        }
    }
    return baseElev(lat, lon);
}
// height of the triangle actually on screen at this spot
const holds = (t, mx, my) => { const n = 2 ** t.z; return Math.floor(mx * n) === t.x && Math.floor(my * n) === t.y; };
function drawnElev(mx, my) {
    let t = tiles.find(t => holds(t, mx, my));
    while (t && !(t.mesh && t.mesh.visible))
        t = t.kids && t.kids.find(k => holds(k, mx, my));
    if (!t)
        return null;
    const n = 2 ** t.z, fx = (mx * n - t.x) * G, fy = (my * n - t.y) * G, i = Math.min(G - 1, fx | 0), j = Math.min(G - 1, fy | 0), a = fx - i, b = fy - j, M = G + 3, e = t.mesh.geometry.attributes.elev.array, h = (x, y) => Math.max(0, e[(y + 1) * M + x + 1]);
    return a + b <= 1 ? h(i, j) + a * (h(i + 1, j) - h(i, j)) + b * (h(i, j + 1) - h(i, j)) : h(i + 1, j + 1) + (1 - a) * (h(i, j + 1) - h(i + 1, j + 1)) + (1 - b) * (h(i + 1, j) - h(i + 1, j + 1));
}
// ----- geometry -----
const bodyDir = (lat, lon) => { const a = lat * DEG, o = lon * DEG, c = Math.cos(a); return new V3(c * Math.cos(o), Math.sin(a), -c * Math.sin(o)); };
function toLatLon(v) { const r = v.length(); return { lat: Math.asin(Math.max(-1, Math.min(1, v.y / r))) / DEG, lon: Math.atan2(-v.z, v.x) / DEG, r }; }
function tileMaterial(off) {
    return new THREE.ShaderMaterial({ vertexShader: TVS, fragmentShader: TFS, uniforms: { sunDir: EU.sunDir, camE, camAlt, shipInv, shipSun, shipOn, sunTint, airK, time: EU.time, topo: EU.topo, clouds: EU.clouds, night: EU.night, cloud: EU.cloud, water: EU.water,
            map: { value: EU.day.value }, useBase: { value: 1 }, grain: { value: 1 }, uvT: { value: new THREE.Vector4(0, 0, 1, 0) }, off: { value: off } } });
}
const mod4k = v => ((v % 4096) + 4096) % 4096;
// rows: list of latitudes from north to south; uv.y counts downwards
function patchGeometry(C, lats, lon0, lon1, elevAt, skirt) {
    const W = lats.length, H = W, M = W + 2, pos = new Float32Array(M * M * 3), uv = new Float32Array(M * M * 2), ll = new Float32Array(M * M * 2), el = new Float32Array(M * M), dp = new Float32Array(M * M * 3), idx = [];
    const cl = v => Math.max(0, Math.min(W - 1, v - 1));
    for (let j = 0; j < M; j++)
        for (let i = 0; i < M; i++) {
            const ci = cl(i), cj = cl(j), lat = lats[cj], u = ci / (W - 1), v = cj / (H - 1), lon = lon0 + (lon1 - lon0) * u, h = elevAt(u, v, lat, lon), k = j * M + i;
            const p = bodyDir(lat, lon).multiplyScalar(RE + Math.max(0, h)).sub(C);
            pos[k * 3] = p.x;
            pos[k * 3 + 1] = p.y;
            pos[k * 3 + 2] = p.z;
            dp[k * 3] = p.x;
            dp[k * 3 + 1] = p.y;
            dp[k * 3 + 2] = p.z;
            uv[k * 2] = u;
            uv[k * 2 + 1] = v;
            ll[k * 2] = (lon + 180) / 360;
            ll[k * 2 + 1] = (lat + 90) / 180;
            el[k] = h;
            if (i < M - 1 && j < M - 1)
                idx.push(k, k + M, k + 1, k + 1, k + M, k + M + 1);
        }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setAttribute('ll', new THREE.BufferAttribute(ll, 2));
    g.setAttribute('elev', new THREE.BufferAttribute(el, 1));
    g.setAttribute('dp', new THREE.BufferAttribute(dp, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    // lower the outer ring into a skirt only after the normals are done, so seams stay unshaded
    const nor = g.attributes.normal.array;
    for (let j = 0; j < M; j++)
        for (let i = 0; i < M; i++)
            if (i === 0 || j === 0 || i === M - 1 || j === M - 1) {
                const a = (j * M + i) * 3, b = (Math.max(1, Math.min(M - 2, j)) * M + Math.max(1, Math.min(M - 2, i))) * 3;
                nor[a] = nor[b];
                nor[a + 1] = nor[b + 1];
                nor[a + 2] = nor[b + 2];
                const out = new V3(pos[a], pos[a + 1], pos[a + 2]).add(C).normalize();
                pos[a] -= out.x * skirt;
                pos[a + 1] -= out.y * skirt;
                pos[a + 2] -= out.z * skirt;
            }
    g.computeBoundingSphere();
    return g;
}
function tile(z, x, y) {
    const n = 2 ** z, lon0 = x / n * 360 - 180, lon1 = (x + 1) / n * 360 - 180, latN = latOf(y / n), latS = latOf((y + 1) / n), latC = latOf((y + .5) / n);
    const d = bodyDir(latC, (lon0 + lon1) / 2), C = d.clone().multiplyScalar(RE);
    let ang = 0;
    for (const [a, o] of [[latN, lon0], [latN, lon1], [latS, lon0], [latS, lon1]])
        ang = Math.max(ang, d.angleTo(bodyDir(a, o)));
    const size = 2 * Math.PI * RE / n * Math.cos(Math.min(Math.abs(latN), Math.abs(latS)) * DEG);
    return { z, x, y, lon0, lon1, latC, lonC: (lon0 + lon1) / 2, d, C, ang, size: Math.max(size, (latN - latS) * DEG * RE), mesh: null, kids: null, used: 0, demZ: -2, seen: -1, elev: 0 };
}
function demFor(t, prio) {
    const top = Math.max(0, Math.min(13, t.z - 2));
    dem(top, t.x >> (t.z - top), t.y >> (t.z - top), prio);
    for (let z = top; z >= 0; z--) {
        const s = t.z - z, e = demCache.get(z + '/' + (t.x >> s) + '/' + (t.y >> s));
        if (e && e.data) {
            e.used = frameE;
            return { z, e, s };
        }
    }
    return { z: -1 };
}
function buildTile(t, src) {
    const lats = [];
    for (let j = 0; j <= G; j++)
        lats.push(latOf((t.y + j / G) / 2 ** t.z));
    let elevAt = (u, v, lat, lon) => baseElev(lat, lon);
    if (src.e) {
        const m = 2 ** src.s, ox = t.x - (t.x >> src.s) * m, oy = t.y - (t.y >> src.s) * m;
        elevAt = (u, v) => sampleDem(src.e.data, (ox + u) / m, (oy + v) / m);
    }
    const g = patchGeometry(t.C, lats, t.lon0, t.lon1, elevAt, t.size * .04 + 30);
    if (t.mesh) {
        t.mesh.geometry.dispose();
        t.mesh.geometry = g;
    }
    else {
        t.mesh = new THREE.Mesh(g, tileMaterial(new V3(mod4k(t.C.x), mod4k(t.C.y), mod4k(t.C.z))));
        t.mesh.position.copy(t.C);
        t.mesh.visible = false;
        earth.add(t.mesh);
    }
    t.demZ = src.z;
    t.stamp = demStamp;
    t.elev = Math.max(0, elevAt(.5, .5, t.latC, t.lonC));
}
// show the sharpest picture that has arrived for this tile or one of its parents
function paint(t) {
    const u = t.mesh.material.uniforms;
    for (let s = 0; s <= t.z; s++) {
        const e = imgCache.get((t.z - s) + '/' + (t.x >> s) + '/' + (t.y >> s));
        if (e && e.tex) {
            e.used = frameE;
            const m = 2 ** s;
            u.map.value = e.tex;
            u.useBase.value = 0;
            u.uvT.value.set((t.x - (t.x >> s) * m) / m, (t.y - (t.y >> s) * m) / m, 1 / m, 0);
            u.grain.value = Math.min(1, Math.max(0, (s - 1) * .4));
            return;
        }
    }
    u.map.value = EU.day.value;
    u.useBase.value = 1;
    u.grain.value = t.z > 6 ? 1 : 0;
}
const tiles = [];
for (let x = 0; x < 4; x++)
    for (let y = 0; y < 4; y++)
        tiles.push(tile(ZMIN, x, y));
const caps = [1, -1].map(s => {
    const C = new V3(0, s * RE, 0), lats = [];
    for (let j = 0; j <= G; j++) {
        const f = j / G;
        lats.push(s > 0 ? 90 - (90 - MLAT) * f : -MLAT - (90 - MLAT) * f);
    }
    const parts = [];
    for (let q = 0; q < 4; q++) {
        const m = new THREE.Mesh(patchGeometry(C, lats, -180 + q * 90, -90 + q * 90, () => 0, 200), tileMaterial(new V3()));
        m.position.copy(C);
        m.material.uniforms.grain.value = 0;
        earth.add(m);
        parts.push(m);
    }
    return parts;
});
let frameE = 0, builds = 0, shownE = [];
const frustum = new THREE.Frustum(), sphere = new THREE.Sphere();
function visitTile(t, v) {
    t.used = frameE;
    const angle = v.dir.angleTo(t.d);
    if (angle - t.ang > v.horizon)
        return;
    const near = Math.max(v.alt - t.elev, v.cam.distanceTo(sphere.center.copy(t.d).multiplyScalar(RE + t.elev)) - t.size * .6, 1);
    sphere.center.copy(t.C).applyMatrix4(earth.matrixWorld);
    sphere.radius = t.size * .85 + 9000;
    const inView = frustum.intersectsSphere(sphere), prio = t.z * 2 + Math.min(1.9, near / t.size) + (inView ? 0 : 30);
    const under = v.ship && holds(t, v.ship[0], v.ship[1]); // always sharpen the ground beneath the ship
    if (t.z < ZMAX && (inView && near < t.size * v.detail || under && t.z < 18)) {
        // no point splitting further once the server has no sharper picture here
        const own = imgCache.get(t.z + '/' + t.x + '/' + t.y);
        if (!(t.z >= 13 && own && own.state === 3)) {
            if (!t.kids)
                t.kids = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => tile(t.z + 1, t.x * 2 + i, t.y * 2 + j));
            let ready = true;
            for (const k of t.kids) {
                k.used = frameE;
                if (!k.mesh) {
                    if (builds > 0) {
                        builds--;
                        buildTile(k, demFor(k, prio));
                    }
                    else
                        ready = false;
                }
            }
            if (ready) {
                for (const k of t.kids)
                    visitTile(k, v);
                return;
            }
        }
    }
    if (t.stamp !== demStamp || t.demZ < Math.min(13, Math.max(0, t.z - 2))) {
        const src = demFor(t, prio);
        if (src.z > t.demZ && builds > 0) {
            builds--;
            buildTile(t, src);
        }
        else if (src.z === t.demZ)
            t.stamp = demStamp;
    }
    imagery(t.z, t.x, t.y, prio);
    if (t.z > 6)
        imagery(t.z - 4, t.x >> 4, t.y >> 4, prio - 12); // a rough preview arrives first
    paint(t);
    t.mesh.visible = true;
    shownE.push(t.mesh);
}
function pruneTile(t) {
    if (!t.kids)
        return;
    t.kids.forEach(pruneTile);
    if (t.kids.every(k => frameE - k.used > 300 && !k.kids)) {
        t.kids.forEach(k => { if (k.mesh) {
            earth.remove(k.mesh);
            k.mesh.geometry.dispose();
            k.mesh.material.dispose();
        } });
        t.kids = null;
    }
}
function trim(cache, max) {
    if (cache.size <= max)
        return;
    const old = [...cache].filter(([, e]) => frameE - e.used > 120 && e.state !== 1).sort((a, b) => a[1].used - b[1].used);
    for (const [k, e] of old) {
        if (cache.size <= max)
            break;
        if (e.tex)
            e.tex.dispose();
        cache.delete(k);
    }
}
const credit = document.createElement('div');
credit.style.cssText = 'position:fixed;left:50%;top:4px;transform:translateX(-50%);font-size:11px;color:#cfd6dd;text-shadow:0 0 3px #000;pointer-events:none;white-space:nowrap;display:none';
document.body.appendChild(credit);
function updateTiles(rel) {
    frameE++;
    builds = frameE < 3 ? 16 : 6;
    shownE.forEach(m => m.visible = false);
    shownE = [];
    const cb = rel.clone().applyQuaternion(earthBall.quaternion.clone().invert()), g = toLatLon(cb), ground = groundElev(g.lat, g.lon), alt = Math.max(1, g.r - RE - ground);
    camAlt.value = alt;
    camE.value.copy(cam.position).add(rel);
    EU.clouds.value = Math.max(0, Math.min(1, (alt - 6e4) / 7e5));
    earth.updateMatrixWorld();
    cam.updateMatrixWorld();
    cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
    frustum.setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    const v = { cam: cb, dir: cb.clone().normalize(), alt, horizon: Math.acos(Math.min(1, RE / Math.max(RE, g.r))) + Math.acos(RE / (RE + 9000)),
        detail: 1.7 * Math.max(.8, Math.min(1.5, innerHeight * renderer.getPixelRatio() / 900)) };
    if (!gv.on && !level) {
        const sg = toLatLon(pos.clone().sub(earthPos).applyQuaternion(earthBall.quaternion.clone().invert()));
        if (sg.r < RE + 12000 && Math.abs(sg.lat) < MLAT)
            v.ship = [(sg.lon + 180) / 360, mercY(sg.lat)];
    }
    const far = g.r > RE * 30;
    if (far)
        v.detail = 0;
    tiles.forEach(t => { if (!t.mesh)
        buildTile(t, demFor(t, 0)); visitTile(t, v); });
    if (alt < 2e5 && Math.abs(g.lat) < MLAT) {
        const mx = (g.lon + 180) / 360, my = mercY(g.lat), z = alt < 3e4 ? 13 : 10;
        dem(z, Math.min(2 ** z - 1, (mx * 2 ** z) | 0), Math.min(2 ** z - 1, (my * 2 ** z) | 0), -20);
    }
    if (!far)
        pump();
    else
        net.queue.clear();
    if (frameE % 120 === 0) {
        tiles.forEach(pruneTile);
        trim(imgCache, 500);
        trim(demCache, 160);
    }
    const near = g.r < RE * 3;
    credit.style.display = near ? 'block' : 'none';
    if (near)
        credit.textContent = net.fail > 3 && !net.ok ? 'Live map tiles unavailable (offline or blocked): showing the built-in low-detail map'
            : `Imagery: Esri, Maxar, Earthstar Geographics · Terrain: AWS Terrain Tiles${net.busy ? ' · loading…' : ''}`;
}
// ---------- Earth view: explore the planet as in a globe viewer ----------
const PLACES = [['Lagos', 6.4541, 3.3947, 2500], ['Abuja, Aso Rock', 9.0836, 7.5331, 2500], ['Pyramids of Giza', 29.9773, 31.1325, 1200], ['Grand Canyon', 36.0997, -112.1125, 9000], ['Mount Everest', 27.9881, 86.925, 14000], ['Paris', 48.8584, 2.2945, 1200], ['New York', 40.7484, -73.9857, 2000], ['Dubai', 25.1124, 55.139, 5000], ['Rio de Janeiro', -22.9519, -43.2105, 4000], ['Mount Fuji', 35.3606, 138.7274, 15000]];
const gv = { on: false, lat: 6.4541, lon: 3.3947, range: 2e7, tr: null, heading: 0, tilt: 0, realSun: false, saved: null, pts: new Map() };
const gvUI = ExplorePanel(PLACES);
document.body.appendChild(gvUI);
const HIDE = ['tele', 'map', 'help', 'drive', 'touch', 'msg'];
function gvEnter() {
    if (gv.on)
        return;
    setLevel(0);
    scope = false;
    const rel = pos.clone().sub(earthPos), near = rel.length() < RE + 3e6, b = toLatLon(rel.applyQuaternion(earthBall.quaternion.clone().invert()));
    gv.saved = { pos: pos.clone(), vel: vel.clone(), quat: quat.clone(), camQ: camQ.clone(), landed, engine, throttle, near, epos: earthPos.clone() };
    if (near) {
        gv.lat = b.lat;
        gv.lon = b.lon;
        gv.range = Math.max(2000, b.r - RE);
        gv.tr = null;
    }
    else {
        gv.lat = 6.45;
        gv.lon = 3.39;
        gv.range = 2.5e7;
        gv.tr = 1.4e7;
    }
    gv.heading = gv.tilt = 0;
    gv.on = true;
    for (const k in keys)
        keys[k] = false;
    for (const id of HIDE)
        $(id).style.display = 'none';
    gvUI.style.display = 'block';
}
function gvExit() {
    if (!gv.on)
        return;
    gv.on = false;
    const s = gv.saved;
    pos.copy(s.pos);
    if (s.near)
        pos.add(earthPos).sub(s.epos);
    vel.copy(s.vel);
    quat.copy(s.quat);
    camQ.copy(s.camQ);
    landed = s.landed;
    engine = s.engine;
    throttle = s.throttle;
    omega.set(0, 0, 0);
    for (const id of HIDE)
        $(id).style.display = '';
    gvUI.style.display = 'none';
    cam.up.set(0, 1, 0);
}
function gvFly(i) { const p = PLACES[i]; gv.lat = p[1]; gv.lon = p[2]; gv.range = Math.min(gv.range, 6e4) < p[3] * 4 ? p[3] * 6 : 6e4; gv.tr = p[3]; gv.tilt = 55; gv.heading = 0; }
const clampRange = r => Math.max(150, Math.min(4e7, r));
function gvZoom(f) { gv.tr = null; gv.range = clampRange(gv.range * f); }
function gvMove(dx, dy) {
    const k = gv.range * 2 * Math.tan(cam.fov * DEG / 2) / innerHeight / RE / DEG, h = gv.heading * DEG, s = Math.min(k, .25);
    const e = -dx * Math.cos(h) + dy * Math.sin(h), n = dx * Math.sin(h) + dy * Math.cos(h);
    gv.lat = Math.max(-85, Math.min(85, gv.lat + n * s));
    gv.lon = ((gv.lon + e * s / Math.max(.15, Math.cos(gv.lat * DEG)) + 540) % 360) - 180;
    gv.tr = null;
}
function gvTurn(dx, dy) { gv.heading = (gv.heading + dx * .3 + 360) % 360; gv.tilt = Math.max(0, Math.min(82, gv.tilt - dy * .3)); }
gvUI.querySelector('#gvPlace').onchange = e => { if (e.target.value !== '')
    gvFly(+e.target.value); e.target.value = ''; e.target.blur(); };
for (const b of gvUI.querySelectorAll('button')) {
    b.style.minWidth = '44px';
    b.onclick = () => {
        b.blur();
        const a = b.dataset.a;
        if (a === 'in')
            gvZoom(.6);
        if (a === 'out')
            gvZoom(1 / .6);
        if (a === 'tilt')
            gv.tilt = gv.tilt >= 75 ? 0 : gv.tilt + 25;
        if (a === 'turn')
            gv.heading = (gv.heading + 45) % 360;
        if (a === 'north')
            gv.heading = gv.tilt = 0;
        if (a === 'sun') {
            gv.realSun = !gv.realSun;
            b.textContent = gv.realSun ? 'Always daylight' : 'Real sunlight';
        }
        if (a === 'map')
            EU.topo.value = 1 - EU.topo.value;
        if (a === 'exit')
            gvExit();
    };
}
function gvCamera(dt) {
    if (gv.tr) {
        const k = 1 - Math.exp(-dt * 1.4);
        gv.range *= Math.pow(gv.tr / gv.range, k);
        if (Math.abs(gv.range / gv.tr - 1) < .01)
            gv.tr = null;
    }
    const mv = dt * 500;
    gvMove((held('a', 'arrowleft') - held('d', 'arrowright')) * mv, (held('w', 'arrowup') - held('s', 'arrowdown')) * mv);
    gvTurn((held('e') - held('q')) * dt * 200, 0);
    const q = new THREE.Quaternion().setFromRotationMatrix(earthAxes);
    const up = bodyDir(gv.lat, gv.lon), east = new V3(-Math.sin(gv.lon * DEG), 0, -Math.cos(gv.lon * DEG)), north = new V3().crossVectors(up, east);
    const h = gv.heading * DEG, t = gv.tilt * DEG, fwd = north.multiplyScalar(Math.cos(h)).addScaledVector(east, Math.sin(h));
    const target = up.clone().multiplyScalar(RE + groundElev(gv.lat, gv.lon));
    const eyeP = target.clone().addScaledVector(up, Math.cos(t) * gv.range).addScaledVector(fwd, -Math.sin(t) * gv.range);
    const g = toLatLon(eyeP), min = RE + groundElev(g.lat, g.lon) + 40;
    if (g.r < min)
        eyeP.setLength(min);
    const look = target.clone().sub(eyeP).applyQuaternion(q), camUp = fwd.clone().multiplyScalar(Math.cos(t)).addScaledVector(up, Math.sin(t)).applyQuaternion(q);
    pos.copy(eyeP.applyQuaternion(q)).add(earthPos);
    vel.set(0, 0, 0);
    cam.position.set(0, 0, 0);
    cam.up.copy(camUp);
    cam.lookAt(look);
    lamp.position.copy(lampDir).multiplyScalar(300);
    const alt = g.r - RE - groundElev(g.lat, g.lon);
    $('gvInfo').textContent = `${Math.abs(gv.lat).toFixed(4)}° ${gv.lat < 0 ? 'S' : 'N'}, ${Math.abs(gv.lon).toFixed(4)}° ${gv.lon < 0 ? 'W' : 'E'} · eye ${fmt(Math.max(40, alt))} above ground`;
    return up.applyQuaternion(q);
}
const earthTag = tagEl.cloneNode();
document.body.appendChild(earthTag);
function earthFrame(dt) {
    earthBall.quaternion.setFromRotationMatrix(earthAxes);
    // close to the ground the ship is carried round with the turning Earth
    if (spinReady && !gv.on && !level && pos.distanceTo(earthPos) < RE + 1e5) {
        const turn = earthBall.quaternion.clone().multiply(prevSpin.clone().invert());
        pos.sub(earthPos).applyQuaternion(turn).add(earthPos);
        vel.applyQuaternion(turn);
        quat.premultiply(turn);
        camQ.premultiply(turn);
    }
    prevSpin.copy(earthBall.quaternion);
    spinReady = true;
    const rel = pos.clone().sub(earthPos), r = rel.length();
    earth.quaternion.copy(earthBall.quaternion);
    earth.position.copy(rel).negate();
    if (gv.on && !gv.realSun) {
        const u = bodyDir(gv.lat, gv.lon).applyQuaternion(earthBall.quaternion);
        EU.sunDir.value.copy(u).addScaledVector(new V3(0, 1, 0).applyAxisAngle(u, 1.1), .5).normalize();
    }
    else
        EU.sunDir.value.copy(sunPos().sub(earthPos).normalize());
    scene.children.forEach(o => { if (o.isPoints && o !== dust)
        o.rotation.y = -moonLon * DEG; });
    if (r < RE + 2e7 && !level && !gv.on) { // real air: density falls off with height and drags the ship
        const up = rel.clone().divideScalar(r), h = r - RE, rho = 1.225 * Math.exp(-h / 8500), sp = vel.length();
        vel.multiplyScalar(1 / (1 + .5 * rho * sp * 30 / (DRY + fuel) * dt * warp));
        if (h < 12000) {
            // keep the chase camera above the hills too
            const w = cam.position.clone().add(pos).sub(earthPos), c = toLatLon(w.clone().applyQuaternion(earthBall.quaternion.clone().invert())), min = RE + groundElev(c.lat, c.lon) + 8;
            if (c.r < min) {
                cam.position.copy(w.setLength(min).add(earthPos).sub(pos));
                if (!view) {
                    cam.up.set(0, 1, 0).applyQuaternion(camQ);
                    cam.lookAt(0, 0, 0);
                }
            }
        }
        earth.position.copy(pos).sub(earthPos).negate();
    }
    updateTiles(pos.clone().sub(earthPos));
    const inv = quat.clone().invert();
    shipInv.value.setFromMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(inv));
    shipSun.value.copy(EU.sunDir.value).applyQuaternion(inv);
    shipOn.value = !gv.on && !level && r < RE + 3000 + 9000 ? 1 : 0;
    // daylight from the sky lights the ship, and hides the stars
    const upE = rel.clone().normalize(), airy = Math.max(0, Math.min(1, (7e4 - camAlt.value) / 6e4)) * Math.max(0, Math.min(1, upE.dot(EU.sunDir.value) * 4 + .4));
    scene.children.forEach(o => { if (o.isHemisphereLight) {
        o.intensity = .02 + .8 * airy;
        o.position.copy(airy > 0 ? upE : Y);
    }
    else if (o.isPoints && o !== dust && airy > .4)
        o.visible = false;
    else if (o.isPoints && o !== dust)
        o.visible = true; });
    // the Earth hides the Sun's glare when it passes in front
    const to = sun.position.clone().normalize(), b = rel.dot(to);
    if (b < 0 && rel.lengthSq() - b * b < RE * RE)
        glare.visible = false;
    cam.updateMatrixWorld();
    const v = earth.position.clone().applyMatrix4(cam.matrixWorldInverse), front = v.z < 0;
    v.applyMatrix4(cam.projectionMatrix);
    earthTag.style.display = !gv.on && front && Math.abs(v.x) < 1 && Math.abs(v.y) < 1 ? 'block' : 'none';
    earthTag.style.left = (v.x + 1) * 50 + '%';
    earthTag.style.top = (1 - v.y) * 50 + '%';
    earthTag.textContent = r < RE + 5e6 ? `Earth: ${fmt(Math.max(0, camAlt.value))} high, ${fmt(vel.length())}/s` : `Earth ${Math.round(r / 1000).toLocaleString('en')} km`;
}
function jumpEarth() {
    setLevel(0);
    start(false);
    throttle = 0;
    sunAt();
    const out = lampDir.clone().addScaledVector(Y, .3).normalize(), side = new V3().crossVectors(Y, out).normalize();
    pos.copy(earthPos).addScaledVector(out, RE + 4e5);
    vel.copy(side).multiplyScalar(Math.sqrt(MUE / (RE + 4e5)));
    quat.copy(facing(side, out));
    camQ.copy(quat);
    omega.set(0, 0, 0);
    landed = false;
    warp = 1;
    yawL = 0;
    pitchL = .3;
    view = 0;
    say('400 km above Earth at 7.67 km/s, the real low-orbit speed.');
}
// ---------- rare solid rocks: each has a fixed place and its own shape in space ----------
const CELL = 25000, field = new Map(), prevPos = new V3();
let fieldKey = '';
function rockAt(i, j, k) {
    if (hash(i, j, k, 201) > .12)
        return null;
    const h = n => hash(i, j, k, n), c = new V3(i + h(202), j + h(203), k + h(204)).multiplyScalar(CELL);
    if (c.length() < R + 30000 || (earthPos.lengthSq() && c.distanceTo(earthPos) < RE + 1e6))
        return null;
    return { c, size: 15 + Math.pow(h(205), 3) * 400, h };
}
function makeRock(r) {
    const h = r.h, axis = n => new V3(h(n) - .5, h(n + 1) - .5, h(n + 2) - .5).normalize().multiplyScalar(2 + h(n + 3) * 3), A = axis(210), B = axis(214), C = axis(218);
    const stretch = new V3(.6 + h(222), .5 + h(223) * .6, .6 + h(224) * .8);
    const rad = v => r.size * (1 + .3 * Math.sin(v.dot(A) + h(225) * 7) * Math.sin(v.dot(B) + h(226) * 7) + .18 * Math.sin(v.dot(C) * 2 + h(227) * 7) + .07 * Math.sin(v.dot(A) * 4 + v.dot(B) * 3));
    const g = new THREE.IcosahedronGeometry(1, 3), p = g.attributes.position, v = new V3();
    for (let n = 0; n < p.count; n++) {
        v.fromBufferAttribute(p, n).normalize();
        v.multiplyScalar(rad(v)).multiply(stretch);
        p.setXYZ(n, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    const shade = .25 + h(228) * .25, m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: new THREE.Color(shade * (1 + h(229) * .25), shade, shade * .9), roughness: 1, flatShading: true }));
    m.rotation.set(h(230) * 7, h(231) * 7, h(232) * 7);
    m.receiveShadow = true;
    scene.add(m);
    return { m, c: r.c, size: r.size, rad, stretch, reach: r.size * 2.3 };
}
function rockFrame(dt) {
    const i = Math.floor(pos.x / CELL), j = Math.floor(pos.y / CELL), k = Math.floor(pos.z / CELL), key = i + ',' + j + ',' + k, active = !level && pos.distanceTo(sunPos()) > 2e10;
    if (key !== fieldKey) {
        fieldKey = key;
        const keep = new Set();
        for (let x = i - 2; x <= i + 2; x++)
            for (let y = j - 2; y <= j + 2; y++)
                for (let z = k - 2; z <= k + 2; z++) {
                    const id = x + ',' + y + ',' + z;
                    keep.add(id);
                    if (!field.has(id)) {
                        const r = rockAt(x, y, z);
                        field.set(id, r ? makeRock(r) : null);
                    }
                }
        field.forEach((r, id) => { if (!keep.has(id)) {
            if (r) {
                scene.remove(r.m);
                r.m.geometry.dispose();
                r.m.material.dispose();
            }
            field.delete(id);
        } });
    }
    const move = pos.clone().sub(prevPos), len = move.length();
    field.forEach(r => {
        if (!r)
            return;
        r.m.visible = active;
        if (active) {
            // fast passes: stop at the rock instead of jumping through it
            if (len > r.size * .5 && len < CELL) {
                const dirn = move.clone().divideScalar(len), t = Math.max(0, Math.min(len, r.c.clone().sub(prevPos).dot(dirn))), near = prevPos.clone().addScaledVector(dirn, t);
                if (near.distanceTo(r.c) < r.size * .6) {
                    pos.copy(near).addScaledVector(dirn, -r.reach * .6);
                    vel.set(0, 0, 0);
                    say('Collision with a rock.');
                }
            }
            for (const hp of HULL) {
                const w = hp.clone().applyQuaternion(quat).add(pos);
                if (w.distanceTo(r.c) > r.reach)
                    continue;
                const inv = r.m.quaternion.clone().invert(), q = w.clone().sub(r.c).applyQuaternion(inv).divide(r.stretch), l = q.length(), edge = r.rad(q.clone().divideScalar(l || 1));
                if (l < edge) {
                    const out = q.multiplyScalar(edge / (l || 1)).multiply(r.stretch).applyQuaternion(r.m.quaternion).add(r.c).sub(w);
                    pos.add(out);
                    const n = out.normalize(), into = vel.dot(n);
                    if (into < 0)
                        vel.addScaledVector(n, -into * 1.2);
                }
            }
        }
        r.m.position.copy(r.c).sub(pos);
    });
    prevPos.copy(pos);
}
function jumpRock() {
    setLevel(0);
    start(false);
    throttle = 0;
    const s0 = spawn.clone().multiplyScalar(2e7), i = Math.floor(s0.x / CELL), j = Math.floor(s0.y / CELL), k = Math.floor(s0.z / CELL);
    let r = null;
    for (let n = 0; n < 400 && !r; n++)
        r = rockAt(i + n, j, k);
    const to = lampDir.clone().add(new V3(0, .4, 0)).normalize();
    pos.copy(r.c).addScaledVector(to, r.size * 2 + 200);
    prevPos.copy(pos);
    vel.set(0, 0, 0);
    quat.copy(facing(to.negate(), new V3(0, 1, 0)));
    camQ.copy(quat);
    omega.set(0, 0, 0);
    landed = false;
    warp = 1;
    yawL = 0;
    pitchL = .22;
    view = 0;
    say('A lone rock. Start the engines with H and approach it gently.');
}
// instant travel
function jumpSun() {
    setLevel(0);
    start(false);
    throttle = 0;
    const to = lampDir.clone().normalize();
    pos.copy(sunPos()).addScaledVector(to, -SUN_R * 3);
    const side = new V3().crossVectors(to, new V3(0, 1, 0)).normalize();
    vel.copy(side).multiplyScalar(Math.sqrt(GMS / (SUN_R * 3)));
    quat.copy(facing(to, new V3(0, 1, 0)));
    camQ.copy(quat);
    omega.set(0, 0, 0);
    landed = false;
    warp = 1;
    yawL = 0;
    pitchL = .22;
    say('You are orbiting the Sun. Press T for the telescope, then F to change filters.');
}
for (const [id, go] of [['flareBtn', flareTest], ['toSun', jumpSun], ['toEarth', jumpEarth], ['toView', gvEnter], ['toRock', jumpRock], ['topoBtn', () => press('m')], ['toDive', goSun], ['toEye', () => press('l')], ['toOrbit', goHome], ['toGround', reset]])
    $(id).onclick = e => { e.target.blur(); go(); };
function reset() {
    pos.copy(spawn).multiplyScalar(ground_at(spawn) + 3);
    vel.set(0, 0, 0);
    head.set(1, 0, 0).addScaledVector(spawn, -spawn.x).normalize();
    level = cruise = 0;
    nav = -1;
    assist = false;
    limitBy = '';
    $('lvl').value = 0;
    showDrive();
    engine = auto = hover = false;
    power = speed = thrust = liftOut = throttle = 0;
    fuel = FUEL;
    omega.set(0, 0, 0);
    quat.copy(facing(head, spawn));
    camQ.copy(quat);
    warp = 1;
    landed = true;
    orient();
    collide();
    lampDir.copy(spawn).multiplyScalar(.6).addScaledVector(new V3().crossVectors(head, spawn), .7).addScaledVector(head, -.3).normalize();
}
function start(on) { engine = on; if (on) {
    speed = Math.max(0, vel.dot(orient()));
    landed = false;
}
else
    auto = false; }
function press(k) {
    if (gv.on) {
        if (k === 'escape' || k === 'u')
            gvExit();
        else if (k === 'm')
            EU.topo.value = 1 - EU.topo.value;
        return;
    }
    if (k === 'u') {
        gvEnter();
        return;
    }
    if (k === '+' || k === '-')
        setLevel(level + (k === '+' ? 1 : -1)); // the only keys that change the level
    if (k === 'y')
        nextTarget();
    if (k === 'p')
        flyTo();
    if (k === 'b')
        goHome();
    if (k === 'n')
        goSun();
    if (level && (k === 'o' || k === 'h' || k === 'x'))
        setLevel(0);
    if (k === 'x')
        throttle = 0;
    if (k === 'k') {
        sas = !sas;
        say('Stability assist ' + (sas ? 'on' : 'off: the ship keeps spinning until you counter it'));
    }
    if (k === 'j') {
        hover = !hover;
        say('Hover hold ' + (hover ? 'on' : 'off'));
    }
    if (k === 'h') {
        start(!engine);
        say(engine ? 'Engines starting. Hold Space to lift off, then Z to raise the throttle.' : 'Engines off. You are coasting.');
    }
    if (k === 'o') {
        auto = !auto;
        if (auto && !engine)
            start(true);
        say(auto ? 'Autopilot flying to a 100 km orbit. Press 4 to speed up time.' : 'Autopilot off');
    }
    if (k === 'v') {
        view = (view + 1) % 3;
        yawL = 0;
        pitchL = .22;
        say(['Third person', 'First person: inside the cockpit', 'First person: outside, on the hull'][view]);
    }
    if (k === 'i')
        $('help').hidden = !$('help').hidden;
    if (k === 't') {
        scope = !scope;
        zoom = 1;
        say(scope ? 'Solar telescope. F changes the filter, scroll zooms, T returns.' : 'Back to flight');
    }
    if (k === 'f' && scope) {
        filter = (filter + 1) % 3;
        say(['White light: surface and sunspots', 'Hydrogen-alpha: prominences and flares', 'Extreme ultraviolet: corona, eruptions and solar wind'][filter]);
    }
    if (k === 'backspace')
        reset();
    if (k === 'm') {
        EU.topo.value = 1 - EU.topo.value;
        say(EU.topo.value ? 'Earth elevation map' : 'Earth satellite view');
    }
    if (k === 'l') {
        eye = !eye;
        scope = false;
        say(eye ? 'Eye view: the Sun at its true 0.53°, as large as your eye would see it from a normal screen distance.' : 'Normal view');
    }
    if ('123456'.includes(k))
        warp = [1, 5, 20, 50, 3600, 86400][k - 1];
}
// key positions, not letters, so AZERTY and QWERTY both work
const keyName = e => e.key === '+' || e.key === '=' ? '+' : e.key === '-' || e.key === '_' ? '-' : /^(Key|Digit|Numpad)./.test(e.code) ? e.code.replace(/^(Key|Digit|Numpad)/, '').toLowerCase() : e.key.toLowerCase();
addEventListener('keydown', e => { const k = keyName(e); if (k === ' ' || k === 'backspace' || k.startsWith('arrow'))
    e.preventDefault(); keys[k] = true; if (!e.repeat)
    press(k); });
addEventListener('keyup', e => keys[keyName(e)] = false);
addEventListener('blur', () => { for (const k in keys)
    keys[k] = false; });
for (const [label, k] of [['Engine', 'h'], ['Throttle +', 'w'], ['Throttle −', 's'], ['Cut', 'x'], ['Roll left', 'e'], ['Roll right', 'q'], ['Hover', 'j'], ['Level +', '+'], ['Level −', '-'], ['Boost', 'shift'], ['Turn left', 'a'], ['Nose up', 'arrowup'], ['Nose down', 'arrowdown'], ['Turn right', 'd'], ['Climb', ' '], ['Descend', 'c'], ['Orbit', 'o'], ['Warp', 'warp'], ['View', 'v'], ['Telescope', 't'], ['Filter', 'f'], ['Fly to Sun', 'n']]) {
    const b = document.createElement('button');
    b.textContent = label;
    $('touch').appendChild(b);
    b.onpointerdown = e => { b.releasePointerCapture(e.pointerId); if (k === 'warp')
        press(String(([1, 5, 20, 50].indexOf(warp) + 1) % 4 + 1));
    else {
        keys[k] = true;
        press(k);
    } };
    b.onpointerup = b.onpointerleave = b.onpointercancel = () => keys[k] = false;
}
let drag = null;
const cv = $('view');
cv.onpointerdown = e => { drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); };
cv.onpointerup = cv.onpointercancel = () => drag = null;
cv.ondblclick = () => { yawL = 0; pitchL = .22; };
cv.onpointermove = e => { if (!drag)
    return; yawL -= (e.clientX - drag[0]) * .005; pitchL = Math.max(-.3, Math.min(1.4, pitchL + (e.clientY - drag[1]) * .005)); drag = [e.clientX, e.clientY]; };
{
    const flightDown = cv.onpointerdown, flightMove = cv.onpointermove, flightDbl = cv.ondblclick;
    cv.ondblclick = e => { if (gv.on)
        gvZoom(.4);
    else if (flightDbl)
        flightDbl(e); };
    cv.onpointerdown = e => { if (!gv.on) {
        if (flightDown)
            flightDown(e);
        return;
    } cv.setPointerCapture(e.pointerId); gv.pts.set(e.pointerId, [e.clientX, e.clientY]); };
    cv.onpointermove = e => {
        if (!gv.on) {
            if (flightMove)
                flightMove(e);
            return;
        }
        const p = gv.pts.get(e.pointerId);
        if (!p)
            return;
        const dx = e.clientX - p[0], dy = e.clientY - p[1];
        if (gv.pts.size === 2) {
            const o = [...gv.pts].find(([id]) => id !== e.pointerId)[1], before = Math.hypot(p[0] - o[0], p[1] - o[1]), after = Math.hypot(e.clientX - o[0], e.clientY - o[1]);
            if (before > 10 && after > 10)
                gvZoom(before / after);
        }
        else if (e.shiftKey || e.buttons & 2)
            gvTurn(dx, dy);
        else
            gvMove(dx, dy);
        p[0] = e.clientX;
        p[1] = e.clientY;
    };
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture'])
        cv.addEventListener(t, e => gv.pts.delete(e.pointerId));
    cv.addEventListener('contextmenu', e => e.preventDefault());
}
cv.addEventListener('wheel', e => { const z = Math.exp(e.deltaY * .001); if (gv.on) {
    gvZoom(z);
    return;
} if (scope)
    zoom = Math.max(.2, Math.min(6, zoom * z));
else
    dist = Math.max(45, Math.min(2000, dist * z)); }, { passive: true });
const held = (...a) => a.some(k => keys[k]) ? 1 : 0;
function steer(dt) {
    // reaction control: torque changes spin, heavier ship turns more slowly
    const k = 172000 / (DRY + fuel), cmd = [held('arrowup') - held('arrowdown'), held('a', 'arrowleft') - held('d', 'arrowright'), held('e') - held('q')];
    ['x', 'y', 'z'].forEach((ax, i) => {
        const acc = [.45, .3, .9][i] * k;
        if (cmd[i])
            omega[ax] = Math.max(-1.2, Math.min(1.2, omega[ax] + cmd[i] * acc * dt));
        else if (sas)
            omega[ax] -= Math.sign(omega[ax]) * Math.min(Math.abs(omega[ax]), acc * 1.3 * dt);
    });
    const w = omega.length();
    if (w > 1e-5)
        quat.multiply(new THREE.Quaternion().setFromAxisAngle(omega.clone().divideScalar(w), w * dt)).normalize();
    throttle = Math.max(0, Math.min(1, throttle + (held('w') - held('s')) * dt * .5));
    power += Math.max(-dt, Math.min(dt * .8, (engine ? 1 : 0) - power));
    if (level)
        driveStep(dt);
}
function step(dt) {
    if (level)
        return;
    const r = pos.length(), earthly = nearEarth(), up = localUp(), alt = altNow(), g = gravity(pos), mass = DRY + fuel;
    const L = earthly ? Math.max(LIFT, mass * g.length() * 2) : LIFT; // air cushion: enough lift to hover on Earth
    if (earthly && auto) {
        auto = false;
        say('The orbit autopilot works only around the Moon.');
    }
    let nose = orient();
    const top = new V3(0, 1, 0).applyQuaternion(quat), on = engine && power > .75 && fuel > 0;
    gNow = g.length();
    const a = g.clone();
    let used = 0;
    thrust += ((on ? throttle : 0) - thrust) * Math.min(1, dt * 3);
    liftOut = 0;
    if (auto && on) {
        const vr = vel.dot(up), vh = vel.clone().addScaledVector(up, -vr), low = alt < 3000 && r < R + 2e4;
        const want = head.clone().multiplyScalar(low ? 0 : Math.sqrt(MU / r)).addScaledVector(up, low ? 250 : Math.max(-250, Math.min(400, (R + 1e5 - r) * .02)));
        const net = want.sub(vel).multiplyScalar(.25).clampLength(0, 25).addScaledVector(up, -vh.lengthSq() / r);
        const burnAcc = net.clone().sub(g);
        used = burnAcc.length() * mass;
        thrust = Math.min(1, used / MAIN);
        a.copy(net);
        quat.slerp(facing(head, up), 1 - Math.exp(-dt * .8));
        omega.set(0, 0, 0);
        const o = orbit();
        if (o.pe > 95000 && o.ap < 106000) {
            auto = false;
            throttle = thrust = 0;
            warp = 1;
            say('In orbit. Throttle closed: gravity now holds you in orbit.');
        }
    }
    else if (on) {
        const push = keys.shift ? BOOST * MAIN : thrust * MAIN; // boost: 50% more than full thrust
        nose = orient();
        a.addScaledVector(nose, push / mass);
        used = push;
        let li = held(' ') - held('c');
        if (hover && !landed) {
            if (earthly) {
                const want = li * Math.max(2, Math.min(120, (alt - 3) * .35));
                li = Math.max(-1, Math.min(1, (gNow + (want - vel.dot(up)) * 1.5) * mass / L));
            }
            else if (!li)
                li = Math.max(-1, Math.min(1, (gNow - vel.dot(up) * .8) * mass / LIFT));
            a.add(vel.clone().addScaledVector(up, -vel.dot(up)).multiplyScalar(-.15).clampLength(0, 1.5));
            a.addScaledVector(up, li * L / mass);
        }
        else
            a.addScaledVector(top, li * L / mass);
        liftOut = Math.abs(li);
        used += liftOut * L;
    }
    else
        thrust = 0;
    fuel = FUEL; // eternal ship: it never burns up or runs dry
    if (r < 6.6e7) {
        a.x += W_MOON * W_MOON * pos.x - 2 * W_MOON * vel.z;
        a.z += W_MOON * W_MOON * pos.z + 2 * W_MOON * vel.x;
    } // Moon's rotation
    vel.addScaledVector(a, dt);
    pos.addScaledVector(vel, dt);
    landed = false;
    if (collide()) {
        const n = localUp(), down = vel.dot(n);
        if (down < 0) {
            vel.addScaledVector(n, -down);
            if (down < -8) {
                vel.multiplyScalar(.3);
                say('Hard landing at ' + Math.round(-down) + ' m/s. A safe touchdown is under 8 m/s.');
            }
        }
        if (thrust < .05 && !liftOut) {
            vel.multiplyScalar(Math.exp(-dt * .6));
            orient();
            const flat = earthly ? slopeUp() : n;
            quat.slerp(facing(head.clone().addScaledVector(flat, -head.dot(flat)).normalize(), flat), Math.min(1, dt * 1.5));
            omega.multiplyScalar(Math.exp(-dt * 3));
        }
        landed = vel.length() < 1;
        if (landed && !throttle)
            fuel = Math.min(FUEL, fuel + dt * 8000);
    }
    speed = vel.length();
}
function orbit() {
    const r = pos.length(), v2 = vel.lengthSq(), a = 1 / (2 / r - v2 / MU);
    const e = pos.clone().multiplyScalar(v2 - MU / r).addScaledVector(vel, -pos.dot(vel)).divideScalar(MU);
    const ec = e.length();
    return { a, e, ec, pe: a * (1 - ec) - R, ap: ec < 1 ? a * (1 + ec) - R : Infinity };
}
const fmt = m => Math.abs(m) < 10000 ? Math.round(m).toLocaleString('en') + ' m' : (m / 1000).toLocaleString('en', { maximumFractionDigits: 1 }) + ' km';
const map = $('map').getContext('2d');
function hud() {
    const o = orbit(), r = pos.length(), up = pos.clone().divideScalar(r), vr = vel.dot(up), alt = r - ground_at(pos) - 3;
    const state = level ? 'Light drive' : landed ? 'Landed' : o.ec >= 1 ? 'Escaping the Moon' : o.pe > 10000 ? 'In orbit' : vel.length() > 500 ? 'Suborbital' : 'Flying';
    const row = (a, b) => `<div>${a}<b>${b}</b></div>`;
    $('tele').innerHTML = `<span id="state">${state}</span>` + row('Height above ground', fmt(Math.max(0, alt))) + row('Speed', fmt(vel.length()) + '/s') + row('Climb rate', Math.round(vr) + ' m/s') + row('Orbit speed here', fmt(Math.sqrt(MU / r)) + '/s') + row('Highest point', landed ? '–' : o.ap === Infinity ? 'none' : fmt(o.ap)) + row('Lowest point', landed || o.pe < 0 ? '–' : fmt(o.pe)) + row('Throttle', Math.round(throttle * 100) + '%') + row('Mass', ((DRY + fuel) / 1000).toFixed(1) + ' t') + row('Fuel', Math.round(fuel / FUEL * 100) + '%') + row('Gravity', gNow.toFixed(gNow < .1 ? 4 : 2) + ' m/s²') + row('Stability / hover', (sas ? 'on' : 'off') + ' / ' + (hover ? 'on' : 'off')) + row('Engines', engine ? (power > .75 ? 'on' : 'starting') : 'off') + row('Autopilot', auto ? 'on' : 'off') + row('Time warp', '×' + warp) + row('Moon diameter', '3,474.8 km') + row('Ship wingspan', '52.4 m');
    const er = pos.distanceTo(earthPos);
    if (er < RE + 2e6 && !level) {
        const u = pos.clone().sub(earthPos).divideScalar(er), ground = groundElev(toLatLon(u.clone().applyQuaternion(earthBall.quaternion.clone().invert())).lat, toLatLon(u.clone().applyQuaternion(earthBall.quaternion.clone().invert())).lon);
        $('tele').innerHTML = `<span id="state">${landed ? 'Landed' : 'Above Earth'}</span>` + row('Height above ground', fmt(Math.max(0, er - RE - ground - 3))) + row('Speed', fmt(vel.length()) + '/s') + row('Climb rate', Math.round(vel.dot(u)) + ' m/s') + row('Orbit speed here', fmt(Math.sqrt(MUE / er)) + '/s') + row('Throttle', Math.round(throttle * 100) + '%') + row('Engines', engine ? 'on' : 'off') + row('Hover hold', hover ? 'on' : 'off (J)') + row('Time warp', '×' + warp);
    }
    // orbit map, drawn in the plane of the current orbit
    map.clearRect(0, 0, 340, 340);
    const moving = vel.length() > 50 && o.ec < 1, apo = moving ? o.ap + R : r, k = 150 / Math.max(R * 1.1, apo);
    map.save();
    map.translate(170, 170);
    map.fillStyle = '#777b80';
    map.beginPath();
    map.arc(0, 0, R * k, 0, 7);
    map.fill();
    let nu = -Math.PI / 2;
    if (moving) {
        const p = o.e.clone().normalize(), h = new V3().crossVectors(pos, vel).normalize(), q = new V3().crossVectors(h, p);
        nu = Math.atan2(pos.dot(q), pos.dot(p));
        const b = o.a * Math.sqrt(1 - o.ec * o.ec);
        map.strokeStyle = '#ffb454';
        map.lineWidth = 2;
        map.beginPath();
        map.ellipse(-o.a * o.ec * k, 0, o.a * k, b * k, 0, 0, 7);
        map.stroke();
    }
    map.fillStyle = '#fff';
    map.beginPath();
    map.arc(Math.cos(nu) * r * k, -Math.sin(nu) * r * k, 6, 0, 7);
    map.fill();
    map.restore();
}
reset();
for (let i = 0; i < 60; i++) {
    budget = 24;
    terrain(pos);
}
say('Press H to start the engines.');
let last = performance.now(), tick = 0;
// ---------- what Earth's air does to sunlight ----------
// Extinction per metre at sea level for red, green and blue (about 680, 550 and 440 nm)
const RAYLEIGH = [5.8e-6, 13.5e-6, 33.1e-6]; // air molecules, scale height 8.5 km
const OZONE = [0.65e-6, 1.88e-6, 0.085e-6]; // ozone layer, 10 to 40 km up
const MIE = 4.4e-6; // haze and dust, scale height 1.2 km
// Walk from the observer towards the Sun and add up everything in the way.
// h = observer height in metres, mu = cosine of the Sun's angle from straight up
function sunlightAt(h, mu) {
    const r0 = RE + Math.max(0, h), top = RE + 100e3, b = r0 * mu;
    const ground = mu < 0 && r0 * r0 * (1 - mu * mu) < RE * RE; // the planet itself is in the way
    const disc = b * b - (r0 * r0 - top * top);
    let air = 0, haze = 0, o3 = 0, high = 0;
    if (disc > 0 && !ground) {
        const t0 = Math.max(0, -b - Math.sqrt(disc)), t1 = -b + Math.sqrt(disc);
        for (let i = 0, prev = t0; i < 200 && t1 > t0; i++) {
            const next = t0 + (t1 - t0) * Math.pow((i + 1) / 200, 2), ds = next - prev;
            const t = (prev + next) / 2, z = Math.sqrt(r0 * r0 + t * t + 2 * b * t) - RE;
            air += Math.exp(-z / 8500) * ds;
            haze += Math.exp(-z / 1200) * ds;
            o3 += Math.max(0, 1 - Math.abs(z - 25e3) / 15e3) * ds;
            high += Math.exp(-z / 8500) * ds;
            prev = next;
        }
    }
    const pass = (tau) => (ground ? 0 : Math.exp(-tau));
    const airmass = air / 8500, ozone = o3 / 15e3, dust = MIE * haze;
    const rgb = [0, 1, 2].map(i => pass(RAYLEIGH[i] * air + OZONE[i] * o3 + dust));
    return {
        rgb,
        // water vapour takes some of the infrared, low in the atmosphere
        visible: (rgb[0] + rgb[1] + rgb[2]) / 3 * Math.exp(-0.13 * Math.min(6, haze / 1200)),
        uva: pass(0.5 * airmass + 1.2 * dust), // 365 nm
        uvb: pass(1.1 * airmass + 1.1 * ozone + 1.3 * dust), // 305 nm, mostly stopped by ozone
        uvc: pass(2.6 * airmass + 90 * ozone), // 254 nm
        xray: pass(high / 8500 * 3e5), // stopped very high up
        airmass
    };
}
// ---------- how the Sun looks from where you are ----------
let lookSun = false, airOn = true, sunTick = 0;
const sunPanel = SunPanel();
document.body.appendChild(sunPanel);
// a plain disc, darker towards its edge as the real Sun is
function discTexture() {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d'), fill = g.createRadialGradient(128, 128, 0, 128, 128, 127);
    for (let i = 0; i <= 10; i++) {
        const r = i / 10, v = Math.round(255 * (0.4 + 0.6 * Math.sqrt(1 - r * r * 0.98)));
        fill.addColorStop(r, `rgb(${v},${v},${v})`);
    }
    g.fillStyle = fill;
    g.beginPath();
    g.arc(128, 128, 127, 0, 7);
    g.fill();
    return new THREE.CanvasTexture(c);
}
// the soft bright patch that haze makes around the Sun (no spikes)
function auraTexture() {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d'), fill = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    fill.addColorStop(0, 'rgba(255,255,255,.9)');
    fill.addColorStop(0.15, 'rgba(255,255,255,.35)');
    fill.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = fill;
    g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
}
const sunSprite = (map, order, blending) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, blending }));
    s.renderOrder = order;
    s.visible = false;
    scene.add(s);
    return s;
};
const sunAura = sunSprite(auraTexture(), 9, THREE.AdditiveBlending);
const sunDisc = sunSprite(discTexture(), 10, THREE.NormalBlending);
function setLook(on) {
    lookSun = on;
    if (on)
        gv.realSun = true;
    else {
        cam.fov = 65;
        cam.updateProjectionMatrix();
    }
}
function setAir() {
    airOn = !airOn;
    sunPanel.querySelector('[data-s=air]').textContent = `Air: ${airOn ? 'on' : 'off'} (P)`;
    say(airOn ? 'Atmosphere restored.' : 'Atmosphere removed: this is what would reach the ground without it.');
}
for (const button of sunPanel.querySelectorAll('button')) {
    button.onclick = () => {
        button.blur();
        const action = button.dataset.s;
        if (action === 'look')
            setLook(!lookSun);
        else if (action === 'air')
            setAir();
        else {
            gv.realSun = true;
            skyTime += action === 'hour' ? 3600 : 600;
            sunAt();
        }
    };
}
addEventListener('keydown', e => {
    if (e.repeat)
        return;
    if (e.code === 'KeyY')
        setLook(!lookSun);
    if (e.code === 'KeyP')
        setAir();
});
function atmosphereFrame() {
    // the eye is where the camera is; the ship or the Explore view sits at the origin
    const eyePos = cam.position.clone().add(pos), fromEarth = eyePos.clone().sub(earthPos);
    const distance = fromEarth.length(), up = fromEarth.divideScalar(distance);
    const h = gv.on ? camAlt.value + groundElev(gv.lat, gv.lon) : distance - RE;
    const near = h < 1e6 && !level && !scope;
    const toSun = sunPos().sub(eyePos), sunDistance = toSun.length();
    toSun.divideScalar(sunDistance);
    const mu = up.dot(toSun), elevation = Math.asin(mu) / DEG;
    const space = { rgb: [1, 1, 1], visible: 1, uva: 1, uvb: 1, uvc: 1, xray: 1, airmass: 0 };
    const hidden = h < 1e6 && mu < 0 && distance * distance * (1 - mu * mu) < RE * RE;
    const light = !near ? space : airOn ? sunlightAt(h, mu) : hidden ? { ...space, rgb: [0, 0, 0], visible: 0, uva: 0, uvb: 0, uvc: 0, xray: 0 } : space;
    // 1 = deep in the air, 0 = in space. Spikes need a fierce point of light, so they fade as air thickens.
    const air = near && airOn ? Math.max(0, Math.min(1, (6e4 - h) / 5e4)) : 0;
    const strength = Math.min(1, AU / sunDistance * (AU / sunDistance)); // weaker far from the Sun
    halo.visible = airOn;
    airK.value = airOn ? 1 : 0;
    const peak = Math.max(light.rgb[0], 1e-3);
    const tint = light.rgb.map((v) => v / peak);
    sunTint.value.set(1, 1, 1);
    if (near && h < 1e5) {
        sunTint.value.set(light.rgb[0], light.rgb[1], light.rgb[2]).multiplyScalar(1 / Math.max(0.86, peak));
        lamp.color.setRGB(tint[0], tint[1], tint[2]);
        lamp.intensity = 1.6 * light.visible;
    }
    else
        lamp.color.set(0xfff6e8);
    glare.material.opacity *= (1 - air) * strength * (lookSun ? 0 : 1); // the zoomed view has a solar filter
    sun.visible = air < 0.5;
    sunDisc.visible = sunAura.visible = air > 0 && !hidden;
    if (sunDisc.visible) {
        // air bends light: near the horizon the Sun looks higher and slightly flattened
        const low = airOn ? Math.exp(-Math.max(0, elevation) / 4) * Math.exp(-h / 8500) : 0;
        const axis = new V3().crossVectors(toSun, up).normalize();
        const seen = toSun.clone().applyAxisAngle(axis, 0.57 * DEG * low);
        const size = 2 * Math.asin(SUN_R / sunDistance), far = 3e6;
        sunDisc.position.copy(cam.position).addScaledVector(seen, far);
        sunDisc.scale.set(far * size, far * size * (1 - 0.17 * low), 1);
        sunDisc.material.color.setRGB(tint[0], 0.15 + 0.85 * tint[1], 0.1 + 0.9 * tint[2]);
        sunDisc.material.opacity = air;
        sunAura.position.copy(sunDisc.position);
        sunAura.scale.setScalar(far * size * (lookSun ? 4 : 9));
        sunAura.material.color.setRGB(tint[0], tint[1], tint[2]);
        sunAura.material.opacity = air * light.visible * (lookSun ? 0.35 : 0.85);
    }
    if (lookSun) { // zoom in on the Sun, like a camera with a safe solar filter
        cam.fov = 5;
        cam.updateProjectionMatrix();
        cam.up.copy(up);
        cam.lookAt(cam.position.clone().add(toSun));
        ship.visible = cabin.visible = false;
        if (sunDisc.visible)
            sunDisc.position.copy(cam.position).addScaledVector(toSun, 3e6), sunAura.position.copy(sunDisc.position);
    }
    sunPanel.style.display = near ? 'block' : 'none';
    if (near && sunTick++ % 10 === 0) {
        const blocked = (v) => `${Math.min(100, (1 - v) * 100).toFixed(v > 0.99 || v < 0.01 ? 0 : 1)}%`;
        const row = (a, b) => `<div class="sunRow">${a}<b>${b}</b></div>`;
        $('sunText').innerHTML = `<b>Sunlight here</b>` +
            row('Sun height', elevation.toFixed(1) + '°') +
            row('Reaching you', hidden ? 'none (Earth in the way)' : Math.round(1361 * strength * light.visible) + ' W/m²') +
            row('Air in the way', hidden ? '–' : light.airmass.toFixed(2) + '×') +
            row('X-rays blocked', blocked(light.xray)) +
            row('UV-C blocked', blocked(light.uvc)) +
            row('UV-B blocked', blocked(light.uvb)) +
            row('UV-A blocked', blocked(light.uva));
    }
}
function loop(now) {
    const dt = Math.min(.05, (now - last) / 1000);
    last = now;
    if (!gv.on)
        steer(dt);
    else
        warp = 1;
    const parked = landed && !throttle && !auto;
    if (!parked && (warp > 50 || (warp > 1 && !auto && (throttle > 0 || altNow() < 2000))))
        warp = 1;
    spinSky(dt * warp);
    const n = warp > 50 ? 0 : Math.ceil(warp * dt / .05) || 1;
    if (!gv.on) {
        for (let i = 0; i < n; i++)
            step(dt * warp / n);
        orient();
        collide();
    }
    budget = 8;
    terrain(pos);
    ship.quaternion.copy(quat);
    ship.visible = view !== 1;
    cabin.visible = view === 1;
    gear.visible = altNow() < 60;
    lamp.position.copy(lampDir).multiplyScalar(300);
    const up = localUp();
    camQ.slerp(quat, 1 - Math.exp(-dt * 7));
    const look = camQ.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-pitchL, yawL, 0, 'YXZ')));
    if (view) {
        cam.position.set(0, view === 1 ? 2.6 : 4.6, view === 1 ? -8 : -1).applyQuaternion(quat);
        cam.quaternion.copy(quat).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler((view === 2 ? -.12 : 0) - (pitchL - .22), yawL, 0, 'YXZ')));
        cabin.position.copy(cam.position);
        cabin.quaternion.copy(quat);
    }
    else {
        cam.position.set(0, 0, dist).applyQuaternion(look);
        const w = cam.position.clone().add(pos), min = ground_at(w) + 4;
        if (w.length() < min)
            cam.position.copy(w.setLength(min).sub(pos));
        cam.up.set(0, 1, 0).applyQuaternion(camQ);
        cam.lookAt(0, 0, 0);
    }
    if (gv.on) {
        gvCamera(dt);
        ship.visible = cabin.visible = false;
    }
    driveFx(dt);
    if (tick % 6 === 0)
        showDrive();
    effects();
    lever.rotation.x = .5 - throttle;
    stick.rotation.set((held('arrowup') - held('arrowdown')) * .3, 0, (held('e') - held('q')) * .3);
    if (msgT > 0 && (msgT -= dt) <= 0)
        $('msg').textContent = '';
    if (tick++ % 6 === 0) {
        hud();
        if (view === 1)
            mfd();
    }
    sunFrame(dt);
    sunMarker();
    inside();
    sunLook();
    spaceFrame(dt);
    earthFrame(dt);
    atmosphereFrame();
    if (gv.on) {
        ship.visible = cabin.visible = false;
        tagEl.style.display = 'none';
    }
    renderer.render(scene, cam);
    requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
