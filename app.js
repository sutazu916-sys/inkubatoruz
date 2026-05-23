const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const ui = {
  coins: document.getElementById("coins"),
  paintRate: document.getElementById("paintRate"),
  enemyRate: document.getElementById("enemyRate"),
  timer: document.getElementById("timer"),
  specialGauge: document.getElementById("specialGauge"),
  koCount: document.getElementById("koCount"),
  weaponIcon: document.getElementById("weaponIcon"),
  weaponName: document.getElementById("weaponName"),
  weaponDesc: document.getElementById("weaponDesc"),
  subName: document.getElementById("subName"),
  specialName: document.getElementById("specialName"),
  weaponBars: document.getElementById("weaponBars"),
  weaponSelect: document.getElementById("weaponSelect"),
  gearIcon: document.getElementById("gearIcon"),
  gearName: document.getElementById("gearName"),
  gearDesc: document.getElementById("gearDesc"),
  gearSelect: document.getElementById("gearSelect"),
  gachaResult: document.getElementById("gachaResult"),
  start: document.getElementById("startGame"),
  reset: document.getElementById("resetGame"),
  weaponGacha: document.getElementById("weaponGacha"),
  gearGacha: document.getElementById("gearGacha"),
  cameraMode: document.getElementById("cameraMode"),
  views: document.querySelectorAll(".view"),
  rules: document.querySelectorAll(".rule"),
  ruleHint: document.getElementById("ruleHint"),
  tabs: document.querySelectorAll(".tab"),
  roomId: document.getElementById("roomId"),
  joinRoom: document.getElementById("joinRoom"),
  readyToggle: document.getElementById("readyToggle"),
  roomPlayers: document.getElementById("roomPlayers"),
  roomStatus: document.getElementById("roomStatus")
};

const subs = {
  bomb: { name: "Splat Bomb", cost: 38, delay: 0.55, radius: 118, speed: 610, desc: "投げて爆発。角の裏も塗れる" },
  mine: { name: "Ink Mine", cost: 28, delay: 0.9, radius: 92, speed: 0, desc: "足元に設置。踏むと爆発" },
  mist: { name: "Toxic Mist", cost: 32, delay: 0.15, radius: 145, speed: 520, desc: "広く薄く塗る妨害弾" },
  wall: { name: "Splash Wall", cost: 35, delay: 0.1, radius: 76, speed: 430, desc: "前方にインクの壁を作る" }
};

const specials = {
  storm: { name: "Ink Storm", cost: 100, duration: 4.4, desc: "雲が前方を進みながら塗る" },
  laser: { name: "Laser Ray", cost: 100, duration: 1.1, desc: "長射程ビームで一直線に塗る" },
  splashdown: { name: "Splashdown", cost: 100, duration: 0.45, desc: "周囲を大爆発で塗る" },
  armor: { name: "Ink Armor", cost: 100, duration: 6, desc: "一定時間、速く軽くなる" }
};

const weapons = [
  {
    name: "Splatter Mk.I",
    icon: "◆",
    className: "Shooter",
    desc: "標準シューター。塗りも対面も安定",
    fireRate: 118,
    pellets: 2,
    bulletSpeed: 760,
    range: 0.62,
    spread: 0.13,
    paint: 44,
    inkCost: 6.2,
    damage: 24,
    mobility: 1,
    sub: "bomb",
    special: "storm",
    stats: { 射程: 62, 連射: 78, 塗り: 70, 精度: 68, 燃費: 76 }
  },
  {
    name: "Needle Charger",
    icon: "▲",
    className: "Charger",
    desc: "低連射・長射程。細く遠くまで塗る",
    fireRate: 560,
    pellets: 1,
    bulletSpeed: 1320,
    range: 1,
    spread: 0.015,
    paint: 66,
    inkCost: 15,
    damage: 68,
    mobility: 0.84,
    sub: "mine",
    special: "laser",
    stats: { 射程: 100, 連射: 26, 塗り: 58, 精度: 98, 燃費: 42 }
  },
  {
    name: "Roller Wave",
    icon: "▰",
    className: "Roller",
    desc: "近距離を厚く塗る。移動中の足元塗りが強い",
    fireRate: 430,
    pellets: 8,
    bulletSpeed: 520,
    range: 0.42,
    spread: 0.72,
    paint: 82,
    inkCost: 13,
    damage: 42,
    mobility: 0.92,
    sub: "wall",
    special: "splashdown",
    stats: { 射程: 40, 連射: 34, 塗り: 96, 精度: 30, 燃費: 48 }
  },
  {
    name: "Burst Blaster",
    icon: "✦",
    className: "Blaster",
    desc: "着弾爆発で塗る。連射は遅いが範囲が広い",
    fireRate: 380,
    pellets: 1,
    bulletSpeed: 680,
    range: 0.72,
    spread: 0.05,
    paint: 96,
    inkCost: 11.5,
    damage: 50,
    mobility: 0.94,
    sub: "bomb",
    special: "armor",
    stats: { 射程: 72, 連射: 38, 塗り: 88, 精度: 78, 燃費: 52 }
  },
  {
    name: "Nova Bucket",
    icon: "⬟",
    className: "Slosher",
    desc: "山なりに広く撒く。障害物の周りを塗りやすい",
    fireRate: 470,
    pellets: 6,
    bulletSpeed: 600,
    range: 0.58,
    spread: 0.5,
    paint: 88,
    inkCost: 12.5,
    damage: 36,
    mobility: 0.96,
    sub: "mist",
    special: "storm",
    stats: { 射程: 58, 連射: 32, 塗り: 92, 精度: 44, 燃費: 50 }
  }
];

const gears = [
  { name: "Runner Kicks", icon: "◇", speed: 1.08, tank: 1, reload: 1, special: 1, desc: "移動速度 +8%" },
  { name: "Tank Hoodie", icon: "▣", speed: 0.96, tank: 1.28, reload: 1, special: 1, desc: "インク容量 +28%" },
  { name: "Quick Gloves", icon: "◈", speed: 1, tank: 0.96, reload: 1.35, special: 1, desc: "リロード速度 +35%" },
  { name: "Charge Visor", icon: "◌", speed: 1.01, tank: 1, reload: 1, special: 1.22, desc: "スペシャル増加 +22%" },
  { name: "Star Boots", icon: "★", speed: 1.16, tank: 0.9, reload: 1.08, special: 0.96, desc: "高速ダッシュ型" }
];

function savedItem(key, fallback, pool) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "null");
    if (!saved?.name) return fallback;
    return pool.find((item) => item.name === saved.name) || fallback;
  } catch {
    return fallback;
  }
}

const state = {
  mode: "offline",
  rule: "turf",
  running: false,
  coins: Number(localStorage.getItem("inkCoins") || 100),
  weapon: savedItem("inkWeapon", weapons[0], weapons),
  gear: savedItem("inkGear", gears[0], gears),
  keys: new Set(),
  mouse: { x: 480, y: 310, down: false },
  camera: { mode: "third", shake: 0, recoil: 0 },
  timeLeft: 90,
  kills: 0,
  deaths: 0,
  result: "READY",
  cameraShake: 0,
  hitFlash: 0,
  battleTime: 0,
  lastTick: performance.now(),
  lastShot: 0,
  lastSub: 0,
  special: null,
  ready: false,
  pendingStartAt: 0,
  presenceClock: 0,
  room: null,
  channel: null,
  peers: new Map()
};

const arena = {
  w: 1400,
  h: 980,
  cell: 28,
  ink: [],
  splats: [],
  particles: [],
  bullets: [],
  bombs: [],
  tower: {
    x: 700,
    y: 500,
    progress: 0,
    velocity: 0,
    radius: 92
  },
  obstacles: [
    { x: 330, y: 270, w: 180, h: 130 },
    { x: 820, y: 210, w: 240, h: 110 },
    { x: 620, y: 560, w: 170, h: 180 },
    { x: 1110, y: 620, w: 120, h: 220 }
  ]
};

const player = makePlayer("you", 190, 720, "#24d8f5", true);
const bots = [
  makePlayer("CPU A", 1120, 250, "#ff4dac", false),
  makePlayer("CPU B", 1080, 740, "#ffb02e", false)
];

const cameraLabels = {
  third: "3D追従: 地面の奥行きを強めた標準視点",
  shoulder: "肩越し: 近距離の撃ち合い向けの低い視点",
  top: "見下ろし: ナワバリ全体を把握しやすい視点"
};

const ruleHints = {
  turf: "ナワバリ: タイマー終了時の塗り面積で勝敗",
  tower: "ガチヤグラ: ヤグラを相手側へ進めて勝利"
};

function makePlayer(id, x, y, color, local) {
  return {
    id,
    spawnX: x,
    spawnY: y,
    x,
    y,
    vx: 0,
    vy: 0,
    angle: 0,
    color,
    local,
    ink: 100,
    hp: 100,
    alive: true,
    respawn: 0,
    invuln: 0,
    special: 0,
    aiTurn: 0,
    aiShoot: 0
  };
}

function actors() {
  return state.mode === "online" ? [player] : [player, ...bots];
}

function respawnActor(who) {
  who.x = who.spawnX;
  who.y = who.spawnY;
  who.vx = 0;
  who.vy = 0;
  who.hp = 100;
  who.ink = who.local ? maxInk() : 100;
  who.alive = true;
  who.respawn = 0;
  who.invuln = 1.4;
  splat(who.x, who.y, 74, who.color, 0.9);
}

function damageActor(target, amount, sourceId) {
  if (!target.alive || target.invuln > 0 || target.id === sourceId) return false;
  target.hp -= amount;
  state.cameraShake = Math.max(state.cameraShake, target.local ? 12 : 6);
  if (target.local) state.hitFlash = 0.55;
  arena.particles.push({
    x: target.x,
    y: target.y,
    vx: (Math.random() - 0.5) * 220,
    vy: -80 - Math.random() * 140,
    color: target.color,
    life: 0.45
  });
  if (target.hp > 0) return true;

  target.alive = false;
  target.respawn = target.local ? 2.4 : 2.8;
  target.hp = 0;
  state.cameraShake = Math.max(state.cameraShake, target.local ? 22 : 14);
  splat(target.x, target.y, 130, sourceId === player.id ? player.color : "#ff4dac", 1);
  if (sourceId === player.id && !target.local) {
    state.kills++;
    state.coins += 2;
    player.special = Math.min(100, player.special + 12);
  }
  if (target.local) {
    state.deaths++;
    ui.gachaResult.textContent = "やられた。数秒後にリスポーンします。";
  }
  return true;
}

function tickRespawns(dt) {
  for (const who of actors()) {
    if (who.invuln > 0) who.invuln -= dt;
    if (!who.alive) {
      who.respawn -= dt;
      if (who.respawn <= 0) respawnActor(who);
    }
  }
}

function resetInk() {
  const cols = Math.ceil(arena.w / arena.cell);
  const rows = Math.ceil(arena.h / arena.cell);
  arena.ink = Array.from({ length: rows }, () => Array(cols).fill(null));
  arena.splats = [];
  arena.particles = [];
  arena.bullets = [];
  arena.bombs = [];
  resetTower();
}

function saveLoadout() {
  localStorage.setItem("inkCoins", String(state.coins));
  localStorage.setItem("inkWeapon", JSON.stringify(state.weapon));
  localStorage.setItem("inkGear", JSON.stringify(state.gear));
}

function updateLoadout() {
  const weapon = state.weapon;
  const sub = subs[weapon.sub];
  const special = specials[weapon.special];
  ui.coins.textContent = state.coins;
  ui.weaponIcon.textContent = weapon.icon;
  ui.weaponName.textContent = weapon.name;
  ui.weaponDesc.textContent = `${weapon.className}: ${weapon.desc}`;
  ui.subName.textContent = `${sub.name} / ${sub.desc}`;
  ui.specialName.textContent = `${special.name} / ${special.desc}`;
  ui.weaponBars.innerHTML = Object.entries(weapon.stats).map(([name, value]) => (
    `<div class="bar"><span>${name}</span><i style="--value:${value}%"></i><b>${value}</b></div>`
  )).join("");
  ui.gearIcon.textContent = state.gear.icon;
  ui.gearName.textContent = state.gear.name;
  ui.gearDesc.textContent = state.gear.desc;
  if (ui.weaponSelect.value !== weapon.name) ui.weaponSelect.value = weapon.name;
  if (ui.gearSelect.value !== state.gear.name) ui.gearSelect.value = state.gear.name;
  player.ink = Math.min(player.ink, maxInk());
  saveLoadout();
}

function maxInk() {
  return 100 * state.gear.tank;
}

function initLoadoutPickers() {
  ui.weaponSelect.innerHTML = weapons.map((weapon) => `<option value="${weapon.name}">${weapon.name}</option>`).join("");
  ui.gearSelect.innerHTML = gears.map((gear) => `<option value="${gear.name}">${gear.name}</option>`).join("");
}

function setRule(rule) {
  if (state.running) return;
  state.rule = rule;
  ui.ruleHint.textContent = ruleHints[rule];
  ui.rules.forEach((button) => button.classList.toggle("active", button.dataset.rule === rule));
}

function resetTower() {
  arena.tower.x = arena.w * 0.5;
  arena.tower.y = arena.h * 0.5;
  arena.tower.progress = 0;
  arena.tower.velocity = 0;
}

function activePeers() {
  const now = Date.now();
  for (const [id, peer] of state.peers.entries()) {
    if (now - (peer.updatedAt || 0) >= 4200) state.peers.delete(id);
  }
  return [...state.peers.values()];
}

function roomMembers() {
  return [
    {
      id: player.id,
      ready: state.ready,
      weapon: state.weapon.name,
      gear: state.gear.name
    },
    ...activePeers()
  ];
}

function updateRoomPresenceUI() {
  if (state.mode !== "online") return;
  const members = roomMembers();
  const readyCount = members.filter((member) => member.ready).length;
  ui.roomPlayers.innerHTML = members.map((member) => (
    `<div class="room-row"><span>${member.id}${member.id === player.id ? " (YOU)" : ""}</span><span class="${member.ready ? "room-ready" : ""}">${member.ready ? "READY" : "WAIT"}</span></div>`
  )).join("");
  ui.roomStatus.textContent = `人数 ${members.length} / READY ${readyCount} / 必要 2人以上`;
}

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.max(640, Math.floor(rect.width * scale));
  canvas.height = Math.max(420, Math.floor(rect.height * scale));
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
}

function project(x, y) {
  const viewW = canvas.clientWidth;
  const viewH = canvas.clientHeight;
  const shake = state.cameraShake || 0;
  const jx = Math.sin(state.battleTime * 91) * shake * 0.55;
  const jy = Math.cos(state.battleTime * 83) * shake * 0.35;

  if (state.camera.mode === "top") {
    const margin = 34;
    const scale = Math.min((viewW - margin * 2) / arena.w, (viewH - margin * 2) / arena.h);
    return { x: margin + x * scale + jx, y: margin + y * scale + jy, s: Math.max(0.42, scale * 2.3), z: 0.72 };
  }

  const camX = player.x;
  const shoulder = state.camera.mode === "shoulder";
  const camY = player.y + (shoulder ? 58 : 170);
  const depth = shoulder ? 760 : 980;
  const z = Math.max(0.1, (y - camY + (shoulder ? 500 : 620)) / depth);
  const zoom = shoulder ? 1.26 : 1;
  return {
    x: viewW / 2 + (x - camX) * (0.34 + z * (shoulder ? 0.62 : 0.46)) * zoom + jx,
    y: viewH * (shoulder ? 0.22 : 0.14) + z * viewH * (shoulder ? 0.9 : 0.78) + jy + state.camera.recoil,
    s: (0.35 + z * (shoulder ? 1.08 : 0.9)) * zoom,
    z
  };
}

function aimAngle() {
  const p = project(player.x, player.y);
  return Math.atan2(state.mouse.y - p.y, state.mouse.x - p.x);
}

function splat(x, y, radius, color, strength = 1) {
  const cols = arena.ink[0].length;
  const rows = arena.ink.length;
  const minX = Math.max(0, Math.floor((x - radius) / arena.cell));
  const maxX = Math.min(cols - 1, Math.floor((x + radius) / arena.cell));
  const minY = Math.max(0, Math.floor((y - radius) / arena.cell));
  const maxY = Math.min(rows - 1, Math.floor((y + radius) / arena.cell));

  let gained = 0;
  for (let gy = minY; gy <= maxY; gy++) {
    for (let gx = minX; gx <= maxX; gx++) {
      const cx = gx * arena.cell + arena.cell / 2;
      const cy = gy * arena.cell + arena.cell / 2;
      const noise = 0.74 + Math.random() * 0.34;
      if (Math.hypot(cx - x, cy - y) < radius * noise * strength) {
        if (arena.ink[gy][gx] !== color) gained++;
        arena.ink[gy][gx] = color;
      }
    }
  }

  if (color === player.color) player.special = Math.min(100, player.special + gained * 0.16 * state.gear.special);
  arena.splats.push({
    x,
    y,
    radius,
    color,
    life: 1,
    shine: 0.25 + Math.random() * 0.35,
    drips: Array.from({ length: 5 }, () => ({
      a: Math.random() * Math.PI * 2,
      d: radius * (0.18 + Math.random() * 0.58),
      r: radius * (0.04 + Math.random() * 0.08)
    }))
  });
  if (arena.splats.length > 180) arena.splats.splice(0, arena.splats.length - 180);
  for (let i = 0; i < 7; i++) {
    arena.particles.push({ x, y, vx: (Math.random() - 0.5) * 170, vy: (Math.random() - 0.5) * 170, color, life: 0.35 + Math.random() * 0.35 });
  }
}

function shoot(who) {
  if (!who.alive) return;
  const now = performance.now();
  const weapon = who.local ? state.weapon : weapons[(who.id.length + Math.floor(now / 2500)) % weapons.length];
  const cooldown = weapon.fireRate * (state.special?.kind === "armor" && who.local ? 0.82 : 1);
  if (who.local && now - state.lastShot < cooldown) return;
  if (who.ink < weapon.inkCost) return;
  if (who.local) state.lastShot = now;
  who.ink -= weapon.inkCost;
  if (who.local) {
    state.cameraShake = Math.max(state.cameraShake, 2.2 + weapon.damage * 0.04);
    state.camera.recoil = Math.min(14, state.camera.recoil + 2.5 + weapon.inkCost * 0.16);
  }

  for (let i = 0; i < weapon.pellets; i++) {
    const angle = who.angle + (Math.random() - 0.5) * weapon.spread;
    const reach = (420 + weapon.range * 560) * (0.85 + Math.random() * 0.25);
    arena.bullets.push({
      x: who.x + Math.cos(angle) * 35,
      y: who.y + Math.sin(angle) * 35,
      vx: Math.cos(angle) * weapon.bulletSpeed,
      vy: Math.sin(angle) * weapon.bulletSpeed,
      color: who.color,
      owner: who.id,
      radius: weapon.paint * (0.75 + Math.random() * 0.3),
      damage: weapon.damage,
      life: reach / weapon.bulletSpeed
    });
  }
}

function useSub() {
  if (!player.alive) return;
  const now = performance.now();
  const sub = subs[state.weapon.sub];
  if (now - state.lastSub < 900 || player.ink < sub.cost) return;
  state.lastSub = now;
  player.ink -= sub.cost;
  const angle = player.angle;
  if (state.weapon.sub === "mine") {
    arena.bombs.push({ x: player.x, y: player.y, vx: 0, vy: 0, color: player.color, radius: sub.radius, timer: sub.delay, stuck: true });
    return;
  }
  arena.bombs.push({
    x: player.x + Math.cos(angle) * 40,
    y: player.y + Math.sin(angle) * 40,
    vx: Math.cos(angle) * sub.speed,
    vy: Math.sin(angle) * sub.speed,
    color: player.color,
    radius: sub.radius,
    timer: sub.delay,
    kind: state.weapon.sub
  });
}

function useSpecial() {
  if (!player.alive) return;
  if (player.special < 100 || state.special) return;
  const spec = specials[state.weapon.special];
  player.special = 0;
  state.special = { kind: state.weapon.special, time: spec.duration, x: player.x, y: player.y, angle: player.angle };
  if (state.special.kind === "splashdown") {
    splat(player.x, player.y, 230, player.color, 1.1);
  }
}

function reload(who, dt) {
  const rate = 24 * (who.local ? state.gear.reload : 1);
  who.ink = Math.min(who.local ? maxInk() : 100, who.ink + rate * dt);
}

function collideObstacle(nextX, nextY) {
  return arena.obstacles.some((o) => nextX > o.x - 25 && nextX < o.x + o.w + 25 && nextY > o.y - 25 && nextY < o.y + o.h + 25);
}

function moveActor(who, dx, dy, dt, speedMul = 1) {
  const len = Math.hypot(dx, dy) || 1;
  const weaponMobility = who.local ? (state.weapon.mobility || 1) : 1;
  const speed = 265 * speedMul * weaponMobility * (state.special?.kind === "armor" && who.local ? 1.18 : 1);
  const nextX = Math.max(40, Math.min(arena.w - 40, who.x + (dx / len) * speed * dt));
  const nextY = Math.max(40, Math.min(arena.h - 40, who.y + (dy / len) * speed * dt));
  if (!collideObstacle(nextX, who.y)) who.x = nextX;
  if (!collideObstacle(who.x, nextY)) who.y = nextY;
}

function updatePlayer(dt) {
  if (!player.alive) return;
  let dx = 0;
  let dy = 0;
  if (state.keys.has("w") || state.keys.has("arrowup")) dy -= 1;
  if (state.keys.has("s") || state.keys.has("arrowdown")) dy += 1;
  if (state.keys.has("a") || state.keys.has("arrowleft")) dx -= 1;
  if (state.keys.has("d") || state.keys.has("arrowright")) dx += 1;
  if (dx || dy) {
    moveActor(player, dx, dy, dt, state.gear.speed);
    const rollBonus = state.weapon.className === "Roller" ? 1.6 : 1;
    splat(player.x, player.y, 32 * rollBonus, player.color);
  }
  player.angle = aimAngle();
  if (state.mouse.down || state.keys.has(" ")) shoot(player);
  if (state.keys.has("shift")) useSub();
  if (state.keys.has("e")) useSpecial();
  if (state.keys.has("r")) reload(player, dt * 3.2);
  reload(player, dt * 0.22);
}

function updateBots(dt) {
  if (state.mode === "online") return;
  for (const bot of bots) {
    if (!bot.alive) continue;
    bot.aiTurn -= dt;
    bot.aiShoot -= dt;
    if (bot.aiTurn <= 0) {
      bot.vx = Math.random() - 0.5;
      bot.vy = Math.random() - 0.5;
      bot.aiTurn = 0.7 + Math.random() * 1.2;
    }
    const targetAngle = Math.atan2(player.y - bot.y, player.x - bot.x);
    bot.angle += Math.atan2(Math.sin(targetAngle - bot.angle), Math.cos(targetAngle - bot.angle)) * 0.05;
    moveActor(bot, bot.vx, bot.vy, dt, 0.82);
    splat(bot.x, bot.y, 30, bot.color);
    reload(bot, dt);
    if (bot.aiShoot <= 0 && Math.hypot(player.x - bot.x, player.y - bot.y) < 760) {
      shoot(bot);
      bot.aiShoot = 0.32 + Math.random() * 0.55;
    }
  }
}

function updateBullets(dt) {
  for (let i = arena.bullets.length - 1; i >= 0; i--) {
    const b = arena.bullets[i];
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.life -= dt;
    let hitActor = false;
    for (const target of actors()) {
      if (target.id === b.owner || !target.alive) continue;
      const hitRadius = target.local ? 30 : 34;
      if (Math.hypot(target.x - b.x, target.y - b.y) < hitRadius) {
        hitActor = damageActor(target, b.damage, b.owner);
        break;
      }
    }
    const hitWall = b.x < 0 || b.y < 0 || b.x > arena.w || b.y > arena.h || collideObstacle(b.x, b.y);
    if (b.life <= 0 || hitWall || hitActor) {
      splat(b.x, b.y, b.radius, b.color);
      arena.bullets.splice(i, 1);
    }
  }
}

function updateBombs(dt) {
  for (let i = arena.bombs.length - 1; i >= 0; i--) {
    const b = arena.bombs[i];
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.vx *= b.stuck ? 1 : 0.96;
    b.vy *= b.stuck ? 1 : 0.96;
    b.timer -= dt;
    if (b.kind === "wall") {
      for (let n = -2; n <= 2; n++) splat(b.x - Math.sin(player.angle) * n * 36, b.y + Math.cos(player.angle) * n * 36, 38, b.color, 0.85);
      arena.bombs.splice(i, 1);
      continue;
    }
    if (b.timer <= 0 || collideObstacle(b.x, b.y)) {
      splat(b.x, b.y, b.radius, b.color, b.kind === "mist" ? 0.78 : 1);
      for (const target of actors()) {
        if (!target.alive || target.color === b.color) continue;
        const dist = Math.hypot(target.x - b.x, target.y - b.y);
        if (dist < b.radius * 0.72) damageActor(target, b.kind === "mist" ? 18 : 55, player.id);
      }
      arena.bombs.splice(i, 1);
    }
  }
}

function updateSpecial(dt) {
  if (!state.special) return;
  const s = state.special;
  s.time -= dt;
  if (s.kind === "storm") {
    s.x += Math.cos(s.angle) * 185 * dt;
    s.y += Math.sin(s.angle) * 185 * dt;
    splat(s.x + (Math.random() - 0.5) * 150, s.y + (Math.random() - 0.5) * 150, 78, player.color, 0.9);
  }
  if (s.kind === "laser") {
    for (let d = 80; d < 980; d += 90) splat(player.x + Math.cos(player.angle) * d, player.y + Math.sin(player.angle) * d, 46, player.color, 1);
  }
  if (s.kind === "armor") {
    splat(player.x, player.y, 45, player.color, 0.75);
  }
  if (s.time <= 0) state.special = null;
}

function updateTower(dt) {
  if (state.rule !== "tower") return;
  let mineNear = 0;
  let enemyNear = 0;

  for (const actor of actors()) {
    if (!actor.alive) continue;
    const dist = Math.hypot(actor.x - arena.tower.x, actor.y - arena.tower.y);
    if (dist > arena.tower.radius) continue;
    if (actor.local) {
      mineNear++;
    } else {
      enemyNear++;
    }
  }

  for (const peer of activePeers()) {
    const dist = Math.hypot(peer.x - arena.tower.x, peer.y - arena.tower.y);
    if (dist < arena.tower.radius) enemyNear++;
  }

  if (mineNear > 0 && enemyNear === 0) {
    arena.tower.velocity += 86 * dt;
  } else if (enemyNear > 0 && mineNear === 0) {
    arena.tower.velocity -= 86 * dt;
  } else {
    arena.tower.velocity *= 0.86;
  }

  arena.tower.velocity = Math.max(-95, Math.min(95, arena.tower.velocity));
  arena.tower.progress = Math.max(-100, Math.min(100, arena.tower.progress + arena.tower.velocity * dt));
  arena.tower.x = 220 + ((arena.tower.progress + 100) / 200) * (arena.w - 440);

  if (Math.abs(arena.tower.velocity) > 4) {
    splat(arena.tower.x + (Math.random() - 0.5) * 60, arena.tower.y + (Math.random() - 0.5) * 50, 26, arena.tower.velocity >= 0 ? player.color : "#ff4dac", 0.7);
  }

  if (arena.tower.progress >= 100 || arena.tower.progress <= -100) finishBattle();
}

function updateParticles(dt) {
  for (let i = arena.particles.length - 1; i >= 0; i--) {
    const p = arena.particles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= dt;
    if (p.life <= 0) arena.particles.splice(i, 1);
  }
}

function paintRate() {
  return turfStats().mine;
}

function turfStats() {
  let mine = 0;
  let enemy = 0;
  let total = 0;
  for (const row of arena.ink) {
    for (const cell of row) {
      if (!cell) continue;
      total++;
      if (cell === player.color) {
        mine++;
      } else {
        enemy++;
      }
    }
  }
  const cells = arena.ink.length * arena.ink[0].length;
  return {
    mine: Math.round((mine / cells) * 100),
    enemy: Math.round((enemy / cells) * 100),
    total: Math.round((total / cells) * 100)
  };
}

function finishBattle() {
  state.running = false;
  state.ready = false;
  let won = false;
  let reward = 0;
  if (state.rule === "tower") {
    const push = Math.round((arena.tower.progress + 100) / 2);
    const enemyPush = 100 - push;
    won = arena.tower.progress >= 0;
    reward = Math.max(14, Math.round(push * 1.5 + state.kills * 5 + (won ? 20 : 0)));
    state.coins += reward;
    state.result = won ? "WIN" : "LOSE";
    ui.gachaResult.textContent = `${state.result}。ヤグラ進行 ${push}% / 敵 ${enemyPush}%、撃破 ${state.kills}、${reward} コイン獲得。`;
  } else {
    const turf = turfStats();
    won = turf.mine >= turf.enemy;
    reward = Math.max(12, Math.round(turf.mine * 1.9 + state.kills * 4 + (won ? 18 : 0)));
    state.coins += reward;
    state.result = won ? "WIN" : "LOSE";
    ui.gachaResult.textContent = `${state.result}。自陣 ${turf.mine}% / 敵陣 ${turf.enemy}%、撃破 ${state.kills}、${reward} コイン獲得。`;
  }
  state.pendingStartAt = 0;
  if (state.mode === "online") ui.readyToggle.textContent = "準備する";
  updateLoadout();
  updateRoomPresenceUI();
}

function update(dt) {
  if (!state.running) return;
  tickRespawns(dt);
  updatePlayer(dt);
  updateBots(dt);
  updateBullets(dt);
  updateBombs(dt);
  updateSpecial(dt);
  updateTower(dt);
  updateParticles(dt);
  state.timeLeft = Math.max(0, state.timeLeft - dt);
  if (state.timeLeft <= 0) finishBattle();
}

function updateCamera(dt) {
  state.battleTime += dt;
  state.cameraShake = Math.max(0, state.cameraShake - 22 * dt);
  state.hitFlash = Math.max(0, state.hitFlash - dt);
  state.camera.recoil += (0 - state.camera.recoil) * Math.min(1, dt * 10);
}

function drawFloor() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (state.camera.mode === "top") {
    ctx.fillStyle = "#0b0f10";
    ctx.fillRect(0, 0, w, h);
    const a = project(0, 0);
    const b = project(arena.w, arena.h);
    ctx.fillStyle = "#151b1d";
    ctx.fillRect(a.x, a.y, b.x - a.x, b.y - a.y);
    ctx.strokeStyle = "rgba(247,250,242,0.14)";
    ctx.strokeRect(a.x, a.y, b.x - a.x, b.y - a.y);
  } else {
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.62);
  sky.addColorStop(0, "#1a2024");
  sky.addColorStop(1, "#0b0d0f");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#15191b";
  ctx.beginPath();
  ctx.moveTo(w * 0.1, h);
  ctx.lineTo(w * 0.36, h * 0.16);
  ctx.lineTo(w * 0.64, h * 0.16);
  ctx.lineTo(w * 0.9, h);
  ctx.closePath();
  ctx.fill();
  }
  ctx.globalAlpha = 0.2;
  ctx.fillStyle = "#e9f1e5";
  for (let i = 0; i < 42; i++) {
    const x = (i * 97 + Math.sin(i) * 31) % arena.w;
    const y = (i * 173 + Math.cos(i) * 41) % arena.h;
    const p = project(x, y);
    ctx.fillRect(p.x, p.y, Math.max(1, p.s * 2), Math.max(1, p.s));
  }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = "rgba(247,250,242,0.12)";
  for (let x = 0; x <= arena.w; x += 140) {
    const a = project(x, player.y - 420);
    const b = project(x, player.y + 860);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
  for (let y = 0; y <= arena.h; y += 100) {
    const a = project(player.x - 760, y);
    const b = project(player.x + 760, y);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
}

function drawInk() {
  for (let gy = 0; gy < arena.ink.length; gy++) {
    for (let gx = 0; gx < arena.ink[gy].length; gx++) {
      const color = arena.ink[gy][gx];
      if (!color) continue;
      const x = gx * arena.cell + arena.cell / 2;
      const y = gy * arena.cell + arena.cell / 2;
      if (state.camera.mode !== "top" && (Math.abs(x - player.x) > 950 || Math.abs(y - player.y) > 850)) continue;
      const p = project(x, y);
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.72 + Math.sin((gx + gy) * 1.7) * 0.04;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, arena.cell * p.s * 0.58, arena.cell * p.s * (state.camera.mode === "top" ? 0.5 : 0.24), 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalCompositeOperation = "screen";
  for (const splat of arena.splats.slice(-42)) {
    const p = project(splat.x, splat.y);
    ctx.globalAlpha = splat.shine * 0.18;
    ctx.fillStyle = splat.color;
    ctx.beginPath();
    ctx.ellipse(p.x - splat.radius * p.s * 0.08, p.y - splat.radius * p.s * 0.05, splat.radius * p.s * 0.18, splat.radius * p.s * 0.06, -0.4, 0, Math.PI * 2);
    ctx.fill();
    for (const drip of splat.drips) {
      ctx.beginPath();
      ctx.arc(p.x + Math.cos(drip.a) * drip.d * p.s, p.y + Math.sin(drip.a) * drip.d * p.s * 0.5, drip.r * p.s, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
}

function drawObstacle(o) {
  const p = project(o.x + o.w / 2, o.y + o.h / 2);
  const width = o.w * p.s * 0.7;
  const height = (o.h * 0.28 + 86) * p.s;
  ctx.fillStyle = "rgba(0,0,0,0.34)";
  ctx.beginPath();
  ctx.ellipse(p.x + width * 0.08, p.y + 8 * p.s, width * 0.54, Math.max(6, height * 0.12), 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2d3539";
  if (state.camera.mode === "top") {
    ctx.fillRect(p.x - width / 2, p.y - width * 0.35, width, width * 0.7);
  } else {
    ctx.fillRect(p.x - width / 2, p.y - height, width, height);
  }
  ctx.fillStyle = "rgba(255,255,255,0.09)";
  ctx.fillRect(p.x - width / 2, state.camera.mode === "top" ? p.y - width * 0.35 : p.y - height, width, 8 * p.s);
}

function drawTower() {
  if (state.rule !== "tower") return;
  const p = project(arena.tower.x, arena.tower.y);
  const pulse = 1 + Math.sin(state.battleTime * 5.6) * 0.06;
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(p.x, p.y + 10 * p.s, 70 * p.s, 18 * p.s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#dde4de";
  ctx.beginPath();
  ctx.arc(p.x, p.y - 24 * p.s, 26 * p.s * pulse, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#24d8f5";
  ctx.beginPath();
  ctx.arc(p.x, p.y - 24 * p.s, 16 * p.s, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f7faf2";
  ctx.fillRect(p.x - 42 * p.s, p.y - 8 * p.s, 84 * p.s, 9 * p.s);
  const mine = Math.max(0, (arena.tower.progress + 100) / 200);
  ctx.fillStyle = "#a7f432";
  ctx.fillRect(p.x - 42 * p.s, p.y - 8 * p.s, 84 * p.s * mine, 9 * p.s);
}

function drawActor(who) {
  if (!who.alive) {
    if (who.local) {
      ctx.fillStyle = "rgba(0,0,0,0.55)";
      ctx.fillRect(canvas.clientWidth / 2 - 120, canvas.clientHeight / 2 - 28, 240, 56);
      ctx.fillStyle = "#f7faf2";
      ctx.font = "800 20px Segoe UI";
      ctx.textAlign = "center";
      ctx.fillText(`RESPAWN ${Math.ceil(who.respawn)}`, canvas.clientWidth / 2, canvas.clientHeight / 2 + 7);
      ctx.textAlign = "left";
    }
    return;
  }
  const p = project(who.x, who.y);
  if (state.camera.mode === "top") {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(who.angle);
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.beginPath();
    ctx.ellipse(0, 4, 20 * p.s, 15 * p.s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = who.color;
    ctx.beginPath();
    ctx.arc(0, 0, 16 * p.s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f7faf2";
    ctx.beginPath();
    ctx.moveTo(22 * p.s, 0);
    ctx.lineTo(4 * p.s, -7 * p.s);
    ctx.lineTo(4 * p.s, 7 * p.s);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    return;
  }
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(p.s, p.s);
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(0, 10, 32, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = who.color;
  ctx.beginPath();
  ctx.arc(0, -28, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f7fff7";
  ctx.fillRect(-10, -34, 7, 7);
  ctx.fillRect(4, -34, 7, 7);
  ctx.rotate(who.angle);
  ctx.fillStyle = "#dfe7df";
  ctx.fillRect(12, -6, 44, 12);
  ctx.fillStyle = who.color;
  ctx.fillRect(34, -10, 18, 20);
  ctx.restore();

  const hp = Math.max(0, who.hp) / 100;
  ctx.fillStyle = "rgba(0,0,0,0.55)";
  ctx.fillRect(p.x - 28 * p.s, p.y - 82 * p.s, 56 * p.s, 6 * p.s);
  ctx.fillStyle = who.invuln > 0 ? "#f7faf2" : who.color;
  ctx.fillRect(p.x - 28 * p.s, p.y - 82 * p.s, 56 * p.s * hp, 6 * p.s);
}

function drawBullets() {
  for (const b of arena.bullets) {
    const p = project(b.x, b.y);
    ctx.fillStyle = b.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 8 * p.s, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const b of arena.bombs) {
    const p = project(b.x, b.y);
    ctx.fillStyle = b.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y - 10 * p.s, 14 * p.s, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawParticles() {
  for (const p0 of arena.particles) {
    const p = project(p0.x, p0.y);
    ctx.globalAlpha = Math.max(0, p0.life * 1.6);
    ctx.fillStyle = p0.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y - 18 * p.s, 4 * p.s, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawReticle() {
  ctx.strokeStyle = "rgba(247,250,242,0.82)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(state.mouse.x, state.mouse.y, 12, 0, Math.PI * 2);
  ctx.moveTo(state.mouse.x - 20, state.mouse.y);
  ctx.lineTo(state.mouse.x - 7, state.mouse.y);
  ctx.moveTo(state.mouse.x + 7, state.mouse.y);
  ctx.lineTo(state.mouse.x + 20, state.mouse.y);
  ctx.stroke();
}

function drawHud() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const inkPct = Math.round((player.ink / maxInk()) * 100);
  ctx.fillStyle = "rgba(0,0,0,0.48)";
  ctx.fillRect(18, 18, 250, 92);
  ctx.fillStyle = "#24d8f5";
  ctx.fillRect(28, 48, 1.55 * inkPct, 8);
  ctx.fillStyle = "#a7f432";
  ctx.fillRect(28, 70, 1.55 * player.special, 8);
  ctx.fillStyle = "#ff4dac";
  ctx.fillRect(28, 92, 1.55 * Math.max(0, player.hp), 8);
  ctx.fillStyle = "#f7faf2";
  ctx.font = "700 14px Segoe UI";
  ctx.fillText(`INK ${inkPct}%`, 28, 38);
  ctx.fillText(`SP ${Math.floor(player.special)}%`, 28, 66);
  ctx.fillText(`HP ${Math.ceil(player.hp)} / KO ${state.kills}`, 28, 88);
  const ruleLabel = state.rule === "tower" ? "ガチヤグラ" : "ナワバリ";
  ctx.fillText(`${ruleLabel} / ${state.weapon.name}`, w - 320, h - 24);
  if (state.rule === "tower") {
    const mine = Math.max(0, (arena.tower.progress + 100) / 200);
    ctx.fillStyle = "rgba(0,0,0,0.55)";
    ctx.fillRect(w * 0.5 - 120, 18, 240, 16);
    ctx.fillStyle = "#a7f432";
    ctx.fillRect(w * 0.5 - 120, 18, 240 * mine, 16);
    ctx.strokeStyle = "rgba(247,250,242,0.4)";
    ctx.strokeRect(w * 0.5 - 120, 18, 240, 16);
  }
}

function drawPostProcess() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (state.camera.mode !== "top") {
    const fog = ctx.createLinearGradient(0, 0, 0, h);
    fog.addColorStop(0, "rgba(185,220,218,0.12)");
    fog.addColorStop(0.45, "rgba(185,220,218,0)");
    fog.addColorStop(1, "rgba(0,0,0,0.2)");
    ctx.fillStyle = fog;
    ctx.fillRect(0, 0, w, h);
  }

  const vignette = ctx.createRadialGradient(w / 2, h / 2, h * 0.16, w / 2, h / 2, h * 0.78);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,0.42)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, w, h);

  if (state.hitFlash > 0) {
    ctx.globalAlpha = Math.min(0.32, state.hitFlash * 0.5);
    ctx.fillStyle = "#ff4dac";
    ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = 1;
  }
}

function draw() {
  drawFloor();
  drawInk();
  for (const o of arena.obstacles) drawObstacle(o);
  drawTower();
  drawBullets();
  drawParticles();
  const peers = activePeers().map((p) => makePlayer(p.id, p.x, p.y, p.color || "#ff7f3a", false));
  const fieldActors = state.mode === "online" ? [...peers, player] : [...bots, player];
  fieldActors.sort((a, b) => a.y - b.y).forEach(drawActor);
  drawReticle();
  drawPostProcess();
  drawHud();
}

function tick(now) {
  const dt = Math.min(0.033, (now - state.lastTick) / 1000);
  state.lastTick = now;
  updateCamera(dt);
  update(dt);
  const turf = turfStats();
  const towerMine = Math.max(0, Math.round((arena.tower.progress + 100) / 2));
  const towerEnemy = 100 - towerMine;
  ui.timer.textContent = Math.ceil(state.timeLeft);
  ui.paintRate.textContent = `${state.rule === "tower" ? towerMine : turf.mine}%`;
  ui.enemyRate.textContent = `${state.rule === "tower" ? towerEnemy : turf.enemy}%`;
  ui.specialGauge.textContent = `${Math.floor(player.special)}%`;
  ui.koCount.textContent = state.kills;
  syncOnline();
  updateRoomPresenceUI();
  if (state.mode === "online" && state.pendingStartAt > 0 && !state.running) {
    const remain = Math.max(0, state.pendingStartAt - Date.now());
    if (remain <= 0) {
      beginBattle();
      state.pendingStartAt = 0;
      ui.roomStatus.textContent = "バトル開始";
    } else {
      ui.roomStatus.textContent = `開始まで ${Math.ceil(remain / 1000)} 秒`;
    }
  }
  draw();
  requestAnimationFrame(tick);
}

function gacha(kind) {
  const cost = kind === "weapon" ? 30 : 25;
  if (state.coins < cost) {
    ui.gachaResult.textContent = "コインが足りません。先にバトルで稼ごう。";
    return;
  }
  state.coins -= cost;
  const pool = kind === "weapon" ? weapons : gears;
  const roll = pool[Math.floor(Math.pow(Math.random(), 0.72) * pool.length)];
  state[kind] = roll;
  ui.gachaResult.textContent = `${kind === "weapon" ? "武器" : "ギア"}獲得: ${roll.name}`;
  updateLoadout();
}

function beginBattle() {
  resetInk();
  respawnActor(player);
  if (state.mode !== "online") bots.forEach(respawnActor);
  player.special = 0;
  state.kills = 0;
  state.deaths = 0;
  state.result = "BATTLE";
  state.timeLeft = 90;
  state.special = null;
  state.pendingStartAt = 0;
  state.ready = false;
  state.running = true;
  if (state.mode === "online") ui.readyToggle.textContent = "準備する";
  ui.gachaResult.textContent = "バトル中。メイン、サブ、スペシャルを使い分けよう。";
}

function requestOnlineStart() {
  const members = roomMembers();
  const readyCount = members.filter((member) => member.ready).length;
  if (members.length < 2) {
    ui.roomStatus.textContent = "開始には2人以上必要です。";
    return;
  }
  if (readyCount !== members.length) {
    ui.roomStatus.textContent = "全員がREADYになると開始できます。";
    return;
  }
  const startAt = Date.now() + 2500;
  state.pendingStartAt = startAt;
  if (state.channel) {
    state.channel.postMessage({
      kind: "start",
      room: state.room,
      id: player.id,
      rule: state.rule,
      startAt
    });
  }
  ui.roomStatus.textContent = "開始準備中...";
}

function startBattle() {
  if (state.running) return;
  if (state.mode === "online") {
    requestOnlineStart();
    return;
  }
  beginBattle();
}

function resetAll() {
  state.coins = 100;
  state.weapon = weapons[0];
  state.gear = gears[0];
  state.rule = "turf";
  state.running = false;
  state.timeLeft = 90;
  state.kills = 0;
  state.deaths = 0;
  state.result = "READY";
  player.special = 0;
  state.special = null;
  state.pendingStartAt = 0;
  state.ready = false;
  resetInk();
  respawnActor(player);
  bots.forEach(respawnActor);
  setRule("turf");
  updateLoadout();
  updateRoomPresenceUI();
  ui.gachaResult.textContent = "初期状態に戻しました。";
}

function syncOnline() {
  if (!state.channel || state.mode !== "online") return;
  state.presenceClock += 1;
  if (!state.running && state.presenceClock % 8 !== 0) return;
  state.channel.postMessage({
    kind: "presence",
    room: state.room,
    id: player.id,
    x: player.x,
    y: player.y,
    angle: player.angle,
    color: player.color,
    ready: state.ready,
    running: state.running,
    rule: state.rule,
    weapon: state.weapon.name,
    gear: state.gear.name,
    updatedAt: Date.now()
  });
}

function joinRoom() {
  if (state.channel) state.channel.close();
  state.room = ui.roomId.value.trim() || "ink-room";
  state.ready = false;
  state.pendingStartAt = 0;
  state.peers.clear();
  state.channel = new BroadcastChannel(`ink-rush-${state.room}`);
  state.channel.onmessage = (event) => {
    const message = event.data;
    if (!message || message.id === player.id) return;
    if (message.kind === "start") {
      state.pendingStartAt = message.startAt;
      setRule(message.rule || "turf");
      ui.roomStatus.textContent = "誰かが開始しました。";
      return;
    }
    if (message.kind === "presence") {
      state.peers.set(message.id, message);
    }
  };
  ui.readyToggle.textContent = "準備する";
  ui.roomStatus.textContent = "2人以上が準備完了で開始できます。";
  updateRoomPresenceUI();
  syncOnline();
  ui.gachaResult.textContent = `ルーム「${state.room}」に入室。同じ端末の別タブと同期できます。`;
}

function toggleReady() {
  if (state.mode !== "online") return;
  if (state.running) return;
  state.ready = !state.ready;
  ui.readyToggle.textContent = state.ready ? "準備完了 (解除)" : "準備する";
  syncOnline();
  updateRoomPresenceUI();
}

function setCameraMode(mode) {
  state.camera.mode = mode;
  ui.cameraMode.textContent = cameraLabels[mode];
  ui.views.forEach((button) => button.classList.toggle("active", button.dataset.view === mode));
}

function cycleCameraMode() {
  const modes = ["third", "shoulder", "top"];
  const next = modes[(modes.indexOf(state.camera.mode) + 1) % modes.length];
  setCameraMode(next);
}

window.addEventListener("resize", resizeCanvas);
window.addEventListener("keydown", (event) => {
  state.keys.add(event.key.toLowerCase());
  if (event.key.toLowerCase() === "v") cycleCameraMode();
  if ([" ", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(event.key.toLowerCase())) event.preventDefault();
});
window.addEventListener("keyup", (event) => state.keys.delete(event.key.toLowerCase()));
canvas.addEventListener("mousemove", (event) => {
  const rect = canvas.getBoundingClientRect();
  state.mouse.x = event.clientX - rect.left;
  state.mouse.y = event.clientY - rect.top;
});
canvas.addEventListener("mousedown", () => {
  state.mouse.down = true;
});
window.addEventListener("mouseup", () => {
  state.mouse.down = false;
});

ui.start.addEventListener("click", startBattle);
ui.reset.addEventListener("click", resetAll);
ui.weaponGacha.addEventListener("click", () => gacha("weapon"));
ui.gearGacha.addEventListener("click", () => gacha("gear"));
ui.joinRoom.addEventListener("click", joinRoom);
ui.readyToggle.addEventListener("click", toggleReady);
ui.weaponSelect.addEventListener("change", () => {
  const picked = weapons.find((weapon) => weapon.name === ui.weaponSelect.value);
  if (!picked) return;
  state.weapon = picked;
  updateLoadout();
  syncOnline();
});
ui.gearSelect.addEventListener("change", () => {
  const picked = gears.find((gear) => gear.name === ui.gearSelect.value);
  if (!picked) return;
  state.gear = picked;
  updateLoadout();
  syncOnline();
});
ui.rules.forEach((button) => button.addEventListener("click", () => {
  setRule(button.dataset.rule);
  syncOnline();
}));
ui.views.forEach((button) => button.addEventListener("click", () => setCameraMode(button.dataset.view)));
ui.tabs.forEach((button) => {
  button.addEventListener("click", () => {
    state.mode = button.dataset.mode;
    document.body.classList.toggle("online", state.mode === "online");
    ui.tabs.forEach((tab) => tab.classList.toggle("active", tab === button));
    if (state.mode === "online") {
      ui.start.textContent = "全員集合で開始";
      joinRoom();
    } else {
      ui.start.textContent = "バトル開始";
      state.ready = false;
      state.pendingStartAt = 0;
      ui.readyToggle.textContent = "準備する";
    }
  });
});

player.id = `player-${Math.random().toString(36).slice(2, 8)}`;
initLoadoutPickers();
resetInk();
resizeCanvas();
updateLoadout();
setRule("turf");
setCameraMode("third");
ui.readyToggle.textContent = "準備する";
updateRoomPresenceUI();
requestAnimationFrame(tick);
