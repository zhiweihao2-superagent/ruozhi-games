import * as THREE from 'three';

const sm01 = x => {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
};

const lin = c => c.map(v => Math.pow(Math.max(0.01, Math.min(1, v)), 2.2));

// ───────────────────────── 1. 暖光实拍桌面环境贴图 ─────────────────────────
export function createWarmStudioEnv(pmrem) {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x2d211b);

  // 柔和暖白室内穹顶
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(18, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0xffeedd, side: THREE.BackSide })
  );
  envScene.add(dome);

  // 主软箱：左上暖阳窗光（在冰糖壳与24K金砖上拉出真实窗格反光）
  const winLight = new THREE.Mesh(
    new THREE.PlaneGeometry(7.8, 6.2),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(3.9, 3.55, 3.1), side: THREE.DoubleSide })
  );
  winLight.position.set(-5.0, 6.4, 4.6);
  winLight.lookAt(0, 0.5, 0);
  envScene.add(winLight);

  const barMat = new THREE.MeshBasicMaterial({ color: 0x3b2a22 });
  const barV = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 6.4), barMat);
  barV.position.set(0, 0, 0.05);
  winLight.add(barV);
  const barH = new THREE.Mesh(new THREE.PlaneGeometry(8.0, 0.26), barMat);
  barH.position.set(0, 0.35, 0.05);
  winLight.add(barH);

  // 右侧琥珀台灯补光（拉出奶油蜡壳与金砖边缘暖光泽）
  const lamp = new THREE.Mesh(
    new THREE.CircleGeometry(3.4, 24),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 2.0, 1.45), side: THREE.DoubleSide })
  );
  lamp.position.set(6.4, 3.6, -2.2);
  lamp.lookAt(0, 0.5, 0);
  envScene.add(lamp);

  // 顶部柔光环形补光灯（抖音 ASMR 博主顶拍标志高光圈）
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.5, 2.35, 36),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.3, 2.15, 2.0), side: THREE.DoubleSide })
  );
  ring.position.set(0.3, 8.2, 1.4);
  ring.rotation.x = Math.PI * 0.5;
  envScene.add(ring);

  // 底部暖木桌面反光面
  const bounce = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.MeshBasicMaterial({ color: 0xa67852, side: THREE.DoubleSide })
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

// ───────────────────────── 2. 手工裹蜡程序化凹凸 & 粗糙度贴图 ─────────────────────────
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
  rg.fillStyle = '#585858';
  rg.fillRect(0, 0, S, S);

  // A. 手工蘸蜡垂向流挂纹
  for (let i = 0; i < 38; i++) {
    const x = rnd() * S, y = rnd() * S;
    const w = 14 + rnd() * 34, h = 90 + rnd() * 240;
    const grd = bg.createRadialGradient(x, y, 2, x, y + h * 0.35, w * 1.4);
    grd.addColorStop(0, 'rgba(218,218,218,0.18)');
    grd.addColorStop(0.6, 'rgba(165,165,165,0.08)');
    grd.addColorStop(1, 'rgba(128,128,128,0)');
    bg.fillStyle = grd;
    bg.beginPath();
    bg.ellipse(x, y + h * 0.25, w, h * 0.5, 0, 0, Math.PI * 2);
    bg.fill();
  }

  // B. 细腻凝固蜡晶与刷痕微颗粒
  for (let i = 0; i < 2200; i++) {
    const x = rnd() * S, y = rnd() * S, r = 0.7 + rnd() * 2.0;
    const bright = rnd() < 0.52;
    bg.fillStyle = bright ? 'rgba(205,205,205,0.08)' : 'rgba(72,72,72,0.07)';
    bg.beginPath();
    bg.arc(x, y, r, 0, Math.PI * 2);
    bg.fill();

    rg.fillStyle = bright ? 'rgba(135,135,135,0.10)' : 'rgba(55,55,55,0.08)';
    rg.beginPath();
    rg.arc(x, y, r * 1.1, 0, Math.PI * 2);
    rg.fill();
  }

  // C. 极细手工小气泡针孔
  for (let i = 0; i < 45; i++) {
    const x = rnd() * S, y = rnd() * S, r = 1.1 + rnd() * 1.8;
    bg.fillStyle = 'rgba(45,45,45,0.18)';
    bg.beginPath();
    bg.arc(x, y, r, 0, Math.PI * 2);
    bg.fill();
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

// ───────────────────────── 2.5 浅色原木桌面程序化贴图（替换圆盘） ─────────────────────────
let _woodDeskCache = null;

export function createLightWoodDeskTextures() {
  if (_woodDeskCache) return _woodDeskCache;
  const S = 1024;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const g = cv.getContext('2d');

  const bcv = document.createElement('canvas');
  bcv.width = bcv.height = S;
  const bg = bcv.getContext('2d');

  let seed = 211;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // 浅橡木 / 白蜡木暖奶油底色
  g.fillStyle = '#e9d6bc';
  g.fillRect(0, 0, S, S);
  bg.fillStyle = '#808080';
  bg.fillRect(0, 0, S, S);

  // 6 块横向拼接原木板，每块略有自然色差与独立木纹相位
  const planks = 6;
  const ph = S / planks;
  for (let p = 0; p < planks; p++) {
    const y0 = Math.floor(p * ph);
    const y1 = Math.floor((p + 1) * ph);
    const toneShift = (rnd() - 0.5) * 14;
    const phase = rnd() * 20;
    const freq = 0.032 + rnd() * 0.018;

    for (let y = y0; y < y1; y++) {
      const ly = y - y0;
      const wave = Math.sin(ly * freq + phase) * 9 + Math.sin(ly * 0.012 + phase * 1.7) * 16;
      const ring = Math.sin((ly + wave) * 0.21) * 0.5 + 0.5;
      const grain = Math.pow(ring, 1.35);
      const r = Math.round(224 + grain * 18 + toneShift + (rnd() - 0.5) * 3);
      const gr = Math.round(200 + grain * 19 + toneShift * 0.88 + (rnd() - 0.5) * 3);
      const b = Math.round(168 + grain * 18 + toneShift * 0.72 + (rnd() - 0.5) * 3);
      g.fillStyle = `rgb(${r},${gr},${b})`;
      g.fillRect(0, y, S, 1.5);

      const bv = Math.round(118 + grain * 22);
      bg.fillStyle = `rgb(${bv},${bv},${bv})`;
      bg.fillRect(0, y, S, 1.5);
    }

    // 木板拼缝微暗线
    if (p > 0) {
      g.fillStyle = 'rgba(138, 104, 72, 0.22)';
      g.fillRect(0, y0, S, 2);
      g.fillStyle = 'rgba(255, 246, 232, 0.28)';
      g.fillRect(0, y0 + 2, S, 1.5);
      bg.fillStyle = '#525252';
      bg.fillRect(0, y0, S, 2);
    }
  }

  // 细腻浅木纤维导管
  for (let i = 0; i < 1600; i++) {
    const x = rnd() * S, y = rnd() * S, len = 24 + rnd() * 95;
    g.strokeStyle = rnd() < 0.55 ? 'rgba(165, 130, 92, 0.10)' : 'rgba(255, 248, 235, 0.12)';
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + len, y + (rnd() - 0.5) * 2.2);
    g.stroke();
  }

  const map = new THREE.CanvasTexture(cv);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3.2, 3.2);
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bcv);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(3.2, 3.2);
  bumpMap.anisotropy = 4;

  _woodDeskCache = { map, bumpMap };
  return _woodDeskCache;
}

// ───────────────────────── 3. 精雕 4 款写实热点脆皮造型 ─────────────────────────

// 1) 🥚 脆皮水煮蛋：经典饱满卵形（坐于白瓷蛋托）+ 细腻暖褐土鸡蛋壳 + 水润蛋白 + 金黄溏心爆浆
export function boiledEggShape(x, y, z) {
  // 真实鸡蛋方程：下部更圆润饱满，顶部自然收尖而不突兀
  const eggTaper = 1.0 - 0.21 * y - 0.055 * y * y;
  const X = x * 0.88 * eggTaper;
  let Y = y * 1.16;
  const Z = z * 0.88 * eggTaper;
  // 轻微平底防滚（保留鸡蛋圆润底弧，坐进蛋托）
  const t = Y + 0.96;
  Y = -0.96 + 0.72 * t + 0.28 * Math.sqrt(t * t + 0.02);
  return [X, Y, Z];
}

export function boiledEggShellGrad(x, y, z) {
  // 真实土鸡蛋粉棕壳色：柔和温润、极细微矿点（去掉大块花斑）
  const micro = Math.sin(x * 78 + y * 92 + z * 65) * Math.cos(z * 84 - x * 71);
  const speck = micro > 0.91 ? 0.065 : 0;
  const subtle = 0.015 * Math.sin(x * 16 + z * 14) * Math.cos(y * 12);
  const topWarm = sm01((y - 0.1) / 1.6);
  const r = 0.92 - 0.03 * topWarm - speck + subtle;
  const g = 0.77 - 0.04 * topWarm - speck * 1.15 + subtle;
  const b = 0.64 - 0.05 * topWarm - speck * 1.05 + subtle;
  return lin([r, g, b]);
}

export function makeBoiledEggTex(bakeTex) {
  return bakeTex(256, 101, (dx, dy, dz) => {
    // 剥壳后露出洁白嫩滑蛋白，中心隐约透出一点点温暖溏心橙晕
    const coreGlow = Math.exp(-(dx * dx + dz * dz) * 3.8) * sm01((dy + 0.3) * 1.3);
    const wet = 0.5 + 0.5 * Math.sin(dx * 6 + dz * 6);
    return [
      254 - 2 * wet,
      251 - 14 * coreGlow - 2 * wet,
      245 - 46 * coreGlow - 2 * wet,
    ];
  });
}

// 2) 🍡 脆皮冰糖葫芦：三颗饱满圆润山楂横向串连（绝不尖头！）+ 晶莹玻璃琥珀糖衣 + 细长竹签 + 白芝麻
export function tanghuluShape(x, y, z) {
  // 用射线与三颗球体的解析精确求交（圆润饱满的 3 颗山楂串，两端 100% 圆球绝不尖！）
  // 球心位于 x = -0.94, 0, +0.94，半径 R = 0.54
  const centers = [-0.94, 0.0, 0.94];
  const R = 0.54;
  let bestT = 0.25;
  for (let i = 0; i < 3; i++) {
    const cx = centers[i];
    // 射线 P = t * (x, y, z) 与球 (px - cx)^2 + py^2 + pz^2 = R^2 求交
    // t^2 - 2*t*(x*cx) + (cx^2 - R^2) = 0
    const b = x * cx;
    const disc = b * b - (cx * cx - R * R);
    if (disc > 0) {
      const tHit = b + Math.sqrt(disc);
      if (tHit > bestT) bestT = tHit;
    }
  }
  // 过渡腰部微柔化（模拟包裹其外的厚琥珀冰糖桥接）
  const X = x * bestT;
  let Y = y * bestT * 0.94;
  const Z = z * bestT * 0.96;
  const t = Y + 0.44;
  Y = -0.44 + 0.66 * t + 0.34 * Math.sqrt(t * t + 0.01);
  return [X, Y, Z];
}

export function tanghuluShellGrad(x, y, z) {
  // 晶莹透亮冰糖衣：两颗山楂衔接处糖浆厚一些偏琥珀金，山楂球面几乎全透显鲜红果色
  const gap1 = Math.exp(-Math.pow((x - 0.47) / 0.14, 2));
  const gap2 = Math.exp(-Math.pow((x + 0.47) / 0.14, 2));
  const waist = Math.max(gap1, gap2);
  const bubble = Math.sin(x * 46 + y * 39 + z * 41) > 0.86 ? 0.14 : 0;
  const r = 1.0;
  const g = 0.88 - 0.16 * waist + bubble;
  const b = 0.62 - 0.24 * waist + bubble * 0.7;
  return lin([r, g, b]);
}

export function makeTanghuluTex(bakeTex) {
  return bakeTex(256, 107, (dx, dy, dz) => {
    // 鲜艳饱满的山楂深红 + 细微果皮浅点
    const spot = Math.sin(dx * 54 + dy * 48) * Math.cos(dz * 52) > 0.85 ? 1 : 0;
    const gloss = 0.5 + 0.5 * Math.sin(dy * 7 + dx * 5);
    return [
      216 - 16 * gloss + 24 * spot,
      24 + 10 * gloss + 36 * spot,
      32 + 8 * gloss + 26 * spot,
    ];
  });
}

// 3) 🍡 脆皮爆浆麻薯：饱满雪媚娘大福 + 顶部细腻抹茶粉晕染 + 纸托 + 宇治抹茶生巧爆浆
export function mochiShape(x, y, z) {
  const ang = Math.atan2(z, x);
  const basePleat = y < 0.05 ? 0.022 * Math.sin(ang * 8) * sm01((0.05 - y) * 2.5) : 0;
  // 圆润饱满雪媚娘大福比例（略高于之前的扁饼）
  const puff = 1.0 + 0.08 * (1 - y * y) + basePleat;
  const X = x * 1.12 * puff;
  let Y = y * 0.84;
  const Z = z * 1.12 * puff;
  const t = Y + 0.52;
  Y = -0.52 + 0.64 * t + 0.36 * Math.sqrt(t * t + 0.014);
  return [X, Y, Z];
}

export function mochiShellGrad(x, y, z) {
  // 雪白糯米大福脆壳 + 顶部撒了一层细腻浓郁的宇治抹茶粉圆晕
  const rTop = Math.hypot(x, z);
  const topMask = sm01((y - 0.72) / 0.38) * (1 - sm01((rTop - 0.28) / 0.56));
  const dust = 0.03 * Math.sin(x * 58 + z * 52) * Math.cos(y * 44);
  const matcha = Math.max(0, Math.min(1, topMask + dust * 2.2 * topMask));
  // 底部奶油雪白 → 顶部宇治抹茶绿粉
  const r = 0.97 * (1 - matcha) + 0.42 * matcha + dust * 0.4;
  const g = 0.96 * (1 - matcha) + 0.64 * matcha + dust * 0.4;
  const b = 0.92 * (1 - matcha) + 0.30 * matcha + dust * 0.3;
  return lin([r, g, b]);
}

export function makeMochiTex(bakeTex) {
  return bakeTex(256, 113, (dx, dy, dz) => {
    // 浓郁宇治抹茶生巧流心麻薯芯
    const swirl = 0.5 + 0.5 * Math.sin(dx * 10 + dz * 8 + Math.sin(dy * 9));
    return [
      102 + 34 * swirl,
      168 + 26 * swirl,
      78 + 24 * swirl,
    ];
  });
}

// 4) 🧱 脆皮大金砖：锐利倒角梯形 9999 黄金大金条 + 24K 镜面金属金蜡壳 + 反差奶黄爆浆
export function goldBarShape(x, y, z) {
  // 高阶超椭圆 p=11 拉出方正硬朗、棱角分明的真实黄金砖块
  const p = 11.0;
  const ax = Math.abs(x), ay = Math.abs(y), az = Math.abs(z);
  const nrm = Math.pow(Math.pow(ax, p) + Math.pow(ay, p) + Math.pow(az, p), 1 / p) || 1;
  const bx = x / nrm, by = y / nrm, bz = z / nrm;

  // 经典梯形金条收口（底部宽、顶面略窄，斜面干脆）
  const slope = 1.0 - 0.20 * sm01((by + 0.55) / 1.55);

  const X = bx * 1.44 * slope;
  let Y = by * 0.54;
  const Z = bz * 0.80 * slope;
  const t = Y + 0.38;
  Y = -0.38 + 0.68 * t + 0.32 * Math.sqrt(t * t + 0.008);
  return [X, Y, Z];
}

export function goldBarShellGrad(x, y, z) {
  // 24K 足金香槟金金属质感渐变：顶面亮金、斜面醇厚赤金、倒角高光泛白金
  const top = sm01((y - 0.55) / 0.35);
  const bevel = sm01((Math.abs(x) / 1.18 + Math.abs(z) / 0.66) * 0.52);
  const brush = 0.025 * Math.sin(x * 48 + z * 12);
  const r = 1.0 - 0.03 * (1 - top) + brush;
  const g = 0.78 + 0.10 * top + 0.04 * bevel + brush * 0.7;
  const b = 0.22 + 0.12 * top + 0.06 * bevel;
  return lin([r, g, b]);
}

export function makeGoldBarTex(bakeTex) {
  return bakeTex(256, 127, (dx, dy, dz) => {
    // 捏爆足金大金砖，里面竟是软糯香甜流沙奶黄！
    const k = 0.5 + 0.5 * Math.sin(dx * 11 + dz * 9 + dy * 7);
    return [255, 214 - 18 * k, 92 - 20 * k];
  });
}

// ───────────────────────── 4. 专属 3D 立体配饰系统（让 4 款模型一眼超逼真！） ─────────────────────────
function makeGoldStampTexture() {
  const cv = document.createElement('canvas');
  cv.width = 512;
  cv.height = 256;
  const g = cv.getContext('2d');

  // 24K 亮金底面 + 精细金属拉丝
  const grd = g.createLinearGradient(0, 0, 512, 256);
  grd.addColorStop(0, '#ffe37a');
  grd.addColorStop(0.5, '#f4bc38');
  grd.addColorStop(1, '#d9981e');
  g.fillStyle = grd;
  g.fillRect(0, 0, 512, 256);

  // 凹槽边框
  g.strokeStyle = 'rgba(130, 74, 8, 0.78)';
  g.lineWidth = 10;
  g.strokeRect(20, 20, 472, 216);
  g.strokeStyle = 'rgba(255, 246, 198, 0.72)';
  g.lineWidth = 4;
  g.strokeRect(28, 28, 456, 200);

  // 经典 9999 足金压印文字（带双层阴影呈现凹刻立体感）
  g.textAlign = 'center';
  g.textBaseline = 'middle';

  const drawEngraved = (txt, x, y, font) => {
    g.font = font;
    g.fillStyle = 'rgba(255, 248, 205, 0.75)';
    g.fillText(txt, x + 2, y + 2);
    g.fillStyle = 'rgba(116, 66, 6, 0.92)';
    g.fillText(txt, x, y);
  };

  drawEngraved('足金 · 脆皮暴富', 256, 68, '900 32px "PingFang SC","Microsoft YaHei",sans-serif');
  drawEngraved('AU 999.9', 256, 134, '900 66px Georgia, serif');
  drawEngraved('NET WT 1000g  ·  發', 256, 198, '800 28px "PingFang SC","Microsoft YaHei",sans-serif');

  const map = new THREE.CanvasTexture(cv);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

export function createToyProps(scene) {
  const root = new THREE.Group();
  scene.add(root);

  // A. 🥚 脆皮水煮蛋：精致白瓷描金小蛋托（托住鸡蛋下半部）
  const eggCup = new THREE.Group();
  const cupPts = [
    new THREE.Vector2(0.62, 0.00),
    new THREE.Vector2(0.68, 0.07),
    new THREE.Vector2(0.58, 0.16),
    new THREE.Vector2(0.84, 0.42),
    new THREE.Vector2(0.89, 0.48),
    new THREE.Vector2(0.82, 0.49),
    new THREE.Vector2(0.60, 0.22),
    new THREE.Vector2(0.45, 0.06),
  ];
  const eggCupMesh = new THREE.Mesh(
    new THREE.LatheGeometry(cupPts, 48),
    new THREE.MeshPhysicalMaterial({ color: 0xfffdf9, roughness: 0.16, clearcoat: 0.95, clearcoatRoughness: 0.08 })
  );
  eggCupMesh.castShadow = true;
  eggCupMesh.receiveShadow = true;
  eggCup.add(eggCupMesh);
  const goldRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.855, 0.018, 12, 48),
    new THREE.MeshStandardMaterial({ color: 0xe6b85c, metalness: 0.88, roughness: 0.20 })
  );
  goldRim.rotation.x = Math.PI * 0.5;
  goldRim.position.y = 0.485;
  eggCup.add(goldRim);
  eggCup.visible = false;
  root.add(eggCup);

  // B. 🍡 脆皮冰糖葫芦：细长削尖圆竹签 + 糖衣表面白芝麻
  const tanghuluProp = new THREE.Group();
  const bambooMat = new THREE.MeshStandardMaterial({ color: 0xdcb478, roughness: 0.62, metalness: 0.0 });
  const skewer = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 4.1, 16), bambooMat);
  skewer.rotation.z = Math.PI * 0.5;
  skewer.position.set(0.55, 0.45, 0);
  skewer.castShadow = true;
  tanghuluProp.add(skewer);
  // 左侧削尖竹签头
  const skewerTip = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.24, 16), bambooMat);
  skewerTip.rotation.z = Math.PI * 0.5;
  skewerTip.position.set(-1.62, 0.45, 0);
  tanghuluProp.add(skewerTip);
  // 表面白芝麻颗粒（贴在三颗山楂上表面，超有食欲！）
  const sesGeo = new THREE.SphereGeometry(0.024, 8, 6);
  sesGeo.scale(1.6, 0.55, 0.9);
  const sesMat = new THREE.MeshStandardMaterial({ color: 0xfff4d6, roughness: 0.45 });
  const sesameCount = 38;
  const sesameMesh = new THREE.InstancedMesh(sesGeo, sesMat, sesameCount);
  const dummy = new THREE.Object3D();
  let sSeed = 77;
  const sRnd = () => (sSeed = (sSeed * 16807) % 2147483647) / 2147483647;
  const centers = [-0.94, 0, 0.94];
  for (let i = 0; i < sesameCount; i++) {
    const cx = centers[i % 3];
    const theta = sRnd() * Math.PI * 2;
    const phi = 0.25 + sRnd() * 1.15;
    const r = 0.585;
    const lx = Math.sin(phi) * Math.cos(theta) * r;
    const ly = Math.cos(phi) * r * 0.94;
    const lz = Math.sin(phi) * Math.sin(theta) * r * 0.96;
    dummy.position.set(cx + lx, 0.45 + ly, lz);
    dummy.lookAt(cx + lx * 2, 0.45 + ly * 2, lz * 2);
    dummy.rotateZ(sRnd() * Math.PI);
    dummy.updateMatrix();
    sesameMesh.setMatrixAt(i, dummy.matrix);
  }
  sesameMesh.instanceMatrix.needsUpdate = true;
  tanghuluProp.add(sesameMesh);
  tanghuluProp.visible = false;
  root.add(tanghuluProp);

  // C. 🍡 脆皮爆浆麻薯：波浪褶皱烘焙纸杯托
  const mochiCup = new THREE.Group();
  const cupSegs = 64;
  const paperGeo = new THREE.CylinderGeometry(1.22, 0.96, 0.34, cupSegs, 1, true);
  const posAttr = paperGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const px = posAttr.getX(i), py = posAttr.getY(i), pz = posAttr.getZ(i);
    const a = Math.atan2(pz, px);
    const flute = 1.0 + 0.032 * Math.sin(a * 28) * (py > 0 ? 1.0 : 0.35);
    posAttr.setX(i, px * flute);
    posAttr.setZ(i, pz * flute);
  }
  paperGeo.computeVertexNormals();
  const paperMesh = new THREE.Mesh(
    paperGeo,
    new THREE.MeshStandardMaterial({ color: 0xf5e5cf, roughness: 0.84, side: THREE.DoubleSide })
  );
  paperMesh.position.y = 0.17;
  paperMesh.castShadow = true;
  paperMesh.receiveShadow = true;
  mochiCup.add(paperMesh);
  mochiCup.visible = false;
  root.add(mochiCup);

  // D. 🧱 脆皮大金砖：酒红丝绒展垫 + 顶面 AU 999.9 浮雕金印牌
  const goldProp = new THREE.Group();
  const velvetPad = new THREE.Mesh(
    new THREE.BoxGeometry(2.96, 0.08, 1.82),
    new THREE.MeshPhysicalMaterial({ color: 0x6b121e, roughness: 0.88, sheen: 0.85, sheenColor: new THREE.Color(0xc42b42) })
  );
  velvetPad.position.y = 0.04;
  velvetPad.receiveShadow = true;
  goldProp.add(velvetPad);

  const stampMap = makeGoldStampTexture();
  const goldStamp = new THREE.Mesh(
    new THREE.PlaneGeometry(1.92, 0.96),
    new THREE.MeshPhysicalMaterial({
      map: stampMap,
      metalness: 0.72,
      roughness: 0.18,
      clearcoat: 0.92,
      clearcoatRoughness: 0.12,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    })
  );
  goldStamp.rotation.x = -Math.PI * 0.5;
  goldStamp.position.set(0, 0.975, 0);
  goldProp.add(goldStamp);
  goldProp.visible = false;
  root.add(goldProp);

  return {
    setToy(name) {
      eggCup.visible = name === 'boiledegg';
      tanghuluProp.visible = name === 'tanghulu';
      mochiCup.visible = name === 'mochi';
      goldProp.visible = name === 'goldbar';
      goldStamp.visible = name === 'goldbar';
      sesameMesh.visible = name === 'tanghulu';
    },
    update(name, crackRatio, topY) {
      if (name === 'goldbar') {
        // 顶面未大面积碎裂时，9999 浮雕金印牌紧贴金砖顶面随动；压碎后自动隐藏露出碎壳与奶黄流心！
        goldStamp.visible = crackRatio < 0.14;
        if (goldStamp.visible && topY > 0.2) {
          goldStamp.position.y = topY + 0.068;
        }
      } else if (name === 'tanghulu') {
        sesameMesh.visible = crackRatio < 0.22;
      }
    }
  };
}

export const HOT_TOYS_LIST = [
  { id: 'boiledegg', icon: '🥚', name: '脆皮水煮蛋', sub: '敲碎蛋壳 · 金黄溏心爆浆' },
  { id: 'tanghulu',  icon: '🍡', name: '脆皮冰糖葫芦', sub: '晶莹玻璃脆糖 · 芝麻山楂' },
  { id: 'mochi',     icon: '🍡', name: '脆皮爆浆麻薯', sub: '雪媚娘大福 · 宇治抹茶流心' },
  { id: 'goldbar',   icon: '🧱', name: '脆皮大金砖', sub: 'AU 999.9 足金 · 反差奶黄流心' },
];
