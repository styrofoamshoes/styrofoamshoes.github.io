(() => {
  // src/thesis-scene.js
  function createThesisScene(THREE, opts = {}) {
    const o = Object.assign({ lights: true, shadows: true, figures: true, abstract: true }, opts);
    const ABS = o.abstract;
    const group = new THREE.Group();
    group.name = "thesis-bundle-space";
    const disposables = [];
    const keep = (x) => (disposables.push(x), x);
    const C = {
      paper: 15459800,
      ink: 2038808,
      concrete: 12894392,
      concreteDark: 9209986,
      green: 8834901,
      // thesis lime (guess: sampled by eye from the collages)
      greenDeep: 6270522,
      // landing page green
      pink: 15771316,
      red: 14165548,
      purple: 10120388,
      earth: 11183515,
      scrub: 10658706,
      branch: 4867392
    };
    let seed = 7;
    const rand = () => ((seed = seed * 16807 % 2147483647) - 1) / 2147483646;
    const rr = (a, b) => a + (b - a) * rand();
    const hash = (x, y) => {
      const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      return s - Math.floor(s);
    };
    const vnoise = (x, y) => {
      const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
      const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    };
    const fbm = (x, y) => vnoise(x, y) * 0.55 + vnoise(x * 2.1, y * 2.1) * 0.3 + vnoise(x * 4.3, y * 4.3) * 0.15;
    const smooth = (a, b, x) => {
      const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    const lerp = (a, b, t) => a + (b - a) * t;
    function canvas(w, h) {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      return [c, c.getContext("2d")];
    }
    function tex(c, repeat = true) {
      const t = keep(new THREE.CanvasTexture(c));
      t.colorSpace = THREE.SRGBColorSpace;
      if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = 4;
      return t;
    }
    function stains(g, w, h, n, dark, a) {
      for (let i = 0; i < n; i++) {
        const x = rand() * w, y = rand() * h, r = rr(20, w * 0.35);
        const gr = g.createRadialGradient(x, y, 0, x, y, r);
        const col = dark ? `rgba(40,36,30,${a * rr(0.4, 1)})` : `rgba(255,252,245,${a * rr(0.4, 1)})`;
        gr.addColorStop(0, col);
        gr.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = gr;
        g.fillRect(x - r, y - r, r * 2, r * 2);
      }
    }
    function speckle(g, w, h, n, a) {
      for (let i = 0; i < n; i++) {
        const v = rand() < 0.5 ? 0 : 255;
        g.fillStyle = `rgba(${v},${v},${v},${rr(0.03, a)})`;
        const s = rr(0.6, 2.2);
        g.fillRect(rand() * w, rand() * h, s, s);
      }
    }
    function concreteTexture(base = "#c7c3bb") {
      const [c, g] = canvas(512, 512);
      g.fillStyle = base;
      g.fillRect(0, 0, 512, 512);
      stains(g, 512, 512, 26, true, 0.09);
      stains(g, 512, 512, 14, false, 0.12);
      for (let i = 0; i < 46; i++) {
        const x = rand() * 512, len = rr(40, 300), wdt = rr(0.6, 3.5);
        const gr = g.createLinearGradient(0, 0, 0, len);
        gr.addColorStop(0, `rgba(45,40,35,${rr(0.05, 0.18)})`);
        gr.addColorStop(1, "rgba(45,40,35,0)");
        g.fillStyle = gr;
        g.fillRect(x, rr(-20, 200), wdt, len);
      }
      g.strokeStyle = "rgba(40,36,30,.16)";
      g.lineWidth = 1;
      for (let y = 0; y <= 512; y += 128) {
        g.beginPath();
        g.moveTo(0, y + 0.5);
        g.lineTo(512, y + 0.5);
        g.stroke();
      }
      for (let x = 0; x <= 512; x += 256) {
        g.beginPath();
        g.moveTo(x + 0.5, 0);
        g.lineTo(x + 0.5, 512);
        g.stroke();
      }
      g.fillStyle = "rgba(30,27,24,.35)";
      for (let y = 32; y < 512; y += 64) for (let x = 32; x < 512; x += 64) {
        g.beginPath();
        g.arc(x, y, 2.2, 0, 7);
        g.fill();
      }
      speckle(g, 512, 512, 5e3, 0.12);
      return tex(c);
    }
    function stoneTexture() {
      const [c, g] = canvas(512, 512);
      g.fillStyle = "#a69d8f";
      g.fillRect(0, 0, 512, 512);
      for (let y = 0; y < 512; y += 18) {
        let x = y / 18 % 2 ? -20 : 0;
        while (x < 512) {
          const w = rr(26, 60), sh = rr(-28, 22);
          g.fillStyle = `rgb(${150 + sh},${140 + sh},${126 + sh})`;
          g.fillRect(x + 1, y + 1, w - 2, 16);
          x += w;
        }
      }
      for (let i = 0; i < 9; i++) {
        g.fillStyle = `rgba(214,208,196,${rr(0.5, 0.85)})`;
        g.beginPath();
        const cx = rand() * 512, cy = rand() * 512;
        for (let k = 0; k < 9; k++) {
          const a = k / 9 * 6.283, r = rr(20, 70);
          g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
        }
        g.fill();
      }
      stains(g, 512, 512, 30, true, 0.16);
      speckle(g, 512, 512, 4e3, 0.15);
      return tex(c);
    }
    function shelfTexture() {
      const [c, g] = canvas(512, 256);
      g.fillStyle = "#4c5446";
      g.fillRect(0, 0, 512, 256);
      for (let row = 0; row < 4; row++) {
        const y0 = row * 64;
        let x = 2;
        while (x < 510) {
          const w = rr(5, 15), hgt = rr(38, 56), t = rr(150, 235);
          g.fillStyle = rand() < 0.12 ? `rgb(${t * 0.8},${t},${t * 0.7})` : `rgb(${t},${t - 6},${t - 16})`;
          if (rand() < 0.08) {
            x += rr(6, 20);
            continue;
          }
          g.fillRect(x, y0 + 60 - hgt, w - 1, hgt);
          g.fillStyle = "rgba(0,0,0,.18)";
          g.fillRect(x, y0 + 60 - hgt + rr(4, 12), w - 1, 2);
          x += w;
        }
        g.fillStyle = "#dcd8cc";
        g.fillRect(0, y0 + 60, 512, 4);
      }
      speckle(g, 512, 256, 1500, 0.1);
      return tex(c);
    }
    function woodTexture() {
      const [c, g] = canvas(256, 256);
      g.fillStyle = "#8b8174";
      g.fillRect(0, 0, 256, 256);
      for (let x = 0; x < 256; x += 16) {
        const s = rr(-22, 18);
        g.fillStyle = `rgb(${130 + s},${120 + s},${106 + s})`;
        g.fillRect(x + 1, 0, 14, 256);
        g.fillStyle = "rgba(30,25,20,.3)";
        g.fillRect(x, 0, 1, 256);
      }
      stains(g, 256, 256, 14, true, 0.2);
      speckle(g, 256, 256, 1500, 0.15);
      return tex(c);
    }
    function posterTexture() {
      const [c, g] = canvas(1024, 128);
      g.fillStyle = "#7a7268";
      g.fillRect(0, 0, 1024, 128);
      let x = 0;
      while (x < 1024) {
        const w = rr(40, 80), t = rr(150, 240);
        const pick = rand();
        g.fillStyle = pick < 0.08 ? "#d9a3ad" : pick < 0.13 ? "#b7d99a" : `rgb(${t},${t - 4},${t - 12})`;
        g.save();
        g.translate(x + w / 2, 64);
        g.rotate(rr(-0.05, 0.05));
        g.fillRect(-w / 2, -rr(40, 56), w, rr(80, 110));
        g.fillStyle = "rgba(30,27,24,.55)";
        for (let k = 0; k < 5; k++) g.fillRect(-w / 2 + 6, -38 + k * 14, rr(10, w - 12), k ? 3 : 8);
        g.restore();
        x += w * rr(0.7, 1.05);
      }
      stains(g, 1024, 128, 30, true, 0.2);
      return tex(c);
    }
    function museumTexture() {
      const [c, g] = canvas(512, 512);
      g.fillStyle = "#6f6b66";
      g.fillRect(0, 0, 512, 512);
      stains(g, 512, 512, 40, true, 0.2);
      for (let i = 0; i < 60; i++) {
        const x = rand() * 512, len = rr(80, 400);
        g.fillStyle = `rgba(20,18,16,${rr(0.05, 0.2)})`;
        g.fillRect(x, rr(-50, 100), rr(0.6, 4), len);
      }
      g.save();
      g.translate(256, 250);
      g.rotate(-0.22);
      g.font = 'italic 600 92px "Times New Roman", Georgia, serif';
      g.textAlign = "center";
      g.fillStyle = "rgba(28,25,22,.82)";
      g.fillText("Museum", 0, 0);
      g.restore();
      speckle(g, 512, 512, 5e3, 0.18);
      return tex(c, false);
    }
    function groundGrain() {
      const [c, g] = canvas(256, 256);
      g.fillStyle = "#ffffff";
      g.fillRect(0, 0, 256, 256);
      stains(g, 256, 256, 30, true, 0.1);
      speckle(g, 256, 256, 6e3, 0.2);
      return tex(c);
    }
    function dotTexture() {
      const [c, g] = canvas(64, 64);
      const gr = g.createRadialGradient(32, 32, 0, 32, 32, 30);
      gr.addColorStop(0, "rgba(25,22,20,1)");
      gr.addColorStop(0.55, "rgba(25,22,20,.9)");
      gr.addColorStop(1, "rgba(25,22,20,0)");
      g.fillStyle = gr;
      g.fillRect(0, 0, 64, 64);
      return tex(c, false);
    }
    function inkDisc() {
      const [c, g] = canvas(512, 512);
      g.beginPath();
      g.arc(256, 256, 250, 0, 7);
      g.clip();
      g.fillStyle = "#8f8c88";
      g.fillRect(0, 0, 512, 512);
      stains(g, 512, 512, 30, true, 0.25);
      stains(g, 512, 512, 18, false, 0.2);
      for (let i = 0; i < 5; i++) {
        const x = rr(120, 400), y = rr(60, 260), r = rr(20, 60);
        const gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, "rgba(25,22,20,.7)");
        gr.addColorStop(1, "rgba(25,22,20,0)");
        g.fillStyle = gr;
        g.fillRect(x - r, y - r, r * 2, r * 2);
      }
      speckle(g, 512, 512, 4e3, 0.2);
      return tex(c, false);
    }
    const T = {
      concrete: concreteTexture(ABS ? "#dcd8d0" : "#c7c3bb"),
      concreteDark: concreteTexture(ABS ? "#b9b5ae" : "#9d9891"),
      stone: stoneTexture(),
      shelf: shelfTexture(),
      wood: woodTexture(),
      poster: posterTexture(),
      museum: museumTexture(),
      grain: groundGrain(),
      dot: dotTexture(),
      disc: inkDisc()
    };
    T.grain.repeat.set(5, 5);
    const M = {
      concrete: keep(new THREE.MeshLambertMaterial({ color: 16777215, map: T.concrete })),
      concreteDark: keep(new THREE.MeshLambertMaterial({ color: 16777215, map: T.concreteDark })),
      path: keep(new THREE.MeshLambertMaterial({ color: C.green, map: T.concrete })),
      greenFloor: keep(new THREE.MeshLambertMaterial({ color: 10475386, map: T.concrete })),
      stone: keep(new THREE.MeshLambertMaterial({ color: 16777215, map: T.stone, side: THREE.DoubleSide })),
      plaster: keep(new THREE.MeshLambertMaterial({ color: 14735044, map: T.concrete })),
      roof: keep(new THREE.MeshLambertMaterial({ color: 9072482, flatShading: true })),
      shelf: keep(new THREE.MeshLambertMaterial({ color: 12181660, map: T.shelf })),
      shelfFrame: keep(new THREE.MeshLambertMaterial({ color: 14280908 })),
      glass: keep(new THREE.MeshLambertMaterial({ color: 11854746, transparent: true, opacity: 0.26, depthWrite: false, side: THREE.DoubleSide })),
      wood: keep(new THREE.MeshLambertMaterial({ color: 16777215, map: T.wood, side: THREE.DoubleSide })),
      poster: keep(new THREE.MeshLambertMaterial({ color: 16777215, map: T.poster, side: THREE.DoubleSide })),
      asphalt: keep(new THREE.MeshLambertMaterial({ color: 7828333, map: T.grain })),
      curb: keep(new THREE.MeshLambertMaterial({ color: 13815235 })),
      branch: keep(new THREE.MeshLambertMaterial({ color: C.branch, flatShading: true })),
      scrub: keep(new THREE.MeshLambertMaterial({ color: C.scrub, flatShading: true })),
      figure: keep(new THREE.MeshLambertMaterial({ color: C.green, emissive: 3103252, emissiveIntensity: 0.55 })),
      red: keep(new THREE.MeshLambertMaterial({ color: C.red, emissive: 5900810, emissiveIntensity: 0.5 })),
      museum: keep(new THREE.MeshLambertMaterial({ color: 16777215, map: T.museum })),
      pink: keep(new THREE.MeshBasicMaterial({ color: C.pink, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide, fog: true })),
      purple: keep(new THREE.MeshLambertMaterial({ color: C.purple, emissive: 3809109, emissiveIntensity: 0.35, transparent: true, opacity: 0.88, polygonOffset: true, polygonOffsetFactor: -2 })),
      section: keep(new THREE.MeshLambertMaterial({ color: 2762274, side: THREE.DoubleSide })),
      crane: keep(new THREE.MeshLambertMaterial({ color: 14275786 })),
      car: keep(new THREE.MeshLambertMaterial({ color: 11117724, flatShading: true })),
      disc: keep(new THREE.MeshBasicMaterial({ map: T.disc, transparent: true, opacity: 0.75, depthWrite: false, fog: false })),
      umbrella: keep(new THREE.MeshLambertMaterial({ color: 10935424, flatShading: true, side: THREE.DoubleSide }))
    };
    if (ABS) {
      M.stone = keep(new THREE.MeshLambertMaterial({ color: 15921128, map: T.concrete, side: THREE.DoubleSide }));
      M.plaster = keep(new THREE.MeshLambertMaterial({ color: 16513266, map: T.concrete }));
      M.roof = keep(new THREE.MeshLambertMaterial({ color: 15328733, flatShading: true }));
      M.poster = keep(new THREE.MeshLambertMaterial({ color: 15197147, map: T.concrete, side: THREE.DoubleSide }));
      M.wood = keep(new THREE.MeshLambertMaterial({ color: 14275787, side: THREE.DoubleSide }));
      M.asphalt = keep(new THREE.MeshLambertMaterial({ color: 13223099, map: T.grain }));
      M.curb = keep(new THREE.MeshLambertMaterial({ color: 15657698 }));
      M.branch = keep(new THREE.MeshLambertMaterial({ color: 9078142, flatShading: true }));
      M.crane = keep(new THREE.MeshLambertMaterial({ color: 12565170 }));
      M.section = keep(new THREE.MeshBasicMaterial({ color: 2038808, side: THREE.DoubleSide, fog: false }));
    }
    function add(mesh, parent = group, cast = true, receive = true) {
      if (o.shadows) {
        mesh.castShadow = cast;
        mesh.receiveShadow = receive;
      }
      parent.add(mesh);
      return mesh;
    }
    function box(w, h, d, mat, x = 0, y = 0, z = 0, texScale = 0.45, parent = group) {
      const geo = keep(new THREE.BoxGeometry(w, h, d));
      const uv = geo.attributes.uv;
      const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
      for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) {
        const i = f * 4 + k;
        uv.setXY(i, uv.getX(i) * dims[f][0] * texScale, uv.getY(i) * dims[f][1] * texScale);
      }
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y + h / 2, z);
      return add(m, parent);
    }
    const UP = 2.8;
    const UP_Z0 = -6.3, UP_Z1 = -4.6;
    const LOW_Z0 = 4.4, LOW_Z1 = 6.2;
    const LIB = { x0: 0.6, x1: 2.75, z0: -1.9, z1: 1.5, floor: 1.25 };
    const PATH_HALF = 0.46;
    function pathH(z) {
      if (z <= UP_Z1) return UP;
      if (z < LIB.z0) return lerp(UP, LIB.floor, (z - UP_Z1) / (LIB.z0 - UP_Z1));
      if (z <= LIB.z1) return LIB.floor;
      if (z < LOW_Z0) return lerp(LIB.floor, 0.02, (z - LIB.z1) / (LOW_Z0 - LIB.z1));
      return 0.02;
    }
    function naturalH(x, z) {
      let h;
      if (z < UP_Z0) h = UP + 0.15 * smooth(UP_Z0, -7, z);
      else if (z <= UP_Z1) h = UP;
      else if (z < LOW_Z0) {
        const t = (z - UP_Z1) / (LOW_Z0 - UP_Z1);
        h = UP * (1 - (0.55 * t + 0.45 * smooth(0.15, 0.95, t)));
        const bump = Math.sin(Math.PI * t);
        h += (fbm(x * 0.55 + 3, z * 0.55) - 0.5) * 0.9 * bump + Math.sin(x * 0.7 + 1.3) * 0.12 * bump;
      } else if (z <= LOW_Z1) h = 0;
      else h = -0.25 * smooth(LOW_Z1, 6.6, z);
      return h;
    }
    function terrainH(x, z) {
      let h = naturalH(x, z);
      const dx = Math.max(LIB.x0 - 0.6 - Math.abs(x), Math.abs(x) - LIB.x1, 0);
      const dz = Math.max(LIB.z0 - z, z - LIB.z1, 0);
      const d = Math.hypot(dx, dz);
      if (Math.abs(x) < LIB.x1 + 1.2) h = lerp(LIB.floor - 0.02, h, smooth(0, 0.9, d));
      if (Math.abs(x) < PATH_HALF + 0.08 && z > UP_Z1 - 0.1 && z < LOW_Z0 + 0.1) h = Math.min(h, pathH(z) - 0.06);
      return h;
    }
    {
      const S = 14, N = 84;
      const geo = new THREE.PlaneGeometry(S, S, N, N).toNonIndexed();
      geo.rotateX(-Math.PI / 2);
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) p.setY(i, terrainH(p.getX(i), p.getZ(i)));
      geo.computeVertexNormals();
      const col = new Float32Array(p.count * 3);
      const c = new THREE.Color(), base = new THREE.Color(C.earth), grass = new THREE.Color(10264204), dark = new THREE.Color(8223858);
      for (let f = 0; f < p.count; f += 3) {
        const cx = (p.getX(f) + p.getX(f + 1) + p.getX(f + 2)) / 3;
        const cz = (p.getZ(f) + p.getZ(f + 1) + p.getZ(f + 2)) / 3;
        const n = fbm(cx * 0.9, cz * 0.9);
        c.copy(base).lerp(grass, smooth(0.35, 0.65, n)).lerp(dark, smooth(0.62, 0.8, fbm(cx * 2.3 + 9, cz * 2.3)) * 0.7);
        const j = rr(-0.035, 0.035);
        c.offsetHSL(0, 0, j);
        for (let k = 0; k < 3; k++) col.set([c.r, c.g, c.b], (f + k) * 3);
      }
      geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
      keep(geo);
      if (ABS) {
        const a = new THREE.Color(15855077), b = new THREE.Color(14933716);
        for (let f = 0; f < p.count; f += 3) {
          c.copy(a).lerp(b, rand() * 0.8);
          for (let k = 0; k < 3; k++) col.set([c.r, c.g, c.b], (f + k) * 3);
        }
        geo.attributes.color.needsUpdate = true;
      }
      const mat = keep(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, map: T.grain }));
      if (ABS) {
        mat.onBeforeCompile = (sh) => {
          sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying float vH;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvH = position.y;");
          sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vH;").replace("#include <dithering_fragment>", `#include <dithering_fragment>
            float hh = vH / 0.2; float w = fwidth(hh);
            float ln = 1.0 - smoothstep(0.0, 1.2, abs(fract(hh - 0.5) - 0.5) / max(w, 1e-4));
            float h5 = vH / 1.0; float w5 = fwidth(h5);
            float ln5 = 1.0 - smoothstep(0.0, 1.6, abs(fract(h5 - 0.5) - 0.5) / max(w5, 1e-4));
            gl_FragColor.rgb *= 1.0 - 0.22 * ln - 0.25 * ln5;`);
        };
      }
      add(new THREE.Mesh(geo, mat), group, false, true);
      const half = S / 2, seg = 120;
      const sides = [
        (t) => [-half + t * S, half],
        (t) => [half, half - t * S],
        (t) => [half - t * S, -half],
        (t) => [-half, -half + t * S]
      ];
      for (const fn of sides) {
        const pos = [];
        for (let i = 0; i < seg; i++) {
          const [x0, z0] = fn(i / seg), [x1, z1] = fn((i + 1) / seg);
          const y0 = terrainH(x0, z0), y1 = terrainH(x1, z1), b = -0.7;
          pos.push(x0, y0, z0, x0, b, z0, x1, y1, z1, x1, y1, z1, x0, b, z0, x1, b, z1);
        }
        const g = keep(new THREE.BufferGeometry());
        g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
        g.computeVertexNormals();
        add(new THREE.Mesh(g, M.section), group, false, false);
      }
    }
    function street(z0, z1, y, x0 = -7, x1 = 7) {
      const d = z1 - z0;
      const road = box(x1 - x0, 0.06, d - 0.5, M.asphalt, (x0 + x1) / 2, y - 0.03, (z0 + z1) / 2, 0.3);
      road.castShadow = false;
      box(x1 - x0, 0.09, 0.25, M.curb, (x0 + x1) / 2, y - 0.03, z0 + 0.125, 0.5).castShadow = false;
      box(x1 - x0, 0.09, 0.25, M.curb, (x0 + x1) / 2, y - 0.03, z1 - 0.125, 0.5).castShadow = false;
      const dash = keep(new THREE.BoxGeometry(0.35, 5e-3, 0.04));
      const dm = keep(new THREE.MeshLambertMaterial({ color: 15328472 }));
      const inst = new THREE.InstancedMesh(dash, dm, ABS ? 0 : Math.floor((x1 - x0) / 0.8));
      const m4 = new THREE.Matrix4();
      for (let i = 0; i < inst.count; i++) inst.setMatrixAt(i, m4.makeTranslation(x0 + 0.4 + i * 0.8, y + 5e-3, (z0 + z1) / 2));
      group.add(inst);
    }
    street(UP_Z0, UP_Z1, UP);
    street(LOW_Z0, LOW_Z1, 0);
    function car(x, y, z, dir, tint) {
      const g = new THREE.Group();
      const mat = tint ? keep(new THREE.MeshLambertMaterial({ color: tint, flatShading: true })) : M.car;
      box(0.86, 0.16, 0.36, mat, 0, 0.05, 0, 1, g);
      box(0.5, 0.13, 0.32, mat, -0.04, 0.21, 0, 1, g);
      box(0.48, 0.1, 0.325, keep(new THREE.MeshLambertMaterial({ color: 4012856 })), -0.04, 0.225, 0, 1, g).scale.set(1.01, 0.6, 1);
      const wheel = keep(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 10));
      const wm = keep(new THREE.MeshLambertMaterial({ color: 2302239 }));
      for (const [wx, wz] of [[-0.28, 0.17], [0.28, 0.17], [-0.28, -0.17], [0.28, -0.17]]) {
        const w = new THREE.Mesh(wheel, wm);
        w.rotation.x = Math.PI / 2;
        w.position.set(wx, 0.07, wz);
        g.add(w);
      }
      g.position.set(x, y, z);
      g.rotation.y = dir;
      group.add(g);
      return g;
    }
    const cars = [];
    if (!ABS) {
      [[-5.2, 0.6], [-2.4, 0.6], [1.6, 0.6], [4.8, 0.6]].forEach(([x], i) => cars.push({ g: car(x, 0, 4.95, 0, i === 2 ? 9281443 : null), lane: 4.95, dir: 1, speed: 0.55 + i * 0.07 }));
      [[-3.6], [3.2]].forEach(([x]) => cars.push({ g: car(x, 0, 5.65, Math.PI, null), lane: 5.65, dir: -1, speed: 0.6 }));
      [[-5.8], [4]].forEach(([x], i) => cars.push({ g: car(x, UP, -5.45 + i * 0.3, i ? Math.PI : 0, null), lane: null, dir: 0, speed: 0 }));
    }
    if (!ABS) {
      const pole = keep(new THREE.CylinderGeometry(0.018, 0.025, 0.9, 6));
      const head = keep(new THREE.SphereGeometry(0.05, 8, 6));
      const pm = keep(new THREE.MeshLambertMaterial({ color: 3815219 }));
      for (let x = -6.2; x < 7; x += 1.8) {
        const p = add(new THREE.Mesh(pole, pm));
        p.position.set(x, 0.45, LOW_Z0 + 0.15);
        const h = add(new THREE.Mesh(head, pm));
        h.position.set(x, 0.92, LOW_Z0 + 0.15);
      }
    }
    {
      const geo = keep(new THREE.BoxGeometry(1, 1, 1));
      geo.translate(0, 0.5, 0);
      const steps = [];
      const run = (z0, z1, h0, h1) => {
        const n = Math.max(1, Math.round((z1 - z0) / 0.15));
        const tr = (z1 - z0) / n, rise = (h0 - h1) / n;
        for (let k = 0; k < n; k++) steps.push([z0 + tr * (k + 0.5), tr, h0 - rise * (k + 1)]);
      };
      run(UP_Z1, LIB.z0, UP, LIB.floor);
      run(LIB.z1, LOW_Z0, LIB.floor, 0.02);
      const inst = new THREE.InstancedMesh(geo, M.path, steps.length);
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3();
      steps.forEach(([z, tr, top], i) => {
        const bottom = Math.min(top - 0.12, terrainH(0, z) - 0.1);
        inst.setMatrixAt(i, m4.compose(v.set(0, bottom, z), q, s.set(PATH_HALF * 2, top - bottom, tr + 4e-3)));
      });
      if (o.shadows) {
        inst.castShadow = true;
        inst.receiveShadow = true;
      }
      group.add(inst);
      box(PATH_HALF * 2 + 1.2, 0.1, LIB.z1 - LIB.z0 + 0.2, M.path, 0, LIB.floor - 0.1, (LIB.z0 + LIB.z1) / 2, 0.45);
      for (const sgn of [-1, 1]) {
        const pos = [];
        const x = sgn * (PATH_HALF + 0.04);
        const zs = [];
        for (let z = UP_Z1; z <= LOW_Z0; z += 0.1) zs.push(z);
        for (let i = 0; i < zs.length - 1; i++) {
          const za = zs[i], zb = zs[i + 1];
          if (za > LIB.z0 - 0.05 && zb < LIB.z1 + 0.05) continue;
          const ta = Math.max(naturalH(x + sgn * 0.5, za), pathH(za) + 0.12) + 0.04;
          const tb = Math.max(naturalH(x + sgn * 0.5, zb), pathH(zb) + 0.12) + 0.04;
          const ba = pathH(za) - 0.3, bb = pathH(zb) - 0.3;
          pos.push(x, ba, za, x, ta, za, x, bb, zb, x, bb, zb, x, ta, za, x, tb, zb);
        }
        const g = keep(new THREE.BufferGeometry());
        g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
        const uvs = [];
        for (let i = 0; i < pos.length; i += 3) uvs.push(pos[i + 2] * 0.45, pos[i + 1] * 0.45);
        g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
        g.computeVertexNormals();
        const wm = keep(M.concrete.clone());
        wm.side = THREE.DoubleSide;
        add(new THREE.Mesh(g, wm));
      }
    }
    const interiorFigureSpots = [];
    function wing(sgn) {
      const g = new THREE.Group();
      group.add(g);
      const xi = sgn * LIB.x0, xo = sgn * LIB.x1, cx = (xi + xo) / 2, w = LIB.x1 - LIB.x0;
      const zc = (LIB.z0 + LIB.z1) / 2, len = LIB.z1 - LIB.z0;
      const f0 = LIB.floor, f1 = f0 + 0.78, f2 = f1 + 0.78;
      const t = 0.08;
      box(w, t, len, M.greenFloor, cx, f0 - t, zc, 0.45, g);
      box(w + 0.1, t, len + 0.1, M.concrete, cx, f1 - t / 2, zc, 0.45, g);
      box(w + 0.16, t + 0.02, len + 0.16, M.concrete, cx, f2, zc, 0.45, g);
      box(0.1, f2 - f0, len, M.concrete, xo - sgn * 0.05, f0, zc, 0.45, g);
      box(w, f2 - f0, 0.1, M.concrete, cx, f0, LIB.z0 + 0.05, 0.45, g);
      box(w, 0.22, 0.1, M.concrete, cx, f2 - 0.22, LIB.z1 - 0.05, 0.45, g);
      box(0.12, f2 - f0, 0.1, M.concrete, xo - sgn * 0.06, f0, LIB.z1 - 0.05, 0.45, g);
      const southGlass = new THREE.Mesh(keep(new THREE.PlaneGeometry(w - 0.12, f2 - f0 - 0.22)), M.glass);
      southGlass.position.set(cx - sgn * 0.06, f0 + (f2 - f0 - 0.22) / 2, LIB.z1 - 0.05);
      g.add(southGlass);
      const glass = new THREE.Mesh(keep(new THREE.PlaneGeometry(len, f2 - f0)), M.glass);
      glass.rotation.y = Math.PI / 2;
      glass.position.set(xi, (f0 + f2) / 2, zc);
      g.add(glass);
      for (let z = LIB.z0 + 0.34; z < LIB.z1 - 0.1; z += 0.34) box(0.04, f2 - f0, 0.04, M.concreteDark, xi, f0, z, 1, g);
      for (const fy of [f0, f1]) {
        const sh = new THREE.Mesh(keep(new THREE.PlaneGeometry(len - 0.12, 0.62)), M.shelf);
        M.shelf.map.repeat.set(3, 1);
        sh.rotation.y = -sgn * Math.PI / 2;
        sh.position.set(xo - sgn * 0.11, fy + 0.33, zc);
        g.add(sh);
        for (let z = LIB.z0 + 0.45; z < LIB.z1 - 0.35; z += 0.55) {
          const unit = new THREE.Group();
          const sw = w * 0.5;
          box(sw, 0.5, 0.12, M.shelfFrame, 0, 0, 0, 1, unit);
          for (const face of [1, -1]) {
            const p = new THREE.Mesh(keep(new THREE.PlaneGeometry(sw - 0.04, 0.46)), M.shelf);
            p.position.set(0, 0.25, face * 0.062);
            if (face < 0) p.rotation.y = Math.PI;
            unit.add(p);
          }
          unit.position.set(xo - sgn * (0.3 + sw / 2), fy, z);
          g.add(unit);
        }
        interiorFigureSpots.push([xi + sgn * 0.35, fy, zc - 0.6], [xi + sgn * 0.3, fy, zc + 0.5]);
      }
      return g;
    }
    wing(-1);
    wing(1);
    {
      const f1 = LIB.floor + 0.78, zc = -0.15, len = 1.1;
      box(LIB.x0 * 2 + 0.02, 0.09, len, M.concrete, 0, f1 - 0.09, zc, 0.45);
      const gl = new THREE.Mesh(keep(new THREE.BoxGeometry(LIB.x0 * 2, 0.74, len)), M.glass);
      gl.position.set(0, f1 + 0.37, zc);
      group.add(gl);
      box(LIB.x0 * 2 + 0.02, 0.08, len, M.concrete, 0, f1 + 0.74, zc, 0.45);
      const sh = new THREE.Mesh(keep(new THREE.PlaneGeometry(LIB.x0 * 2 - 0.1, 0.5)), M.shelf);
      sh.position.set(0, f1 + 0.27, zc - len / 2 + 0.06);
      group.add(sh);
      interiorFigureSpots.push([0.15, f1, zc + 0.1]);
    }
    {
      const roofY2 = LIB.floor + 1.56 + 0.1;
      const zA = UP_Z1, zB = LIB.z0 - 0.05, x0 = LIB.x0 + 0.25, x1 = LIB.x1 - 0.35;
      box(x1 - x0, 0.07, zB - zA, M.path, (x0 + x1) / 2, Math.min(UP, roofY2) - 0.07, (zA + zB) / 2, 0.45);
      for (let z = zA + 0.5; z < zB; z += 0.9) {
        for (const x of [x0 + 0.1, x1 - 0.1]) {
          const base = terrainH(x, z);
          box(0.07, UP - base, 0.07, M.concreteDark, x, base, z, 1);
        }
      }
      const pole = add(new THREE.Mesh(keep(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 6)), M.crane));
      pole.position.set(1.7, roofY2 + 0.21, 0.4);
      const canopy = add(new THREE.Mesh(keep(new THREE.ConeGeometry(0.34, 0.1, 10, 1, true)), M.umbrella));
      canopy.position.set(1.7, roofY2 + 0.44, 0.4);
      box(0.3, 0.02, 0.3, M.crane, 1.7, roofY2 + 0.14, 0.4, 1);
    }
    {
      const zf = UP_Z1 + 0.25, x0 = -6.9, x1 = -0.75;
      const post = keep(new THREE.BoxGeometry(0.05, 0.5, 0.05));
      const inst = new THREE.InstancedMesh(post, M.wood, Math.floor((x1 - x0) / 0.42) * 2);
      const m4 = new THREE.Matrix4();
      let k = 0;
      for (let x = x0; x < x1 && k < inst.count - 1; x += 0.42) {
        inst.setMatrixAt(k++, m4.makeTranslation(x, UP + 0.25, zf));
        inst.setMatrixAt(k++, m4.makeTranslation(x, UP + 0.25, zf + 0.45));
      }
      inst.count = k;
      if (o.shadows) inst.castShadow = true;
      group.add(inst);
      const roof = box(x1 - x0, 0.03, 0.62, M.wood, (x0 + x1) / 2, UP + 0.5, zf + 0.22, 0.8);
      roof.rotation.x = -0.08;
      const fence = new THREE.Mesh(keep(new THREE.PlaneGeometry(x1 - x0, 0.42)), M.poster);
      M.poster.map.repeat.set(2.5, 1);
      fence.position.set((x0 + x1) / 2, UP + 0.24, zf + 0.47);
      add(fence);
    }
    function ruin(x, z, w, d, floors, rot, missingSide = -1) {
      const g = new THREE.Group();
      const base = Math.min(terrainH(x - w / 2, z - d / 2), terrainH(x + w / 2, z + d / 2), terrainH(x, z)) - 0.1;
      const fh = 0.62, H = floors * fh + 0.1;
      const wallGeo = (len) => {
        const s = new THREE.Shape();
        s.moveTo(0, 0);
        s.lineTo(len, 0);
        const pts = 7;
        for (let i = pts; i >= 0; i--) {
          const px = i / pts * len;
          const broken = rand() < 0.55 ? rr(0, fh * 1.4) : 0;
          s.lineTo(px, H - broken - (i % 2 ? rr(0, 0.12) : 0));
        }
        s.lineTo(0, 0);
        for (let f = 0; f < floors; f++) {
          for (let wx = 0.2; wx < len - 0.25; wx += 0.42) {
            if (rand() < 0.15) continue;
            const y0 = f * fh + 0.18, y1 = y0 + 0.32;
            if (y1 > H - fh * 1.5 && rand() < 0.6) continue;
            const hole = new THREE.Path();
            hole.moveTo(wx, y0);
            hole.lineTo(wx + 0.18, y0);
            hole.lineTo(wx + 0.18, y1);
            hole.lineTo(wx, y1);
            hole.lineTo(wx, y0);
            s.holes.push(hole);
          }
        }
        const geo = keep(new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: false }));
        const uv = geo.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.5, uv.getY(i) * 0.5);
        return geo;
      };
      const sides = [[w, 0, 0, 0], [d, w, 0, -Math.PI / 2], [w, w, d, Math.PI], [d, 0, d, Math.PI / 2]];
      sides.forEach(([len, px, pz, ry], i) => {
        if (i === missingSide) return;
        const m = new THREE.Mesh(wallGeo(len), M.stone);
        m.position.set(px - w / 2, 0, pz - d / 2);
        m.rotation.y = ry;
        add(m, g);
      });
      for (let f = 1; f < floors; f++) {
        const sw = w * rr(0.4, 0.95);
        const s = box(sw, 0.05, d * rr(0.5, 0.95), M.concreteDark, -w / 2 + sw / 2 + 0.05, f * 0.62, rr(-0.1, 0.1), 0.6, g);
        s.rotation.z = rr(-0.08, 0.05);
      }
      g.position.set(x, base, z);
      g.rotation.y = rot;
      group.add(g);
      return g;
    }
    ruin(4.7, 2.4, 1.3, 1, 3, 0.25, 2);
    ruin(-4.6, 2.2, 1.1, 1.2, 2, -0.3, 1);
    ruin(5.4, -2.3, 1.2, 1.1, 5, 0.12, 3);
    ruin(-6, -1, 0.9, 1, 3, 0.5);
    ruin(2.6, 3.4, 0.8, 0.7, 2, -0.6, 0);
    {
      const x = -3.4, z = -3.35, w = 1.3, d = 0.95;
      const base = terrainH(x, z) - 0.15;
      const g = new THREE.Group();
      box(w, 0.85, d, M.plaster, 0, 0, 0, 0.45, g);
      const roofGeo = keep(new THREE.ConeGeometry(1, 0.42, 4, 1));
      roofGeo.rotateY(Math.PI / 4);
      roofGeo.scale(w * 0.78, 1, d * 0.78);
      const roof = add(new THREE.Mesh(roofGeo, M.roof), g);
      roof.position.y = 0.85 + 0.21;
      const win = keep(new THREE.MeshLambertMaterial({ color: 4012597 }));
      for (let i = 0; i < 3; i++) box(0.16, 0.26, 0.02, win, -0.4 + i * 0.4, 0.35, d / 2 + 5e-3, 1, g);
      g.position.set(x, base, z);
      g.rotation.y = 0.05;
      group.add(g);
    }
    {
      for (const [x, z, w, d, h] of [[5.6, -6.6, 1.3, 0.8, 7.5], [3.9, -6.7, 0.9, 0.7, 5.2], [-1.8, -6.75, 1.6, 0.5, 2.2], [-5.6, -6.7, 1.4, 0.6, 1.6], [-3.6, -6.7, 1, 0.6, 1.3]]) {
        box(w, h, d, M.concrete, x, UP + 0.12, z, 0.45);
      }
    }
    const pinkBeam = (() => {
      const x = 1.7, z = -6.25;
      const mono = box(1.5, 1.6, 0.6, M.museum, x, UP + 0.12, z, 0.45);
      const uv = mono.geometry.attributes.uv;
      for (let k = 0; k < 4; k++) {
        const i = 16 + k;
        uv.setXY(i, k % 2, k < 2 ? 1 : 0);
      }
      mono.material = [M.concreteDark, M.concreteDark, M.concreteDark, M.concreteDark, M.museum, M.concreteDark];
      const beam = new THREE.Mesh(keep(new THREE.BoxGeometry(1.5, 9, 0.6)), M.pink);
      beam.position.set(x, UP + 1.72 + 4.5, z);
      group.add(beam);
      return beam;
    })();
    const craneTop = (() => {
      const x = 6.1, z = 0.8, base = terrainH(x, z) - 0.05, H = 6.2;
      const g = new THREE.Group();
      g.position.set(x, base, z);
      group.add(g);
      const leg = keep(new THREE.BoxGeometry(0.025, 1, 0.025));
      leg.translate(0, 0.5, 0);
      const legs = new THREE.InstancedMesh(leg, M.crane, 4 + Math.ceil(H / 0.3) * 4);
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3();
      let k = 0;
      const a = 0.09;
      for (const [cx, cz] of [[-a, -a], [a, -a], [a, a], [-a, a]]) legs.setMatrixAt(k++, m4.compose(v.set(cx, 0, cz), q, s.set(1, H, 1)));
      const diag = Math.hypot(a * 2, 0.3), ang = Math.atan2(a * 2, 0.3);
      for (let y = 0; y < H - 0.3; y += 0.3) {
        const faces = [[0, -a, 0, 1], [0, a, 0, -1], [-a, 0, 1, 0], [a, 0, -1, 0]];
        faces.forEach(([fx, fz], i) => {
          const e = new THREE.Euler(i < 2 ? 0 : i === 2 ? ang : -ang, 0, i < 2 ? i === 0 ? -ang : ang : 0);
          q.setFromEuler(e);
          legs.setMatrixAt(k++, m4.compose(v.set(i < 2 ? i === 0 ? -a : a : fx, y, i < 2 ? fz : i === 2 ? -a : a), q, s.set(1, diag, 1)));
        });
      }
      legs.count = k;
      q.identity();
      if (o.shadows) legs.castShadow = true;
      g.add(legs);
      const top = new THREE.Group();
      top.position.y = H;
      g.add(top);
      box(5.2, 0.12, 0.14, M.crane, -1.9, 0, 0, 1, top);
      box(1.2, 0.2, 0.22, M.concreteDark, 0.95, -0.02, 0, 1, top);
      box(0.06, 0.7, 0.06, M.crane, 0, 0, 0, 1, top);
      box(0.22, 0.22, 0.22, keep(new THREE.MeshLambertMaterial({ color: 6052437 })), 0.12, -0.25, 0.14, 1, top);
      const cable = new THREE.Mesh(keep(new THREE.CylinderGeometry(4e-3, 4e-3, 2.2, 3)), M.branch);
      cable.position.set(-3.4, -1.1, 0);
      top.add(cable);
      top.rotation.y = 0.5;
      return top;
    })();
    {
      const cyl = keep(new THREE.CylinderGeometry(0.55, 1, 1, 5, 1));
      cyl.translate(0, 0.5, 0);
      const mats = [];
      const up = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3(), m4 = new THREE.Matrix4();
      const grow = (pos, dir, len, rad, depth) => {
        q.setFromUnitVectors(up, dir);
        mats.push(m4.compose(pos, q, s.set(rad, len, rad)).clone());
        if (depth === 0) return;
        const end = pos.clone().addScaledVector(dir, len);
        const n2 = depth > 2 ? 2 : 3;
        for (let i = 0; i < n2; i++) {
          const d = dir.clone().add(new THREE.Vector3(rr(-0.75, 0.75), rr(0.1, 0.55), rr(-0.75, 0.75))).normalize();
          grow(end, d, len * rr(0.6, 0.78), rad * 0.62, depth - 1);
        }
      };
      const spots = [];
      for (let i = 0; i < 70 && spots.length < 30; i++) {
        const x = rr(-6.6, 6.6), z = rr(-4.3, 4.2);
        if (Math.abs(x) < LIB.x1 + 0.4 && z > LIB.z0 - 0.6 && z < LIB.z1 + 0.6) continue;
        if (Math.abs(x) < 0.9) continue;
        if (Math.abs(x) < 1.7 && z > LIB.z1) continue;
        if (x > -5.6 && x < -1.4 && z < -2.4) continue;
        if (x > LIB.x0 && x < LIB.x1 && z < LIB.z0) continue;
        spots.push([x, z]);
      }
      spots.push([-6.4, -6.9], [-3.2, -6.9], [2.5, -6.9], [-1, 6.7], [2.2, 6.75], [-4.5, 6.8], [5.5, 6.7]);
      for (const [x, z] of spots) grow(new THREE.Vector3(x, terrainH(x, z) - 0.05, z), new THREE.Vector3(rr(-0.1, 0.1), 1, rr(-0.1, 0.1)).normalize(), rr(0.55, 0.9), rr(0.035, 0.055), 4);
      const trees = new THREE.InstancedMesh(cyl, M.branch, mats.length);
      mats.forEach((m, i) => trees.setMatrixAt(i, m));
      if (o.shadows) trees.castShadow = true;
      group.add(trees);
      const ico = keep(new THREE.IcosahedronGeometry(1, 1));
      const n = ABS ? 0 : 260;
      const scrub = new THREE.InstancedMesh(ico, M.scrub, n);
      const col = new THREE.Color();
      let k = 0;
      for (let i = 0; i < n * 3 && k < n; i++) {
        const x = rr(-6.8, 6.8), z = rr(-4.5, 4.3);
        if (Math.abs(x) < 0.75 || Math.abs(x) < 1.4 && z > 3) continue;
        if (Math.abs(x) < LIB.x1 + 0.1 && z > LIB.z0 - 0.1 && z < LIB.z1 + 0.1) continue;
        const r = rr(0.06, 0.16);
        scrub.setMatrixAt(k, m4.compose(v.set(x, terrainH(x, z) + r * 0.2, z), q.setFromEuler(new THREE.Euler(rr(0, 3), rr(0, 3), 0)), s.set(r * rr(1, 1.6), r * rr(0.5, 0.9), r * rr(1, 1.5))));
        scrub.setColorAt(k, col.setHex(C.scrub).offsetHSL(rr(-0.03, 0.03), 0, rr(-0.1, 0.08)));
        k++;
      }
      scrub.count = k;
      if (o.shadows) {
        scrub.castShadow = true;
        scrub.receiveShadow = true;
      }
      group.add(scrub);
    }
    function trail(pts, width) {
      const curve = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)));
      const seg = 90, pos = [], idx = [];
      for (let i = 0; i <= seg; i++) {
        const t = i / seg, p = curve.getPoint(t), tg = curve.getTangent(t);
        const nx = -tg.z, nz = tg.x, l = Math.hypot(nx, nz) || 1;
        const ww = width * (0.75 + 0.5 * vnoise(i * 0.4, 3));
        for (const sgn of [-1, 1]) {
          const x = p.x + nx / l * ww * sgn, z = p.z + nz / l * ww * sgn;
          pos.push(x, terrainH(x, z) + 0.035, z);
        }
        if (i < seg) {
          const a = i * 2;
          idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        }
      }
      const g = keep(new THREE.BufferGeometry());
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      add(new THREE.Mesh(g, M.purple), group, false, true);
    }
    trail([[3.6, LOW_Z0 - 0.15], [3.3, 3.2], [4.1, 1.6], [3.4, 0.2], [3.9, -1.6], [3.3, -3.4], [3.6, UP_Z1 + 0.15]], 0.09);
    trail([[-2, LOW_Z0 - 0.15], [-2.6, 3], [-3.3, 1.7], [-2.6, 0.2], [-3.1, -1.4], [-2.4, -2.6], [-1.6, UP_Z1 + 0.15]], 0.08);
    trail([[3.9, -1.6], [5, -0.6], [6.4, -0.9]], 0.06);
    const disc = new THREE.Mesh(keep(new THREE.CircleGeometry(3.2, 48)), M.disc);
    disc.position.set(-1.2, 5.6, -7.4);
    disc.renderOrder = -1;
    group.add(disc);
    const flock = (() => {
      const n = 240;
      const pos = new Float32Array(n * 3), seedArr = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        const r = Math.pow(rand(), 0.6) * 1.4;
        const a = rand() * 6.283;
        seedArr.set([Math.cos(a) * r * 1.5, rr(-0.6, 0.6) * (1.4 - r * 0.5), Math.sin(a) * r], i * 3);
      }
      const g = keep(new THREE.BufferGeometry());
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const sizes = new Float32Array(n);
      const m = keep(new THREE.PointsMaterial({ map: T.dot, size: 0.09, transparent: true, depthWrite: false, alphaTest: 0.05, sizeAttenuation: true, color: 2762274 }));
      const pts = new THREE.Points(g, m);
      pts.position.set(3.2, 6.2, -2.6);
      group.add(pts);
      return { pts, pos, seed: seedArr, n, sizes };
    })();
    const SIL = {
      stand: [[-0.09, 0], [-0.03, 0], [0, 0.44], [0.03, 0], [0.09, 0], [0.08, 0.5], [0.12, 0.47], [0.135, 0.76], [0.09, 0.83], [0.03, 0.85], [-0.03, 0.85], [-0.09, 0.83], [-0.135, 0.76], [-0.12, 0.47], [-0.08, 0.5]],
      walk: [[-0.2, 0], [-0.13, 0], [0, 0.42], [0.11, 0], [0.18, 0], [0.08, 0.5], [0.15, 0.5], [0.12, 0.62], [0.09, 0.83], [0.03, 0.85], [-0.03, 0.85], [-0.09, 0.83], [-0.15, 0.6], [-0.08, 0.53]],
      sit: [[-0.09, 0.22], [0.12, 0.22], [0.12, 0], [0.19, 0], [0.19, 0.3], [0.07, 0.33], [0.09, 0.52], [0.08, 0.6], [0.03, 0.62], [-0.03, 0.62], [-0.08, 0.6], [-0.1, 0.4]]
    };
    const silGeo = {};
    for (const [k, pts] of Object.entries(SIL)) {
      const body = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
      const head = new THREE.Shape();
      const hy = k === "sit" ? 0.7 : 0.93;
      head.absarc(0, hy, 0.075, 0, Math.PI * 2, false);
      const geo = keep(new THREE.ExtrudeGeometry([body, head], { depth: 0.045, bevelEnabled: false, curveSegments: 8 }));
      geo.translate(0, 0, -0.0225);
      silGeo[k] = geo;
    }
    const figures = [];
    const H_PERSON = 0.36;
    function person(kind, x, y, z, mat = M.figure, scale = 1) {
      if (!o.figures) return null;
      const m = new THREE.Mesh(silGeo[kind], mat);
      m.scale.setScalar(H_PERSON * scale * rr(0.92, 1.08));
      m.position.set(x, y, z);
      m.rotation.y = rr(-0.5, 0.5);
      add(m, group, true, false);
      figures.push(m);
      return m;
    }
    person("stand", -0.15, LIB.floor, -0.9);
    person("walk", 0.2, LIB.floor, 0.7);
    person("sit", -0.7, LIB.floor, 1.45);
    person("sit", -0.5, LIB.floor, 1.45);
    person("sit", 0.75, LIB.floor, 1.45);
    person("stand", 0.25, LIB.floor, 1.15);
    person("stand", -1.4, LIB.floor, 1.75);
    for (const spot of interiorFigureSpots) person(rand() < 0.5 ? "sit" : "stand", ...spot);
    const roofY = LIB.floor + 1.66;
    person("sit", 1.55, roofY, 0.45);
    person("sit", 1.85, roofY, 0.35);
    person("stand", 2.2, roofY, -0.8);
    person("walk", 1.4, UP, -3.6);
    person("stand", -1.9, roofY, -1);
    person("sit", -1.2, roofY, 1.3);
    person("walk", -1.2, 0, 4.25);
    person("stand", 1.3, 0, 4.3);
    person("walk", -2.7, UP, -4.75);
    person("stand", -0.9, UP, -4.8);
    const movers = [];
    for (let i = 0; i < 5; i++) {
      const m = person("walk", rr(-0.25, 0.25), 0, 0);
      if (m) movers.push({ m, phase: i / 5, speed: rr(0.025, 0.04), dir: i % 2 ? 1 : -1, x: m.position.x });
    }
    const redOne = person("stand", 1.95, UP, -5.3, M.red, 1.05);
    if (redOne) redOne.userData.fixedYaw = Math.PI;
    let sun = null;
    if (o.lights) {
      const hemi = new THREE.HemisphereLight(16446696, 9077880, 1.6);
      group.add(hemi);
      sun = new THREE.DirectionalLight(16774114, 2.3);
      sun.position.set(-7, 12, 8);
      sun.target.position.set(0, 1, 0);
      group.add(sun, sun.target);
      if (o.shadows) {
        sun.castShadow = true;
        sun.shadow.mapSize.set(2048, 2048);
        const sc = sun.shadow.camera;
        sc.left = -11;
        sc.right = 11;
        sc.top = 11;
        sc.bottom = -11;
        sc.near = 1;
        sc.far = 40;
        sun.shadow.bias = -6e-4;
        sun.shadow.normalBias = 0.02;
        sun.shadow.radius = 3;
      }
    }
    const V = (p, t) => ({ pos: new THREE.Vector3(...p), target: new THREE.Vector3(...t) });
    const views = {
      overview: V([10.5, 9.5, 13.5], [0, 1.4, 0]),
      barrier: V([1.05, UP + 0.55, -0.6], [1.8, UP + 1.15, -6.25]),
      hill: V([8.2, 2.6, 6.2], [2.8, 1.2, -1.2]),
      bundle: V([0.05, 0.95, 7.2], [0, 1.75, -1.5]),
      section: V([15, 1.9, 0], [0, 1.6, 0])
    };
    const anchors = {
      book: new THREE.Vector3(-2.2, 4.4, 2.4),
      // suggested spot for the landing page's floating thesis book
      plaza: new THREE.Vector3(0, LIB.floor, 0),
      museum: new THREE.Vector3(1.7, UP, -6.25)
    };
    const camLocal = new THREE.Vector3();
    let active = true;
    function update(time = 0, dt = 0.016, camera = null) {
      if (!active) return;
      if (camera) {
        group.updateMatrixWorld();
        camLocal.copy(camera.position);
        group.worldToLocal(camLocal);
        for (const f of figures) {
          if (f.userData.fixedYaw !== void 0) {
            f.rotation.y = f.userData.fixedYaw;
            continue;
          }
          f.rotation.y = Math.atan2(camLocal.x - f.position.x, camLocal.z - f.position.z);
        }
      }
      for (const mv of movers) {
        let u = (mv.phase + time * mv.speed) % 1;
        if (mv.dir < 0) u = 1 - u;
        const z = lerp(UP_Z1 - 0.2, LOW_Z0 + 0.25, u);
        mv.m.position.set(mv.x, pathH(z), z);
      }
      for (const c of cars) {
        if (!c.dir) continue;
        c.g.position.x += c.dir * c.speed * dt;
        if (c.g.position.x > 7.3) c.g.position.x = -7.3;
        if (c.g.position.x < -7.3) c.g.position.x = 7.3;
        c.g.visible = Math.abs(c.g.position.x) < 6.6;
      }
      craneTop.rotation.y = 0.5 + Math.sin(time * 0.07) * 0.7;
      M.pink.opacity = 0.26 + Math.sin(time * 0.8) * 0.06;
      const p = flock.pos, s = flock.seed;
      for (let i = 0; i < flock.n; i++) {
        const a = time * 0.25 + i * 0.37;
        p[i * 3] = s[i * 3] + Math.sin(a) * 0.25 + Math.sin(time * 0.11) * 0.6;
        p[i * 3 + 1] = s[i * 3 + 1] + Math.cos(a * 1.3) * 0.12;
        p[i * 3 + 2] = s[i * 3 + 2] + Math.cos(a * 0.8) * 0.2;
      }
      flock.pts.geometry.attributes.position.needsUpdate = true;
    }
    update(0, 0);
    const cut = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0.12);
    const cutWorld = new THREE.Plane();
    let sectionOn = false;
    function setSection(on) {
      sectionOn = !!on;
      group.updateMatrixWorld();
      cutWorld.copy(cut).applyMatrix4(group.matrixWorld);
      const seen = /* @__PURE__ */ new Set();
      group.traverse((obj) => {
        if (obj === disc) return;
        const mats = Array.isArray(obj.material) ? obj.material : obj.material ? [obj.material] : [];
        for (const m of mats) {
          if (seen.has(m)) continue;
          seen.add(m);
          m.clippingPlanes = sectionOn ? [cutWorld] : null;
          m.clipShadows = true;
          m.needsUpdate = true;
        }
      });
    }
    function setActive(v) {
      active = !!v;
      group.visible = active;
    }
    function dispose() {
      group.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
      });
      for (const d of disposables) d.dispose && d.dispose();
      group.removeFromParent();
    }
    return { group, views, anchors, update, setActive, setSection, dispose, sun, heightAt: terrainH };
  }

  // src/iife.js
  window.ThesisScene = { createThesisScene };
})();
