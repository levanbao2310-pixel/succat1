/* =====================================================================
   CÁCH CHỈNH SỬA NHANH
   - Sửa thông tin thành viên: nhấn vào thẻ > "Sửa thông tin" (tự động lưu),
     hoặc sửa trực tiếp mảng DEFAULT_MEMBERS bên dưới rồi bấm "Khôi phục dữ liệu mẫu".
   - Thay ảnh đại diện: mở thẻ thành viên > "Đổi ảnh đại diện".
   - Ảnh đại diện mặc định: chép ảnh vào thư mục images/ đúng tên ở cột cuối mỗi dòng
     trong DEFAULT_MEMBERS (ví dụ images/van-bao.jpg). Thiếu ảnh thì hiện ảnh mẫu tạm.
   - Ảnh bạn tải lên được lưu trong trình duyệt (localStorage), tự thu nhỏ để tiết kiệm chỗ.
   ===================================================================== */

const KEY = 'nhom-cau-vong-v2';
const CATS = ['Cá nhân', 'Sở thích', 'Hoạt động', 'Kỷ niệm'];
const COLORS = ['#6a4cff', '#ff5d8f', '#2ed3a5', '#ff9f43', '#3aa0ff', '#b46bff', '#ef5b5b', '#1cb5b0', '#e5a800', '#7a8cff', '#f06fb5', '#46b36b'];

/* ---------- Dữ liệu mẫu cho 12 thành viên ---------- */
const DEFAULT_MEMBERS = [
  // [Họ tên, Biệt danh, Ngày sinh, Vai trò, Quê quán, Sở thích, Tính cách, Đường dẫn ảnh đại diện]
  ['Lê Văn Bảo', 'Bảo Bảo', '23/10/2008', 'Người làm ra web', 'Đồng Tháp', 'Nghe nhạc, thích du lịch, khám phá', 'Trầm tính, ít nói, vui vẻ', 'images/van-bao.jpg'],
  ['Nguyễn Đan Khôi', 'Khôi Đầu Bò', '26/04/2009', 'Chủ nhóm', 'Đồng Tháp', 'Nghe nhạc, học tập và chơi game', 'Người có trách nhiệm', 'images/dan-khoi.jpg'],
  ['Nguyễn Gia Thái', 'Thái Da Beo', '02/02/2009', 'Thành viên', 'Đồng Tháp', 'Nấu ăn, chơi game', 'Học giỏi, hài hước, chu đáo', 'images/gia-thai.jpg'],
  ['Võ Nhựt Huy', 'Nhựt huy jet jet', '15/06/2009', 'Thành viên', 'Đồng Tháp', 'Chơi game', 'Ít nói, hay cười', 'images/nhut-huy.jpg'],
  ['Nguyễn Bảo Nam', 'Nam Cầy', '08/02/2009', 'Thành viên', 'Đồng Tháp', 'Đánh liên quân, bóng đá', 'Vui vẻ, tốt tính', 'images/bao-nam.jpg'],
  ['Đặng Chí Thanh', 'Thanh Củi', '12/12/2009', 'Thành viên', 'Đồng Tháp', 'Chơi game, bóng đá', 'Thân thiện, vui vẻ', 'images/chi-thanh.jpg'],
  ['Nguyễn Trung Tín', 'Tín olise', '16/07/2009', 'Thành viên', 'Đồng Tháp', 'Đá banh và học tập', 'Hiền lành, ít nói và thân thiện', 'images/trung-tin.jpg'],
  ['Sử Văn Hữu Thiện', 'Thiện spike', '22/08/2009', 'Thành viên', 'Đồng Tháp', 'Chơi game, đá bóng, học tập', 'Vui vẻ, tốt bụng, TRÙM SĨ GÁI', 'images/huu-thien.jpg'],
  ['Phan Trọng Phúc', 'Phúc Gà', '13/09/2009', 'Thành viên', 'Đồng Tháp', 'Chơi game, đá bóng', 'Phóng khoáng, thân thiện, tốt tính, ít nói', 'images/trong-phuc.jpg'],
  ['Lê Trần Quốc Minh', 'Minh bò húc', '08/10/2009', 'Thành viên', 'Đồng Tháp', 'Nghe nhạc, học tập', 'Cẩn thận, nói xàm', 'images/quoc-minh.jpg'],
  ['Hoàng Mạnh Quân', 'Quân ab', '05/08/2009', 'Thành viên', 'Đồng Tháp', 'Chơi thể thao, ăn uống healthy', 'Xàm lờ, nói nhiều, nói xàm', 'images/manh-quan.jpg'],
  ['Lê Minh Khang', 'Khang', '10/02/2009', 'Thành viên', 'Đồng Tháp', 'Chơi game, đá bóng, thích thể thao', 'Hiền lành, vui vẻ', 'images/minh-khang.jpg']
].map((a, i) => ({
  id: 'm' + i, name: a[0], nick: a[1], dob: a[2], role: a[3], hometown: a[4], hobby: a[5], trait: a[6], quote: 'Nhấn “Sửa thông tin” để thêm câu nói yêu thích.',
  avatar: a[7],
  photos: [0, 1, 2, 3].map(k => ({ id: 'p' + i + k, src: '', cat: CATS[k], cap: ['Chân dung', 'Góc sở thích', 'Buổi hoạt động', 'Kỷ niệm đáng nhớ'][k] }))
}));

const DEFAULT_ACTS = [
  { id: 'a0', title: 'Tổ chức ăn uống sau khi thi xong GHK1', date: '2026-11-14', desc: 'Cả nhóm cùng đi chơi, ăn uống và chụp ảnh lưu niệm.', img: 'images/off-team1.jpg' },
   // { id: 'a1', title: 'Buổi học nhóm tại thư viện', date: '2026-11-05', desc: 'Ôn tập cuối kỳ, chia nhau từng chuyên đề và cùng giải đáp thắc mắc.', img: '' },
 // { id: 'a2', title: 'Chiến dịch tình nguyện mùa đông', date: '2026-11-28', desc: 'Quyên góp và trao quà cho các em nhỏ vùng khó khăn.', img: '' }
];

/* ---------- Trạng thái & lưu trữ ---------- */
let state = load();
function clone(x) { return JSON.parse(JSON.stringify(x)); }
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.members && s.members.length === 12) return s; } catch (e) {}
  return { members: clone(DEFAULT_MEMBERS), acts: clone(DEFAULT_ACTS) };
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
  catch (e) { toast('Bộ nhớ trình duyệt đã đầy. Hãy xóa bớt ảnh.'); return false; }
}

/* ---------- Tiện ích ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const initials = n => n.trim().split(/\s+/).slice(-2).map(w => w[0]).join('');
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2200); }

/* Ảnh mẫu tự vẽ (SVG) khi chưa có ảnh thật */
function placeholder(seed, label, w = 600, h = 600) {
  const n = [...String(seed)].reduce((a, c) => a + c.charCodeAt(0), 0);
  const c1 = COLORS[n % 12], c2 = COLORS[(n * 7 + 3) % 12];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><circle cx="${w * .8}" cy="${h * .2}" r="${h * .22}" fill="#fff" opacity=".18"/><circle cx="${w * .15}" cy="${h * .85}" r="${h * .3}" fill="#fff" opacity=".12"/><text x="50%" y="52%" text-anchor="middle" dominant-baseline="middle" font-family="sans-serif" font-weight="800" font-size="${Math.min(w, h) * .3}" fill="#fff">${esc(label)}</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
const avatarSrc = m => m.avatar || placeholder(m.id, initials(m.name));
const photoSrc = (m, p) => p.src || placeholder(p.id, initials(m.name) + '·' + (CATS.indexOf(p.cat) + 1), 600, 420);
const actSrc = a => a.img || placeholder(a.id, 'Nhóm', 800, 500);

/* Ảnh trong thư mục images/ bị thiếu hoặc sai tên thì tự dùng ảnh mẫu */
document.addEventListener('error', e => { const i = e.target; if (i.tagName === 'IMG' && i.dataset.ph && i.src !== i.dataset.ph) i.src = i.dataset.ph; }, true);

/* Chọn file, thu nhỏ rồi trả về dataURL */
const picker = $('#picker');
function pickImage(max = 900) {
  return new Promise(res => {
    picker.value = '';
    picker.onchange = () => {
      const f = picker.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => { const im = new Image(); im.onload = () => res(shrink(im, max)); im.src = rd.result; };
      rd.readAsDataURL(f);
    };
    picker.click();
  });
}
function readFile(file, max = 900) {
  return new Promise(res => {
    const rd = new FileReader();
    rd.onload = () => { const im = new Image(); im.onload = () => res(shrink(im, max)); im.src = rd.result; };
    rd.readAsDataURL(file);
  });
}
function shrink(im, max) {
  const k = Math.min(1, max / Math.max(im.width, im.height));
  const c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k;
  c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', .8);
}

/* ---------- Lưới thành viên ---------- */
function renderGrid() {
  $('#memberGrid').innerHTML = state.members.map(m => `
    <button class="mcard reveal" data-id="${m.id}" aria-label="Xem ${esc(m.name)}">
      <div class="pic"><img src="${avatarSrc(m)}" data-ph="${placeholder(m.id, initials(m.name))}" alt="Ảnh ${esc(m.name)}"></div>
      <div class="body">
        <h3>${esc(m.name)}</h3><span class="nick">“${esc(m.nick)}”</span>
        <span class="role">${esc(m.role)}</span>
        <dl><dt>Sinh</dt><dd>${esc(m.dob)}</dd><dt>Quê</dt><dd>${esc(m.hometown)}</dd>
        <dt>Thích</dt><dd>${esc(m.hobby)}</dd><dt>Tính</dt><dd>${esc(m.trait)}</dd></dl>
        <q>${esc(m.quote)}</q>
      </div></button>`).join('');
  observe();
}

/* ---------- Cửa sổ chi tiết ---------- */
let current = null, editing = false;
const FIELDS = [['name', 'Họ và tên'], ['nick', 'Biệt danh'], ['dob', 'Ngày sinh'], ['role', 'Vai trò'], ['hometown', 'Quê quán'], ['hobby', 'Sở thích'], ['trait', 'Tính cách'], ['quote', 'Câu nói yêu thích']];

function openMember(id) {
  current = state.members.find(m => m.id === id); editing = false; renderSheet();
  $('#modal').classList.add('open'); $('#modal').setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  $('#modal').scrollTop = 0;
}
function closeMember() { $('#modal').classList.remove('open'); $('#modal').setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; renderGrid(); }

function renderSheet() {
  const m = current;
  const info = editing
    ? `<form class="editor" id="editForm">${FIELDS.map(([k, l]) => `<label class="${k === 'quote' ? 'full' : ''}">${l}<input name="${k}" value="${esc(m[k])}" required></label>`).join('')}
        <div class="full"><button class="btn primary" type="submit">Lưu thông tin</button> <button class="btn sm" type="button" data-act="cancel">Hủy</button></div></form>`
    : `<h2>${esc(m.name)}</h2><span class="nick">“${esc(m.nick)}”</span> <span class="role">${esc(m.role)}</span>
       <ul><li><b>Ngày sinh</b>${esc(m.dob)}</li><li><b>Quê quán</b>${esc(m.hometown)}</li><li><b>Sở thích</b>${esc(m.hobby)}</li><li><b>Tính cách</b>${esc(m.trait)}</li></ul>
       <blockquote>${esc(m.quote)}</blockquote><button class="btn sm" data-act="edit">Sửa thông tin</button>`;
  $('#sheet').innerHTML = `
    <button class="xbtn" data-act="close" aria-label="Đóng">✕</button>
    <div class="prof"><div class="avatar"><img src="${avatarSrc(m)}" data-ph="${placeholder(m.id, initials(m.name))}" alt=""><button class="btn sm" data-act="avatar">Đổi ảnh đại diện</button></div><div class="info">${info}</div></div>
    <div class="gal-head"><h3>Bộ sưu tập ảnh (${m.photos.length})</h3>
      <div class="add"><select id="newCat" aria-label="Loại ảnh">${CATS.map(c => `<option>${c}</option>`).join('')}</select>
      <button class="btn primary" data-act="add">+ Thêm ảnh</button></div></div>
    <div class="gallery">${m.photos.length ? m.photos.map(p => `
      <figure class="shot" data-pid="${p.id}"><div class="img" data-act="zoom"><img src="${photoSrc(m, p)}" alt="${esc(p.cap)}"><span class="tag">${esc(p.cat)}</span></div>
        <div class="cap"><input data-act="cap" value="${esc(p.cap)}" placeholder="Viết chú thích..." aria-label="Chú thích"></div>
        <div class="acts2"><button class="btn sm" data-act="swap">Đổi ảnh</button><button class="btn sm del" data-act="del">Xóa</button></div></figure>`).join('') : '<p class="empty">Chưa có ảnh. Nhấn “Thêm ảnh” để bắt đầu.</p>'}</div>`;
}

$('#memberGrid').addEventListener('click', e => { const c = e.target.closest('.mcard'); if (c) openMember(c.dataset.id); });
$('#modal').addEventListener('click', async e => {
  if (e.target === $('#modal')) return closeMember();
  const b = e.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act, shot = b.closest('.shot'), p = shot && current.photos.find(x => x.id === shot.dataset.pid);
  if (act === 'close') closeMember();
  else if (act === 'edit') { editing = true; renderSheet(); }
  else if (act === 'cancel') { editing = false; renderSheet(); }
  else if (act === 'avatar') { current.avatar = await pickImage(600); save(); renderSheet(); toast('Đã đổi ảnh đại diện'); }
  else if (act === 'add') {
    const cat = $('#newCat').value, src = await pickImage();
    current.photos.push({ id: 'p' + Date.now(), src, cat, cap: 'Chú thích cho ảnh ' + cat.toLowerCase() });
    save(); renderSheet(); toast('Đã thêm ảnh');
  }
  else if (act === 'swap') { p.src = await pickImage(); save(); renderSheet(); toast('Đã đổi ảnh'); }
  else if (act === 'del') { if (confirm('Xóa ảnh này?')) { current.photos = current.photos.filter(x => x !== p); save(); renderSheet(); toast('Đã xóa ảnh'); } }
  else if (act === 'zoom') zoom(photoSrc(current, p), p.cap);
});
$('#modal').addEventListener('input', e => {
  if (e.target.dataset.act === 'cap') { const p = current.photos.find(x => x.id === e.target.closest('.shot').dataset.pid); p.cap = e.target.value; save(); }
});
$('#modal').addEventListener('submit', e => {
  if (e.target.id !== 'editForm') return; e.preventDefault();
  FIELDS.forEach(([k]) => current[k] = e.target.elements[k].value.trim());
  save(); editing = false; renderSheet(); toast('Đã lưu thông tin');
});

/* ---------- Phóng to ảnh ---------- */
function zoom(src, cap) { const lb = $('#lightbox'); $('img', lb).src = src; $('p', lb).textContent = cap || ''; lb.classList.add('open'); }
$('#lightbox').addEventListener('click', () => $('#lightbox').classList.remove('open'));
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if ($('#lightbox').classList.contains('open')) $('#lightbox').classList.remove('open'); else if ($('#modal').classList.contains('open')) closeMember();
});

/* ---------- Hoạt động nhóm ---------- */
const fmt = d => { const [y, m, dd] = d.split('-'); return dd ? `${dd}/${m}/${y}` : d; };
function renderActs() {
  $('#actList').innerHTML = state.acts.length ? state.acts.map(a => `
    <article class="act reveal" data-id="${a.id}"><div class="img" data-act="zoom"><img src="${actSrc(a)}" alt="${esc(a.title)}"></div>
      <div class="b"><time>${fmt(a.date)}</time><h3>${esc(a.title)}</h3><p>${esc(a.desc)}</p>
      <div class="btns"><button class="btn sm" data-act="swap">Đổi ảnh</button><button class="btn sm del" data-act="del">Xóa</button></div></div></article>`).join('')
    : '<p class="empty">Chưa có hoạt động nào. Hãy thêm hoạt động đầu tiên ở trên.</p>';
  observe();
}
$('#actList').addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = state.acts.find(x => x.id === b.closest('.act').dataset.id);
  if (b.dataset.act === 'zoom') zoom(actSrc(a), a.title);
  else if (b.dataset.act === 'swap') { a.img = await pickImage(1100); save(); renderActs(); toast('Đã đổi ảnh'); }
  else if (b.dataset.act === 'del' && confirm('Xóa hoạt động này?')) { state.acts = state.acts.filter(x => x !== a); save(); renderActs(); toast('Đã xóa hoạt động'); }
});
$('#actForm').addEventListener('submit', async e => {
  e.preventDefault(); const f = e.target.elements;
  const img = f.img.files[0] ? await readFile(f.img.files[0], 1100) : '';
  state.acts.unshift({ id: 'a' + Date.now(), title: f.title.value.trim(), date: f.date.value, desc: f.desc.value.trim(), img });
  save(); e.target.reset(); renderActs(); toast('Đã đăng hoạt động');
});

/* ---------- Liên hệ & khôi phục ---------- */
$('#contactForm').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast('Cảm ơn bạn! Tụi mình đã nhận được lời nhắn.'); });
$('#resetAll').addEventListener('click', () => {
  if (!confirm('Khôi phục toàn bộ dữ liệu mẫu? Mọi thay đổi và ảnh đã tải lên sẽ mất.')) return;
  state = { members: clone(DEFAULT_MEMBERS), acts: clone(DEFAULT_ACTS) }; save(); renderGrid(); renderActs(); toast('Đã khôi phục dữ liệu mẫu');
});

/* ---------- Menu, cuộn trang, hiệu ứng ---------- */
const nav = $('#nav'), menu = $('#menu'), totop = $('#toTop');
$('#burger').addEventListener('click', () => menu.classList.toggle('open'));
document.querySelectorAll('[data-link]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault(); menu.classList.remove('open');
  const t = $(a.getAttribute('href')); document.body.classList.add('leaving');
  setTimeout(() => { t.scrollIntoView(); document.body.classList.remove('leaving'); }, 220);
}));
totop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
const links = [...menu.querySelectorAll('a')];
addEventListener('scroll', () => {
  nav.classList.toggle('solid', scrollY > 40); totop.classList.toggle('show', scrollY > 500);
  let cur = 'home'; ['home', 'members', 'activities', 'game', 'contact'].forEach(id => { if (scrollY + 200 >= $('#' + id).offsetTop) cur = id; });
  links.forEach(l => l.classList.toggle('on', l.getAttribute('href') === '#' + cur));
}, { passive: true });

const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12 });
function observe() { document.querySelectorAll('.reveal:not(.in)').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; io.observe(el); }); }
document.querySelectorAll('.head').forEach(h => h.classList.add('reveal'));

renderGrid(); renderActs();
