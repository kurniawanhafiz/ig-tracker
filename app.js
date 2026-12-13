/* IG Tracker - semua proses berjalan di browser. */
(function () {
  'use strict';

  /* ---------- Util ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var LS = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, reduced ? 0 : ms); }); };
  var key = function (x) { return x.u.toLowerCase(); };

  /* ---------- i18n ---------- */
  var I18N = {
    id: {
      aria_lang: 'Ganti bahasa', aria_theme: 'Ganti tema', aria_sort: 'Urutan',
      eyebrow: 'ig-tracker --local', h1: 'Siapa yang tidak follow balik?',
      lead: 'Upload ZIP ekspor data Instagram kamu. Analisis jalan otomatis di browser, file tidak dikirim ke mana-mana.',
      pill: 'Diproses di perangkat kamu',
      drop_t: 'Pilih atau seret file ZIP ke sini', drop_s: 'Hasil unduhan Informasi Anda, format JSON',
      how_t: 'Cara mengunduh', how: 'Instagram, Pusat Akun, Informasi dan izin Anda, Unduh informasi Anda. Pilih Followers dan following, format JSON.',
      clear: 'Hapus data tersimpan', grp_now: 'Saat ini',
      grp_chg: 'Perubahan sejak ekspor {d}', grp_nochg: 'Upload ekspor lain di lain waktu untuk melihat siapa yang unfollow kamu.',
      search_ph: 'Cari username', sort_new: 'Terbaru dulu', sort_old: 'Terlama dulu',
      copy: 'Salin username', copied: 'Tersalin',
      tab_nofb: 'Tidak follow balik', tab_fans: 'Belum kamu follow balik', tab_mutual: 'Mutual',
      tab_lost: 'Unfollow kamu', tab_gained: 'Follower baru', tab_unfol: 'Kamu unfollow', tab_newfol: 'Kamu follow baru',
      note_nofb: 'Kamu follow, dia tidak follow kamu. Tanggal = kapan kamu follow.',
      note_fans: 'Dia follow kamu, kamu belum follow dia. Tanggal = kapan dia follow kamu.',
      note_mutual: 'Saling follow. Tanggal = kapan kamu follow.',
      note_lost: 'Dulu follow kamu, sekarang tidak ada di followers. Bisa karena unfollow, akun dinonaktifkan, atau dihapus. Tanggal = kapan dia follow kamu.',
      note_gained: 'Ada di followers sekarang, belum ada di ekspor sebelumnya. Tanggal = kapan dia follow kamu.',
      note_unfol: 'Dulu kamu follow, sekarang tidak. Bisa juga akunnya sudah hilang. Tanggal = kapan kamu follow.',
      note_newfol: 'Kamu follow sekarang, belum ada di ekspor sebelumnya. Tanggal = kapan kamu follow.',
      info: 'Following {a} · Followers {b} · Ekspor {d}',
      count: '{a} dari {b} akun', none: 'Tidak ada akun yang cocok.', more: 'Tampilkan {n} lagi',
      mark: 'Tandai', unmark: 'Batal',
      st_reading: 'Membaca {f}...', st_done: 'Selesai.', st_cleared: 'Data tersimpan dihapus.',
      st_last: 'Menampilkan hasil terakhir (ekspor {d}). Upload ZIP baru untuk memperbarui.',
      st_older: 'Ekspor ini lebih lama dari yang tersimpan, jadi dipakai sebagai pembanding.',
      err_lib: 'Library ZIP gagal dimuat. Muat ulang halaman lalu coba lagi.',
      err_read: 'File tidak bisa dibaca. Pastikan itu ZIP asli dari Instagram.',
      err_html: 'ZIP ini berformat HTML. Unduh ulang dari Instagram dan pilih format JSON.',
      err_missing: 'Data followers dan following tidak ada di ZIP ini. Saat meminta unduhan, centang Followers dan following lalu pilih format JSON.',
      err_json: 'Isi file JSON tidak sesuai format yang dikenal.', err_empty: 'Data kosong. Cek lagi isi ZIP-nya.',
      t_unzip: 'unzip {f}', t_found: '{n} akun', t_compare: 'membandingkan daftar', t_diff: 'dibanding ekspor {d}', t_ok: 'selesai',
      dl: 'Unduh daftar', exp_t: 'Unduh daftar', exp_d: 'Pilih format file. Isinya mengikuti pencarian dan urutan yang sedang aktif.',
      exp_fmt: 'Format', fmt_xlsx_s: 'Tabel siap pakai: header, lebar kolom pas, filter, link bisa diklik', fmt_csv_s: 'Teks polos untuk tool lain',
      exp_list: 'Daftar', exp_rows: 'Jumlah akun', exp_cols: 'Kolom', exp_name: 'Nama file', exp_prev: 'Pratinjau',
      exp_sep: 'Pemisah kolom', sep_semi: 'Titik koma ( ; )', sep_comma: 'Koma ( , )', exp_sep_hint: 'Excel dengan pengaturan regional Indonesia membaca titik koma. Pakai koma untuk Google Sheets atau tool lain.',
      exp_cancel: 'Batal', exp_go: 'Unduh', exp_close: 'Tutup', exp_empty: 'Tidak ada akun untuk diunduh.',
      toast_file: 'File diunduh: {f}', err_export: 'Gagal membuat file. Coba lagi.',
      col_link: 'Link profil', col_me: 'Kamu follow sejak', col_them: 'Follow kamu sejak',
      info_sheet: 'Info', info_list: 'Daftar', info_rows: 'Jumlah akun', info_export: 'Tanggal ekspor Instagram', info_prev: 'Dibandingkan dengan ekspor',
      info_made: 'Dibuat', info_note: 'Keterangan', info_src: 'Sumber',
      f_portfolio: 'Portfolio'
    },
    en: {
      aria_lang: 'Switch language', aria_theme: 'Toggle theme', aria_sort: 'Sort order',
      eyebrow: 'ig-tracker --local', h1: "Who doesn't follow you back?",
      lead: 'Upload your Instagram data export ZIP. The analysis runs in your browser and the file never leaves your device.',
      pill: 'Processed on your device',
      drop_t: 'Choose or drop your ZIP file here', drop_s: 'From Download your information, JSON format',
      how_t: 'How to download', how: 'Instagram, Accounts Center, Your information and permissions, Download your information. Pick Followers and following, JSON format.',
      clear: 'Clear saved data', grp_now: 'Right now',
      grp_chg: 'Changes since export {d}', grp_nochg: 'Upload another export later to see who unfollowed you.',
      search_ph: 'Search username', sort_new: 'Newest first', sort_old: 'Oldest first',
      copy: 'Copy usernames', copied: 'Copied',
      tab_nofb: "Don't follow back", tab_fans: "You don't follow back", tab_mutual: 'Mutual',
      tab_lost: 'Unfollowed you', tab_gained: 'New followers', tab_unfol: 'You unfollowed', tab_newfol: 'You followed',
      note_nofb: "You follow them, they don't follow you. Date = when you followed.",
      note_fans: "They follow you, you don't follow them. Date = when they followed you.",
      note_mutual: 'You follow each other. Date = when you followed.',
      note_lost: 'They followed you before and are gone from your followers now. That can mean an unfollow, a deactivated account, or a deleted one. Date = when they followed you.',
      note_gained: 'In your followers now, not in the previous export. Date = when they followed you.',
      note_unfol: 'You followed them before, not anymore. The account may also be gone. Date = when you followed.',
      note_newfol: 'You follow them now, not in the previous export. Date = when you followed.',
      info: 'Following {a} · Followers {b} · Export {d}',
      count: '{a} of {b} accounts', none: 'No matching accounts.', more: 'Show {n} more',
      mark: 'Mark', unmark: 'Undo',
      st_reading: 'Reading {f}...', st_done: 'Done.', st_cleared: 'Saved data cleared.',
      st_last: 'Showing your last result (export {d}). Upload a new ZIP to update it.',
      st_older: 'This export is older than the saved one, so it is used as the comparison.',
      err_lib: 'The ZIP library failed to load. Reload the page and try again.',
      err_read: 'The file could not be read. Make sure it is the original ZIP from Instagram.',
      err_html: 'This ZIP is in HTML format. Download it again from Instagram and choose JSON.',
      err_missing: 'Followers and following data is not in this ZIP. When requesting the download, tick Followers and following and choose JSON.',
      err_json: 'The JSON content is not in a format this tool knows.', err_empty: 'The data is empty. Check the ZIP contents.',
      t_unzip: 'unzip {f}', t_found: '{n} accounts', t_compare: 'comparing lists', t_diff: 'against export {d}', t_ok: 'done',
      dl: 'Download list', exp_t: 'Download list', exp_d: 'Choose a file format. It follows your current search and sort order.',
      exp_fmt: 'Format', fmt_xlsx_s: 'Ready-made table: styled header, fitted columns, filters, clickable links', fmt_csv_s: 'Plain text for other tools',
      exp_list: 'List', exp_rows: 'Accounts', exp_cols: 'Columns', exp_name: 'File name', exp_prev: 'Preview',
      exp_sep: 'Column separator', sep_semi: 'Semicolon ( ; )', sep_comma: 'Comma ( , )', exp_sep_hint: 'Excel with regional settings such as Indonesian expects semicolons. Use commas for Google Sheets or other tools.',
      exp_cancel: 'Cancel', exp_go: 'Download', exp_close: 'Close', exp_empty: 'No accounts to download.',
      toast_file: 'File downloaded: {f}', err_export: 'Could not create the file. Try again.',
      col_link: 'Profile link', col_me: 'You followed on', col_them: 'Followed you on',
      info_sheet: 'Info', info_list: 'List', info_rows: 'Accounts', info_export: 'Instagram export date', info_prev: 'Compared with export',
      info_made: 'Created', info_note: 'Notes', info_src: 'Source',
      f_portfolio: 'Portfolio'
    }
  };
  var lang = document.documentElement.lang === 'en' ? 'en' : 'id';
  function t(k, p) {
    var s = (I18N[lang][k] != null ? I18N[lang][k] : I18N.id[k]) || k;
    if (p) for (var x in p) s = s.split('{' + x + '}').join(p[x]);
    return s;
  }
  var nf = function (n) { return n.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US'); };
  function fmtTs(ts) {
    if (!ts) return '';
    try { return new Date(ts * 1000).toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; }
  }
  function fmtDay(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
    if (!m) return s || '';
    try { return new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return s; }
  }
  function applyI18n() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { el.placeholder = t(el.getAttribute('data-i18n-ph')); });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $('langToggle').textContent = lang === 'id' ? 'EN' : 'ID';
    document.title = 'IG Tracker | Kurniawan Hafiz';
  }

  /* ---------- Parsing dan analisis ---------- */
  function parseEntries(arr, isFollowing) {
    var out = [];
    (arr || []).forEach(function (e) {
      var s = (e.string_list_data || [])[0] || {};
      var name = (isFollowing ? (e.title || s.value) : (s.value || e.title)) || '';
      if (name) out.push({ u: name, t: s.timestamp || 0 });
    });
    return out;
  }
  function sets(arr) { var o = {}; arr.forEach(function (x) { o[key(x)] = 1; }); return o; }
  function derive(cur, prev) {
    var fs = sets(cur.followers), gs = sets(cur.following);
    var r = {
      nofb: cur.following.filter(function (x) { return !fs[key(x)]; }),
      fans: cur.followers.filter(function (x) { return !gs[key(x)]; }),
      mutual: cur.following.filter(function (x) { return fs[key(x)]; })
    };
    if (prev) {
      var pf = sets(prev.followers), pg = sets(prev.following);
      r.lost = prev.followers.filter(function (x) { return !fs[key(x)]; });
      r.gained = cur.followers.filter(function (x) { return !pf[key(x)]; });
      r.unfol = prev.following.filter(function (x) { return !gs[key(x)]; });
      r.newfol = cur.following.filter(function (x) { return !pg[key(x)]; });
    }
    return r;
  }
  function signature(following, followers) {
    var s = following.map(key).sort().join(',') + '|' + followers.map(key).sort().join(','), h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return following.length + ':' + followers.length + ':' + (h >>> 0).toString(36);
  }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function exportDay(name) { var m = /(\d{4}-\d{2}-\d{2})/.exec(name || ''); return m ? m[1] : today(); }

  /* ---------- State ---------- */
  var KC = 'igt-cur', KP = 'igt-prev', KD = 'igt-done';
  var MAIN = ['nofb', 'fans', 'mutual'], CHG = ['lost', 'gained', 'unfol', 'newfol'];
  var FOLLOWED_BY_ME = { nofb: 1, mutual: 1, unfol: 1, newfol: 1 };
  var PAGE = 200;
  var cur = null, prev = null, lists = null, tab = 'nofb', limit = PAGE, done = {};
  function load(k) { try { return JSON.parse(LS.get(k) || 'null'); } catch (e) { return null; } }
  cur = load(KC); prev = load(KP); done = load(KD) || {};

  /* ---------- UI helpers ---------- */
  function setStatus(msg, err) { var s = $('status'); s.textContent = msg || ''; s.className = 'status' + (err ? ' err' : ''); }
  var termBody = $('termBody');
  function termReset() { termBody.textContent = ''; $('term').hidden = false; }
  function termLine(parts) {
    var d = document.createElement('div');
    parts.forEach(function (p) { var s = document.createElement('span'); s.className = p[0]; s.textContent = p[1]; d.appendChild(s); });
    termBody.appendChild(d);
  }

  function visibleRows() {
    var v = $('q').value.trim().toLowerCase().replace(/^@/, '');
    var rows = lists[tab].filter(function (x) { return key(x).indexOf(v) > -1; });
    var dir = $('sort').value === 'old' ? 1 : -1;
    return rows.slice().sort(function (a, b) { return dir * (a.t - b.t); });
  }

  function mkTab(k) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'tab'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', k === tab);
    var n = document.createElement('b'); n.textContent = nf(lists[k].length);
    var l = document.createElement('span'); l.textContent = t('tab_' + k);
    b.appendChild(n); b.appendChild(l);
    b.onclick = function () { tab = k; limit = PAGE; render(); };
    return b;
  }

  function render() {
    $('layout').classList.toggle('has-res', !!cur);
    if (!cur) { $('res').hidden = true; return; }
    lists = derive(cur, prev);
    if (!lists[tab]) tab = 'nofb';
    $('res').hidden = false;
    $('info').textContent = t('info', { a: nf(cur.following.length), b: nf(cur.followers.length), d: fmtDay(cur.date) });

    var tm = $('tabsMain'); tm.textContent = ''; MAIN.forEach(function (k) { tm.appendChild(mkTab(k)); });
    var tc = $('tabsChg'); tc.textContent = '';
    var lbl = $('chgLabel');
    if (prev) {
      lbl.className = 'group-label mono'; lbl.textContent = t('grp_chg', { d: fmtDay(prev.date) });
      CHG.forEach(function (k) { tc.appendChild(mkTab(k)); }); tc.hidden = false;
    } else {
      lbl.className = 'group-label dim'; lbl.textContent = t('grp_nochg'); tc.hidden = true;
    }
    $('tabnote').textContent = t('note_' + tab);

    var rows = visibleRows();
    $('count').textContent = t('count', { a: nf(rows.length), b: nf(lists[tab].length) });
    var ul = $('list'); ul.textContent = '';
    if (!rows.length) {
      var e = document.createElement('li'); e.className = 'empty'; e.textContent = t('none'); ul.appendChild(e);
    }
    rows.slice(0, limit).forEach(function (x, i) {
      var dk = tab + ':' + key(x);
      var li = document.createElement('li');
      var no = document.createElement('span'); no.className = 'n'; no.textContent = i + 1;
      var a = document.createElement('a'); a.href = 'https://www.instagram.com/' + encodeURIComponent(x.u) + '/'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = '@' + x.u;
      var d = document.createElement('span'); d.className = 'd'; d.textContent = fmtTs(x.t);
      var b = document.createElement('button'); b.type = 'button'; b.className = 'btn-sm';
      var paint = function () { li.classList.toggle('done', !!done[dk]); b.textContent = done[dk] ? t('unmark') : t('mark'); };
      b.onclick = function () { if (done[dk]) delete done[dk]; else done[dk] = 1; LS.set(KD, JSON.stringify(done)); paint(); };
      paint();
      li.appendChild(no); li.appendChild(a); li.appendChild(d); li.appendChild(b); ul.appendChild(li);
    });
    var more = $('more'), rest = rows.length - limit;
    more.hidden = rest <= 0;
    if (rest > 0) more.textContent = t('more', { n: nf(Math.min(rest, PAGE)) });
  }

  /* ---------- Salin dan CSV ---------- */
  function copyText(text) {
    var fallback = function () {
      var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text).catch(fallback);
    fallback(); return Promise.resolve();
  }
  $('copy').onclick = function () {
    if (!lists) return;
    var btn = this;
    copyText(visibleRows().map(function (x) { return x.u; }).join('\n')).then(function () {
      btn.textContent = t('copied'); setTimeout(function () { btn.textContent = t('copy'); }, 1500);
    });
  };
  /* ---------- Ekspor (XLSX dan CSV) ---------- */
  var SITE = 'https://igt.kurniawanhafiz.web.id';
  var dlg = $('exportModal');
  var fmt = LS.get('igt-fmt') === 'csv' ? 'csv' : 'xlsx';
  var sepDefault = (1.5).toLocaleString().indexOf(',') > -1 ? ';' : ',';
  var pad2 = function (n) { return ('0' + n).slice(-2); };
  function isoDay(ts) { if (!ts) return ''; var d = new Date(ts * 1000); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function profileUrl(u) { return 'https://www.instagram.com/' + u + '/'; }
  function headers() { return ['No', 'Username', t('col_link'), FOLLOWED_BY_ME[tab] ? t('col_me') : t('col_them')]; }
  function cleanName(s) {
    s = String(s || '').replace(/\.(xlsx|csv)$/i, '').replace(/[^\w.\- ]+/g, '-').replace(/\s+/g, '-').replace(/^[-.]+|[-.]+$/g, '');
    return s || 'ig-tracker';
  }
  function saveBlob(blob, name) {
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function csvText(rows, sp) {
    var q = function (s) { s = String(s); return (s.indexOf('"') > -1 || s.indexOf(sp) > -1 || /[\r\n]/.test(s)) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    var out = [headers().map(q).join(sp)];
    rows.forEach(function (x, i) { out.push([i + 1, x.u, profileUrl(x.u), isoDay(x.t)].map(q).join(sp)); });
    return out.join('\r\n');
  }

  var xe = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  function serial(ts) { var d = new Date(ts * 1000); return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(1899, 11, 30)) / 86400000); }
  var NS = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
  var NSR = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  var XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';

  function stylesXml() {
    var f = function (extra, color, sz) { return '<font>' + extra + '<sz val="' + (sz || 11) + '"/><color rgb="' + color + '"/><name val="Calibri"/><family val="2"/></font>'; };
    var side = function (n, style, color) { return '<' + n + ' style="' + style + '"><color rgb="' + color + '"/></' + n + '>'; };
    var thin = 'FFD9DEE5', dark = 'FF0E1A26';
    return XML + '<styleSheet xmlns="' + NS + '">'
      + '<numFmts count="1"><numFmt numFmtId="164" formatCode="d\\ mmm\\ yyyy"/></numFmts>'
      + '<fonts count="5">' + f('', 'FF1F2937') + f('<b/>', 'FFFFFFFF') + f('<u/>', 'FF0563C1') + f('<b/>', 'FF1F2937') + f('<b/>', 'FF0E1A26', 16) + '</fonts>'
      + '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>'
      + '<fill><patternFill patternType="solid"><fgColor rgb="' + dark + '"/><bgColor indexed="64"/></patternFill></fill></fills>'
      + '<borders count="3"><border><left/><right/><top/><bottom/><diagonal/></border>'
      + '<border>' + side('left', 'thin', thin) + side('right', 'thin', thin) + side('top', 'thin', thin) + side('bottom', 'thin', thin) + '<diagonal/></border>'
      + '<border>' + side('left', 'thin', dark) + side('right', 'thin', dark) + side('top', 'thin', dark) + side('bottom', 'medium', 'FF38D6FF') + '<diagonal/></border></borders>'
      + '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
      + '<cellXfs count="9">'
      + '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'
      + '<xf numFmtId="0" fontId="1" fillId="2" borderId="2" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" indent="1"/></xf>'
      + '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="center" indent="1"/></xf>'
      + '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>'
      + '<xf numFmtId="0" fontId="2" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" indent="1"/></xf>'
      + '<xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" indent="1"/></xf>'
      + '<xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="top"/></xf>'
      + '<xf numFmtId="0" fontId="4" fillId="0" borderId="0" xfId="0" applyFont="1"/>'
      + '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment horizontal="left" vertical="top" wrapText="1"/></xf>'
      + '</cellXfs>'
      + '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles><dxfs count="0"/>'
      + '<tableStyles count="0" defaultTableStyle="TableStyleMedium2" defaultPivotStyle="PivotStyleLight16"/></styleSheet>';
  }

  function sheetName() { return t('tab_' + tab).replace(/[\[\]:*?\/\\]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 31) || 'Data'; }

  async function buildXlsx(rows) {
    var H = headers(), n = rows.length;
    var sst = [], sidx = new Map();
    var S = function (v) { v = String(v); if (!sidx.has(v)) { sidx.set(v, sst.length); sst.push(v); } return sidx.get(v); };
    var COLS = ['A', 'B', 'C', 'D'];

    var maxU = H[1].length, maxL = H[2].length;
    rows.forEach(function (x) { maxU = Math.max(maxU, x.u.length); maxL = Math.max(maxL, profileUrl(x.u).length); });
    var widths = [Math.max(8, String(n).length + 6), Math.min(48, maxU + 6), Math.min(72, maxL + 4), Math.max(20, H[3].length + 7)];

    var sd = '<row r="1" ht="26" customHeight="1">' + H.map(function (h, i) { return '<c r="' + COLS[i] + '1" s="1" t="s"><v>' + S(h) + '</v></c>'; }).join('') + '</row>';
    rows.forEach(function (x, i) {
      var r = i + 2, url = profileUrl(x.u);
      sd += '<row r="' + r + '" ht="20" customHeight="1">'
        + '<c r="A' + r + '" s="3"><v>' + (i + 1) + '</v></c>'
        + '<c r="B' + r + '" s="2" t="s"><v>' + S(x.u) + '</v></c>'
        + '<c r="C' + r + '" s="4" t="str"><f>HYPERLINK("' + xe(url) + '","' + xe(url) + '")</f><v>' + xe(url) + '</v></c>'
        + (x.t ? '<c r="D' + r + '" s="5"><v>' + serial(x.t) + '</v></c>' : '<c r="D' + r + '" s="5"/>')
        + '</row>';
    });
    var ref = 'A1:D' + (n + 1);
    var sheet1 = XML + '<worksheet xmlns="' + NS + '" xmlns:r="' + NSR + '">'
      + '<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><dimension ref="' + ref + '"/>'
      + '<sheetViews><sheetView showGridLines="0" tabSelected="1" workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/><selection pane="bottomLeft" activeCell="A2" sqref="A2"/></sheetView></sheetViews>'
      + '<sheetFormatPr defaultRowHeight="20" customHeight="1"/>'
      + '<cols>' + widths.map(function (w, i) { return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>'; }).join('') + '</cols>'
      + '<sheetData>' + sd + '</sheetData>'
      + '<pageMargins left="0.7" right="0.7" top="0.75" bottom="0.75" header="0.3" footer="0.3"/>'
      + '<pageSetup orientation="portrait" fitToWidth="1" fitToHeight="0"/>'
      + '<tableParts count="1"><tablePart r:id="rId1"/></tableParts></worksheet>';
    var table = XML + '<table xmlns="' + NS + '" id="1" name="TabelAkun" displayName="TabelAkun" ref="' + ref + '" totalsRowShown="0">'
      + '<autoFilter ref="' + ref + '"/><tableColumns count="4">'
      + H.map(function (h, i) { return '<tableColumn id="' + (i + 1) + '" name="' + xe(h) + '"/>'; }).join('')
      + '</tableColumns><tableStyleInfo name="TableStyleLight1" showFirstColumn="0" showLastColumn="0" showRowStripes="1" showColumnStripes="0"/></table>';

    var now = new Date();
    var info = [[t('info_list'), t('tab_' + tab)], [t('info_rows'), n], [t('info_export'), fmtDay(cur.date)]];
    if (prev && CHG.indexOf(tab) > -1) info.push([t('info_prev'), fmtDay(prev.date)]);
    info.push([t('info_made'), isoDay(now.getTime() / 1000) + ' ' + pad2(now.getHours()) + ':' + pad2(now.getMinutes())]);
    info.push([t('info_note'), t('note_' + tab)]);
    info.push([t('info_src'), SITE]);
    var sd2 = '<row r="1" ht="28" customHeight="1"><c r="A1" s="7" t="s"><v>' + S('IG Tracker') + '</v></c></row>';
    info.forEach(function (row, i) {
      var r = i + 3;
      sd2 += '<row r="' + r + '"><c r="A' + r + '" s="6" t="s"><v>' + S(row[0]) + '</v></c>'
        + (typeof row[1] === 'number' ? '<c r="B' + r + '" s="8"><v>' + row[1] + '</v></c>' : '<c r="B' + r + '" s="8" t="s"><v>' + S(row[1]) + '</v></c>') + '</row>';
    });
    var sheet2 = XML + '<worksheet xmlns="' + NS + '"><dimension ref="A1:B' + (info.length + 2) + '"/>'
      + '<sheetViews><sheetView showGridLines="0" workbookViewId="0"/></sheetViews><sheetFormatPr defaultRowHeight="18"/>'
      + '<cols><col min="1" max="1" width="30" customWidth="1"/><col min="2" max="2" width="70" customWidth="1"/></cols>'
      + '<sheetData>' + sd2 + '</sheetData><pageMargins left="0.7" right="0.7" top="0.75" bottom="0.75" header="0.3" footer="0.3"/></worksheet>';

    var sstXml = XML + '<sst xmlns="' + NS + '" count="' + sst.length + '" uniqueCount="' + sst.length + '">'
      + sst.map(function (s) { return '<si><t xml:space="preserve">' + xe(s) + '</t></si>'; }).join('') + '</sst>';

    var sheetNm = sheetName(), infoNm = t('info_sheet');
    if (infoNm.toLowerCase() === sheetNm.toLowerCase()) infoNm += ' 2';
    var RT = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/';
    var zip = new JSZip();
    zip.file('[Content_Types].xml', XML + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
      + '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'
      + '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'
      + '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'
      + '<Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'
      + '<Override PartName="/xl/tables/table1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml"/>'
      + '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'
      + '<Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/></Types>');
    zip.file('_rels/.rels', XML + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' + RT + 'officeDocument" Target="xl/workbook.xml"/></Relationships>');
    zip.file('xl/workbook.xml', XML + '<workbook xmlns="' + NS + '" xmlns:r="' + NSR + '"><bookViews><workbookView activeTab="0"/></bookViews><sheets>'
      + '<sheet name="' + xe(sheetNm) + '" sheetId="1" r:id="rId1"/><sheet name="' + xe(infoNm) + '" sheetId="2" r:id="rId2"/></sheets></workbook>');
    zip.file('xl/_rels/workbook.xml.rels', XML + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
      + '<Relationship Id="rId1" Type="' + RT + 'worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="' + RT + 'worksheet" Target="worksheets/sheet2.xml"/>'
      + '<Relationship Id="rId3" Type="' + RT + 'styles" Target="styles.xml"/><Relationship Id="rId4" Type="' + RT + 'sharedStrings" Target="sharedStrings.xml"/></Relationships>');
    zip.file('xl/worksheets/sheet1.xml', sheet1);
    zip.file('xl/worksheets/sheet2.xml', sheet2);
    zip.file('xl/worksheets/_rels/sheet1.xml.rels', XML + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="' + RT + 'table" Target="../tables/table1.xml"/></Relationships>');
    zip.file('xl/tables/table1.xml', table);
    zip.file('xl/styles.xml', stylesXml());
    zip.file('xl/sharedStrings.xml', sstXml);
    return zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', compression: 'DEFLATE' });
  }

  function fillExport() {
    var rows = visibleRows(), H = headers();
    $('fmtXlsx').checked = fmt === 'xlsx'; $('fmtCsv').checked = fmt === 'csv';
    $('expList').textContent = t('tab_' + tab);
    $('expRows').textContent = nf(rows.length);
    $('expCols').textContent = H.join(', ');
    $('expExt').textContent = '.' + fmt;
    $('expSepRow').hidden = fmt !== 'csv';
    var tbl = $('expPreTbl'), pre = $('expPreCsv');
    tbl.textContent = ''; tbl.hidden = true; pre.hidden = true;
    if (!rows.length) { pre.hidden = false; pre.textContent = t('exp_empty'); }
    else if (fmt === 'xlsx') {
      tbl.hidden = false;
      var table = document.createElement('table'), tr = document.createElement('tr');
      H.forEach(function (h) { var th = document.createElement('th'); th.textContent = h; tr.appendChild(th); });
      var thead = document.createElement('thead'); thead.appendChild(tr); table.appendChild(thead);
      var tb = document.createElement('tbody');
      rows.slice(0, 3).forEach(function (x, i) {
        var r = document.createElement('tr');
        [i + 1, x.u, profileUrl(x.u), isoDay(x.t)].forEach(function (v, c) {
          var td = document.createElement('td'); td.textContent = v; if (c === 2) td.className = 'lnk'; r.appendChild(td);
        });
        tb.appendChild(r);
      });
      table.appendChild(tb); tbl.appendChild(table);
    } else {
      pre.hidden = false;
      pre.textContent = csvText(rows.slice(0, 3), $('expSep').value) + (rows.length > 3 ? '\n...' : '');
    }
    $('expGo').disabled = !rows.length;
  }

  var toastT;
  function toast(msg) {
    var el = $('toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('show'); }, 2800);
  }
  function closeExport() { if (dlg.open) dlg.close(); }

  async function doExport() {
    var rows = visibleRows(); if (!rows.length) return;
    var go = $('expGo'); go.disabled = true;
    var name = cleanName($('expName').value) + '.' + fmt;
    try {
      var blob = fmt === 'xlsx' ? await buildXlsx(rows) : new Blob(['﻿' + csvText(rows, $('expSep').value)], { type: 'text/csv;charset=utf-8' });
      saveBlob(blob, name); closeExport(); toast(t('toast_file', { f: name }));
    } catch (err) { toast(t('err_export')); }
    go.disabled = false;
  }

  $('exportBtn').onclick = function () {
    if (!lists) return;
    $('expName').value = 'ig-tracker-' + tab + '-' + cur.date;
    $('expSep').value = sepDefault;
    fillExport();
    if (typeof dlg.showModal === 'function') { dlg.showModal(); $('expName').select(); }
    else doExport();
  };
  document.querySelectorAll('input[name="fmt"]').forEach(function (r) {
    r.addEventListener('change', function () { fmt = r.value; LS.set('igt-fmt', fmt); fillExport(); });
  });
  $('expSep').addEventListener('change', fillExport);
  $('expX').onclick = closeExport;
  $('expCancel').onclick = closeExport;
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeExport(); });
  $('exportForm').addEventListener('submit', function (e) { e.preventDefault(); doExport(); });

  /* ---------- Baca ZIP ---------- */
  function fail(code) { var e = new Error(code); e.code = code; return e; }
  function readJson(entry) {
    return entry.async('string').then(function (s) {
      try { return JSON.parse(s); } catch (e) { throw fail('err_json'); }
    });
  }

  async function handle(file) {
    if (!file) return;
    if (typeof JSZip === 'undefined') { setStatus(t('err_lib'), true); return; }
    setStatus(t('st_reading', { f: file.name }));
    termReset();
    termLine([['p', '$ '], ['', t('t_unzip', { f: file.name })]]);
    try {
      var zip;
      try { zip = await JSZip.loadAsync(file); } catch (e) { throw fail('err_read'); }
      var fgE = null, flE = [], hasHtml = false;
      zip.forEach(function (path, entry) {
        if (entry.dir) return;
        var base = path.split('/').pop().toLowerCase();
        if (base === 'following.json') fgE = entry;
        else if (/^followers_\d+\.json$/.test(base)) flE.push(entry);
        else if (base === 'following.html' || /^followers_\d+\.html$/.test(base)) hasHtml = true;
      });
      if (!fgE || !flE.length) throw fail(hasHtml ? 'err_html' : 'err_missing');
      flE.sort(function (a, b) { return a.name.localeCompare(b.name, undefined, { numeric: true }); });

      var fgJson = await readJson(fgE);
      var fgArr = Array.isArray(fgJson) ? fgJson : fgJson && fgJson.relationships_following;
      if (!Array.isArray(fgArr)) throw fail('err_json');
      var following = parseEntries(fgArr, true);
      termLine([['p', '> '], ['', 'following.json ... '], ['ok', t('t_found', { n: nf(following.length) })]]);
      await sleep(120);

      var followers = [];
      for (var i = 0; i < flE.length; i++) {
        var j = await readJson(flE[i]);
        var arr = Array.isArray(j) ? j : j && j.relationships_followers;
        if (!Array.isArray(arr)) throw fail('err_json');
        var part = parseEntries(arr, false);
        followers = followers.concat(part);
        termLine([['p', '> '], ['', flE[i].name.split('/').pop() + ' ... '], ['ok', t('t_found', { n: nf(part.length) })]]);
        await sleep(120);
      }
      if (!following.length && !followers.length) throw fail('err_empty');

      var snap = { following: following, followers: followers, date: exportDay(file.name), name: file.name, sig: signature(following, followers) };
      var older = false;
      if (!cur) cur = snap;
      else if (cur.sig === snap.sig) { /* data sama, tidak mengubah pembanding */ }
      else if (snap.date < cur.date) { prev = snap; older = true; }
      else { prev = cur; cur = snap; }
      if (!LS.set(KC, JSON.stringify(cur))) { /* penyimpanan penuh atau diblokir, hasil tetap tampil */ }
      if (prev) LS.set(KP, JSON.stringify(prev));

      termLine([['p', '> '], ['', t('t_compare') + (prev ? ' (' + t('t_diff', { d: fmtDay(prev.date) }) + ')' : '') + ' ... '], ['ok', t('t_ok')]]);
      tab = 'nofb'; limit = PAGE;
      setStatus(older ? t('st_older') : t('st_done'));
      render();
      if (window.innerWidth < 1100) $('res').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    } catch (e) {
      var code = e && e.code ? e.code : 'err_read';
      termLine([['er', '! ' + t(code)]]);
      setStatus(t(code), true);
    }
  }

  /* ---------- Event ---------- */
  $('file').addEventListener('change', function (e) { handle(e.target.files[0]); e.target.value = ''; });
  var dz = $('drop');
  ['dragenter', 'dragover'].forEach(function (ev) { dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.add('over'); }); });
  ['dragleave', 'drop'].forEach(function (ev) { dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.remove('over'); }); });
  dz.addEventListener('drop', function (e) { handle(e.dataTransfer.files[0]); });
  $('q').addEventListener('input', function () { limit = PAGE; render(); });
  $('sort').addEventListener('change', function () { limit = PAGE; render(); });
  $('more').onclick = function () { limit += PAGE; render(); };
  $('clear').onclick = function () {
    cur = null; prev = null; done = {}; lists = null;
    LS.del(KC); LS.del(KP); LS.del(KD);
    $('term').hidden = true; setStatus(t('st_cleared')); render();
  };
  $('langToggle').onclick = function () {
    lang = lang === 'id' ? 'en' : 'id'; LS.set('igt-lang', lang); applyI18n();
    if (cur) render();
    if (dlg.open) fillExport();
  };
  $('themeToggle').onclick = function () {
    var d = document.documentElement, n = d.dataset.theme === 'light' ? 'dark' : 'light';
    d.dataset.theme = n; LS.set('igt-theme', n);
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = n === 'light' ? '#f4f6fa' : '#0a0d12';
  };

  var glow = document.querySelector('.cursor-glow');
  if (glow && !reduced && window.matchMedia('(hover: hover)').matches) {
    window.addEventListener('pointermove', function (e) {
      glow.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)'; glow.classList.add('on');
    }, { passive: true });
  }

  /* ---------- Mulai ---------- */
  applyI18n();
  if (cur) setStatus(t('st_last', { d: fmtDay(cur.date) }));
  render();
})();
