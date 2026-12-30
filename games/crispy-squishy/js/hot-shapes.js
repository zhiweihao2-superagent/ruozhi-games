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

  // 从捏捏肩部向四角平贴封边自然垂坠的放射状塑料折痕（只影响法线反光，不画白线）
  const drawWrinkle = (x0, y0, cx, cy, x1, y1, w, amp) => {
    const grd = g.createLinearGradient(x0, y0, x1, y1);
    grd.addColorStop(0, 'rgba(128,128,128,0)');
    grd.addColorStop(0.32, `rgba(${128 + amp},${128 + amp},${128 + amp},0.58)`);
    grd.addColorStop(0.68, `rgba(${128 - amp},${128 - amp},${128 - amp},0.50)`);
    grd.addColorStop(1, 'rgba(128,128,128,0)');
    g.strokeStyle = grd;
    g.lineWidth = w;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(x0, y0);
    g.quadraticCurveTo(cx, cy, x1, y1);
    g.stroke();
  };

  // 四角向中央收束的自然垂坠折痕（贴合未充气平放袋的真实褶皱）
  drawWrinkle(52, 56, 118, 96, 194, 174, 14, 78);
  drawWrinkle(68, 48, 138, 76, 214, 130, 9, 58);
  drawWrinkle(48, 92, 92, 152, 148, 218, 10, 56);

  drawWrinkle(S - 52, 54, S - 120, 98, S - 192, 176, 15, 78);
  drawWrinkle(S - 72, 48, S - 142, 78, S - 216, 132, 9, 56);
  drawWrinkle(S - 48, 96, S - 94, 154, S - 150, 220, 10, 54);

  drawWrinkle(54, S - 56, 118, S - 100, 196, S - 176, 14, 74);
  drawWrinkle(74, S - 48, 144, S - 82, 218, S - 134, 9, 54);

  drawWrinkle(S - 54, S - 54, S - 116, S - 98, S - 194, S - 174, 15, 76);
  drawWrinkle(S - 74, S - 48, S - 142, S - 80, S - 216, S - 136, 9, 54);

  // 袋面贴合捏捏肩部的柔和斜向垂坠纹
  drawWrinkle(112, 132, 248, 162, S - 118, 214, 18, 36);
  drawWrinkle(118, S - 166, 260, S - 144, S - 108, S - 116, 18, 34);

  // 四周平贴热压封口齿纹（与 1024 画布的 m=42、band=52 精确 1:2 对齐：m=21, band=26）
  const m = 21, band = 26;
  g.lineWidth = 1.6;
  for (let x = m + 3; x <= S - m - 3; x += 4) {
    g.strokeStyle = (x % 8 < 4) ? 'rgba(232,232,232,0.72)' : 'rgba(52,52,52,0.58)';
    g.beginPath(); g.moveTo(x, m); g.lineTo(x, m + band); g.stroke();
    g.beginPath(); g.moveTo(x, S - m - band); g.lineTo(x, S - m); g.stroke();
  }
  for (let y = m + band; y <= S - m - band; y += 4) {
    g.strokeStyle = (y % 8 < 4) ? 'rgba(232,232,232,0.72)' : 'rgba(52,52,52,0.58)';
    g.beginPath(); g.moveTo(m, y); g.lineTo(m + band, y); g.stroke();
    g.beginPath(); g.moveTo(S - m - band, y); g.lineTo(S - m, y); g.stroke();
  }

  const tex = new THREE.CanvasTexture(cv);
  tex.anisotropy = 8;
  _pouchBumpCache = tex;
  return _pouchBumpCache;
}

// ───────────────────────── 2.8 透明手作密封袋（清晰四边平贴热压封口 + 双层装袋质感） ─────────────────────────
function drawFourSideHeatSeal(g, S, m, band, isBottom = false) {
  const x0 = m, y0 = m, w = S - m * 2, h = S - m * 2;
  const x1 = x0 + w, y1 = y0 + h;

  // 1. 四周双层热压封边半透明磨砂底带（上、下、左、右四条完整封边，平贴桌面）
  g.save();
  g.fillStyle = isBottom ? 'rgba(255, 250, 244, 0.28)' : 'rgba(255, 252, 248, 0.36)';
  g.beginPath();
  g.roundRect(x0, y0, w, h, 8);
  g.rect(x0 + band, y0 + band, w - band * 2, h - band * 2);
  g.fill('evenodd');

  // 2. 真实机器热压垂直压花齿纹（上下封边为竖齿，左右封边为横齿，四角为细密网纹）
  const step = 8;
  g.lineWidth = 2.4;
  // 上封边 + 下封边（确保底部封边与顶部封边同样清晰利落）
  for (let x = x0 + 6; x <= x1 - 6; x += step) {
    g.strokeStyle = isBottom ? 'rgba(255, 255, 255, 0.42)' : 'rgba(255, 255, 255, 0.66)';
    g.beginPath();
    g.moveTo(x, y0 + 4); g.lineTo(x, y0 + band - 4);
    g.moveTo(x, y1 - band + 4); g.lineTo(x, y1 - 4);
    g.stroke();

    g.strokeStyle = isBottom ? 'rgba(84, 58, 34, 0.22)' : 'rgba(76, 52, 32, 0.30)';
    g.beginPath();
    g.moveTo(x + 3.5, y0 + 4); g.lineTo(x + 3.5, y0 + band - 4);
    g.moveTo(x + 3.5, y1 - band + 4); g.lineTo(x + 3.5, y1 - 4);
    g.stroke();
  }
  // 左封边 + 右封边
  for (let y = y0 + 6; y <= y1 - 6; y += step) {
    g.strokeStyle = isBottom ? 'rgba(255, 255, 255, 0.42)' : 'rgba(255, 255, 255, 0.66)';
    g.beginPath();
    g.moveTo(x0 + 4, y); g.lineTo(x0 + band - 4, y);
    g.moveTo(x1 - band + 4, y); g.lineTo(x1 - 4, y);
    g.stroke();

    g.strokeStyle = isBottom ? 'rgba(84, 58, 34, 0.22)' : 'rgba(76, 52, 32, 0.30)';
    g.beginPath();
    g.moveTo(x0 + 4, y + 3.5); g.lineTo(x0 + band - 4, y + 3.5);
    g.moveTo(x1 - band + 4, y + 3.5); g.lineTo(x1 - 4, y + 3.5);
    g.stroke();
  }

  // 3. 内侧热熔封口压线（清晰界定内袋空间与四周平贴封边）
  g.strokeStyle = isBottom ? 'rgba(255, 255, 255, 0.48)' : 'rgba(255, 255, 255, 0.76)';
  g.lineWidth = 2.4;
  g.beginPath();
  g.roundRect(x0 + band, y0 + band, w - band * 2, h - band * 2, 4);
  g.stroke();

  g.strokeStyle = 'rgba(74, 50, 30, 0.34)';
  g.lineWidth = 1.5;
  g.beginPath();
  g.roundRect(x0 + band + 2, y0 + band + 2, w - band * 2 - 4, h - band * 2 - 4, 3);
  g.stroke();

  // 4. 外切边双层折光轮廓（高光外边 + 微弱折射暗边，让四条外边在亮木桌上清晰可见）
  g.strokeStyle = 'rgba(255, 255, 255, 0.90)';
  g.lineWidth = 3.0;
  g.beginPath();
  g.roundRect(x0, y0, w, h, 8);
  g.stroke();

  g.strokeStyle = 'rgba(66, 44, 24, 0.42)';
  g.lineWidth = 1.8;
  g.beginPath();
  g.roundRect(x0 - 1.5, y0 - 1.5, w + 3, h + 3, 9);
  g.stroke();

  // 5. 左右上侧小三角易撕口
  const drawNotch = (nx, ny, dir) => {
    g.fillStyle = 'rgba(68, 46, 26, 0.36)';
    g.beginPath();
    g.moveTo(nx, ny - 7);
    g.lineTo(nx + dir * 13, ny);
    g.lineTo(nx, ny + 7);
    g.closePath();
    g.fill();
  };
  drawNotch(x0, y0 + 108, 1);
  drawNotch(x1, y0 + 108, -1);
  g.restore();
}

export function createPouchBottomTexture() {
  const S = 1024;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const g = cv.getContext('2d');
  const m = 42, band = 52;
  const x0 = m, y0 = m, w = S - m * 2, h = S - m * 2;

  // 整只袋子贴在木桌上的柔和投影
  g.save();
  g.shadowColor = 'rgba(42, 22, 8, 0.32)';
  g.shadowBlur = 24;
  g.shadowOffsetX = 8;
  g.shadowOffsetY = 14;
  g.fillStyle = 'rgba(255, 252, 248, 0.06)';
  g.beginPath();
  g.roundRect(x0, y0, w, h, 8);
  g.fill();
  g.restore();

  // 袋子底层塑料薄膜：极淡清透光泽层，让捏捏明确“坐在袋子底膜上”
  const grd = g.createLinearGradient(x0, y0, x0 + w, y0 + h);
  grd.addColorStop(0, 'rgba(255, 255, 255, 0.09)');
  grd.addColorStop(0.5, 'rgba(255, 253, 250, 0.045)');
  grd.addColorStop(1, 'rgba(255, 255, 255, 0.10)');
  g.fillStyle = grd;
  g.beginPath();
  g.roundRect(x0, y0, w, h, 8);
  g.fill();

  drawFourSideHeatSeal(g, S, m, band, true);

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function renderPouchOverlayCanvas(canvas, meta) {
  const S = 1024;
  if (canvas.width !== S || canvas.height !== S) {
    canvas.width = canvas.height = S;
  }
  const g = canvas.getContext('2d');
  g.clearRect(0, 0, S, S);

  const m = 42, band = 52;
  const x0 = m, y0 = m, w = S - m * 2, h = S - m * 2;
  const cx = S * 0.5, cy = S * 0.5;

  // 1. 袋身上层薄膜：中央晶莹透明，仅保留极微弱的通透光泽（立体反光交给真 3D 菲涅尔着色器）
  g.save();
  g.beginPath();
  g.roundRect(x0, y0, w, h, 8);
  const bodyGrd = g.createRadialGradient(cx, cy, S * 0.12, cx, cy, S * 0.48);
  bodyGrd.addColorStop(0, 'rgba(255, 255, 255, 0.004)');
  bodyGrd.addColorStop(0.75, 'rgba(255, 255, 255, 0.016)');
  bodyGrd.addColorStop(1, 'rgba(255, 252, 248, 0.065)');
  g.fillStyle = bodyGrd;
  g.fill();
  g.clip();

  // 2. 透明袋极简日系国潮丝印标签（位于底部封边之上，绝不遮挡底边热封齿纹）
  if (meta) {
    const lx = S * 0.5;
    const ly = S * 0.77;
    g.save();
    g.globalAlpha = 0.74;
    g.textAlign = 'center';
    g.textBaseline = 'middle';

    g.font = '900 42px "Songti SC", "STSong", "Noto Serif SC", "PingFang SC", serif';
    g.lineWidth = 4;
    g.strokeStyle = 'rgba(255, 250, 242, 0.48)';
    g.strokeText(meta.labelCn, lx - 18, ly);
    g.fillStyle = '#332419';
    g.fillText(meta.labelCn, lx - 18, ly);

    g.font = '700 14px -apple-system, BlinkMacSystemFont, sans-serif';
    g.fillStyle = 'rgba(62, 44, 30, 0.76)';
    g.fillText(`——  ${meta.labelEn}  ——`, lx - 18, ly + 32);

    const sx = lx + (meta.labelCn.length >= 4 ? 84 : 62);
    const sy = ly - 2;
    g.save();
    g.translate(sx, sy);
    g.rotate(-0.07);
    g.strokeStyle = '#a82c24';
    g.lineWidth = 2.6;
    g.fillStyle = 'rgba(255, 248, 240, 0.42)';
    g.beginPath();
    g.roundRect(-14, -25, 28, 50, 4);
    g.fill();
    g.stroke();
    g.font = '800 16px "Songti SC", "STSong", serif';
    g.fillStyle = '#a82c24';
    g.fillText(meta.stamp[0] || '脆', 0, -10);
    g.fillText(meta.stamp[1] || '皮', 0, 10);
    g.restore();
    g.restore();
  }
  g.restore();

  // 3. 四周完整热压封边（上/下/左/右四边清晰一致）
  drawFourSideHeatSeal(g, S, m, band, false);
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

// 每款捏捏专属的贴身垂坠轮廓（未充气自然贴合，四周平贴桌面，绝不鼓成气球，同时保留 >=0.08 顶空防止预压碎）
const POUCH_PROFILES = {
  boiledegg:    { rx: 1.24, rz: 1.18, peak: 1.28, p: 2.3 },
  tanghulu:     { rx: 1.56, rz: 0.78, peak: 0.98, p: 3.0 },
  mochi:        { rx: 1.38, rz: 1.34, peak: 1.26, p: 2.4 },
  goldbar:      { rx: 1.54, rz: 0.98, peak: 1.06, p: 3.4 },
  sweetpotato:  { rx: 1.52, rz: 0.88, peak: 0.98, p: 2.8 },
  pineapplebun: { rx: 1.38, rz: 1.34, peak: 1.24, p: 2.4 },
  peach:        { rx: 1.32, rz: 1.28, peak: 1.30, p: 2.3 },
  dubaichoc:    { rx: 1.52, rz: 1.08, peak: 0.98, p: 3.4 },
  guava:        { rx: 1.40, rz: 1.24, peak: 1.20, p: 2.4 },
  catpaw:       { rx: 1.36, rz: 1.26, peak: 1.10, p: 2.6 },
};
let _activePouchProfile = POUCH_PROFILES.boiledegg;

export function pouchCeilY(x, z) {
  // 内封口线在 ±1.76，外热封边 ±1.76~±2.00 完全平贴桌面（y = 0.018）
  const nx = x / 1.76, nz = z / 1.76;
  const edge = Math.max(Math.abs(nx), Math.abs(nz));
  if (edge >= 1) return 0.018;
  const pr = _activePouchProfile;
  const r = Math.pow(
    Math.pow(Math.abs(x) / pr.rx, pr.p) + Math.pow(Math.abs(z) / pr.rz, pr.p),
    1 / pr.p
  );
  // 自然垂坠贴合曲线：捏捏正上方稳稳罩住，一离开捏捏边缘迅速落平贴紧袋底与热封边，彻底无充气鼓包感
  const drape = Math.exp(-Math.pow(r, 3.0) * 1.15);
  const sealPin = sm01((1.0 - edge) / 0.22);
  return 0.018 + pr.peak * drape * sealPin;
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

  // 🛍️ 真 3D 双层透明手作密封袋：底膜平贴桌面 + 顶膜贴身垂坠，四周 4 边完整热压封口
  const POUCH_PLANE_SIZE = 4.36;
  const pouchBump = createPouchBumpMap();

  // 1) 袋子底膜（平铺在木桌上，位于捏捏下方，让捏捏真正“装在双层塑料袋里面”）
  const pouchBottomTex = createPouchBottomTexture();
  const pouchBottomGeo = new THREE.PlaneGeometry(POUCH_PLANE_SIZE, POUCH_PLANE_SIZE, 1, 1);
  pouchBottomGeo.rotateX(-Math.PI * 0.5);
  const pouchBottomMat = new THREE.MeshPhysicalMaterial({
    map: pouchBottomTex,
    bumpMap: pouchBump,
    bumpScale: 0.016,
    transparent: true,
    opacity: 1.0,
    roughness: 0.10,
    metalness: 0.0,
    clearcoat: 0.9,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.25,
    depthWrite: false,
  });
  const pouchBottom = new THREE.Mesh(pouchBottomGeo, pouchBottomMat);
  pouchBottom.position.y = 0.008;
  pouchBottom.renderOrder = 1;
  root.add(pouchBottom);

  // 2) 袋子顶膜（自然贴合捏捏垂坠，四周封边与底膜在 y=0.018 处热压合拢）
  const pouchTexCanvas = document.createElement('canvas');
  pouchTexCanvas.width = pouchTexCanvas.height = 1024;
  const pouchTex = new THREE.CanvasTexture(pouchTexCanvas);
  pouchTex.colorSpace = THREE.SRGBColorSpace;
  pouchTex.anisotropy = 8;

  const segs = isLowEndPhone ? 32 : 46;
  const pouchGeo = new THREE.PlaneGeometry(POUCH_PLANE_SIZE, POUCH_PLANE_SIZE, segs, segs);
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
    baseX[i] = pPos.getX(i);
    baseZ[i] = pPos.getZ(i);
    const edge = Math.max(Math.abs(baseX[i] / 1.76), Math.abs(baseZ[i] / 1.76));
    edgeMask[i] = sm01((0.98 - edge) / 0.22);
  }

  function rebuildPouchRestShape() {
    for (let i = 0; i < vCount; i++) {
      const px = baseX[i], pz = baseZ[i];
      const mask = edgeMask[i];
      const ceil = pouchCeilY(px, pz);
      // 在捏捏肩部到平贴封边的垂坠过渡带叠加细腻自然折痕（封边外严格平贴 y=0.018）
      const ang = Math.atan2(pz, px);
      const rad = Math.hypot(px, pz);
      const drapeSlope = sm01((ceil - 0.03) / 0.22) * sm01((1.15 - ceil) / 0.55);
      const naturalFold =
        (Math.sin(ang * 5.0 + rad * 3.1) * 0.016 +
         Math.cos(ang * 9.0 - rad * 3.8) * 0.009 +
         Math.sin(px * 4.2 - pz * 3.6) * 0.007) * drapeSlope * mask;
      const y0 = Math.max(0.018, ceil + naturalFold);
      baseY[i] = y0;
      curY[i] = y0;
      creaseArr[i] = 0;
      pPos.setY(i, y0);
    }
    pPos.needsUpdate = true;
    creaseAttr.needsUpdate = true;
    pouchGeo.computeVertexNormals();
  }

  pPos.setUsage(THREE.DynamicDrawUsage);
  const creaseAttr = new THREE.BufferAttribute(creaseArr, 1).setUsage(THREE.DynamicDrawUsage);
  pouchGeo.setAttribute('crease', creaseAttr);
  rebuildPouchRestShape();

  const pouchMat = new THREE.MeshPhysicalMaterial({
    map: pouchTex,
    bumpMap: pouchBump,
    bumpScale: 0.038,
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

  // 真实透明玻璃纸/PVC 薄膜光学：正视晶莹隐形，垂坠坡面与热封压花边呈现锐利银白镜面高光 + 微弱折射轮廓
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
          float fresnel = pow(1.0 - ndv, 2.45);
          // 双影棚窗光锐利镜面反光（随 3D 旋转与按压褶皱真实流动闪烁）
          vec3 L1 = normalize(vec3(-0.48, 0.76, 0.44));
          vec3 H1 = normalize(L1 + V);
          float specSharp = pow(max(0.0, abs(dot(N, H1))), 140.0);
          float specBroad = pow(max(0.0, abs(dot(N, H1))), 28.0);
          vec3 L2 = normalize(vec3(0.58, 0.48, -0.64));
          vec3 H2 = normalize(L2 + V);
          float specRim = pow(max(0.0, abs(dot(N, H2))), 76.0);
          // 袋身遮罩覆盖至外热封切边（m=42/1024 -> eDist=0.918），让四周封边完整受光
          float eDist = max(abs(vPouchUv.x - 0.5), abs(vPouchUv.y - 0.5)) * 2.0;
          float inBag = smoothstep(0.932, 0.912, eDist);
          float onSeal = smoothstep(0.805, 0.825, eDist) * inBag;
          float glint = (specSharp * 0.92 + specBroad * 0.14 + specRim * 0.48) * (0.52 + vCrease * 1.45 + onSeal * 0.35) * inBag;
          float rimGlow = fresnel * (0.30 + vCrease * 0.42 + onSeal * 0.18) * inBag;
          // 透明薄膜大倾角时的微弱折射暗边（凸显软膜贴合轮廓）
          float darkEdge = smoothstep(0.42, 0.12, ndv) * 0.15 * inBag;
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.28, 0.22, 0.18), darkEdge);
          gl_FragColor.rgb += vec3(1.0, 0.995, 0.985) * (glint + rimGlow * 0.82);
          gl_FragColor.a = clamp(max(gl_FragColor.a, rimGlow * 0.58 + glint * 0.85 + darkEdge * 0.52), 0.0, 0.98);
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
    // 未充气袋子按压时只有极轻微的空气微移，不会鼓成气球
    const airBulge = Math.min(0.028, totalPress * 0.016);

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
      let targetY = y0 + airBulge * mask * Math.min(1, y0 / 0.9);
      let cr = 0;

      for (let j = 0; j < fCount; j++) {
        const f = fingers[j];
        const pNorm = Math.min(1, f.depth / Math.max(0.15, f.maxDepth));
        if (pNorm <= 0.005) continue;

        const dx = px - f.c.x;
        const dz = pz - f.c.z;
        const r2 = dx * dx + dz * dz;
        const rad = f.plate ? Math.min(1.22, f.r * 0.65) : Math.max(0.38, f.r * 2.25);
        const inv2R2 = 1 / (2 * rad * rad);

        const w = Math.exp(-r2 * inv2R2);
        if (w > 0.002) {
          const fingerY = f.plate
            ? Math.max(0.20, f.c.y + 0.06)
            : Math.max(0.14, f.c.y - f.r * 0.35 + 0.07);
          const dipTarget = Math.min(targetY, fingerY);
          const dipAmt = (targetY - dipTarget) * w * (0.35 + 0.65 * pNorm) * mask;
          targetY -= dipAmt;
          cr += w * pNorm * 0.68;
        }

        if (r2 < rad * rad * 6.0) {
          const d = Math.sqrt(r2);
          const ring = Math.exp(-Math.pow((d - rad * 0.90) / (rad * 0.70), 2));
          if (ring > 0.02) {
            const ang = Math.atan2(dz, dx);
            const fold =
              Math.sin(ang * 7.0 + d * 4.4 + pouchPhase * 0.35) * 0.58 +
              Math.cos(ang * 11.0 - d * 3.2) * 0.42;
            const creaseWave = 0.036 * pNorm * ring * mask * fold;
            targetY += creaseWave;
            cr += Math.abs(fold) * ring * pNorm * 0.95;
          }
        }
      }

      targetY = Math.max(0.022, targetY);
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
    pouchBottom,
    setToy(name) {
      _activePouchProfile = POUCH_PROFILES[name] || POUCH_PROFILES.boiledegg;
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
      rebuildPouchRestShape();
      pouchActive = false;
    },
    setSquish(active) {
      pouch3D.scale.set(active ? 1.008 : 1, active ? 0.96 : 1, active ? 1.008 : 1);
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
