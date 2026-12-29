import * as THREE from 'three';

const sm01 = x => {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
};

const lin = c => c.map(v => Math.pow(Math.max(0.01, Math.min(1, v)), 2.2));

// ───────────────────────── 1. 暖光实拍桌面环境贴图（替换冷灰默认棚拍） ─────────────────────────
export function createWarmStudioEnv(pmrem) {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x2a1f1a);

  // 柔和暖白穹顶（模拟室内奶油墙面漫反射）
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(18, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0xffe9d6, side: THREE.BackSide })
  );
  envScene.add(dome);

  // 主软箱：左上侧暖阳窗光（在蜡壳与糖衣上拉出漂亮的高光窗影）
  const winLight = new THREE.Mesh(
    new THREE.PlaneGeometry(7.5, 6.0),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(3.6, 3.25, 2.85), side: THREE.DoubleSide })
  );
  winLight.position.set(-5.2, 6.2, 4.8);
  winLight.lookAt(0, 0.5, 0);
  envScene.add(winLight);

  // 窗格细条（让高光玻璃/冰糖壳反射出真实窗棂层次）
  const barMat = new THREE.MeshBasicMaterial({ color: 0x3a2a22 });
  const barV = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 6.2), barMat);
  barV.position.set(0, 0, 0.05);
  winLight.add(barV);
  const barH = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 0.28), barMat);
  barH.position.set(0, 0.4, 0.05);
  winLight.add(barH);

  // 右侧琥珀台灯补光（拉出奶油蜡壳边缘暖透光）
  const lamp = new THREE.Mesh(
    new THREE.CircleGeometry(3.2, 24),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.85, 1.35), side: THREE.DoubleSide })
  );
  lamp.position.set(6.5, 3.4, -2.5);
  lamp.lookAt(0, 0.5, 0);
  envScene.add(lamp);

  // 顶部柔光环形补光灯（模拟抖音 ASMR 博主顶拍补光灯）
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.6, 2.35, 36),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.1, 1.98, 1.85), side: THREE.DoubleSide })
  );
  ring.position.set(0.4, 8.2, 1.5);
  ring.rotation.x = Math.PI * 0.5;
  envScene.add(ring);

  // 底部暖木桌面反光面（避免蜡壳底缘发黑死板）
  const bounce = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.MeshBasicMaterial({ color: 0x9c6e4b, side: THREE.DoubleSide })
  );
  bounce.position.set(0, -3.5, 0);
  bounce.rotation.x = -Math.PI * 0.5;
  envScene.add(bounce);

  const rt = pmrem.fromScene(envScene, 0.045);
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

  // 基础中灰高度 + 基础粗糙度
  bg.fillStyle = '#808080';
  bg.fillRect(0, 0, S, S);
  rg.fillStyle = '#5c5c5c';
  rg.fillRect(0, 0, S, S);

  // A. 手工蘸蜡时的垂向缓流挂纹（wax drip ripples）
  for (let i = 0; i < 42; i++) {
    const x = rnd() * S;
    const w = 14 + rnd() * 38;
    const h = 90 + rnd() * 260;
    const y = rnd() * S;
    const grd = bg.createRadialGradient(x, y, 2, x, y + h * 0.35, w * 1.4);
    grd.addColorStop(0, 'rgba(225,225,225,0.22)');
    grd.addColorStop(0.55, 'rgba(170,170,170,0.10)');
    grd.addColorStop(1, 'rgba(128,128,128,0)');
    bg.fillStyle = grd;
    bg.beginPath();
    bg.ellipse(x, y + h * 0.25, w, h * 0.5, 0, 0, Math.PI * 2);
    bg.fill();

    // 流挂厚处略微更光滑发亮
    const rGrd = rg.createRadialGradient(x, y, 2, x, y + h * 0.35, w * 1.4);
    rGrd.addColorStop(0, 'rgba(42,42,42,0.28)');
    rGrd.addColorStop(1, 'rgba(92,92,92,0)');
    rg.fillStyle = rGrd;
    rg.beginPath();
    rg.ellipse(x, y + h * 0.25, w, h * 0.5, 0, 0, Math.PI * 2);
    rg.fill();
  }

  // B. 刷蜡微笔触 & 凝固蜡晶颗粒
  for (let i = 0; i < 2400; i++) {
    const x = rnd() * S;
    const y = rnd() * S;
    const r = 0.8 + rnd() * 2.6;
    const bright = rnd() < 0.52;
    bg.fillStyle = bright ? 'rgba(215,215,215,0.10)' : 'rgba(65,65,65,0.09)';
    bg.beginPath();
    bg.arc(x, y, r, 0, Math.PI * 2);
    bg.fill();

    rg.fillStyle = bright ? 'rgba(145,145,145,0.12)' : 'rgba(55,55,55,0.10)';
    rg.beginPath();
    rg.arc(x, y, r * 1.2, 0, Math.PI * 2);
    rg.fill();
  }

  // C. 细微手工气泡针孔（真实手工蜡皮的灵魂细节）
  for (let i = 0; i < 65; i++) {
    const x = rnd() * S;
    const y = rnd() * S;
    const r = 1.4 + rnd() * 2.4;
    bg.fillStyle = 'rgba(40,40,40,0.22)';
    bg.beginPath();
    bg.arc(x, y, r, 0, Math.PI * 2);
    bg.fill();
    bg.strokeStyle = 'rgba(235,235,235,0.18)';
    bg.lineWidth = 1;
    bg.stroke();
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

// ───────────────────────── 3. 四款猎奇/整活热点脆皮造型 ─────────────────────────

// 1) 🥚 脆皮水煮蛋：真实鸡蛋上尖下圆轮廓 + 细微蛋壳矿点 + Q弹蛋白 + 金黄溏心爆浆
export function boiledEggShape(x, y, z) {
  const taper = 1 - 0.16 * y - 0.04 * y * y;
  const X = x * 0.92 * taper;
  let Y = y * 1.18;
  const Z = z * 0.92 * taper;
  const t = Y + 0.62;
  Y = -0.62 + 0.64 * t + 0.36 * Math.sqrt(t * t + 0.014);
  return [X, Y, Z];
}

export function boiledEggShellGrad(x, y, z) {
  // 真实土鸡蛋米褐蛋壳 + 微矿点
  const speck = Math.sin(x * 47 + y * 53) * Math.cos(z * 43 - y * 37);
  const dot = speck > 0.76 ? 1 : 0;
  const warm = sm01((y + 0.6) / 1.8);
  const r = 0.94 - 0.05 * warm - 0.12 * dot;
  const g = 0.85 - 0.07 * warm - 0.14 * dot;
  const b = 0.74 - 0.08 * warm - 0.13 * dot;
  return lin([r, g, b]);
}

export function makeBoiledEggTex(bakeTex) {
  return bakeTex(256, 101, (dx, dy, dz) => {
    // 剥开蛋壳露出洁白水嫩蛋白，中心微透一点点暖蛋黄晕
    const center = Math.exp(-(dx * dx + dz * dz) * 3.5) * sm01((dy + 0.2) * 1.5);
    const sheen = 0.5 + 0.5 * Math.sin(dx * 8 + dz * 8);
    return [
      252 - 2 * sheen,
      250 - 12 * center - 3 * sheen,
      244 - 38 * center - 3 * sheen,
    ];
  });
}

// 2) 🍡 脆皮冰糖葫芦：三颗横向串连饱满山楂 + 琥珀冰糖玻璃脆壳 + 横向竹签
export function tanghuluShape(x, y, z) {
  // 沿 X 轴横向串出三颗饱满山楂（左/中/右三段鼓包），与右侧竹签完美对齐
  const l1 = Math.exp(-Math.pow((x - 0.66) / 0.30, 2));
  const l2 = Math.exp(-Math.pow(x / 0.31, 2));
  const l3 = Math.exp(-Math.pow((x + 0.66) / 0.30, 2));
  const bulge = 0.36 + 0.64 * Math.max(l1, l2, l3);
  const X = x * 1.48;
  let Y = y * 0.64 * bulge;
  const Z = z * 0.64 * bulge;
  const t = Y + 0.42;
  Y = -0.42 + 0.64 * t + 0.36 * Math.sqrt(t * t + 0.012);
  return [X, Y, Z];
}

export function tanghuluShellGrad(x, y, z) {
  // 高透琥珀焦糖冰壳：两颗山楂衔接凹腰处糖衣偏厚偏琥珀金，鼓面处晶莹透红
  const waist = Math.exp(-Math.pow((Math.abs(x) - 0.50) / 0.16, 2));
  const bubble = Math.sin(x * 34 + y * 29 + z * 31) > 0.80 ? 0.12 : 0;
  const r = 1.0;
  const g = 0.87 - 0.13 * waist + bubble;
  const b = 0.56 - 0.18 * waist + bubble * 0.8;
  return lin([r, g, b]);
}

export function makeTanghuluTex(bakeTex) {
  return bakeTex(256, 107, (dx, dy, dz) => {
    // 鲜亮山楂红 + 果皮细微果点
    const spot = Math.sin(dx * 42 + dy * 39) * Math.cos(dz * 45) > 0.82 ? 1 : 0;
    const tone = 0.5 + 0.5 * Math.sin(dy * 9 + dx * 4);
    return [
      222 - 18 * tone + 18 * spot,
      36 + 14 * tone + 42 * spot,
      44 + 10 * tone + 34 * spot,
    ];
  });
}

// 3) 🍡 脆皮爆浆麻薯：软胖糯米大福 + 底部微褶裙边 + 表面细白熟糯米粉 + 抹茶流心
export function mochiShape(x, y, z) {
  const ang = Math.atan2(z, x);
  const basePleat = y < 0.05 ? 0.032 * Math.sin(ang * 7) * sm01((0.05 - y) * 2.5) : 0;
  const dome = 1.0 + 0.06 * (1 - y * y) + basePleat;
  const X = x * 1.24 * dome;
  let Y = y * 0.76;
  const Z = z * 1.24 * dome;
  const t = Y + 0.42;
  Y = -0.42 + 0.62 * t + 0.38 * Math.sqrt(t * t + 0.015);
  return [X, Y, Z];
}

export function mochiShellGrad(x, y, z) {
  // 极薄霜白糯米脆皮：顶部微微透出一丝抹茶粉绿
  const top = sm01((y - 0.18) / 0.65);
  const powder = 0.03 * Math.sin(x * 38 + z * 35) * Math.cos(y * 32);
  const r = 0.96 - 0.08 * top + powder;
  const g = 0.97 - 0.02 * top + powder;
  const b = 0.93 - 0.09 * top + powder;
  return lin([r, g, b]);
}

export function makeMochiTex(bakeTex) {
  return bakeTex(256, 113, (dx, dy, dz) => {
    // 宇治抹茶生巧麻薯芯
    const swirl = 0.5 + 0.5 * Math.sin(dx * 9 + dz * 7 + Math.sin(dy * 8));
    return [
      146 + 42 * swirl,
      198 + 26 * swirl,
      118 + 30 * swirl,
    ];
  });
}

// 4) 🧱 脆皮大金砖：梯形 9999 黄金大金条 + 香槟金箔脆壳 + 反差软糯奶黄爆浆
export function goldBarShape(x, y, z) {
  // 超椭圆（squircle）拉出方正倒角金砖 + 上窄下宽梯形收口
  const p = 5.5;
  const ax = Math.abs(x), ay = Math.abs(y), az = Math.abs(z);
  const nrm = Math.pow(Math.pow(ax, p) + Math.pow(ay, p) + Math.pow(az, p), 1 / p) || 1;
  const bx = x / nrm, by = y / nrm, bz = z / nrm;

  // 梯形收口：顶部更窄
  const slope = 1 - 0.16 * sm01((by + 0.4) / 1.4);
  // 顶面中央内凹浮雕框（金条压印感）
  const onTop = sm01((by - 0.72) / 0.2);
  const inFrame = (Math.abs(bx) < 0.74 && Math.abs(bz) < 0.68) ? 1 : 0;
  const recess = onTop * inFrame * 0.045;

  const X = bx * 1.42 * slope;
  let Y = (by - recess) * 0.56;
  const Z = bz * 0.84 * slope;
  const t = Y + 0.34;
  Y = -0.34 + 0.62 * t + 0.38 * Math.sqrt(t * t + 0.012);
  return [X, Y, Z];
}

export function goldBarShellGrad(x, y, z) {
  // 24K 香槟金箔质感渐变：棱边偏亮金，斜面偏暖琥珀金
  const top = sm01((y - 0.35) / 0.55);
  const edge = sm01((Math.abs(x) / 1.35 + Math.abs(z) / 0.8) * 0.55);
  const foil = 0.04 * Math.sin(x * 24 + z * 28) * Math.cos(y * 18);
  const r = 0.99 - 0.04 * (1 - top) + foil;
  const g = 0.80 + 0.09 * top + 0.05 * edge + foil * 0.8;
  const b = 0.24 + 0.14 * top + 0.08 * edge;
  return lin([r, g, b]);
}

export function makeGoldBarTex(bakeTex) {
  return bakeTex(256, 127, (dx, dy, dz) => {
    // 捏碎金砖里面居然是软糯流沙奶黄！
    const k = 0.5 + 0.5 * Math.sin(dx * 11 + dz * 9 + dy * 7);
    return [
      255,
      214 - 16 * k,
      96 - 18 * k,
    ];
  });
}

// ───────────────────────── 4. 热点扩展注册表（方便后续一键追热点加新皮） ─────────────────────────
export const HOT_TOY_CARDS = [
  { id: 'boiledegg', name: '脆皮水煮蛋', tag: '溏心爆浆' },
  { id: 'tanghulu',  name: '脆皮冰糖葫芦', tag: '玻璃脆壳' },
  { id: 'mochi',     name: '脆皮爆浆麻薯', tag: '抹茶流心' },
  { id: 'goldbar',   name: '脆皮大金砖', tag: '9999反差' },
];
