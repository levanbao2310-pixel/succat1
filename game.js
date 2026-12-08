/* =====================================================================
   BẦU CUA CÁ CỌP - game.js (mini game trong trang chính)
   ===================================================================== */
(function () {
"use strict";

/* ---------------------------------------------------------------------
   KHU VỰC QUẢN LÝ HÌNH ẢNH  (chỉ cần sửa ở đây để đổi ảnh)
   - "board": ảnh trên ô cược      - "dice": ảnh trên mặt xúc xắc
   - Để chuỗi rỗng "" => dùng hình mặc định có sẵn (emoji), luôn chạy được.
   - Muốn dùng ảnh riêng, điền đường dẫn, ví dụ: "images/bau.png"
     hoặc một URL: "https://example.com/bau.webp"
   - Hỗ trợ PNG, JPG, JPEG, WEBP (ảnh nền trong suốt hiển thị bình thường).
   - Nếu ảnh không tải được, game tự động dùng lại hình mặc định.
   --------------------------------------------------------------------- */
const GAME_IMAGES = {
  board: {            // ảnh ô cược
    bau: "images/bao-nam.jpg",          // ví dụ: "images/bau.png"
    cua: "images/trung-tin.jpg",
    tom: "images/dan-khoi.jpg",
    ca:  "images/minh-khang.jpg",
    ga:  "images/van-bao.jpg",
    nai: "images/manh-quan.jpg"
  },
  dice: {             // ảnh mặt xúc xắc (độc lập với ô cược)
    bau: "images/bao-nam.jpg",          // ví dụ: "images/dice-bau.png"
    cua: "images/trung-tin.jpg",
    tom: "images/dan-khoi.jpg",
    ca:  "images/minh-khang.jpg",
    ga:  "images/van-bao.jpg",
    nai: "images/manh-quan.jpg"
  }
};

/* ---------- Danh sách 6 linh vật (emoji dùng làm hình mặc định) ---------- */
const ANIMALS = [
  { id: "bau", name: "Bầu", emoji: "🎃" },
  { id: "cua", name: "Cua", emoji: "🦀" },
  { id: "tom", name: "Tôm", emoji: "🦐" },
  { id: "ca",  name: "Cá",  emoji: "🐟" },
  { id: "ga",  name: "Gà",  emoji: "🐓" },
  { id: "nai", name: "Nai", emoji: "🦌" }
];

const START_BALANCE = 100000;    // số xu ban đầu
const HISTORY_MAX = 15;        // số lượt lịch sử hiển thị

/* ---------- Trạng thái game ---------- */
let balance = START_BALANCE;
let level = 1000;                         // mức cược đang chọn
let rolling = false;
let soundOn = true;
const bets = {};                         // tiền cược từng ô: { bau: 0, ... }
const selected = new Set();              // các ô đang được chọn
const history = [];
ANIMALS.forEach(a => bets[a.id] = 0);

/* ---------- Tiện ích ---------- */
const $ = (id) => document.getElementById(id);
const bc = $("bc");
const fmt = (n) => n.toLocaleString("vi-VN");
const totalBet = () => Object.values(bets).reduce((s, v) => s + v, 0);

// Số ngẫu nhiên an toàn 0..n-1 (dùng crypto của trình duyệt)
function rnd(n) {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return a[0] % n;
}

/* ---------- Hình ảnh: tạo thẻ <img> có ảnh dự phòng ---------- */
function fallbackSrc(animal) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>` +
    `<text x='50' y='54' font-size='70' text-anchor='middle' dominant-baseline='central'>${animal.emoji}</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}
function makeImg(type, id) {              // type: "board" hoặc "dice"
  const animal = ANIMALS.find(a => a.id === id);
  const img = new Image();
  img.alt = animal.name;
  img.draggable = false;
  img.src = GAME_IMAGES[type][id] || fallbackSrc(animal);
  img.onerror = () => { img.onerror = null; img.src = fallbackSrc(animal); };
  return img;
}

/* ---------- Âm thanh (tạo bằng Web Audio, không cần file) ---------- */
let audioCtx;
function beep(freq, dur = 0.1, type = "sine", delay = 0) {
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const t = audioCtx.currentTime + delay;
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.15, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(t); o.stop(t + dur);
  } catch (e) { /* trình duyệt không hỗ trợ âm thanh: bỏ qua */ }
}
const sClick = () => beep(600, 0.07, "square");
const sStop  = () => { beep(200, 0.15, "triangle"); beep(150, 0.2, "triangle", 0.1); };
const sWin   = () => [523, 659, 784, 1046].forEach((f, i) => beep(f, 0.18, "sine", i * 0.12));
const sLose  = () => [300, 240, 180].forEach((f, i) => beep(f, 0.22, "sawtooth", i * 0.15));

/* ---------- Thông báo nổi ---------- */
function banner(text, kind) {
  const b = $("banner");
  b.className = "bc-banner";
  void b.offsetWidth;                     // khởi động lại animation
  b.textContent = text;
  b.className = "bc-banner show " + kind;
}

/* ---------- Vẽ bàn cược ---------- */
function buildBoard() {
  const board = $("board");
  ANIMALS.forEach(a => {
    const tile = document.createElement("div");
    tile.className = "tile";
    tile.id = "tile-" + a.id;
    tile.innerHTML = `
      <div class="pic"></div>
      <div class="name">${a.name}</div>
      <div class="bet" id="bet-${a.id}">0 xu</div>
      <div class="ctrl">
        <button data-act="minus" title="Giảm cược">−</button>
        <button data-act="plus" title="Tăng cược">+</button>
        <button data-act="clear" class="x" title="Xóa cược ô này">✕</button>
      </div>`;
    tile.querySelector(".pic").appendChild(makeImg("board", a.id));

    // Bấm vào ô: chọn / bỏ chọn (có thể chọn nhiều ô)
    tile.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (btn) {                          // bấm nút nhỏ trong ô
        e.stopPropagation();
        if (btn.dataset.act === "plus") changeBet(a.id, level);
        if (btn.dataset.act === "minus") changeBet(a.id, -level);
        if (btn.dataset.act === "clear") changeBet(a.id, -bets[a.id]);
        return;
      }
      if (rolling) return;
      sClick();
      selected.has(a.id) ? selected.delete(a.id) : selected.add(a.id);
      render();
    });
    board.appendChild(tile);
  });
}

/* ---------- Thay đổi tiền cược một ô (delta dương = tăng, âm = giảm) ---------- */
function changeBet(id, delta) {
  if (rolling) return;
  if (delta > 0 && delta > balance) { banner("Không đủ xu!", "info"); return; }
  if (delta < 0) delta = -Math.min(-delta, bets[id]);
  if (delta === 0) return;
  sClick();
  bets[id] += delta;
  balance -= delta;
  render();
}

/* ---------- Cập nhật giao diện ---------- */
function render() {
  $("balance").textContent = fmt(balance);
  $("totalBet").textContent = fmt(totalBet());
  ANIMALS.forEach(a => {
    const t = $("tile-" + a.id), b = $("bet-" + a.id);
    t.classList.toggle("selected", selected.has(a.id));
    b.textContent = fmt(bets[a.id]) + " xu";
    b.classList.toggle("has", bets[a.id] > 0);
  });
  bc.querySelectorAll(".chip").forEach(c =>
    c.classList.toggle("active", Number(c.dataset.val) === level));
  $("btnRoll").disabled = rolling;
  $("btnResetBet").disabled = rolling;
}

function setDie(i, id) {                  // hiển thị 1 mặt cho viên xúc xắc i
  const d = $("die" + i);
  d.innerHTML = "";
  d.appendChild(makeImg("dice", id));
}

function renderHistory() {
  const ul = $("historyList");
  if (!history.length) { ul.innerHTML = '<li class="empty">Chưa có lượt chơi nào.</li>'; return; }
  ul.innerHTML = history.map(h =>
    `<li class="${h.net > 0 ? "w" : "l"}">Lượt ${h.no}: ${h.dice} → ` +
    `${h.net > 0 ? "THẮNG +" : "THUA "}${fmt(h.net)} xu</li>`).join("");
}

/* ---------- Lắc xúc xắc ---------- */
let roundNo = 0;
function roll() {
  if (rolling) return;
  if (totalBet() === 0) { banner("Hãy đặt cược trước!", "info"); return; }
  sClick();
  rolling = true;
  bc.querySelectorAll(".tile").forEach(t => t.classList.remove("win", "lose"));
  $("resultText").textContent = "Đang lắc...";
  bc.querySelectorAll(".die").forEach(d => d.classList.add("rolling"));
  render();

  // Trong lúc lắc: đổi mặt liên tục cho đẹp mắt
  const spin = setInterval(() => {
    for (let i = 0; i < 3; i++) setDie(i, ANIMALS[rnd(6)].id);
    beep(300 + rnd(300), 0.04, "square");
  }, 90);

  // Sau 1,6 giây: dừng và tính kết quả thật
  setTimeout(() => {
    clearInterval(spin);
    const result = [rnd(6), rnd(6), rnd(6)].map(i => ANIMALS[i].id);
    result.forEach((id, i) => setDie(i, id));
    bc.querySelectorAll(".die").forEach(d => d.classList.remove("rolling"));
    sStop();
    settle(result);
  }, 1600);
}

/* ---------- Tính thắng / thua ---------- */
function settle(result) {
  const staked = totalBet();
  let payout = 0;
  ANIMALS.forEach(a => {
    if (bets[a.id] <= 0) return;
    const hits = result.filter(r => r === a.id).length;   // số viên trùng
    const tile = $("tile-" + a.id);
    if (hits > 0) {
      payout += bets[a.id] * (hits + 1);   // lấy lại tiền cược + thưởng x số viên trùng
      tile.classList.add("win");
    } else {
      tile.classList.add("lose");          // không trúng: mất tiền cược
    }
  });
  const net = payout - staked;
  balance += payout;
  const names = result.map(id => ANIMALS.find(a => a.id === id).name).join(" - ");

  history.unshift({ no: ++roundNo, dice: names, net });
  if (history.length > HISTORY_MAX) history.pop();
  renderHistory();

  if (net > 0) { banner("🎉 THẮNG +" + fmt(net) + " xu", "win"); sWin(); }
  else { banner(net === 0 ? "HÒA VỐN" : "😢 THUA " + fmt(net) + " xu", "lose"); sLose(); }
  $("resultText").textContent = `Kết quả: ${names}`;

  ANIMALS.forEach(a => bets[a.id] = 0);    // xóa cược để chơi lượt mới
  rolling = false;
  render();
  if (balance <= 0) setTimeout(() => banner("Hết xu! Nhấn CHƠI LẠI", "info"), 2100);
}

/* ---------- Các nút chức năng ---------- */
// Mức cược nhanh: chọn mức, đồng thời cộng vào các ô đang chọn
bc.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => {
  if (rolling) return;
  level = Number(c.dataset.val);
  sClick();
  selected.forEach(id => changeBet(id, level));
  render();
}));

$("btnRoll").addEventListener("click", roll);

// Đặt lại cược: hoàn tiền toàn bộ các ô
$("btnResetBet").addEventListener("click", () => {
  if (rolling) return;
  sClick();
  ANIMALS.forEach(a => { balance += bets[a.id]; bets[a.id] = 0; });
  render();
});

// Chơi lại: về trạng thái ban đầu
$("btnRestart").addEventListener("click", () => {
  if (rolling) return;
  sClick();
  balance = START_BALANCE; level = 1000; roundNo = 0;
  history.length = 0; selected.clear();
  ANIMALS.forEach(a => bets[a.id] = 0);
  bc.querySelectorAll(".tile").forEach(t => t.classList.remove("win", "lose"));
  $("resultText").textContent = "Hãy đặt cược rồi nhấn LẮC!";
  for (let i = 0; i < 3; i++) setDie(i, ANIMALS[i * 2].id);
  renderHistory(); render();
  banner("Ván mới! " + fmt(START_BALANCE) + " xu", "info");
});

$("btnSound").addEventListener("click", () => {
  soundOn = !soundOn;
  $("btnSound").textContent = soundOn ? "🔊 Âm thanh" : "🔇 Đã tắt";
  sClick();
});

/* ---------- Khởi động ---------- */
buildBoard();
for (let i = 0; i < 3; i++) setDie(i, ANIMALS[i * 2].id);
renderHistory();
render();
})();
