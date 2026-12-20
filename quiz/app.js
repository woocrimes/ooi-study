/* OOI quiz trainer. Data: window.QBANK (array of questions), window.QLESSONS (key -> title).
   Question fields: id, ch, source ("sample"|"extra"|"audio"), concept, type, q, explain, page, weight?
   Types:
     mc     options[], answer (index)
     multi  options[], answer [indices]        ("meerdere antwoorden mogelijk")
     tf     answer true|false                  (one statement)
     tfset  statements [[text, true|false], ...]   (beoordeel elke stelling juist/fout)
     match  pairs [[left, right], ...]
     order  items [...] in correct order
     fill   q with ___ , blanks [[accepted, ...], ...]
     open   model (string/HTML), points [..key points..], example? (string)
*/
(function () {
  'use strict';
  var KEY = 'ooi-quiz-v1';
  var Q = (window.QBANK || []).filter(function (q) { return q && q.id && q.type; });
  var LESSONS = window.QLESSONS || {};
  var st = load();
  var app = document.getElementById('app');
  var session = null;

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || { stats: {}, starred: {}, cfg: {} }; }
    catch (e) { return { stats: {}, starred: {}, cfg: {} }; }
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(st)); }
  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    for (var k in (attrs || {})) {
      if (k === 'html') e.innerHTML = attrs[k];
      else if (k === 'text') e.textContent = attrs[k];
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
  function stat(id) { return st.stats[id] || (st.stats[id] = { right: 0, wrong: 0, last: 0, streak: 0 }); }
  function record(q, ok) {
    var s = stat(q.id); s.last = Date.now();
    if (ok) { s.right++; s.streak++; } else { s.wrong++; s.streak = 0; }
    save();
  }
  // explicit order: JS puts integer-like keys ("1","2","5") before others ("3-4","gast") in Object.keys
  var ORDER = ["1", "2", "3-4", "5", "6", "7", "8", "9", "gast", "11", "12", "begrip", "kader"];
  function lessonOrder() {
    return ORDER.filter(function (k) { return k in LESSONS; })
      .concat(Object.keys(LESSONS).filter(function (k) { return ORDER.indexOf(k) < 0; }));
  }

  /* ---------- start screen ---------- */
  function home() {
    session = null;
    app.innerHTML = '';
    var cfg = st.cfg;
    cfg.lessons = cfg.lessons || lessonOrder();
    cfg.known = cfg.known || cfg.lessons.slice();
    lessonOrder().forEach(function (k) {           // lesson groups added later start selected
      if (cfg.known.indexOf(k) < 0) { cfg.known.push(k); if (cfg.lessons.indexOf(k) < 0) cfg.lessons.push(k); }
    });
    save();
    cfg.mode = cfg.mode || 'smart';
    cfg.types = cfg.types || 'all';
    app.appendChild(el('nav', { class: 'top' }, [el('a', { href: '../index.html', text: '← Home' }), el('span', { class: 'sp' }), el('span', { class: 'src', text: Q.length + ' vragen' })]));
    app.appendChild(el('h1', { text: 'Quiz-trainer OOI' }));
    app.appendChild(el('p', { class: 'lede', text: 'Kies lessen en modus. Je voortgang wordt bewaard op dit toestel.' }));

    var box = el('div', { class: 'box' });
    box.appendChild(el('h3', { text: 'Lessen' }));
    var wrap = el('div', { class: 'chips' });
    lessonOrder().forEach(function (k) {
      var n = Q.filter(function (q) { return String(q.ch) === k; }).length;
      if (!n) return;
      var id = 'l-' + k;
      var cb = el('input', { type: 'checkbox', id: id });
      cb.checked = cfg.lessons.indexOf(k) >= 0;
      cb.onchange = function () {
        cfg.lessons = cfg.lessons.filter(function (x) { return x !== k; });
        if (cb.checked) cfg.lessons.push(k);
        save(); counts();
      };
      wrap.appendChild(el('label', { class: 'chip', for: id }, [cb, ' ' + LESSONS[k] + ' ', el('small', { text: '(' + n + ')' })]));
    });
    box.appendChild(wrap);
    box.appendChild(el('p', {}, [
      el('button', { text: 'Alles', onclick: function () { cfg.lessons = lessonOrder(); save(); home(); } }), ' ',
      el('button', { text: 'Niets', onclick: function () { cfg.lessons = []; save(); home(); } })
    ]));

    box.appendChild(el('h3', { text: 'Soort vragen' }));
    var types = [['all', 'Alles'], ['open', 'Enkel open vragen'], ['closed', 'Enkel meerkeuze / juist-fout'], ['sample', 'Enkel voorbeeldexamenvragen'], ['audio', 'Enkel wat de docent in de les zei']];
    var tsel = el('select', { onchange: function () { cfg.types = tsel.value; save(); counts(); } });
    types.forEach(function (t) { var o = el('option', { value: t[0], text: t[1] }); if (cfg.types === t[0]) o.selected = true; tsel.appendChild(o); });
    box.appendChild(tsel);

    box.appendChild(el('h3', { text: 'Modus' }));
    var modes = [['smart', 'Slim: eerst nieuw en fout beantwoord'], ['random', 'Willekeurig'], ['order', 'In volgorde van de lessen'], ['mistakes', 'Enkel mijn fouten'], ['starred', 'Enkel met ★ gemarkeerd']];
    var msel = el('select', { onchange: function () { cfg.mode = msel.value; save(); counts(); } });
    modes.forEach(function (m) { var o = el('option', { value: m[0], text: m[1] }); if (cfg.mode === m[0]) o.selected = true; msel.appendChild(o); });
    box.appendChild(msel);

    box.appendChild(el('h3', { text: 'Aantal' }));
    var nsel = el('select', { onchange: function () { cfg.n = +nsel.value; save(); } });
    [10, 20, 40, 9999].forEach(function (n) { var o = el('option', { value: n, text: n === 9999 ? 'Alle' : String(n) }); if ((cfg.n || 20) === n) o.selected = true; nsel.appendChild(o); });
    box.appendChild(nsel);
    app.appendChild(box);

    var info = el('p', { class: 'src' });
    app.appendChild(info);
    app.appendChild(el('p', {}, [el('button', { class: 'primary', text: 'Start ▶', onclick: start })]));

    // progress per lesson
    app.appendChild(el('h2', { text: 'Voortgang' }));
    var t = el('table');
    t.appendChild(el('tr', {}, [el('th', { text: 'Les' }), el('th', { text: 'Gezien' }), el('th', { text: 'Laatst juist' }), el('th', { text: 'Fout-pool' })]));
    lessonOrder().forEach(function (k) {
      var qs = Q.filter(function (q) { return String(q.ch) === k; }); if (!qs.length) return;
      var seen = 0, ok = 0, bad = 0;
      qs.forEach(function (q) { var s = st.stats[q.id]; if (s && (s.right + s.wrong)) { seen++; if (s.streak > 0) ok++; else bad++; } });
      t.appendChild(el('tr', {}, [el('td', { text: LESSONS[k] }), el('td', { text: seen + '/' + qs.length }), el('td', { text: String(ok) }), el('td', { text: String(bad) })]));
    });
    app.appendChild(t);
    app.appendChild(el('p', {}, [
      el('button', { text: 'Exporteer voortgang', onclick: function () { prompt('Kopieer deze tekst:', JSON.stringify(st)); } }), ' ',
      el('button', { text: 'Importeer', onclick: function () { var s = prompt('Plak geëxporteerde tekst:'); if (s) { try { st = JSON.parse(s); save(); home(); } catch (e) { alert('Ongeldige tekst'); } } } }), ' ',
      el('button', { text: 'Wis voortgang', onclick: function () { if (confirm('Alle voortgang wissen?')) { st = { stats: {}, starred: {}, cfg: {} }; save(); home(); } } })
    ]));
    function counts() { info.textContent = pool().length + ' vragen geselecteerd'; }
    counts();
  }

  function pool() {
    var cfg = st.cfg;
    return Q.filter(function (q) {
      if (cfg.lessons.indexOf(String(q.ch)) < 0) return false;
      if (cfg.types === 'open' && q.type !== 'open') return false;
      if (cfg.types === 'closed' && q.type === 'open') return false;
      if (cfg.types === 'sample' && q.source !== 'sample') return false;
      if (cfg.types === 'audio' && q.source !== 'audio') return false;
      var s = st.stats[q.id];
      if (cfg.mode === 'mistakes') return s && s.wrong > 0 && s.streak === 0;
      if (cfg.mode === 'starred') return !!st.starred[q.id];
      return true;
    });
  }

  function start() {
    var p = pool();
    if (!p.length) { alert('Geen vragen in deze selectie.'); return; }
    var m = st.cfg.mode;
    if (m === 'order') { /* keep data order */ }
    else if (m === 'smart') {
      p = shuffle(p).sort(function (a, b) { return prio(b) - prio(a); });
    } else p = shuffle(p);
    p = p.slice(0, st.cfg.n || 20);
    session = { list: p, i: 0, score: 0, done: 0 };
    show();
  }
  function prio(q) {
    var s = st.stats[q.id];
    if (!s || !(s.right + s.wrong)) return 3;            // never seen
    if (s.streak === 0) return 4;                         // last answer wrong
    var days = (Date.now() - s.last) / 864e5;
    return Math.min(2, days / 3) - s.streak * 0.3;
  }

  /* ---------- question screen ---------- */
  function show() {
    var q = session.list[session.i];
    app.innerHTML = '';
    var star = el('button', { text: st.starred[q.id] ? '★' : '☆', title: 'Markeer', onclick: function () {
      if (st.starred[q.id]) delete st.starred[q.id]; else st.starred[q.id] = 1; save(); star.textContent = st.starred[q.id] ? '★' : '☆'; } });
    app.appendChild(el('nav', { class: 'top' }, [
      el('a', { href: '#', text: '← Stop', onclick: function (e) { e.preventDefault(); home(); } }),
      el('span', { class: 'sp' }),
      el('span', { class: 'src', text: (session.i + 1) + ' / ' + session.list.length }), star
    ]));
    var meta = [LESSONS[q.ch] || q.ch];
    if (q.source === 'sample') meta.push('voorbeeldexamenvraag');
    if (q.source === 'audio') meta.push('uit de les (opname)');
    if (q.weight) meta.push('gewicht ' + q.weight + '/60');
    app.appendChild(el('p', { class: 'src' }, meta.map(function (m) { return el('span', { class: 'tag', text: m }); })));
    app.appendChild(el('div', { class: 'qtext', html: q.q }));
    var area = el('div', { class: 'qarea' });
    var fb = el('div');
    app.appendChild(area); app.appendChild(fb);
    var render = R[q.type] || R.unknown;
    render(q, area, function (ok, extra) { feedback(q, ok, fb, extra); });
  }

  function feedback(q, ok, fb, extra) {
    if (ok !== null) { record(q, ok); session.done++; if (ok) session.score++; }
    fb.innerHTML = '';
    if (ok !== null) fb.appendChild(el('div', { class: 'box ' + (ok ? 'okbox' : 'warn'), html: ok ? '<b>Juist ✔</b>' : '<b>Niet (helemaal) juist ✘</b>' }));
    if (extra) fb.appendChild(extra);
    if (q.explain) fb.appendChild(el('div', { class: 'box key', html: q.explain }));
    if (q.page) fb.appendChild(el('p', { class: 'src' }, [el('a', { href: q.page, target: '_blank', text: 'Lees de les hierover →' })]));
    var last = session.i >= session.list.length - 1;
    var nb = el('button', { class: 'primary', text: last ? 'Resultaat' : 'Volgende ▶', onclick: function () { if (last) result(); else { session.i++; show(); } } });
    fb.appendChild(el('p', {}, [nb]));
    nb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function result() {
    app.innerHTML = '';
    app.appendChild(el('h1', { text: 'Resultaat' }));
    app.appendChild(el('p', { class: 'lede', text: session.score + ' van ' + session.done + ' juist (zelfbeoordeelde open vragen inbegrepen).' }));
    app.appendChild(el('p', {}, [el('button', { class: 'primary', text: 'Nog een ronde', onclick: start }), ' ', el('button', { text: 'Terug', onclick: home })]));
  }

  /* ---------- renderers ---------- */
  var R = {};
  function optionList(q, multi) {
    var idx = q.options.map(function (_, i) { return i; });
    if (q.shuffle !== false) idx = shuffle(idx);
    return idx;
  }
  R.mc = function (q, area, done) {
    var idx = optionList(q);
    var ul = el('div', { class: 'opts' });
    idx.forEach(function (i) {
      var b = el('button', { class: 'opt', html: q.options[i], onclick: function () {
        Array.prototype.forEach.call(ul.children, function (c) { c.disabled = true; });
        ul.children[idx.indexOf(q.answer)].classList.add('right');
        if (i !== q.answer) b.classList.add('wrong');
        done(i === q.answer);
      } });
      ul.appendChild(b);
    });
    area.appendChild(ul);
  };
  R.multi = function (q, area, done) {
    var idx = optionList(q);
    area.appendChild(el('p', { class: 'src', text: 'Meerdere antwoorden mogelijk.' }));
    var ul = el('div', { class: 'opts' });
    var boxes = idx.map(function (i) {
      var cb = el('input', { type: 'checkbox' });
      var lab = el('label', { class: 'opt' }, [cb, el('span', { html: ' ' + q.options[i] })]);
      ul.appendChild(lab);
      return { i: i, cb: cb, lab: lab };
    });
    area.appendChild(ul);
    var check = el('button', { class: 'primary', text: 'Controleer', onclick: function () {
      check.disabled = true;
      var ok = true;
      boxes.forEach(function (b) {
        var should = q.answer.indexOf(b.i) >= 0;
        b.cb.disabled = true;
        if (should) b.lab.classList.add('right');
        if (b.cb.checked !== should) { ok = false; if (b.cb.checked) b.lab.classList.add('wrong'); else b.lab.classList.add('missed'); }
      });
      done(ok);
    } });
    area.appendChild(el('p', {}, [check]));
  };
  R.tf = function (q, area, done) {
    var row = el('div', { class: 'opts tfrow' });
    [[true, 'Juist'], [false, 'Fout']].forEach(function (v) {
      var b = el('button', { class: 'opt', text: v[1], onclick: function () {
        Array.prototype.forEach.call(row.children, function (c) { c.disabled = true; });
        (q.answer ? row.children[0] : row.children[1]).classList.add('right');
        if (v[0] !== q.answer) b.classList.add('wrong');
        done(v[0] === q.answer);
      } });
      row.appendChild(b);
    });
    area.appendChild(row);
  };
  R.tfset = function (q, area, done) {
    var t = el('table', { class: 'tfset' });
    var rows = q.statements.map(function (s, i) {
      var name = 'tf' + i;
      var j = el('input', { type: 'radio', name: name, value: '1' });
      var f = el('input', { type: 'radio', name: name, value: '0' });
      var mark = el('td', { class: 'mark' });
      var tr = el('tr', {}, [el('td', { html: s[0] }), el('td', {}, [el('label', {}, [j, ' J'])]), el('td', {}, [el('label', {}, [f, ' F'])]), mark]);
      t.appendChild(tr);
      return { s: s, j: j, f: f, tr: tr, mark: mark };
    });
    area.appendChild(t);
    var check = el('button', { class: 'primary', text: 'Controleer', onclick: function () {
      check.disabled = true;
      var good = 0;
      rows.forEach(function (r) {
        var given = r.j.checked ? true : r.f.checked ? false : null;
        r.j.disabled = r.f.disabled = true;
        var ok = given === r.s[1];
        if (ok) good++;
        r.tr.classList.add(ok ? 'right' : 'wrong');
        r.mark.innerHTML = (r.s[1] ? 'Juist' : 'Fout') + (r.s[2] ? '<br><small>' + r.s[2] + '</small>' : '');
      });
      done(good === rows.length, el('p', { text: good + ' van ' + rows.length + ' stellingen juist.' }));
    } });
    area.appendChild(el('p', {}, [check]));
  };
  R.match = function (q, area, done) {
    var rights = shuffle(q.pairs.map(function (p) { return p[1]; }));
    var sels = q.pairs.map(function (p) {
      var s = el('select', {}, [el('option', { value: '', text: '— kies —' })]);
      rights.forEach(function (r) { s.appendChild(el('option', { value: r, text: r.replace(/<[^>]+>/g, '') })); });
      area.appendChild(el('div', { class: 'matchrow' }, [el('div', { class: 'ml', html: p[0] }), s]));
      return s;
    });
    var check = el('button', { class: 'primary', text: 'Controleer', onclick: function () {
      check.disabled = true; var ok = true;
      sels.forEach(function (s, i) {
        s.disabled = true;
        var good = s.value === q.pairs[i][1];
        if (!good) { ok = false; s.parentNode.appendChild(el('div', { class: 'correction', html: '→ ' + q.pairs[i][1] })); }
        s.parentNode.classList.add(good ? 'right' : 'wrong');
      });
      done(ok);
    } });
    area.appendChild(el('p', {}, [check]));
  };
  R.order = function (q, area, done) {
    var cur = shuffle(q.items);
    if (cur.join('|') === q.items.join('|') && cur.length > 1) cur = cur.slice(1).concat(cur[0]);
    var list = el('ol', { class: 'orderlist' });
    function draw() {
      list.innerHTML = '';
      cur.forEach(function (it, i) {
        list.appendChild(el('li', {}, [el('span', { html: it }),
          el('button', { text: '↑', onclick: function () { if (i > 0) { var t = cur[i - 1]; cur[i - 1] = cur[i]; cur[i] = t; draw(); } } }),
          el('button', { text: '↓', onclick: function () { if (i < cur.length - 1) { var t = cur[i + 1]; cur[i + 1] = cur[i]; cur[i] = t; draw(); } } })]));
      });
    }
    draw(); area.appendChild(list);
    var check = el('button', { class: 'primary', text: 'Controleer', onclick: function () {
      check.disabled = true;
      var ok = cur.join('|') === q.items.join('|');
      Array.prototype.forEach.call(list.querySelectorAll('button'), function (b) { b.disabled = true; });
      var sol = el('ol', {}); q.items.forEach(function (it) { sol.appendChild(el('li', { html: it })); });
      done(ok, ok ? null : el('div', { class: 'box' }, [el('b', { text: 'Juiste volgorde:' }), sol]));
    } });
    area.appendChild(el('p', {}, [check]));
  };
  R.fill = function (q, area, done) {
    area.querySelector && null;
    var qt = app.querySelector('.qtext');
    var parts = q.q.split('___');
    qt.innerHTML = '';
    var inputs = [];
    parts.forEach(function (p, i) {
      qt.appendChild(el('span', { html: p }));
      if (i < parts.length - 1) { var inp = el('input', { type: 'text', class: 'blank', autocomplete: 'off', autocapitalize: 'off' }); inputs.push(inp); qt.appendChild(inp); }
    });
    var check = el('button', { class: 'primary', text: 'Controleer', onclick: function () {
      check.disabled = true; var ok = true;
      inputs.forEach(function (inp, i) {
        inp.disabled = true;
        var acc = q.blanks[i].map(norm);
        var good = acc.indexOf(norm(inp.value)) >= 0;
        if (!good) { ok = false; inp.classList.add('wrong'); inp.insertAdjacentHTML('afterend', ' <b class="correction">[' + q.blanks[i][0] + ']</b>'); }
        else inp.classList.add('right');
      });
      done(ok);
    } });
    area.appendChild(el('p', {}, [check]));
  };
  R.open = function (q, area, done) {
    var ta = el('textarea', { rows: 6, placeholder: 'Schrijf je antwoord zoals op het examen…' });
    area.appendChild(ta);
    var reveal = el('button', { class: 'primary', text: 'Toon modelantwoord', onclick: function () {
      reveal.disabled = true; ta.readOnly = true;
      var box = el('div');
      box.appendChild(el('div', { class: 'box ok', html: '<b>Modelantwoord</b><br>' + q.model }));
      if (q.example) box.appendChild(el('div', { class: 'box', html: '<b>Voorbeeld uit sociaal werk</b><br>' + q.example }));
      var checks = [];
      if (q.points && q.points.length) {
        var cl = el('div', { class: 'box exam' }, [el('b', { text: 'Vink aan wat in jouw antwoord stond:' })]);
        q.points.forEach(function (p) { var cb = el('input', { type: 'checkbox' }); checks.push(cb); cl.appendChild(el('label', { class: 'pt' }, [cb, el('span', { html: ' ' + p })])); });
        box.appendChild(cl);
      }
      var grade = el('p', {}, [
        el('button', { class: 'primary', text: 'Ik had het (bijna) volledig', onclick: function () { fin(true); } }), ' ',
        el('button', { text: 'Nog niet goed genoeg', onclick: function () { fin(false); } })
      ]);
      box.appendChild(grade);
      area.appendChild(box);
      function fin(ok) {
        grade.remove();
        var n = checks.filter(function (c) { return c.checked; }).length;
        done(ok, checks.length ? el('p', { class: 'src', text: n + ' van ' + checks.length + ' kernpunten aangevinkt.' }) : null);
      }
    } });
    area.appendChild(el('p', {}, [reveal]));
  };
  R.unknown = function (q, area, done) { area.appendChild(el('p', { text: 'Onbekend vraagtype: ' + q.type })); done(null); };

  if (window.QERRORS && window.QERRORS.length) {
    var b = document.getElementById('banner'); b.hidden = false; b.textContent = 'Fout in vraagbestand: ' + window.QERRORS.join('; ');
  }
  home();
})();
