/* US Window Company energy engine + Energy Planner. Kushkin Dev, 2026-12-29 */
(function () {
  var D = window.USWC_DATA || {};
  var STYLE = D.STYLE, MAT = D.MAT, ZONES = D.ZONES, KEYS = D.KEYS || {};
  // Typical whole-window U-factor (BTU/hr·ft²·°F) for double-pane low-E argon units, by frame (NFRC-rated ranges; typical midpoints)
  var FRAME_U = { 'Vinyl': 0.28, 'Fiberglass': 0.26, 'Composite': 0.27, 'Wood': 0.29, 'Aluminum': 0.38 };
  var FRAME_LIFE = { 'Vinyl': 30, 'Fiberglass': 40, 'Composite': 40, 'Wood': 30, 'Aluminum': 25 };
  // Style adjustment to U (frame-to-glass share, sash design)
  var STYLE_DU = { 'Picture': -0.03, 'Casement': -0.01, 'Awning': -0.01, 'Double-hung': 0, 'Sliding': 0.01, 'Bay': 0.02 };
  // Typical rated air leakage (cfm/ft² at 75 Pa); natural leakage taken as rated/20
  var STYLE_AL = { 'Picture': 0.05, 'Casement': 0.1, 'Awning': 0.1, 'Double-hung': 0.2, 'Sliding': 0.25, 'Bay': 0.2 };
  var OLD = { '1.10': ['Single-pane, wood or metal', 1.10, 1.0], '0.75': ['Single-pane with storm window', 0.75, 0.6], '0.55': ['Old double-pane', 0.55, 0.5], '0.35': ['Newer double-pane (2000s)', 0.35, 0.3] };
  var HEAT = { gas: ['Gas furnace', 0.9], hp: ['Electric heat pump', 2.5], er: ['Electric baseboard or furnace', 1.0] };
  var US = { hdd: 4400, cdd: 1350, elec: 17.0, gas: 15.0, state: 'US', city: 'U.S. average' }; // fallback; refreshed from EIA
  var SHGC = { 'Northern': 'any (0.30 to 0.45 lets in winter sun)', 'North-Central': '0.40 or lower', 'South-Central': '0.23 or lower', 'Southern': '0.23 or lower' };

  function cslug(f, st) { return '/p/' + f.toLowerCase() + '-' + st.toLowerCase() + '-windows.html'; }
  function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function zoneOf(hdd) { for (var i = 0; i < ZONES.length; i++) if (hdd >= ZONES[i].minHdd) return ZONES[i]; return ZONES[3]; }
  function uOf(style, frame, zone) { var u = FRAME_U[frame] + (STYLE_DU[style] || 0); if (zone && zone.name === 'Northern' && frame !== 'Aluminum') u -= 0.06; return Math.max(0.15, +u.toFixed(2)); }
  // Annual energy for one window: returns {therms,kwh,cost,btuH,btuC}
  function energy(u, al, sqft, L, heat) {
    var cfm = al / 20 * sqft;
    var btuH = (u * sqft + 1.08 * cfm) * L.hdd * 24, btuC = (u * sqft + 1.08 * cfm) * L.cdd * 24;
    var h = HEAT[heat] || HEAT.gas, therms = 0, kwh = btuC / (3412 * 3), cost;
    if (heat === 'gas') therms = btuH / (h[1] * 100000); else kwh += btuH / (3412 * h[1]);
    cost = therms * (L.gas / 10.37) + kwh * L.elec / 100;
    return { therms: therms, kwh: kwh, cost: cost, btuH: btuH, btuC: btuC };
  }
  function newWin(style, frame, sqft, L, heat) {
    var z = zoneOf(L.hdd), u = uOf(style, frame, z), e = energy(u, STYLE_AL[style], sqft, L, heat);
    var lo = (STYLE[style][0] + MAT[frame][0]) / 2, hi = (STYLE[style][1] + MAT[frame][1]) / 2;
    e.u = u; e.lo = lo; e.hi = hi; e.mid = (lo + hi) / 2; e.life = FRAME_LIFE[frame]; e.star = u <= z.u; e.zone = z;
    e.yearly = e.cost + e.mid / e.life; return e;
  }
  function oldWin(oldKey, sqft, L, heat) { var o = OLD[oldKey] || OLD['0.55']; return energy(o[1], o[2], sqft, L, heat); }

  // Local data: ZIP lookup shared with home page via localStorage
  function getLocal() { try { var x = JSON.parse(localStorage.getItem('uswc_local') || 'null'); if (x && x.hdd != null && x.elec) return x; } catch (e) {} return null; }
  function j(u) { return Promise.race([fetch(u).then(function (r) { if (!r.ok) throw r.status; return r.json(); }), new Promise(function (_, rej) { setTimeout(function () { rej('timeout'); }, 9000); })]); }
  function usPrices() {
    if (!KEYS.eia) return Promise.resolve();
    var e = 'https://api.eia.gov/v2/', q = '&frequency=annual&data%5B0%5D=';
    return Promise.all([
      j(e + 'electricity/retail-sales/data/?api_key=' + KEYS.eia + q + 'price&facets%5Bsectorid%5D%5B%5D=RES&facets%5Bstateid%5D%5B%5D=US&sort%5B0%5D%5Bcolumn%5D=period&sort%5B0%5D%5Bdirection%5D=desc&length=1').then(function (r) { US.elec = +r.response.data[0].price; }).catch(function () {}),
      j(e + 'natural-gas/pri/sum/data/?api_key=' + KEYS.eia + q + 'value&facets%5Bprocess%5D%5B%5D=PRS&facets%5Bduoarea%5D%5B%5D=NUS&sort%5B0%5D%5Bcolumn%5D=period&sort%5B0%5D%5Bdirection%5D=desc&length=1').then(function (r) { US.gas = +r.response.data[0].value; }).catch(function () {})
    ]);
  }
  function lookup(zip) {
    return j('https://api.zippopotam.us/us/' + zip).then(function (d) {
      var p = d.places[0], L = { zip: zip, city: p['place name'], state: p['state abbreviation'], lat: +p.latitude, lon: +p.longitude };
      var y = new Date().getFullYear() - 1, e = 'https://api.eia.gov/v2/', q = '&frequency=annual&data%5B0%5D=';
      return Promise.all([
        j('https://archive-api.open-meteo.com/v1/archive?latitude=' + L.lat + '&longitude=' + L.lon + '&start_date=' + y + '-01-01&end_date=' + y + '-12-31&daily=temperature_2m_mean&temperature_unit=fahrenheit').then(function (w) { var hd = 0, cd = 0; w.daily.temperature_2m_mean.forEach(function (x) { if (x == null) return; if (x < 65) hd += 65 - x; else cd += x - 65; }); L.hdd = Math.round(hd); L.cdd = Math.round(cd); }).catch(function () { L.hdd = US.hdd; L.cdd = US.cdd; L.approx = 1; }),
        j(e + 'electricity/retail-sales/data/?api_key=' + KEYS.eia + q + 'price&facets%5Bsectorid%5D%5B%5D=RES&facets%5Bstateid%5D%5B%5D=' + L.state + '&sort%5B0%5D%5Bcolumn%5D=period&sort%5B0%5D%5Bdirection%5D=desc&length=1').then(function (r) { L.elec = +r.response.data[0].price; L.elecYear = r.response.data[0].period; }).catch(function () { L.elec = US.elec; }),
        j(e + 'natural-gas/pri/sum/data/?api_key=' + KEYS.eia + q + 'value&facets%5Bprocess%5D%5B%5D=PRS&facets%5Bduoarea%5D%5B%5D=S' + L.state + '&sort%5B0%5D%5Bcolumn%5D=period&sort%5B0%5D%5Bdirection%5D=desc&length=1').then(function (r) { L.gas = +r.response.data[0].value; L.gasYear = r.response.data[0].period; }).catch(function () { L.gas = US.gas; })
      ]).then(function () { try { localStorage.setItem('uswc_local', JSON.stringify(L)); } catch (x) {} return L; });
    });
  }

  function placeLine(L) { return L.zip ? esc(L.city) + ', ' + esc(L.state) + ' (ZIP ' + esc(L.zip) + ')' : 'the U.S. average climate'; }
  function proof(L, heat) {
    var h = HEAT[heat] || HEAT.gas;
    return '<details class="proof"><summary>How we calculate this (show the math)</summary><p class="small">' +
      'Heat flow through a window each year = (U-factor &times; area + 1.08 &times; air leakage) &times; degree days &times; 24 hours. ' +
      'Climate for ' + placeLine(L) + ': ' + L.hdd.toLocaleString() + ' heating and ' + L.cdd.toLocaleString() + ' cooling degree days (base 65&deg;F, Open-Meteo, last full year). ' +
      'Heating by ' + h[0].toLowerCase() + (heat === 'gas' ? ' at 90% efficiency, gas $' + (L.gas / 10.37).toFixed(2) + ' per therm' : ' at ' + h[1] + ' times efficiency') + '; cooling by central AC at an efficiency of 3; electricity ' + L.elec.toFixed(1) + '&cent; per kWh (U.S. Energy Information Administration, ' + esc(L.state) + ' residential). ' +
      'U-factors are typical NFRC-rated values for double-pane low-E argon windows by frame and style (Northern zone assumes a better glass package). Air leakage uses typical rated values, scaled to everyday conditions. ' +
      'Sun through the glass, shading and drafts around the frame are not included, so real results vary. ENERGY STAR Version 7 limits come from energystar.gov.</p></details>';
  }

  // Tables for style and material pages
  function table(kind, name, L, heat) {
    var sq = 15, rows, z = zoneOf(L.hdd);
    var list = kind === 'style' ? Object.keys(MAT).map(function (f) { return [f, name, f]; }) : Object.keys(STYLE).map(function (s) { return [s, s, name]; });
    var old = oldWin('0.55', sq, L, heat);
    rows = list.map(function (r) {
      var e = newWin(r[1], r[2], sq, L, heat);
      return '<tr><td><a href="' + cslug(r[2], r[1]) + '">' + r[0] + '</a></td><td>' + e.u.toFixed(2) + (e.star ? ' &#10003;' : '') + '</td><td>' + (e.therms ? Math.round(e.therms) + ' therms + ' : '') + Math.round(e.kwh) + ' kWh</td><td>' + money(e.cost) + '</td><td>' + money(old.cost - e.cost) + '</td><td>' + money(e.lo) + ' to ' + money(e.hi) + '</td></tr>';
    }).join('');
    return '<table class="ct" style="max-width:none"><tr><th>' + (kind === 'style' ? 'Frame' : 'Style') + '</th><th>U-factor</th><th>Energy through it a year</th><th>Energy cost a year</th><th>Saves vs old double-pane</th><th>Installed cost</th></tr>' + rows + '</table>' +
      '<p class="small">One 3 by 5 ft window (15 sq ft) in ' + placeLine(L) + ', ' + z.name + ' zone. &#10003; meets ENERGY STAR (U ' + z.u + ' or lower). Recommended SHGC here: ' + SHGC[z.name] + '. <a href="/p/energy-planner.html">Run your own windows and ZIP</a>.</p>' + proof(L, heat);
  }
  function fillTables() {
    var el = document.getElementById('uswc-en'); if (!el) return;
    var draw = function (L) { el.innerHTML = '<h2 style="margin-top:30px">Energy numbers</h2><p class="sub">How much heat each option lets through, what it costs you a year, and the savings over an old double-pane window.</p>' + table(el.getAttribute('data-kind'), el.getAttribute('data-name'), L, 'gas'); };
    var L = getLocal(); if (L) return draw(L);
    usPrices().then(function () { draw(US); });
  }

  // Best fit for a ZIP
  function best(L, heat, sqft) {
    var all = [];
    Object.keys(STYLE).forEach(function (s) { if (s === 'Bay') return; Object.keys(MAT).forEach(function (f) { var e = newWin(s, f, sqft, L, heat); e.style = s; e.frame = f; all.push(e); }); });
    var oper = all.filter(function (e) { return e.style !== 'Picture'; });
    var eff = oper.slice().sort(function (a, b) { return a.cost - b.cost; })[0];
    var val = oper.slice().sort(function (a, b) { return a.yearly - b.yearly; })[0];
    var low = oper.filter(function (e) { return e.star; }).sort(function (a, b) { return a.mid - b.mid; })[0] || oper.slice().sort(function (a, b) { return a.mid - b.mid; })[0];
    return [['Most efficient', eff], ['Best value over its life', val], ['Lowest price, ENERGY STAR', low]];
  }
  function bestHTML(L, heat, sqft) {
    return '<div class="facts" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr));margin-bottom:14px">' + best(L, heat, sqft || 15).map(function (b) { var e = b[1]; return '<a class="card bf" href="' + cslug(e.frame, e.style) + '"><div class="k">' + b[0] + '</div><div class="v" style="font-size:1.15rem;text-decoration:underline">' + e.frame + ' ' + e.style.toLowerCase() + '</div><div class="small">U ' + e.u.toFixed(2) + ', about ' + money(e.cost) + ' a year in energy per 15 sq ft window, ' + money(e.lo) + ' to ' + money(e.hi) + ' installed, lasts about ' + e.life + ' years.</div><div class="small" style="color:#3e6450;margin-top:6px">See the full ' + e.frame.toLowerCase() + ' ' + e.style.toLowerCase() + ' guide &rarr;</div></a>'; }).join('') + '</div>';
  }

  // Energy Planner page
  var rows = [];
  function planner(el) {
    el.innerHTML = '<section class="blk"><h2>Window Energy Planner</h2><p class="sub">Enter your ZIP, add each window by measurements or a photo, and see what it costs to heat and cool through it, what new windows save, and the best fit for your climate.</p>' +
      '<div class="pl-top"><label>ZIP <input id="p-zip" inputmode="numeric" maxlength="5" placeholder="e.g. 60601"></label>' +
      '<label>Heating <select id="p-heat">' + Object.keys(HEAT).map(function (k) { return '<option value="' + k + '">' + HEAT[k][0] + '</option>'; }).join('') + '</select></label>' +
      '<label>Your windows now <select id="p-old">' + Object.keys(OLD).map(function (k) { return '<option value="' + k + '"' + (k === '0.55' ? ' selected' : '') + '>' + OLD[k][0] + '</option>'; }).join('') + '</select></label></div>' +
      '<div id="p-place" class="small" style="margin:8px 0 18px"></div>' +
      '<h3 class="pl-h">Your windows</h3><p class="phook">&#128247; No tape measure handy? Tap <b>Measure from photo</b> on any window for an instant size estimate. <span class="small">Supports JPG or PNG photos.</span></p><div id="p-rows"></div><button class="btn light" id="p-add" type="button">+ Add a window</button>' +
      '<div id="p-out"></div></section>' +
      '<div id="p-modal" class="pm" hidden><div class="pm-in"><h3>Measure from a photo</h3><p class="small" id="p-step">Choose a straight-on photo of the window. Hold a sheet of letter paper, or use a standard door, in the same plane.</p><input type="file" id="p-file" accept="image/*" capture="environment"><div class="small" style="margin:4px 0 8px">Supports JPG or PNG photos.</div><div class="pm-ref">Reference in the photo <select id="p-ref"><option value="11">Letter paper, long side (11 in)</option><option value="8.5">Letter paper, short side (8.5 in)</option><option value="80">Standard door height (80 in)</option><option value="36">Standard door width (36 in)</option><option value="3.37">Credit card, long side (3.37 in)</option><option value="w">No reference: I know the width</option></select> <span id="p-kwb" hidden>width <input id="p-kw" type="number" min="6" max="240" placeholder="36" style="width:70px"> in</span></div><canvas id="p-cv"></canvas><div class="pm-st" id="p-st"></div><div class="pm-bt"><button class="btn light" id="p-undo" type="button">Undo tap</button><button class="btn green" id="p-use" type="button">Use size</button><button class="btn light" id="p-close" type="button">Cancel</button></div></div></div>';
    var L = getLocal();
    if (L) { document.getElementById('p-zip').value = L.zip; }
    addRow({ room: 'Living room', style: 'Double-hung', frame: 'Vinyl', w: 36, h: 60, n: 2 });
    addRow({ room: 'Kitchen', style: 'Casement', frame: 'Vinyl', w: 30, h: 48, n: 1 });
    document.getElementById('p-add').onclick = function () { addRow({ room: 'Window ' + (rows.filter(Boolean).length + 1), style: 'Double-hung', frame: 'Vinyl', w: 36, h: 60, n: 1 }); };
    ['p-heat', 'p-old'].forEach(function (id) { document.getElementById(id).onchange = run; });
    document.getElementById('p-zip').oninput = function () { var z = this.value.replace(/\D/g, ''); if (z.length === 5) { document.getElementById('p-place').textContent = 'Looking up ' + z + '...'; lookup(z).then(function (x) { cur = x; run(); }).catch(function () { document.getElementById('p-place').textContent = 'ZIP not found. Try another.'; }); } };
    photoSetup();
    if (L) { cur = L; run(); } else usPrices().then(function () { cur = US; run(); });
  }
  var cur = null;
  function opt(o, sel) { return Object.keys(o).map(function (k) { return '<option' + (k === sel ? ' selected' : '') + '>' + k + '</option>'; }).join(''); }
  function addRow(r) {
    rows.push(r); var i = rows.length - 1, box = document.createElement('div'); box.className = 'pl-row'; box.setAttribute('data-i', i);
    box.innerHTML = '<input class="r-room" placeholder="Room" value="' + esc(r.room) + '"><select class="r-style">' + opt(STYLE, r.style) + '</select><select class="r-frame">' + opt(MAT, r.frame) + '</select>' +
      '<label>W <input class="r-w" type="number" min="10" max="200" value="' + r.w + '"> in</label><label>H <input class="r-h" type="number" min="10" max="200" value="' + r.h + '"> in</label><label>Qty <input class="r-n" type="number" min="1" max="40" value="' + r.n + '"></label>' +
      '<button type="button" class="r-photo btn light">Measure from photo</button><button type="button" class="r-del" title="Remove">&times;</button>';
    document.getElementById('p-rows').appendChild(box);
    box.oninput = box.onchange = function () { read(box); run(); };
    box.querySelector('.r-del').onclick = function () { rows[i] = null; box.remove(); run(); };
    box.querySelector('.r-photo').onclick = function () { openPhoto(box); };
    run();
  }
  function read(box) { var i = +box.getAttribute('data-i'); rows[i] = { room: box.querySelector('.r-room').value, style: box.querySelector('.r-style').value, frame: box.querySelector('.r-frame').value, w: +box.querySelector('.r-w').value || 0, h: +box.querySelector('.r-h').value || 0, n: Math.max(1, +box.querySelector('.r-n').value || 1) }; }
  function run() {
    var out = document.getElementById('p-out'); if (!out || !cur) return;
    var L = cur, heat = document.getElementById('p-heat').value, oldK = document.getElementById('p-old').value, z = zoneOf(L.hdd);
    document.getElementById('p-place').innerHTML = 'Using ' + placeLine(L) + ': ' + z.name + ' climate zone, ' + L.hdd.toLocaleString() + ' heating and ' + L.cdd.toLocaleString() + ' cooling degree days. ENERGY STAR here: U ' + z.u + ' or lower, SHGC ' + SHGC[z.name] + '.';
    var tot = { now: 0, nw: 0, lo: 0, hi: 0, sq: 0, n: 0 }, body = rows.filter(Boolean).map(function (r) {
      var sq = r.w * r.h / 144, o = oldWin(oldK, sq, L, heat), e = newWin(r.style, r.frame, sq, L, heat), sav = (o.cost - e.cost) * r.n, pay = sav > 0 ? e.mid * r.n / sav : 0;
      tot.now += o.cost * r.n; tot.nw += e.cost * r.n; tot.lo += e.lo * r.n; tot.hi += e.hi * r.n; tot.sq += sq * r.n; tot.n += r.n;
      return '<tr><td>' + esc(r.room || 'Window') + '<div class="small">' + r.n + ' &times; ' + r.w + '&times;' + r.h + ' in, ' + sq.toFixed(1) + ' sq ft</div></td><td><a href="' + cslug(r.frame, r.style) + '">' + r.frame + ' ' + r.style.toLowerCase() + '</a></td><td>' + e.u.toFixed(2) + (e.star ? ' &#10003;' : '') + '</td><td>' + (e.therms ? Math.round(e.therms * r.n) + ' therms + ' : '') + Math.round(e.kwh * r.n) + ' kWh</td><td>' + money(o.cost * r.n) + ' &rarr; ' + money(e.cost * r.n) + '</td><td>' + money(sav) + '</td><td>' + money(e.lo * r.n) + ' to ' + money(e.hi * r.n) + '</td><td>' + (pay ? (pay > 60 ? '60+ yrs' : Math.round(pay) + ' yrs') : '-') + '</td></tr>';
    }).join('');
    var avg = tot.n ? tot.sq / tot.n : 15;
    out.innerHTML = '<h3 class="pl-h">Results</h3><div class="pl-scroll"><table class="ct" style="max-width:none"><tr><th>Window</th><th>New window</th><th>U-factor</th><th>Energy through new a year</th><th>Energy cost a year, now &rarr; new</th><th>Saves a year</th><th>Installed cost</th><th>Payback from energy</th></tr>' + body +
      '<tr style="font-weight:bold"><td>Total</td><td>' + tot.n + ' windows</td><td></td><td></td><td>' + money(tot.now) + ' &rarr; ' + money(tot.nw) + '</td><td>' + money(tot.now - tot.nw) + '</td><td>' + money(tot.lo) + ' to ' + money(tot.hi) + '</td><td>' + (tot.now - tot.nw > 0 ? (((tot.lo + tot.hi) / 2) / (tot.now - tot.nw) > 60 ? '60+ yrs' : Math.round(((tot.lo + tot.hi) / 2) / (tot.now - tot.nw)) + ' yrs') : '-') + '</td></tr></table></div>' +
      '<p class="small">&#10003; meets ENERGY STAR for your zone. Payback counts energy only; comfort, less noise, resale value and fewer drafts are extra.</p>' +
      '<h3 class="pl-h">Best fit for ' + placeLine(L) + '</h3>' + bestHTML(L, heat, avg) +
      explore(L, heat, oldK, avg) +
      '<p><a class="btn green" href="/#quote">Get free quotes for these windows</a></p>' + proof(L, heat);
  }


  var exSort = 'value', exMax = 3000;
  function explore(L, heat, oldK, sq) {
    var o = oldWin(oldK, sq, L, heat), all = [];
    Object.keys(STYLE).forEach(function (s) { Object.keys(MAT).forEach(function (f) { var e = newWin(s, f, sq, L, heat); e.style = s; e.frame = f; e.sav = o.cost - e.cost; if (e.lo <= exMax) all.push(e); }); });
    var key = { energy: function (e) { return e.cost; }, price: function (e) { return e.mid; }, value: function (e) { return e.yearly; } }[exSort];
    all.sort(function (a, b) { return key(a) - key(b); });
    var btn = function (k, t) { return '<button type="button" class="spill' + (exSort === k ? ' on' : '') + '" data-sort="' + k + '">' + t + '</button>'; };
    var minC = Math.min.apply(null, all.map(function (e) { return e.cost; })), minY = Math.min.apply(null, all.map(function (e) { return e.yearly; })), minP = Math.min.apply(null, all.map(function (e) { return e.mid; }));
    var tagOf = function (e) { return e.cost === minC ? 'Most Efficient' : e.yearly === minY ? 'Best Value' : e.mid === minP ? 'Lowest Cost' : ''; };
    var t3 = function (e) { var d = { style: e.style, frame: e.frame, lo: e.lo, hi: e.hi, sav: e.sav, tag: tagOf(e) }; return '<button type="button" class="t3s" data-s="' + e.style + '" data-f="' + e.frame + '" data-t3=\'' + JSON.stringify(d).replace(/'/g, '&#39;') + '\'>+ Top 3</button>'; };
    return '<h3 class="pl-h">Play with every option</h3><p class="small">All 30 style and frame pairs for a ' + sq.toFixed(1) + ' sq ft window in your climate. Sort them and set the most you want to pay per window.</p>' +
      '<div class="ex-ctl"><span class="small" style="margin-right:6px">Sort by:</span>' + btn('energy', 'Most Efficient') + btn('value', 'Best Value') + btn('price', 'Lowest Cost') +
      '<label class="small">Max per window: <b id="ex-v">' + money(exMax) + '</b> <input type="range" id="ex-max" min="300" max="3000" step="50" value="' + exMax + '"></label></div>' +
      '<div class="pl-scroll"><table class="ct" style="max-width:none"><tr><th>Option</th><th>U-factor</th><th>Energy cost a year</th><th>Saves a year</th><th>Installed, each</th><th>Lasts</th><th>Cost per year of life</th><th>Compare</th></tr>' +
      (all.length ? all.map(function (e, i) { return '<tr' + (i === 0 ? ' style="background:#eef3e8"' : '') + '><td><a href="' + cslug(e.frame, e.style) + '">' + e.frame + ' ' + e.style.toLowerCase() + '</a></td><td>' + e.u.toFixed(2) + (e.star ? ' &#10003;' : '') + '</td><td>' + money(e.cost) + '</td><td>' + money(e.sav) + '</td><td>' + money(e.lo) + ' to ' + money(e.hi) + '</td><td>' + e.life + ' yrs</td><td>' + money(e.yearly) + '</td><td>' + t3(e) + '</td></tr>'; }).join('') : '<tr><td colspan="8">Nothing starts under that price. Slide the max up.</td></tr>') +
      '</table></div><p class="small">Tap + Top 3 to pin up to three options and compare them at the bottom of the screen. Cost per year of life = energy a year plus the mid installed price spread over the frame&#39;s typical life.</p>';
  }
  document.addEventListener('click', function (ev) { var b = ev.target.closest && ev.target.closest('[data-sort]'); if (b) { exSort = b.getAttribute('data-sort'); run(); } });
  document.addEventListener('input', function (ev) { if (ev.target.id === 'ex-max') { var v = document.getElementById('ex-v'); if (v) v.textContent = money(+ev.target.value); } });
  document.addEventListener('change', function (ev) { if (ev.target.id === 'ex-max') { exMax = +ev.target.value; run(); } });

  // Photo measuring: tap 4 corners of the window frame, then the 2 ends of the reference
  var pv = { img: null, pts: [], box: null };
  function photoSetup() {
    var cv = document.getElementById('p-cv'), m = document.getElementById('p-modal');
    document.getElementById('p-file').onchange = function () {
      var f = this.files[0]; if (!f) return; var im = new Image(); im.onload = function () { pv.img = im; pv.pts = []; draw(); step(); }; im.src = URL.createObjectURL(f);
    };
    cv.onclick = function (ev) { if (!pv.img || pv.pts.length >= need()) return; var r = cv.getBoundingClientRect(); pv.pts.push([(ev.clientX - r.left) * cv.width / r.width, (ev.clientY - r.top) * cv.height / r.height]); draw(); step(); };
    document.getElementById('p-undo').onclick = function () { pv.pts.pop(); draw(); step(); };
    document.getElementById('p-close').onclick = function () { m.hidden = true; };
    document.getElementById('p-use').onclick = function () { var s = size(); if (!s || !pv.box) { var st = document.getElementById('p-st'); st.classList.remove('flash'); void st.offsetWidth; st.classList.add('flash'); return; } pv.box.querySelector('.r-w').value = s[0]; pv.box.querySelector('.r-h').value = s[1]; read(pv.box); run(); m.hidden = true; };
    document.getElementById('p-ref').onchange = function () { document.getElementById('p-kwb').hidden = this.value !== 'w'; if (pv.pts.length > need()) pv.pts.length = need(); draw(); step(); };
    document.getElementById('p-kw').oninput = step;
  }
  function openPhoto(box) { pv.box = box; pv.pts = []; pv.img = null; var cv = document.getElementById('p-cv'); cv.width = 10; cv.height = 10; document.getElementById('p-file').value = ''; document.getElementById('p-modal').hidden = false; step(); }
  function draw() {
    var cv = document.getElementById('p-cv'), c = cv.getContext('2d'), im = pv.img; if (!im) return;
    var sc = Math.min(1, 900 / Math.max(im.width, im.height)); cv.width = im.width * sc; cv.height = im.height * sc; c.drawImage(im, 0, 0, cv.width, cv.height);
    c.lineWidth = 3; pv.pts.forEach(function (p, i) { c.fillStyle = i < 4 ? '#2f4a3a' : '#b8913a'; c.beginPath(); c.arc(p[0], p[1], 7, 0, 7); c.fill(); });
    if (pv.pts.length >= 4) { c.strokeStyle = '#2f4a3a'; c.beginPath(); pv.pts.slice(0, 4).forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); c.stroke(); }
    if (pv.pts.length === 6) { c.strokeStyle = '#b8913a'; c.beginPath(); c.moveTo(pv.pts[4][0], pv.pts[4][1]); c.lineTo(pv.pts[5][0], pv.pts[5][1]); c.stroke(); }
  }
  function d(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
  function known() { return document.getElementById('p-ref').value === 'w'; }
  function need() { return known() ? 4 : 6; }
  function size() {
    var p = pv.pts; if (p.length < need()) return null; var ppi;
    if (known()) { var kw = +document.getElementById('p-kw').value; if (!kw) return null; ppi = (d(p[0], p[1]) + d(p[3], p[2])) / 2 / kw; } else ppi = d(p[4], p[5]) / +document.getElementById('p-ref').value;
    if (!ppi) return null;
    var w = (d(p[0], p[1]) + d(p[3], p[2])) / 2 / ppi, h = (d(p[0], p[3]) + d(p[1], p[2])) / 2 / ppi; return [Math.round(w), Math.round(h)];
  }
  function step() {
    var t = document.getElementById('p-step'), st = document.getElementById('p-st'), n = pv.pts.length, msg, ok = false, msgs = ['Tap the TOP-LEFT corner of the window frame.', 'Tap the TOP-RIGHT corner.', 'Tap the BOTTOM-RIGHT corner.', 'Tap the BOTTOM-LEFT corner.', 'Corners done. Now tap one END of your reference (paper, door or card). No reference in the photo? Pick \u201cNo reference: I know the width\u201d above.', 'Tap the OTHER END of the reference.'];
    if (!pv.img) msg = 'Choose a straight-on photo of the window. Hold a sheet of letter paper flat against the glass, or include a standard door in the same wall.';
    else if (n < need()) msg = (known() && n === 4) ? '' : msgs[n];
    if (pv.img && n >= need()) { if (known() && !(+document.getElementById('p-kw').value)) msg = 'Type the window width in inches next to \u201cwidth\u201d above, then press Use size.'; else { var s = size(); if (s) { msg = 'About ' + s[0] + ' in wide by ' + s[1] + ' in tall. Press Use size to fill it in. Approximate: confirm with a tape measure before ordering.'; ok = true; } } }
    t.textContent = msg; st.textContent = msg; st.classList.toggle('ok', ok);
    document.getElementById('p-use').classList.toggle('dis', !ok);
  }


  function comboPage(el) {
    var st = el.getAttribute('data-style'), fr = el.getAttribute('data-frame');
    var draw = function (L) {
      var heat = 'gas', z = zoneOf(L.hdd), e = newWin(st, fr, 15, L, heat), oS = oldWin('1.10', 15, L, heat), oD = oldWin('0.55', 15, L, heat);
      var all = []; Object.keys(STYLE).forEach(function (s) { Object.keys(MAT).forEach(function (f) { var x = newWin(s, f, 15, L, heat); x.s = s; x.f = f; all.push(x); }); });
      var rankE = all.slice().sort(function (a, b) { return a.cost - b.cost; }).map(function (x) { return x.s + x.f; }).indexOf(st + fr) + 1;
      var rankV = all.slice().sort(function (a, b) { return a.yearly - b.yearly; }).map(function (x) { return x.s + x.f; }).indexOf(st + fr) + 1;
      var sameS = Object.keys(MAT).map(function (f) { var x = newWin(st, f, 15, L, heat); return '<tr' + (f === fr ? ' style="background:#eef3e8;font-weight:bold"' : '') + '><td>' + (f === fr ? f : '<a href="' + cslug(f, st) + '">' + f + '</a>') + '</td><td>' + x.u.toFixed(2) + (x.star ? ' &#10003;' : '') + '</td><td>' + money(x.cost) + '</td><td>' + money(x.lo) + ' to ' + money(x.hi) + '</td><td>' + x.life + ' yrs</td></tr>'; }).join('');
      var sameF = Object.keys(STYLE).map(function (s) { var x = newWin(s, fr, 15, L, heat); return '<tr' + (s === st ? ' style="background:#eef3e8;font-weight:bold"' : '') + '><td>' + (s === st ? s : '<a href="' + cslug(fr, s) + '">' + s + '</a>') + '</td><td>' + x.u.toFixed(2) + (x.star ? ' &#10003;' : '') + '</td><td>' + money(x.cost) + '</td><td>' + money(x.lo) + ' to ' + money(x.hi) + '</td></tr>'; }).join('');
      var card = function (k, v, s) { return '<div class="card"><div class="k">' + k + '</div><div class="v" style="font-size:1.2rem">' + v + '</div><div class="small">' + s + '</div></div>'; };
      el.innerHTML = '<h2>Energy and cost in ' + placeLine(L) + '</h2><p class="sub">For one 3 by 5 ft window. <a href="/p/energy-planner.html">Change ZIP or add your own sizes</a>.</p>' +
        '<div class="facts" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">' +
        card('U-factor', e.u.toFixed(2) + (e.star ? ' &#10003;' : ''), e.star ? 'Meets ENERGY STAR for the ' + z.name + ' zone (U ' + z.u + ' or lower).' : 'Above the ENERGY STAR limit of ' + z.u + ' for the ' + z.name + ' zone; ask for better glass.') +
        card('Energy cost a year', money(e.cost), (e.therms ? Math.round(e.therms) + ' therms gas + ' : '') + Math.round(e.kwh) + ' kWh through this window.') +
        card('Saves a year', money(oS.cost - e.cost) + ' / ' + money(oD.cost - e.cost), 'Versus single-pane / versus old double-pane.') +
        card('Installed cost', money(e.lo) + ' to ' + money(e.hi), 'Per window, 2026 national range. Lasts about ' + e.life + ' years.') +
        card('How it ranks here', '#' + rankE + ' energy, #' + rankV + ' value', 'Out of 30 style and frame pairs for this climate.') + '</div>' +
        '<h3 class="pl-h">Same style, other frames</h3><div class="pl-scroll"><table class="ct" style="max-width:none"><tr><th>Frame</th><th>U-factor</th><th>Energy a year</th><th>Installed</th><th>Lasts</th></tr>' + sameS + '</table></div>' +
        '<h3 class="pl-h">Same frame, other styles</h3><div class="pl-scroll"><table class="ct" style="max-width:none"><tr><th>Style</th><th>U-factor</th><th>Energy a year</th><th>Installed</th></tr>' + sameF + '</table></div>' + proof(L, heat);
    };
    var L = getLocal(); if (L) return draw(L);
    usPrices().then(function () { draw(US); });
  }
  var ce = document.getElementById('uswc-combo'); if (ce) comboPage(ce);
  function tagFor(style, frame, L) {
    var b = best(L, 'gas', 15), names = ['Most Efficient', 'Best Value', 'Lowest Cost'];
    for (var i = 0; i < 3; i++) if (b[i][1].style === style && b[i][1].frame === frame) return names[i];
    return '';
  }
  window.USWCE = { tagFor: tagFor, bestHTML: bestHTML, table: table, newWin: newWin, oldWin: oldWin, zoneOf: zoneOf, proof: proof };
  var pe = document.getElementById('uswc-planner'); if (pe) planner(pe);
  fillTables();
  if (window.USWC_ON_ENERGY) window.USWC_ON_ENERGY();
})();
