import * as THREE from 'three';

const sm01 = x => {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
};

const lin = c => c.map(v => Math.pow(Math.max(0.01, Math.min(1, v)), 2.2));

// ───────────────────────── 1. 高对比暖调影棚日光环境贴图（立体光影、不发灰发白） ─────────────────────────
export function createWarmStudioEnv(pmrem) {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x2d231c);

  // 深暖灰影棚穹顶：给高光、金属和透明袋提供暗部反差，避免画面整体发白发雾
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(18, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0x4a3b30, side: THREE.BackSide })
  );
  envScene.add(dome);

  // 左上主柔光窗（清晰窗格高光，凸显糖衣、金砖与塑料袋折痕反光）
  const winLight = new THREE.Mesh(
    new THREE.PlaneGeometry(7.2, 6.2),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(3.6, 3.35, 3.0), side: THREE.DoubleSide })
  );
  winLight.position.set(-5.4, 6.8, 3.6);
  winLight.lookAt(0, 0, 0);
  envScene.add(winLight);

  // 右后侧轮廓勾边柔光灯
  const lamp = new THREE.Mesh(
    new THREE.CircleGeometry(3.4, 24),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.02, 1.62), side: THREE.DoubleSide })
  );
  lamp.position.set(6.2, 4.2, -2.6);
  lamp.lookAt(0, 0, 0);
  envScene.add(lamp);

  // 底部胡桃木桌面漫反射
  const bounce = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.MeshBasicMaterial({ color: 0x7b5b40, side: THREE.DoubleSide })
  );
  bounce.position.set(0, -3.5, 0);
  bounce.rotation.x = -Math.PI * 0.5;
  envScene.add(bounce);

  const rt = pmrem.fromScene(envScene, 0.04);
  envScene.traverse(o => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) o.material.dispose();
  });
  return rt.texture;
}

// ───────────────────────── 2. 手工裹蜡微纹理贴图 ─────────────────────────
let _waxMapsCache = null;

export function createWaxSurfaceMaps() {
  if (_waxMapsCache) return _waxMapsCache;
  const S = 512;
  const bcv = document.createElement('canvas');
  bcv.width = bcv.height = S;
  const bg = bcv.getContext('2d');

  const rcv = document.createElement('canvas');
  rcv.width = rcv.height = S;
  const rg = rcv.getContext('2d');

  let seed = 137;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  bg.fillStyle = '#808080';
  bg.fillRect(0, 0, S, S);
  rg.fillStyle = '#626262';
  rg.fillRect(0, 0, S, S);

  for (let i = 0; i < 32; i++) {
    const x = rnd() * S, y = rnd() * S;
    const w = 16 + rnd() * 34, h = 80 + rnd() * 210;
    const grd = bg.createRadialGradient(x, y, 2, x, y + h * 0.3, w * 1.4);
    grd.addColorStop(0, 'rgba(205,205,205,0.14)');
    grd.addColorStop(1, 'rgba(128,128,128,0)');
    bg.fillStyle = grd;
    bg.beginPath();
    bg.ellipse(x, y + h * 0.25, w, h * 0.5, 0, 0, Math.PI * 2);
    bg.fill();
  }

  for (let i = 0; i < 1800; i++) {
    const x = rnd() * S, y = rnd() * S, r = 0.7 + rnd() * 1.8;
    const bright = rnd() < 0.52;
    bg.fillStyle = bright ? 'rgba(195,195,195,0.07)' : 'rgba(78,78,78,0.06)';
    bg.beginPath();
    bg.arc(x, y, r, 0, Math.PI * 2);
    bg.fill();
    rg.fillStyle = bright ? 'rgba(130,130,130,0.09)' : 'rgba(65,65,65,0.08)';
    rg.beginPath();
    rg.arc(x, y, r * 1.1, 0, Math.PI * 2);
    rg.fill();
  }

  const bumpMap = new THREE.CanvasTexture(bcv);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);
  bumpMap.anisotropy = 4;

  const roughnessMap = new THREE.CanvasTexture(rcv);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2, 2);
  roughnessMap.anisotropy = 4;

  _waxMapsCache = { bumpMap, roughnessMap };
  return _waxMapsCache;
}

// ───────────────────────── 2.1 足金大金砖金属拉丝凹凸与粗糙度贴图 ─────────────────────────
let _brushedGoldCache = null;

export function createBrushedGoldMaps() {
  if (_brushedGoldCache) return _brushedGoldCache;
  const S = 512;
  const bcv = document.createElement('canvas');
  bcv.width = bcv.height = S;
  const bg = bcv.getContext('2d');

  const rcv = document.createElement('canvas');
  rcv.width = rcv.height = S;
  const rg = rcv.getContext('2d');

  let seed = 521;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  bg.fillStyle = '#808080';
  bg.fillRect(0, 0, S, S);
  rg.fillStyle = '#383838';
  rg.fillRect(0, 0, S, S);

  // 细腻定向金属拉丝发纹（横向高密度微划痕）
  for (let i = 0; i < 1600; i++) {
    const y = rnd() * S;
    const x = rnd() * S;
    const len = 60 + rnd() * 240;
    const bright = rnd() < 0.5;
    bg.strokeStyle = bright ? 'rgba(215,215,215,0.16)' : 'rgba(52,52,52,0.16)';
    bg.lineWidth = 0.7 + rnd() * 1.1;
    bg.beginPath();
    bg.moveTo(x, y);
    bg.lineTo(x + len, y + (rnd() - 0.5) * 1.4);
    bg.stroke();

    rg.strokeStyle = bright ? 'rgba(92,92,92,0.20)' : 'rgba(30,30,30,0.18)';
    rg.lineWidth = 1.0;
    rg.beginPath();
    rg.moveTo(x, y);
    rg.lineTo(x + len, y + (rnd() - 0.5) * 1.4);
    rg.stroke();
  }

  // 锻造金条微锻点质感
  for (let i = 0; i < 420; i++) {
    const x = rnd() * S, y = rnd() * S, r = 1.2 + rnd() * 3.0;
    bg.fillStyle = rnd() < 0.5 ? 'rgba(185,185,185,0.08)' : 'rgba(85,85,85,0.08)';
    bg.beginPath();
    bg.arc(x, y, r, 0, Math.PI * 2);
    bg.fill();
  }

  const bumpMap = new THREE.CanvasTexture(bcv);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2.5, 2.5);
  bumpMap.anisotropy = 8;

  const roughnessMap = new THREE.CanvasTexture(rcv);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2.5, 2.5);
  roughnessMap.anisotropy = 8;

  _brushedGoldCache = { bumpMap, roughnessMap };
  return _brushedGoldCache;
}

// ───────────────────────── 2.5 100% 无缝自然原木桌面纹理 + 树影阳光 Gobo ─────────────────────────
let _woodDeskCache = null;

export function createLightWoodDeskTextures() {
  if (_woodDeskCache) return _woodDeskCache;
  const S = 512;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const g = cv.getContext('2d');

  const bcv = document.createElement('canvas');
  bcv.width = bcv.height = S;
  const bg = bcv.getContext('2d');

  // 使用周期函数（2π 整数倍）逐行绘制木纹，确保左右与上下边缘 100% 无缝拼接，彻底消除网格接缝感
  const img = g.createImageData(S, S);
  const bimg = bg.createImageData(S, S);
  const d = img.data;
  const bd = bimg.data;
  const TAU = Math.PI * 2;

  for (let y = 0; y < S; y++) {
    const v = y / S;
    const tv = v * TAU;
    // 大尺度与中尺度木纹年轮（沿 Y 周期连续）
    const warpY = Math.sin(tv * 2 + 0.4) * 0.22 + Math.sin(tv * 5 - 1.1) * 0.08;
    for (let x = 0; x < S; x++) {
      const u = x / S;
      const tu = u * TAU;
      // 沿木纹方向（X）缓慢起伏的周期扰动，让木纹自然流动且左右无缝
      const wave =
        Math.sin(tu * 1 + tv * 2 + 0.3) * 0.35 +
        Math.sin(tu * 2 - tv * 1 + 1.7) * 0.18 +
        Math.cos(tu * 3 + tv * 3 - 0.8) * 0.07;
      const p = (v + warpY * 0.08 + wave * 0.065) * TAU;
      const ring = Math.sin(p * 11.0) * 0.5 + 0.5;
      const mid = Math.sin(p * 23.0 + Math.sin(tu * 2) * 0.9) * 0.5 + 0.5;
      const fine = Math.sin(p * 59.0 + Math.cos(tu * 4 + tv * 2) * 0.7) * 0.5 + 0.5;
      // 细微木导管纤维（沿 X 拉伸、周期无缝）
      const pore = Math.sin(tu * 9.0 + tv * 83.0) * Math.sin(tu * 17.0 - tv * 41.0);
      const fiber = pore > 0.78 ? -0.09 : pore < -0.82 ? 0.05 : 0;

      const t = ring * 0.58 + mid * 0.27 + fine * 0.15 + fiber;
      const tc = Math.max(0, Math.min(1, t));

      // 温润暖橡木色阶（与浅色/高饱和捏捏保持清晰对比）
      const r = Math.round(162 + tc * 42);
      const gr = Math.round(122 + tc * 38);
      const b = Math.round(86 + tc * 30);

      const idx = (y * S + x) * 4;
      d[idx] = r;
      d[idx + 1] = gr;
      d[idx + 2] = b;
      d[idx + 3] = 255;

      const bv = Math.round(114 + tc * 28);
      bd[idx] = bv;
      bd[idx + 1] = bv;
      bd[idx + 2] = bv;
      bd[idx + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  bg.putImageData(bimg, 0, 0);

  const map = new THREE.CanvasTexture(cv);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(8.5, 8.5);
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bcv);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(8.5, 8.5);
  bumpMap.anisotropy = 4;

  _woodDeskCache = { map, bumpMap };
  return _woodDeskCache;
}

// ───────────────────────── 2.6 午后树影阳光斑驳投影贴图（世界空间无拼接） ─────────────────────────
let _treeShadowCache = null;

export function createTreeShadowGoboTexture() {
  if (_treeShadowCache) return _treeShadowCache;
  // 使用 384x384 + 线性采样形成真实窗外树叶的柔焦半影（全端兼容，不依赖 ctx.filter）
  const S = 384;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const g = cv.getContext('2d');

  // 基础底色：温暖明媚的午后阳光（白色 = 阳光直射，暗色 = 树叶阴影）
  g.fillStyle = '#f5f2ec';
  g.fillRect(0, 0, S, S);

  // 柔和斑驳树叶轮廓绘制器（多层半透明椭圆叠加，形成自然半影边缘）
  const drawSoftLeaf = (cx, cy, rx, ry, ang, alpha) => {
    g.save();
    g.translate(cx, cy);
    g.rotate(ang);
    // 外层柔焦半影
    const grd = g.createRadialGradient(0, 0, 0, 0, 0, Math.max(rx, ry));
    grd.addColorStop(0, `rgba(28, 20, 14, ${alpha})`);
    grd.addColorStop(0.55, `rgba(34, 24, 16, ${alpha * 0.72})`);
    grd.addColorStop(1, 'rgba(34, 24, 16, 0)');
    g.fillStyle = grd;
    g.scale(rx / Math.max(rx, ry), ry / Math.max(rx, ry));
    g.beginPath();
    g.arc(0, 0, Math.max(rx, ry), 0, Math.PI * 2);
    g.fill();
    g.restore();
  };

  // 绘制斜向伸展的柔和树枝与叶片群（从左上、右上、右下斜掠过桌面，中央留出温暖的阳光空隙照亮捏捏）
  const drawBranch = (x0, y0, x1, y1, cx, cy, leafCount, seedInit) => {
    let s = seedInit;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;

    // 柔和枝干阴影
    for (let pass = 0; pass < 3; pass++) {
      g.strokeStyle = `rgba(32, 22, 14, ${0.14 - pass * 0.03})`;
      g.lineWidth = 7 + pass * 7;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(x0, y0);
      g.quadraticCurveTo(cx, cy, x1, y1);
      g.stroke();
    }

    // 沿枝干两侧生长的自然树叶群
    for (let i = 0; i < leafCount; i++) {
      const t = 0.06 + (i / leafCount) * 0.92;
      const omt = 1 - t;
      const bx = omt * omt * x0 + 2 * omt * t * cx + t * t * x1;
      const by = omt * omt * y0 + 2 * omt * t * cy + t * t * y1;
      const tx = 2 * omt * (cx - x0) + 2 * t * (x1 - cx);
      const ty = 2 * omt * (cy - y0) + 2 * t * (y1 - cy);
      const baseAng = Math.atan2(ty, tx);
      const side = i % 2 === 0 ? 1 : -1;
      const spread = 14 + rnd() * 26;
      const lx = bx + Math.cos(baseAng + side * 1.15) * spread;
      const ly = by + Math.sin(baseAng + side * 1.15) * spread;
      const rx = 18 + rnd() * 20;
      const ry = 9 + rnd() * 9;
      const leafAng = baseAng + side * (0.55 + rnd() * 0.65);
      drawSoftLeaf(lx, ly, rx, ry, leafAng, 0.36 + rnd() * 0.24);
    }
  };

  // 四角与边缘斜掠的树枝群，营造慵懒治愈的树荫与光斑
  drawBranch(-24, 52, 185, 138, 78, 86, 16, 101);
  drawBranch(20, -18, 165, 108, 108, 36, 13, 211);
  drawBranch(S + 24, 48, 225, 152, 310, 88, 15, 307);
  drawBranch(S + 18, 228, 210, 326, 304, 286, 15, 409);
  drawBranch(-18, 275, 158, 365, 72, 318, 14, 503);
  drawBranch(130, S + 20, 275, 295, 210, 355, 12, 607);

  // 额外点缀几处轻盈飘落的远景散景叶影（不遮死中央捏捏）
  let s2 = 719;
  const rnd2 = () => (s2 = (s2 * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 24; i++) {
    const px = rnd2() * S, py = rnd2() * S;
    const dc = Math.hypot(px - S * 0.5, py - S * 0.5);
    if (dc < S * 0.19) continue; // 中央留出明亮的阳光斑块
    drawSoftLeaf(px, py, 16 + rnd2() * 24, 10 + rnd2() * 14, rnd2() * Math.PI, 0.22 + rnd2() * 0.18);
  }

  // 在中央和左上叠加柔和阳光散景光斑（树叶缝隙透下的金色圆光点）
  const spots = [
    [S * 0.48, S * 0.47, 88, 0.55],
    [S * 0.34, S * 0.36, 52, 0.42],
    [S * 0.62, S * 0.56, 58, 0.40],
    [S * 0.26, S * 0.62, 44, 0.36],
    [S * 0.72, S * 0.34, 48, 0.36],
  ];
  for (const [sx, sy, sr, sa] of spots) {
    const sg = g.createRadialGradient(sx, sy, 0, sx, sy, sr);
    sg.addColorStop(0, `rgba(255, 252, 244, ${sa})`);
    sg.addColorStop(0.6, `rgba(255, 248, 234, ${sa * 0.45})`);
    sg.addColorStop(1, 'rgba(255, 248, 234, 0)');
    g.fillStyle = sg;
    g.beginPath();
    g.arc(sx, sy, sr, 0, Math.PI * 2);
    g.fill();
  }

  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = tex.wrapT = THREE.MirroredRepeatWrapping;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  _treeShadowCache = tex;
  return _treeShadowCache;
}

// ───────────────────────── 2.7 透明塑料袋真实褶皱 + 热封压纹凹凸贴图 ─────────────────────────
let _pouchBumpCache = null;

function createPouchBumpMap() {
  if (_pouchBumpCache) return _pouchBumpCache;
  const S = 512;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const g = cv.getContext('2d');

  g.fillStyle = '#808080';
  g.fillRect(0, 0, S, S);

  // 从四角和四边向中央自然延伸的柔和塑料薄膜张力褶皱（只影响法线反光，绝不画成死白条）
  const drawWrinkle = (x0, y0, cx, cy, x1, y1, w, amp) => {
    const grd = g.createLinearGradient(x0, y0, x1, y1);
    grd.addColorStop(0, 'rgba(128,128,128,0)');
    grd.addColorStop(0.35, `rgba(${128 + amp},${128 + amp},${128 + amp},0.55)`);
    grd.addColorStop(0.65, `rgba(${128 - amp},${128 - amp},${128 - amp},0.48)`);
    grd.addColorStop(1, 'rgba(128,128,128,0)');
    g.strokeStyle = grd;
    g.lineWidth = w;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x0, y0);
    g.quadraticCurveTo(cx, cy, x1, y1);
    g.stroke();
  };

  // 四角向内收束的自然折痕脊
  drawWrinkle(28, 36, 95, 76, 178, 152, 16, 72);
  drawWrinkle(42, 22, 118, 52, 198, 108, 11, 56);
  drawWrinkle(22, 68, 72, 132, 132, 206, 12, 52);

  drawWrinkle(S - 28, 34, S - 98, 78, S - 176, 158, 17, 74);
  drawWrinkle(S - 48, 22, S - 122, 54, S - 204, 112, 11, 54);
  drawWrinkle(S - 22, 74, S - 78, 136, S - 134, 210, 12, 50);

  drawWrinkle(30, S - 36, 96, S - 82, 182, S - 156, 16, 68);
  drawWrinkle(52, S - 24, 130, S - 64, 210, S - 118, 10, 48);

  drawWrinkle(S - 30, S - 34, S - 94, S - 80, S - 178, S - 154, 17, 70);
  drawWrinkle(S - 54, S - 24, S - 128, S - 62, S - 206, S - 120, 11, 50);

  // 袋身肩部微微起伏的大斜折
  drawWrinkle(95, 112, 240, 148, S - 108, 208, 22, 34);
  drawWrinkle(108, S - 154, 260, S - 130, S - 96, S - 102, 20, 32);

  // 四周热压封口细密压花齿纹
  const m = 28, band = 14;
  g.lineWidth = 1.6;
  for (let x = m; x <= S - m; x += 4) {
    g.strokeStyle = (x % 8 === 0) ? 'rgba(215,215,215,0.55)' : 'rgba(65,65,65,0.45)';
    g.beginPath(); g.moveTo(x, m); g.lineTo(x, m + band); g.stroke();
    g.beginPath(); g.moveTo(x, S - m - band); g.lineTo(x, S - m); g.stroke();
  }
  for (let y = m; y <= S - m; y += 4) {
    g.strokeStyle = (y % 8 === 0) ? 'rgba(215,215,215,0.55)' : 'rgba(65,65,65,0.45)';
    g.beginPath(); g.moveTo(m, y); g.lineTo(m + band, y); g.stroke();
    g.beginPath(); g.moveTo(S - m - band, y); g.lineTo(S - m, y); g.stroke();
  }

  const tex = new THREE.CanvasTexture(cv);
  tex.anisotropy = 8;
  _pouchBumpCache = tex;
  return _pouchBumpCache;
}

// ───────────────────────── 2.8 透明手作密封袋（细密热压齿边 + 易撕口 + 极简丝印标签） ─────────────────────────
export function renderPouchOverlayCanvas(canvas, meta) {
  const S = 1024;
  if (canvas.width !== S || canvas.height !== S) {
    canvas.width = canvas.height = S;
  }
  const g = canvas.getContext('2d');
  g.clearRect(0, 0, S, S);

  const m = 54;
  const cx = S * 0.5, cy = S * 0.5;

  // 自然微鼓内收的真实热压透明袋轮廓（带柔和波浪张力）
  const pouchPath = (inset = 0) => {
    const x0 = m + inset, y0 = m + inset;
    const x1 = S - m - inset, y1 = S - m - inset;
    const pinch = 26;
    g.beginPath();
    g.moveTo(x0 + 16, y0 + 10);
    g.quadraticCurveTo(cx, y0 + 26, x1 - 16, y0 + 8);
    g.quadraticCurveTo(x1 - 4, y0 + 12, x1 - 8, y0 + 26);
    g.quadraticCurveTo(x1 - pinch, cy, x1 - 8, y1 - 26);
    g.quadraticCurveTo(x1 - 4, y1 - 10, x1 - 20, y1 - 8);
    g.quadraticCurveTo(cx, y1 - 22, x0 + 20, y1 - 10);
    g.quadraticCurveTo(x0 + 4, y1 - 12, x0 + 8, y1 - 26);
    g.quadraticCurveTo(x0 + pinch, cy, x0 + 8, y0 + 26);
    g.quadraticCurveTo(x0 + 4, y0 + 12, x0 + 16, y0 + 10);
    g.closePath();
  };

  // 1. 袋子贴桌的柔和暖棕投影（自然不生硬）
  g.save();
  g.shadowColor = 'rgba(44, 24, 10, 0.34)';
  g.shadowBlur = 34;
  g.shadowOffsetX = 14;
  g.shadowOffsetY = 22;
  pouchPath(4);
  g.fillStyle = 'rgba(255, 250, 242, 0.02)';
  g.fill();
  g.restore();

  // 2. 袋身主体：中央近乎 100% 晶莹透明（高光完全交给真 3D 法线与菲涅尔着色器，绝不画假白条）
  g.save();
  pouchPath(0);
  const bodyGrd = g.createRadialGradient(cx, cy, S * 0.16, cx, cy, S * 0.48);
  bodyGrd.addColorStop(0, 'rgba(255, 255, 255, 0.004)');
  bodyGrd.addColorStop(0.72, 'rgba(255, 255, 255, 0.018)');
  bodyGrd.addColorStop(0.92, 'rgba(255, 252, 248, 0.085)');
  bodyGrd.addColorStop(1, 'rgba(255, 255, 255, 0.15)');
  g.fillStyle = bodyGrd;
  g.fill();
  g.clip();

  // 3. 四周细密热压封口压纹带（真实 OPP/PVC 密封袋的齿状热封边）
  g.save();
  pouchPath(11);
  g.strokeStyle = 'rgba(255, 255, 255, 0.20)';
  g.lineWidth = 22;
  g.stroke();

  // 细密压花热封齿线
  pouchPath(11);
  g.setLineDash([3, 4]);
  g.strokeStyle = 'rgba(255, 255, 255, 0.42)';
  g.lineWidth = 16;
  g.stroke();
  pouchPath(11);
  g.setLineDash([2, 5]);
  g.strokeStyle = 'rgba(110, 82, 54, 0.14)';
  g.lineWidth = 14;
  g.stroke();
  g.setLineDash([]);

  // 封口内沿极细透明折光线
  pouchPath(22);
  g.strokeStyle = 'rgba(255, 255, 255, 0.36)';
  g.lineWidth = 1.6;
  g.stroke();
  g.restore();

  // 4. 透明袋极简日系国潮丝印标签（清淡不抢镜，像真实印在透明袋外膜上的油墨）
  if (meta) {
    const lx = S * 0.5;
    const ly = meta.id === 'goldbar' ? S * 0.78 : S * 0.74;
    g.save();
    g.globalAlpha = 0.72;
    g.textAlign = 'center';
    g.textBaseline = 'middle';

    g.font = '900 44px "Songti SC", "STSong", "Noto Serif SC", "PingFang SC", serif';
    g.lineWidth = 4;
    g.strokeStyle = 'rgba(255, 250, 242, 0.45)';
    g.strokeText(meta.labelCn, lx - 18, ly);
    g.fillStyle = '#332419';
    g.fillText(meta.labelCn, lx - 18, ly);

    g.font = '700 15px -apple-system, BlinkMacSystemFont, sans-serif';
    g.fillStyle = 'rgba(62, 44, 30, 0.74)';
    g.fillText(`——  ${meta.labelEn}  ——`, lx - 18, ly + 34);

    const sx = lx + (meta.labelCn.length >= 4 ? 86 : 64);
    const sy = ly - 2;
    g.save();
    g.translate(sx, sy);
    g.rotate(-0.07);
    g.strokeStyle = '#a82c24';
    g.lineWidth = 2.8;
    g.fillStyle = 'rgba(255, 248, 240, 0.40)';
    g.beginPath();
    g.roundRect(-15, -27, 30, 54, 4);
    g.fill();
    g.stroke();
    g.font = '800 17px "Songti SC", "STSong", serif';
    g.fillStyle = '#a82c24';
    g.fillText(meta.stamp[0] || '脆', 0, -11);
    g.fillText(meta.stamp[1] || '皮', 0, 11);
    g.restore();
    g.restore();
  }
  g.restore();

  // 5. 外轮廓极细玻璃折光边 + 顶部左右小三角易撕口
  g.save();
  pouchPath(0);
  g.strokeStyle = 'rgba(255, 255, 255, 0.62)';
  g.lineWidth = 2.4;
  g.stroke();
  pouchPath(1.5);
  g.strokeStyle = 'rgba(92, 66, 42, 0.24)';
  g.lineWidth = 1.2;
  g.stroke();

  // 左右上角真实小易撕口（V 形微缺口）
  const drawNotch = (nx, ny, dir) => {
    g.fillStyle = 'rgba(92, 66, 42, 0.22)';
    g.beginPath();
    g.moveTo(nx, ny - 6);
    g.lineTo(nx + dir * 11, ny);
    g.lineTo(nx, ny + 6);
    g.closePath();
    g.fill();
  };
  drawNotch(m + 8, m + 96, 1);
  drawNotch(S - m - 8, m + 96, -1);
  g.restore();
}

// ───────────────────────── 3. 4 款俯视袋装精雕热点脆皮造型 ─────────────────────────

// 1) 🥚 流心咸鸭蛋/水煮蛋：饱满横向卧姿卵形（平躺在透明手作袋中）+ 淡青鸭蛋脆壳 + 嫩白蛋白 + 橙红流心蛋黄
export function boiledEggShape(x, y, z) {
  // 横向卧姿（长轴沿 X，正俯视一眼就是饱满椭圆形蛋！）
  const taper = 1.0 - 0.14 * x - 0.04 * x * x;
  const X = x * 1.44;
  let Y = y * 0.68 * taper;
  const Z = z * 1.06 * taper;
  const t = Y + 0.42;
  Y = -0.42 + 0.68 * t + 0.32 * Math.sqrt(t * t + 0.014);
  return [X, Y, Z];
}

export function boiledEggShellGrad(x, y, z) {
  // 清透淡青鸭蛋壳（与暖焦糖木桌形成冷暖色彩对比，立体更鲜明）
  const micro = Math.sin(x * 74 + z * 82 + y * 60) * Math.cos(z * 68 - x * 71);
  const speck = micro > 0.90 ? 0.055 : 0;
  const soft = 0.02 * Math.sin(x * 12 + z * 10);
  const top = sm01((y - 0.1) / 0.85);
  const r = 0.63 + 0.06 * top - speck + soft;
  const g = 0.85 + 0.04 * top - speck + soft;
  const b = 0.79 + 0.04 * top - speck + soft;
  return lin([r, g, b]);
}

export function makeBoiledEggTex(bakeTex) {
  return bakeTex(256, 101, (dx, dy, dz) => {
    const coreGlow = Math.exp(-(dx * dx + dz * dz) * 3.0) * sm01((dy + 0.3) * 1.4);
    const wet = 0.5 + 0.5 * Math.sin(dx * 6 + dz * 6);
    return [
      253 - 2 * wet,
      250 - 16 * coreGlow - 2 * wet,
      242 - 52 * coreGlow - 2 * wet,
    ];
  });
}

// 2) 🍡 脆皮冰糖葫芦：三颗圆滚滚饱满山楂横向串连 + 晶莹琥珀玻璃糖衣 + 实心鲜红山楂肉
export function tanghuluShape(x, y, z) {
  const centers = [-0.94, 0.0, 0.94];
  const R = 0.54;
  let bestT = 0.25;
  for (let i = 0; i < 3; i++) {
    const cx = centers[i];
    const b = x * cx;
    const disc = b * b - (cx * cx - R * R);
    if (disc > 0) {
      const tHit = b + Math.sqrt(disc);
      if (tHit > bestT) bestT = tHit;
    }
  }
  const X = x * bestT;
  let Y = y * bestT * 0.86;
  const Z = z * bestT * 0.96;
  const t = Y + 0.42;
  Y = -0.42 + 0.66 * t + 0.34 * Math.sqrt(t * t + 0.01);
  return [X, Y, Z];
}

export function tanghuluShellGrad(x, y, z) {
  const gap1 = Math.exp(-Math.pow((x - 0.47) / 0.14, 2));
  const gap2 = Math.exp(-Math.pow((x + 0.47) / 0.14, 2));
  const waist = Math.max(gap1, gap2);
  const bubble = Math.sin(x * 46 + y * 39 + z * 41) > 0.86 ? 0.12 : 0;
  const r = 0.98;
  const g = 0.84 - 0.16 * waist + bubble;
  const b = 0.56 - 0.22 * waist + bubble * 0.7;
  return lin([r, g, b]);
}

export function makeTanghuluTex(bakeTex) {
  return bakeTex(256, 107, (dx, dy, dz) => {
    const spot = Math.sin(dx * 54 + dy * 48) * Math.cos(dz * 52) > 0.85 ? 1 : 0;
    const gloss = 0.5 + 0.5 * Math.sin(dy * 7 + dx * 5);
    return [
      204 - 18 * gloss + 24 * spot,
      26 + 10 * gloss + 32 * spot,
      34 + 8 * gloss + 24 * spot,
    ];
  });
}

// 3) 🍡 脆皮爆浆麻薯：饱满雪媚娘大福 + 顶部宇治抹茶粉圆晕 + 爆浆抹茶奶油
export function mochiShape(x, y, z) {
  const ang = Math.atan2(z, x);
  const basePleat = y < 0.05 ? 0.02 * Math.sin(ang * 8) * sm01((0.05 - y) * 2.5) : 0;
  const puff = 1.0 + 0.07 * (1 - y * y) + basePleat;
  const X = x * 1.26 * puff;
  let Y = y * 0.72;
  const Z = z * 1.22 * puff;
  const t = Y + 0.44;
  Y = -0.44 + 0.64 * t + 0.36 * Math.sqrt(t * t + 0.014);
  return [X, Y, Z];
}

export function mochiShellGrad(x, y, z) {
  const rTop = Math.hypot(x, z);
  const topMask = sm01((y - 0.56) / 0.36) * (1 - sm01((rTop - 0.30) / 0.62));
  const dust = 0.03 * Math.sin(x * 58 + z * 52) * Math.cos(y * 44);
  const matcha = Math.max(0, Math.min(1, topMask + dust * 2.2 * topMask));
  const r = 0.98 * (1 - matcha) + 0.28 * matcha + dust * 0.35;
  const g = 0.97 * (1 - matcha) + 0.58 * matcha + dust * 0.35;
  const b = 0.94 * (1 - matcha) + 0.20 * matcha + dust * 0.25;
  return lin([r, g, b]);
}

export function makeMochiTex(bakeTex) {
  return bakeTex(256, 113, (dx, dy, dz) => {
    const swirl = 0.5 + 0.5 * Math.sin(dx * 10 + dz * 8 + Math.sin(dy * 9));
    return [96 + 32 * swirl, 162 + 26 * swirl, 76 + 22 * swirl];
  });
}

// 4) 🧱 脆皮大金砖：锐利倒角梯形 9999 足金大金条 + 24K 金属金蜡壳 + 实心软糯奶黄泥
export function goldBarShape(x, y, z) {
  const p = 11.0;
  const ax = Math.abs(x), ay = Math.abs(y), az = Math.abs(z);
  const nrm = Math.pow(Math.pow(ax, p) + Math.pow(ay, p) + Math.pow(az, p), 1 / p) || 1;
  const bx = x / nrm, by = y / nrm, bz = z / nrm;
  const slope = 1.0 - 0.20 * sm01((by + 0.55) / 1.55);
  const X = bx * 1.46 * slope;
  let Y = by * 0.54;
  const Z = bz * 0.84 * slope;
  const t = Y + 0.38;
  Y = -0.38 + 0.68 * t + 0.32 * Math.sqrt(t * t + 0.008);
  return [X, Y, Z];
}

export function goldBarShellGrad(x, y, z) {
  const top = sm01((y - 0.55) / 0.35);
  const bevel = sm01((Math.abs(x) / 1.18 + Math.abs(z) / 0.66) * 0.52);
  const brush = 0.025 * Math.sin(x * 48 + z * 12);
  const r = 0.98 - 0.03 * (1 - top) + brush;
  const g = 0.77 + 0.10 * top + 0.04 * bevel + brush * 0.7;
  const b = 0.24 + 0.12 * top + 0.06 * bevel;
  return lin([r, g, b]);
}

export function makeGoldBarTex(bakeTex) {
  return bakeTex(256, 127, (dx, dy, dz) => {
    const k = 0.5 + 0.5 * Math.sin(dx * 11 + dz * 9 + dy * 7);
    return [255, 214 - 18 * k, 92 - 20 * k];
  });
}

// 5) 🍫 脆皮迪拜黑巧：3×2 凹凸黑巧排块 + 浓郁黑可可脆壳 + 翡翠开心果酥软芯（2026 全网爆款）
export function dubaiChocShape(x, y, z) {
  const p = 10.0, ax = Math.abs(x), ay = Math.abs(y), az = Math.abs(z);
  const nrm = Math.pow(Math.pow(ax, p) + Math.pow(ay, p) + Math.pow(az, p), 1 / p) || 1;
  const bx = x / nrm, by = y / nrm, bz = z / nrm;
  const X = bx * 1.42;
  const Z = bz * 0.96;
  let Y = by * 0.44;
  if (by > 0.1) {
    const gx = Math.abs(Math.sin(bx * Math.PI * 1.5));
    const gz = Math.abs(Math.sin(bz * Math.PI * 1.0));
    const block = sm01((gx - 0.14) / 0.22) * sm01((gz - 0.14) / 0.22);
    Y += 0.08 * block * sm01((by - 0.1) / 0.5);
  }
  const t = Y + 0.34;
  Y = -0.34 + 0.68 * t + 0.32 * Math.sqrt(t * t + 0.008);
  return [X, Y, Z];
}

export function dubaiChocShellGrad(x, y, z) {
  // 丝滑 70% 黑巧色 + 顶部点缀细微金绿开心果碎彩纹
  const gx = Math.abs(Math.sin(x * Math.PI * 1.5));
  const gz = Math.abs(Math.sin(z * Math.PI * 1.0));
  const groove = 1 - sm01(Math.min(gx, gz) * 4.5);
  const drizzle = y > 0.35 && Math.sin(x * 16 + z * 22 + Math.sin(x * 7) * 2.0) > 0.90 ? 1 : 0;
  const r = 0.26 - 0.07 * groove + 0.28 * drizzle;
  const g = 0.16 - 0.05 * groove + 0.42 * drizzle;
  const b = 0.11 - 0.03 * groove + 0.12 * drizzle;
  return lin([r, g, b]);
}

export function makeDubaiChocTex(bakeTex) {
  return bakeTex(256, 131, (dx, dy, dz) => {
    // 翡翠开心果酱 + 酥脆面包丝颗粒感
    const k = 0.5 + 0.5 * Math.sin(dx * 16 + dz * 14) * Math.cos(dy * 12);
    const crumb = Math.sin(dx * 48 + dz * 52 + dy * 39) > 0.72 ? 1 : 0;
    return [
      128 + 30 * k + 48 * crumb,
      192 + 24 * k + 26 * crumb,
      78 + 20 * k + 18 * crumb,
    ];
  });
}

// 6) 🍈 爆浆红心芭乐：青翠饱满微梨形芭乐脆壳 + 粉红多汁红心果肉（小红书爆火食玩）
export function guavaShape(x, y, z) {
  const pear = 1.0 + 0.10 * x - 0.06 * x * x;
  const rib = 1.0 + 0.022 * Math.cos(Math.atan2(z, y) * 5.0) * (1 - x * x);
  const X = x * 1.32 * rib;
  let Y = y * 0.66 * pear * rib;
  const Z = z * 1.12 * pear * rib;
  const t = Y + 0.40;
  Y = -0.40 + 0.66 * t + 0.34 * Math.sqrt(t * t + 0.014);
  return [X, Y, Z];
}

export function guavaShellGrad(x, y, z) {
  // 清新青绿果皮 + 向阳面微黄晕染 + 细腻果皮毛孔
  const sun = sm01((y + 0.1) * 1.2) * sm01((x + 0.4) * 0.9);
  const pore = Math.sin(x * 64 + z * 58 + y * 50) > 0.88 ? -0.05 : 0;
  const r = 0.52 + 0.24 * sun + pore;
  const g = 0.84 + 0.08 * sun + pore;
  const b = 0.34 + 0.06 * sun + pore;
  return lin([r, g, b]);
}

export function makeGuavaTex(bakeTex) {
  return bakeTex(256, 137, (dx, dy, dz) => {
    const core = Math.exp(-(dx * dx + dz * dz) * 1.8);
    const seed = Math.sin(dx * 54 + dz * 48 + dy * 42) > 0.91 && core > 0.35 ? 1 : 0;
    return [
      246 - 12 * (1 - core) + 6 * seed,
      106 + 78 * (1 - core) + 95 * seed,
      128 + 64 * (1 - core) + 52 * seed,
    ];
  });
}

// 7) 🐾 脆皮粉嫩猫爪：饱满圆润奶白猫掌 + 4 颗粉色立体肉垫 + 草莓奶软芯
export function catPawShape(x, y, z) {
  const X = x * 1.26;
  const Z = z * 1.16;
  let Y = y * 0.52;
  if (y > 0) {
    const palm = Math.exp(-((x * x) / 0.16 + ((z - 0.18) * (z - 0.18)) / 0.11));
    const toes = [[-0.58, -0.26], [-0.20, -0.48], [0.20, -0.48], [0.58, -0.26]];
    let toe = 0;
    for (const [tx, tz] of toes) {
      toe = Math.max(toe, Math.exp(-((x - tx) * (x - tx) + (z - tz) * (z - tz)) / 0.042));
    }
    Y += (0.18 * palm + 0.15 * toe) * sm01(y / 0.45);
  }
  const t = Y + 0.36;
  Y = -0.36 + 0.66 * t + 0.34 * Math.sqrt(t * t + 0.012);
  return [X, Y, Z];
}

export function catPawShellGrad(x, y, z) {
  let pad = 0;
  if (y > 0.08) {
    const palm = Math.exp(-((x * x) / 0.14 + ((z - 0.18) * (z - 0.18)) / 0.095));
    const toes = [[-0.58, -0.26], [-0.20, -0.48], [0.20, -0.48], [0.58, -0.26]];
    let toe = 0;
    for (const [tx, tz] of toes) {
      toe = Math.max(toe, Math.exp(-((x - tx) * (x - tx) + (z - tz) * (z - tz)) / 0.036));
    }
    pad = sm01((Math.max(palm, toe) - 0.32) / 0.36) * sm01((y - 0.08) / 0.25);
  }
  const r = 0.98 * (1 - pad) + 0.99 * pad;
  const g = 0.96 * (1 - pad) + 0.66 * pad;
  const b = 0.94 * (1 - pad) + 0.74 * pad;
  return lin([r, g, b]);
}

export function makeCatPawTex(bakeTex) {
  return bakeTex(256, 139, (dx, dy, dz) => {
    const swirl = 0.5 + 0.5 * Math.sin(dx * 9 + dz * 9 + dy * 6);
    return [255, 206 + 24 * swirl, 220 + 20 * swirl];
  });
}

// ───────────────────────── 4. 袋内专属 3D 精雕配饰 ─────────────────────────
function makeGoldStampTexture() {
  const cv = document.createElement('canvas');
  cv.width = 512;
  cv.height = 256;
  const g = cv.getContext('2d');

  const bcv = document.createElement('canvas');
  bcv.width = 512;
  bcv.height = 256;
  const bg = bcv.getContext('2d');

  const grd = g.createLinearGradient(0, 0, 512, 256);
  grd.addColorStop(0, '#ffe88c');
  grd.addColorStop(0.45, '#f2ba34');
  grd.addColorStop(0.75, '#e0a222');
  grd.addColorStop(1, '#c88614');
  g.fillStyle = grd;
  g.fillRect(0, 0, 512, 256);

  bg.fillStyle = '#909090';
  bg.fillRect(0, 0, 512, 256);

  // 细腻金属拉丝纹理
  let s = 337;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 480; i++) {
    const y = rnd() * 256;
    const x = rnd() * 440;
    const len = 40 + rnd() * 140;
    g.strokeStyle = rnd() < 0.5 ? 'rgba(255,248,200,0.16)' : 'rgba(130,78,10,0.12)';
    g.lineWidth = 1;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + len, y); g.stroke();
    bg.strokeStyle = rnd() < 0.5 ? 'rgba(200,200,200,0.18)' : 'rgba(80,80,80,0.18)';
    bg.lineWidth = 1;
    bg.beginPath(); bg.moveTo(x, y); bg.lineTo(x + len, y); bg.stroke();
  }

  g.strokeStyle = 'rgba(116, 62, 6, 0.85)';
  g.lineWidth = 10;
  g.strokeRect(20, 20, 472, 216);
  g.strokeStyle = 'rgba(255, 248, 206, 0.80)';
  g.lineWidth = 4;
  g.strokeRect(28, 28, 456, 200);

  bg.strokeStyle = '#383838';
  bg.lineWidth = 10;
  bg.strokeRect(20, 20, 472, 216);
  bg.strokeStyle = '#dcdcdc';
  bg.lineWidth = 4;
  bg.strokeRect(28, 28, 456, 200);

  g.textAlign = 'center';
  g.textBaseline = 'middle';
  bg.textAlign = 'center';
  bg.textBaseline = 'middle';
  const drawEngraved = (txt, x, y, font) => {
    g.font = font;
    g.fillStyle = 'rgba(255, 248, 205, 0.82)';
    g.fillText(txt, x + 2, y + 2);
    g.fillStyle = 'rgba(104, 54, 4, 0.94)';
    g.fillText(txt, x, y);

    bg.font = font;
    bg.fillStyle = '#e0e0e0';
    bg.fillText(txt, x + 1.5, y + 1.5);
    bg.fillStyle = '#282828';
    bg.fillText(txt, x, y);
  };
  drawEngraved('足金 · 脆皮暴富', 256, 68, '900 32px "PingFang SC","Microsoft YaHei",sans-serif');
  drawEngraved('AU 999.9', 256, 134, '900 66px Georgia, serif');
  drawEngraved('NET WT 1000g  ·  發', 256, 198, '800 28px "PingFang SC","Microsoft YaHei",sans-serif');

  const map = new THREE.CanvasTexture(cv);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const bumpMap = new THREE.CanvasTexture(bcv);
  bumpMap.anisotropy = 8;
  return { map, bumpMap };
}

export function pouchCeilY(x, z) {
  const nx = x / 2.04, nz = z / 2.04;
  const edge = Math.max(Math.abs(nx), Math.abs(nz));
  if (edge >= 1) return 0.03;
  // 饱满圆润的枕形鼓包，确保 4 款捏捏及外层脆壳在静止时均有充足顶空（>=0.18），绝不会被袋顶压碎
  const dome = Math.pow(Math.cos(Math.min(1, Math.hypot(nx * 0.84, nz * 0.84)) * Math.PI * 0.5), 0.52);
  const pinch = 1 - edge * edge;
  return 0.03 + 1.44 * dome * Math.min(1, pinch * 2.4);
}

export function createToyProps(scene, isLowEndPhone = false) {
  const root = new THREE.Group();
  scene.add(root);

  // 🍡 脆皮冰糖葫芦：细长削尖圆竹签（随压扁高度和倾斜度动态下落） + 绑定碎壳同步掉落的白芝麻
  const tanghuluProp = new THREE.Group();
  const skewerGroup = new THREE.Group();
  skewerGroup.position.set(0, 0.44, 0);
  const bambooMat = new THREE.MeshStandardMaterial({ color: 0xdcb478, roughness: 0.62, metalness: 0.0 });
  const skewer = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.04, 3.15, 16), bambooMat);
  skewer.rotation.z = Math.PI * 0.5;
  skewer.position.set(0.14, 0, 0);
  skewer.castShadow = true;
  skewerGroup.add(skewer);
  const skewerTip = new THREE.Mesh(new THREE.ConeGeometry(0.034, 0.20, 16), bambooMat);
  skewerTip.rotation.z = Math.PI * 0.5;
  skewerTip.position.set(-1.52, 0, 0);
  skewerGroup.add(skewerTip);
  tanghuluProp.add(skewerGroup);

  const sesGeo = new THREE.SphereGeometry(0.025, 8, 6);
  sesGeo.scale(1.6, 0.55, 0.9);
  const sesMat = new THREE.MeshStandardMaterial({ color: 0xfff4d6, roughness: 0.42 });
  const sesameCount = 36;
  const sesameMesh = new THREE.InstancedMesh(sesGeo, sesMat, sesameCount);
  sesameMesh.frustumCulled = false;
  const dummy = new THREE.Object3D();
  const sesameShards = new Int32Array(sesameCount).fill(-1);
  const sesameRot = new Float32Array(sesameCount * 3);
  let sesameBound = false;
  let sSeed = 77;
  const sRnd = () => (sSeed = (sSeed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < sesameCount; i++) {
    sesameRot[i * 3] = sRnd() * Math.PI;
    sesameRot[i * 3 + 1] = sRnd() * Math.PI * 2;
    sesameRot[i * 3 + 2] = sRnd() * Math.PI;
  }
  tanghuluProp.add(sesameMesh);
  tanghuluProp.visible = false;
  root.add(tanghuluProp);

  // 🧱 脆皮大金砖：顶面 AU 999.9 浮雕金印牌（带金属拉丝凹凸压印，碎裂时平滑淡出不闪没）
  const goldProp = new THREE.Group();
  const stampTex = makeGoldStampTexture();
  const goldStampMat = new THREE.MeshPhysicalMaterial({
    map: stampTex.map,
    bumpMap: stampTex.bumpMap,
    bumpScale: 0.026,
    metalness: 0.86,
    roughness: 0.17,
    clearcoat: 0.92,
    clearcoatRoughness: 0.10,
    envMapIntensity: 1.55,
    transparent: true,
    opacity: 1,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  const goldStamp = new THREE.Mesh(new THREE.PlaneGeometry(1.94, 1.02), goldStampMat);
  goldStamp.rotation.x = -Math.PI * 0.5;
  goldStamp.position.set(0, 0.96, 0);
  goldProp.add(goldStamp);
  goldProp.visible = false;
  root.add(goldProp);

  // 🛍️ 真 3D 立体透明手作密封袋（中低端手机自适应 32×32 网格保高帧率，桌面/平板 44×44）
  const pouchTexCanvas = document.createElement('canvas');
  pouchTexCanvas.width = pouchTexCanvas.height = 1024;
  const pouchTex = new THREE.CanvasTexture(pouchTexCanvas);
  pouchTex.colorSpace = THREE.SRGBColorSpace;
  pouchTex.anisotropy = 8;

  const segs = isLowEndPhone ? 32 : 44;
  const pouchGeo = new THREE.PlaneGeometry(4.45, 4.45, segs, segs);
  pouchGeo.rotateX(-Math.PI * 0.5);
  const pPos = pouchGeo.attributes.position;
  const vCount = pPos.count;
  const baseX = new Float32Array(vCount);
  const baseZ = new Float32Array(vCount);
  const baseY = new Float32Array(vCount);
  const curY = new Float32Array(vCount);
  const edgeMask = new Float32Array(vCount);
  const creaseArr = new Float32Array(vCount);

  for (let i = 0; i < vCount; i++) {
    const px = pPos.getX(i), pz = pPos.getZ(i);
    const edge = Math.max(Math.abs(px / 2.02), Math.abs(pz / 2.02));
    const mask = sm01((0.96 - edge) / 0.24);
    // 叠加真实 OPP/PVC 塑料袋的自然张力微褶与四角微翘，不再是死板光滑数学曲面
    const ang = Math.atan2(pz, px);
    const rad = Math.hypot(px, pz);
    const shoulder = Math.exp(-Math.pow((rad - 1.35) / 0.68, 2));
    const naturalFold =
      (Math.sin(ang * 4.0 + rad * 2.6) * 0.022 +
       Math.cos(ang * 8.0 - rad * 3.4) * 0.012 +
       Math.sin(px * 3.8 - pz * 3.2) * 0.010) * shoulder * mask;
    const cornerLift = edge > 0.82 ? Math.pow((edge - 0.82) / 0.18, 2) * 0.022 * Math.abs(Math.sin(ang * 2.0)) : 0;
    const y0 = Math.max(0.025, pouchCeilY(px, pz) + naturalFold + cornerLift);
    baseX[i] = px;
    baseZ[i] = pz;
    baseY[i] = y0;
    curY[i] = y0;
    edgeMask[i] = mask;
    pPos.setY(i, y0);
  }
  pPos.setUsage(THREE.DynamicDrawUsage);
  const creaseAttr = new THREE.BufferAttribute(creaseArr, 1).setUsage(THREE.DynamicDrawUsage);
  pouchGeo.setAttribute('crease', creaseAttr);
  pouchGeo.computeVertexNormals();

  const pouchBump = createPouchBumpMap();
  const pouchMat = new THREE.MeshPhysicalMaterial({
    map: pouchTex,
    bumpMap: pouchBump,
    bumpScale: 0.036,
    transparent: true,
    opacity: 1.0,
    roughness: 0.045,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    envMapIntensity: 1.85,
    reflectivity: 1.0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  // 真实透明玻璃纸/PVC 薄膜光学：正视晶莹隐形，斜坡与褶皱脊处骤现锐利银白镜面高光 + 极细暗边折射轮廓
  pouchMat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float crease;\nvarying float vCrease;\nvarying vec2 vPouchUv;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvCrease = crease;\nvPouchUv = uv;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vCrease;\nvarying vec2 vPouchUv;')
      .replace(
        '#include <dithering_fragment>',
        `{
          vec3 N = normalize(vNormal);
          vec3 V = normalize(vViewPosition);
          float ndv = abs(dot(N, V));
          float fresnel = pow(1.0 - ndv, 2.35);
          // 双影棚窗光锐利镜面反光（随 3D 旋转与按压褶皱真实流动闪烁）
          vec3 L1 = normalize(vec3(-0.48, 0.75, 0.45));
          vec3 H1 = normalize(L1 + V);
          float specSharp = pow(max(0.0, abs(dot(N, H1))), 135.0);
          float specBroad = pow(max(0.0, abs(dot(N, H1))), 26.0);
          vec3 L2 = normalize(vec3(0.58, 0.46, -0.66));
          vec3 H2 = normalize(L2 + V);
          float specRim = pow(max(0.0, abs(dot(N, H2))), 72.0);
          // 边缘遮罩（袋外投影区不加塑料反光）
          float eDist = max(abs(vPouchUv.x - 0.5), abs(vPouchUv.y - 0.5)) * 2.0;
          float inBag = smoothstep(0.92, 0.85, eDist);
          float glint = (specSharp * 0.95 + specBroad * 0.16 + specRim * 0.52) * (0.55 + vCrease * 1.45) * inBag;
          float rimGlow = fresnel * (0.34 + vCrease * 0.42) * inBag;
          // 透明薄膜大倾角时的微弱折射暗边（让塑料厚度感瞬间拉满）
          float darkEdge = smoothstep(0.42, 0.12, ndv) * 0.16 * inBag;
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.28, 0.22, 0.18), darkEdge);
          gl_FragColor.rgb += vec3(1.0, 0.995, 0.985) * (glint + rimGlow * 0.85);
          gl_FragColor.a = clamp(max(gl_FragColor.a, rimGlow * 0.62 + glint * 0.88 + darkEdge * 0.55), 0.0, 0.98);
        }
        #include <dithering_fragment>`
      );
  };

  const pouch3D = new THREE.Mesh(pouchGeo, pouchMat);
  pouch3D.renderOrder = 6;
  root.add(pouch3D);

  let pouchActive = false;
  let pouchPhase = 0;

  function updatePouch(fingers, dt = 1 / 60) {
    const hasFingers = fingers && fingers.length > 0;
    if (!hasFingers && !pouchActive) return 0;

    const kFollow = 1 - Math.exp(-Math.min(0.1, dt) * (hasFingers ? 22 : 11));
    if (hasFingers) pouchPhase += dt * 4.2;

    const fCount = hasFingers ? fingers.length : 0;
    let totalPress = 0;
    for (let j = 0; j < fCount; j++) {
      const f = fingers[j];
      totalPress += Math.min(1, f.depth / Math.max(0.15, f.maxDepth));
    }
    const airBulge = Math.min(0.075, totalPress * 0.042);

    let maxDelta = 0;
    let maxVel = 0;

    for (let i = 0; i < vCount; i++) {
      const mask = edgeMask[i];
      if (mask <= 0.0001) {
        creaseArr[i] = 0;
        continue;
      }
      const px = baseX[i];
      const pz = baseZ[i];
      const y0 = baseY[i];
      let targetY = y0 + airBulge * mask * (0.4 + 0.6 * (y0 / 1.47));
      let cr = 0;

      for (let j = 0; j < fCount; j++) {
        const f = fingers[j];
        const pNorm = Math.min(1, f.depth / Math.max(0.15, f.maxDepth));
        if (pNorm <= 0.005) continue;

        const dx = px - f.c.x;
        const dz = pz - f.c.z;
        const r2 = dx * dx + dz * dz;
        const rad = f.plate ? Math.min(1.28, f.r * 0.68) : Math.max(0.42, f.r * 2.35);
        const inv2R2 = 1 / (2 * rad * rad);

        const w = Math.exp(-r2 * inv2R2);
        if (w > 0.002) {
          const fingerY = f.plate
            ? Math.max(0.24, f.c.y + 0.07)
            : Math.max(0.16, f.c.y - f.r * 0.35 + 0.08);
          const dipTarget = Math.min(targetY, fingerY);
          const dipAmt = (targetY - dipTarget) * w * (0.35 + 0.65 * pNorm) * mask;
          targetY -= dipAmt;
          cr += w * pNorm * 0.65;
        }

        if (r2 < rad * rad * 6.2) {
          const d = Math.sqrt(r2);
          const ring = Math.exp(-Math.pow((d - rad * 0.92) / (rad * 0.72), 2));
          if (ring > 0.02) {
            const ang = Math.atan2(dz, dx);
            const fold =
              Math.sin(ang * 7.0 + d * 4.2 + pouchPhase * 0.35) * 0.58 +
              Math.cos(ang * 11.0 - d * 3.1) * 0.42;
            const creaseWave = 0.042 * pNorm * ring * mask * fold;
            targetY += creaseWave;
            cr += Math.abs(fold) * ring * pNorm * 0.92;
          }
        }
      }

      targetY = Math.max(0.06, targetY);
      const prev = curY[i];
      const next = prev + (targetY - prev) * kFollow;
      curY[i] = next;
      pPos.setY(i, next);

      const cPrev = creaseArr[i];
      const cTarget = Math.min(1, cr * mask);
      const cNext = cPrev + (cTarget - cPrev) * kFollow;
      creaseArr[i] = cNext;

      const delta = Math.abs(next - y0) + cNext * 0.05;
      if (delta > maxDelta) maxDelta = delta;
      const vel = Math.abs(next - prev) / Math.max(0.004, dt);
      if (vel > maxVel) maxVel = vel;
    }

    pPos.needsUpdate = true;
    creaseAttr.needsUpdate = true;
    pouchGeo.computeVertexNormals();

    pouchActive = hasFingers || maxDelta > 0.0012;
    return maxVel;
  }

  function updateSesame(SD, shellPos, shellNrm, shDet, shQuat, waxSt, waxN) {
    if (!tanghuluProp.visible || !SD || !shellPos) return;
    if (!sesameBound) {
      // 挑出糖葫芦上半球 36 块糖壳碎片，让每颗白芝麻真正贴附在碎壳上，随糖壳裂开、弹飞与聚堆
      const cand = [];
      for (let s = 0; s < waxN; s++) {
        if (SD.restC[s * 3 + 1] > 0.34) cand.push(s);
      }
      for (let i = 0; i < sesameCount; i++) {
        sesameShards[i] = cand.length ? cand[Math.floor((i / sesameCount) * cand.length)] : -1;
      }
      sesameBound = true;
    }
    for (let i = 0; i < sesameCount; i++) {
      const s = sesameShards[i];
      if (s < 0 || shDet[s] === 2 || waxSt[s * 4] === 1) {
        dummy.scale.set(0, 0, 0);
        dummy.updateMatrix();
        sesameMesh.setMatrixAt(i, dummy.matrix);
        continue;
      }
      const v0 = SD.range[s * 2] * 3;
      const nx = shellNrm[v0], ny = shellNrm[v0 + 1], nz = shellNrm[v0 + 2];
      dummy.position.set(shellPos[v0] + nx * 0.015, shellPos[v0 + 1] + ny * 0.015, shellPos[v0 + 2] + nz * 0.015);
      if (shDet[s] === 1) {
        dummy.quaternion.copy(shQuat[s]);
      } else {
        dummy.rotation.set(sesameRot[i * 3], sesameRot[i * 3 + 1], sesameRot[i * 3 + 2]);
      }
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      sesameMesh.setMatrixAt(i, dummy.matrix);
    }
    sesameMesh.instanceMatrix.needsUpdate = true;
  }

  return {
    pouch3D,
    setToy(name) {
      tanghuluProp.visible = name === 'tanghulu';
      goldProp.visible = name === 'goldbar';
      goldStamp.visible = name === 'goldbar';
      goldStampMat.opacity = 1;
      sesameMesh.visible = name === 'tanghulu';
      sesameBound = false;
      skewerGroup.position.set(0, 0.44, 0);
      skewerGroup.rotation.set(0, 0, 0);
      const meta = HOT_TOYS_LIST.find(x => x.id === name) || HOT_TOYS_LIST[0];
      renderPouchOverlayCanvas(pouchTexCanvas, meta);
      pouchTex.needsUpdate = true;
      for (let i = 0; i < vCount; i++) {
        curY[i] = baseY[i];
        creaseArr[i] = 0;
        pPos.setY(i, baseY[i]);
      }
      pPos.needsUpdate = true;
      creaseAttr.needsUpdate = true;
      pouchGeo.computeVertexNormals();
      pouchActive = false;
    },
    setSquish(active) {
      pouch3D.scale.set(active ? 1.015 : 1, active ? 0.94 : 1, active ? 1.015 : 1);
    },
    updatePouch,
    updateSesame,
    update(name, crackRatio, topY, avgY = 0.44, tiltZ = 0) {
      if (name === 'goldbar') {
        const op = Math.max(0, Math.min(1, 1 - (crackRatio - 0.02) / 0.14));
        goldStampMat.opacity = op;
        goldStamp.visible = op > 0.02;
        if (goldStamp.visible && topY > 0.2) goldStamp.position.y = topY + 0.068;
      } else if (name === 'tanghulu') {
        // 竹签跟随糖葫芦实时下沉贴桌，避免捏扁后悬在半空穿帮
        const targetY = Math.max(0.065, Math.min(0.46, avgY * 0.88));
        skewerGroup.position.y += (targetY - skewerGroup.position.y) * 0.25;
        skewerGroup.rotation.z += (Math.max(-0.18, Math.min(0.18, tiltZ)) - skewerGroup.rotation.z) * 0.2;
      }
    }
  };
}

export const HOT_TOYS_LIST = [
  { id: 'boiledegg',   num: '01', name: '流心咸鸭蛋',   labelCn: '咸鸭蛋',   labelEn: 'SALTED EGG',      stamp: '流心', desc: '敲碎青壳 · 橙亮流心' },
  { id: 'tanghulu',    num: '02', name: '脆皮冰糖葫芦', labelCn: '冰糖葫芦', labelEn: 'TANGHULU',        stamp: '脆糖', desc: '玻璃糖衣 · 实心山楂' },
  { id: 'mochi',       num: '03', name: '爆浆抹茶麻薯', labelCn: '抹茶麻薯', labelEn: 'MATCHA MOCHI',    stamp: '爆浆', desc: '雪白脆皮 · 抹茶奶油' },
  { id: 'goldbar',     num: '04', name: '足金大金砖',   labelCn: '大金砖',   labelEn: 'AU 999.9 GOLD',   stamp: '暴富', desc: '24K脆金 · 软糯奶黄' },
  { id: 'sweetpotato', num: '05', name: '焦糖烤红薯',   labelCn: '烤红薯',   labelEn: 'ROASTED YAM',     stamp: '软糯', desc: '焦糖紫皮 · 实心蜜薯' },
  { id: 'pineapple',   num: '06', name: '酥皮菠萝包',   labelCn: '菠萝包',   labelEn: 'PINEAPPLE BUN',   stamp: '酥脆', desc: '金黄菱格 · 奶黄软芯' },
  { id: 'peach',       num: '07', name: '爆浆水蜜桃',   labelCn: '水蜜桃',   labelEn: 'JUICY PEACH',     stamp: '爆汁', desc: '粉嫩脆壳 · 蜜桃爆浆' },
  { id: 'dubai_choc',  num: '08', name: '脆皮迪拜黑巧', labelCn: '迪拜黑巧', labelEn: 'DUBAI CHOCOLATE', stamp: '脆巧', desc: '黑巧脆壳 · 开心果酥' },
  { id: 'guava',       num: '09', name: '爆浆红心芭乐', labelCn: '红心芭乐', labelEn: 'RED GUAVA',       stamp: '爆汁', desc: '青翠果皮 · 粉红爆浆' },
  { id: 'catpaw',      num: '10', name: '脆皮粉嫩猫爪', labelCn: '粉嫩猫爪', labelEn: 'PINK CAT PAW',    stamp: '治愈', desc: '奶白脆壳 · 粉色肉垫' },
];
