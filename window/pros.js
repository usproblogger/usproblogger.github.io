/* US Window Company: For Pros tools. Kushkin Dev, 2026-12-29 */
(function () {
  var el = document.getElementById('uswc-pros'); if (!el) return;
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function f2(n) { return (Math.round(n * 8) / 8).toString(); }
  // IECC 2021 Table R402.1.2 prescriptive fenestration limits
  var IECC = { '1': [0.50, 0.25], '2': [0.40, 0.25], '3': [0.30, 0.25], '4': [0.30, 0.40], '5': [0.30, null], '6': [0.30, null], '7': [0.30, null], '8': [0.30, null] };
  function czFromHdd(hdd) { if (hdd >= 12600) return '8'; if (hdd >= 9000) return '7'; if (hdd >= 7200) return '6'; if (hdd >= 5400) return '5'; if (hdd >= 3600) return '4'; if (hdd >= 2000) return '3'; if (hdd >= 600) return '2'; return '1'; }
  var GLOSS = [
    ['Fenestration', 'Any opening in the building envelope: windows, doors, skylights.', 'Means "the windows and glass doors".'],
    ['Fenestration schedule', 'The architect\u2019s table listing every window by tag (W1, W2...), size, type, glazing and hardware.', 'Your order list. Match every tag before ordering.'],
    ['Mullion', 'A structural vertical or horizontal member joining two window units.', 'The bar between two windows set side by side. Not grids.'],
    ['Muntin', 'A small bar dividing glass into lites within one sash.', 'Grids.'],
    ['SDL (simulated divided lite)', 'Muntins bonded to both faces of the glass, often with a spacer bar between panes.', 'Grids glued inside and out. Order SDL with spacer if the drawing says so.'],
    ['TDL (true divided lite)', 'Each lite is a separate piece of glass held by real muntins.', 'Real separate panes. Costly, rarely in vinyl.'],
    ['GBG (grilles between glass)', 'Grilles sealed between the two panes.', 'Flat grids inside the glass. Easy to clean, not historic-looking.'],
    ['Lite', 'One pane or section of glass.', 'A 6-over-6 double-hung has 6 lites per sash.'],
    ['Transom', 'A window above a door or another window.', 'The top window.'],
    ['Sidelite', 'A narrow fixed window beside a door.', 'The skinny glass next to the front door. Usually needs tempered glass.'],
    ['Clerestory', 'A band of windows high on a wall, above eye level.', 'High strip windows for light.'],
    ['Oriel', 'A bay window that projects from an upper floor, supported by brackets.', 'A bay that hangs off the second floor.'],
    ['Rough opening (RO)', 'The framed opening the unit sits in.', 'Stud to stud, header to sill.'],
    ['Masonry opening (MO)', 'The opening in brick or stone, brick to brick.', 'Leave a sealant joint, do not jam the frame.'],
    ['Brickmould', 'Exterior casing profile around a window in masonry.', 'The trim that meets the brick.'],
    ['Nailing fin (flange)', 'A flange around new-construction windows nailed to sheathing.', 'Used in new work and full-frame replacement, not insert jobs.'],
    ['U-factor', 'Rate of heat flow through the whole window, BTU/hr\u00b7ft\u00b2\u00b7\u00b0F. Lower is better.', 'Check the NFRC label, not the glass-only number.'],
    ['SHGC', 'Solar heat gain coefficient, 0 to 1. Share of sun heat let in.', 'Low on west and south in hot climates; higher can help on south walls up north.'],
    ['VT (visible transmittance)', 'Share of visible light let through, 0 to 1.', 'Higher means brighter rooms.'],
    ['Air leakage (AL)', 'cfm per sq ft of air through the unit at test pressure. Lower is better.', 'Code max is usually 0.3 for windows.'],
    ['Psi-value', 'Linear heat loss where the window meets the wall, W/m\u00b7K.', 'Install detail matters: foam and tape the gap, keep the frame in the insulation line.'],
    ['Thermal break', 'An insulating strip separating inner and outer metal in a frame.', 'Required for aluminum to meet most energy codes.'],
    ['STC / OITC', 'Sound ratings. STC for voice-type noise, OITC for traffic and aircraft.', 'Laminated glass and unequal pane thickness raise both.'],
    ['PG (performance grade)', 'AAMA/WDMA/CSA 101/I.S.2/A440 rating for structural, water and air performance, e.g. LC-PG50.', 'PG50 means tested to 50 psf design pressure.'],
    ['DP (design pressure)', 'Wind load the unit is rated for, in psf.', 'Coastal and high-rise jobs need higher DP.'],
    ['Egress window', 'A sleeping-room window large enough to escape through (IRC R310).', 'Check clear opening, not frame size.'],
    ['Tempered / laminated', 'Tempered breaks into small cubes; laminated holds together on a plastic layer.', 'Required in hazardous locations (IRC R308.4).'],
    ['Weight-and-pulley sash', 'Historic double-hung balanced by cast iron weights in side pockets.', 'Can be restored; inserts leave the pockets uninsulated unless filled.'],
    ['Sightline', 'Visible frame and sash width around the glass.', 'Replacement inserts shrink glass; compare sightlines on historic jobs.'],
    ['Shop drawings / submittals', 'Manufacturer drawings and data sheets sent to the architect for approval before ordering.', 'Send product data, NFRC label, PG rating, sections and the schedule.']
  ];
  el.innerHTML =
    '<section class="blk"><h2>For pros: installers, dealers and estimators</h2><p class="sub">Tools that close the gap between the architect\u2019s drawings and the job site. Code values are model-code defaults (2021 IECC, 2021 IRC); your jurisdiction may amend them, so confirm with the local building department.</p><p class="toc small"><a href="#pr-code">Code checker</a><a href="#pr-ro">Rough opening calculator</a><a href="#pr-gl">Spec glossary</a><a href="#pr-sch">Window schedule PDF</a></p>' +

    '<h3 class="pl-h" id="pr-code">Code checker by ZIP and room</h3><div class="pl-top"><label>ZIP <input id="c-zip" inputmode="numeric" maxlength="5" placeholder="e.g. 60601"></label><label>Climate zone <select id="c-cz"><option value="">from ZIP</option>' + Object.keys(IECC).map(function (k) { return '<option value="' + k + '">Zone ' + k + '</option>'; }).join('') + '</select></label><label>Room <select id="c-room"><option value="bed">Bedroom or sleeping room</option><option value="bath">Bathroom (near tub or shower)</option><option value="stair">Stairway or landing</option><option value="door">Beside a door</option><option value="other">Other room</option></select></label></div>' +
    '<div class="pl-top" style="margin-top:10px"><label>Clear opening width (in) <input id="c-w" type="number" value="22"></label><label>Clear opening height (in) <input id="c-h" type="number" value="26"></label><label>Sill height above floor (in) <input id="c-sill" type="number" value="24"></label><label>Glass bottom above floor (in) <input id="c-gb" type="number" value="24"></label><label>Single pane area (sq ft) <input id="c-pa" type="number" value="8"></label><label>Ground floor <select id="c-gr"><option value="0">No</option><option value="1">Yes, at grade</option></select></label></div><div id="c-out"></div>' +

    '<h3 class="pl-h" id="pr-ro">Rough opening and sightline calculator</h3><div class="pl-top"><label>Opening type <select id="r-t"><option value="wood">Wood-framed rough opening</option><option value="mas">Masonry opening</option><option value="ins">Insert into existing frame</option></select></label><label>Opening width (in) <input id="r-w" type="number" step="0.125" value="36.5"></label><label>Opening height (in) <input id="r-h" type="number" step="0.125" value="60.5"></label><label>Gap per side (in) <input id="r-g" type="number" step="0.0625" value="0.25"></label><label>Frame face width (in) <input id="r-f" type="number" step="0.125" value="2.5"></label></div><div id="r-out"></div>' +

    '<h3 class="pl-h" id="pr-gl">Architect-to-field spec glossary</h3><input id="g-q" placeholder="Search a callout, e.g. SDL, mullion, SHGC" style="font:inherit;padding:8px 10px;border:1px solid #cdb98f;border-radius:3px;width:100%;max-width:420px;background:#fffdf7"><div class="pl-scroll"><table class="ct" style="max-width:none;margin-top:10px" id="g-t"></table></div>' +

    '<h3 class="pl-h" id="pr-sch">Window schedule and spec sheet (PDF)</h3><p class="small">Fill one row per window tag, then Print or save as PDF. Attach the manufacturer\u2019s NFRC labels and product data for a complete submittal.</p>' +
    '<div class="pl-top"><label>Project <input id="s-proj" placeholder="Smith residence"></label><label>Address <input id="s-addr" placeholder="123 Main St"></label><label>Prepared by <input id="s-by" placeholder="Your company"></label><label>Date <input id="s-date" type="date"></label></div>' +
    '<div class="pl-scroll"><table class="ct sch" style="max-width:none;margin-top:10px"><thead><tr><th>Tag</th><th>Qty</th><th>Room</th><th>Type</th><th>Frame</th><th>W in</th><th>H in</th><th>RO W</th><th>RO H</th><th>U</th><th>SHGC</th><th>Glazing</th><th>Grilles</th><th>Notes</th><th></th></tr></thead><tbody id="s-rows"></tbody></table></div>' +
    '<button class="btn light" type="button" id="s-add">+ Add row</button><button class="btn green" type="button" id="s-print">Print or save as PDF</button></section>';

  function v(id) { return document.getElementById(id); }
  // code checker
  var hdd = null;
  function code() {
    var cz = v('c-cz').value || (hdd != null ? czFromHdd(hdd) : ''), room = v('c-room').value, W = +v('c-w').value, H = +v('c-h').value, sill = +v('c-sill').value, gb = +v('c-gb').value, pa = +v('c-pa').value, grade = v('c-gr').value === '1';
    var h = [];
    if (cz) { var L = IECC[cz]; h.push(card('Energy (IECC 2021)', 'Zone ' + cz + (v('c-cz').value ? '' : ' (estimated from ZIP)'), 'Max U-factor ' + L[0].toFixed(2) + (L[1] != null ? ', max SHGC ' + L[1].toFixed(2) : ', SHGC no requirement') + '. Many states adopt their own edition; check yours.', true)); }
    if (room === 'bed') {
      var area = W * H / 144, need = grade ? 5.0 : 5.7, ok = area >= need && W >= 20 && H >= 24 && sill <= 44;
      h.push(card('Egress (IRC R310)', ok ? 'Passes' : 'Fails', 'Clear opening ' + area.toFixed(2) + ' sq ft (needs ' + need + '), width ' + W + ' in (needs 20), height ' + H + ' in (needs 24), sill ' + sill + ' in (max 44).', ok));
    }
    var t = [];
    if (room === 'bath' && gb < 60) t.push('glass is less than 60 in above the tub or shower floor');
    if (room === 'stair' && gb < 36) t.push('glass is less than 36 in above the stair or landing walking surface (if within 36 in horizontally)');
    if (room === 'door') t.push('glass is within 24 in of a door edge, if its bottom is under 60 in above the floor');
    if (pa > 9 && gb < 18) t.push('pane is over 9 sq ft with its bottom under 18 in, if its top is over 36 in and a walking surface is within 36 in');
    h.push(card('Safety glazing (IRC R308.4)', t.length ? 'Tempered or laminated likely required' : 'No trigger found', t.length ? 'Because ' + t.join('; ') + '.' : 'From these inputs. Also check glazing in doors, pools and spas.', !t.length));
    v('c-out').innerHTML = '<div class="facts" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr));margin-top:12px">' + h.join('') + '</div>';
  }
  function card(k, val, s, good) { return '<div class="card" style="border-left-color:' + (good ? '#3e6450' : '#a8432a') + '"><div class="k">' + k + '</div><div class="v" style="font-size:1.15rem">' + val + '</div><div class="small">' + s + '</div></div>'; }
  ['c-cz', 'c-room', 'c-w', 'c-h', 'c-sill', 'c-gb', 'c-pa', 'c-gr'].forEach(function (id) { v(id).oninput = v(id).onchange = code; });
  v('c-zip').oninput = function () {
    var z = this.value.replace(/\D/g, ''); if (z.length !== 5) return;
    fetch('https://api.zippopotam.us/us/' + z).then(function (r) { return r.json(); }).then(function (d) {
      var p = d.places[0], y = new Date().getFullYear() - 1;
      return fetch('https://archive-api.open-meteo.com/v1/archive?latitude=' + p.latitude + '&longitude=' + p.longitude + '&start_date=' + y + '-01-01&end_date=' + y + '-12-31&daily=temperature_2m_mean&temperature_unit=fahrenheit').then(function (r) { return r.json(); }).then(function (w) { var s = 0; w.daily.temperature_2m_mean.forEach(function (x) { if (x != null && x < 65) s += 65 - x; }); hdd = s; code(); });
    }).catch(function () {});
  };
  code();
  // rough opening
  function ro() {
    var t = v('r-t').value, W = +v('r-w').value, H = +v('r-h').value, g = +v('r-g').value, f = +v('r-f').value;
    var uw = W - 2 * g, uh = H - 2 * g, glass = Math.max(0, (uw - 2 * f) * (uh - 2 * f)), pct = glass / (uw * uh) * 100;
    var note = t === 'wood' ? 'Unit size = rough opening minus shim space each side. Typical RO is unit plus 1/2 in each way.' : t === 'mas' ? 'Leave a 1/4 to 3/8 in sealant joint at masonry; use backer rod and sealant, not foam alone, at the exterior.' : 'Measure the existing frame width at top, middle and bottom, and height at left, center and right; use the smallest of each before subtracting.';
    v('r-out').innerHTML = '<div class="facts" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr));margin-top:12px">' +
      card('Order unit size', f2(uw) + ' \u00d7 ' + f2(uh) + ' in', note, true) +
      card('Glass size (approx.)', f2(uw - 2 * f) + ' \u00d7 ' + f2(uh - 2 * f) + ' in', 'Daylight opening for a fixed unit with this frame face. Operable sashes lose more.', true) +
      card('Sightline', pct.toFixed(0) + '% glass', 'Share of the unit that is glass. Historic wood sash is often 75% or more; bulky vinyl inserts can drop to 60%.', pct >= 65) + '</div>';
  }
  ['r-t', 'r-w', 'r-h', 'r-g', 'r-f'].forEach(function (id) { v(id).oninput = v(id).onchange = ro; }); ro();
  // glossary
  function gl() { var q = v('g-q').value.toLowerCase(); v('g-t').innerHTML = '<tr><th>Callout</th><th>What it means</th><th>In the field</th></tr>' + GLOSS.filter(function (g) { return !q || (g.join(' ').toLowerCase().indexOf(q) >= 0); }).map(function (g) { return '<tr><td><b style="font-weight:normal;color:#2f4a3a">' + g[0] + '</b></td><td>' + g[1] + '</td><td>' + g[2] + '</td></tr>'; }).join(''); }
  v('g-q').oninput = gl; gl();
  // schedule
  var n = 0;
  function addRow() {
    n++; var tr = document.createElement('tr');
    tr.innerHTML = ['W' + n, '1', '', 'Double-hung', 'Vinyl', '36', '60', '36.5', '60.5', '0.27', '0.30', 'Dbl low-E argon', 'None', ''].map(function (x) { return '<td><input value="' + esc(x) + '"></td>'; }).join('') + '<td><button type="button" class="r-del">&times;</button></td>';
    tr.querySelector('.r-del').onclick = function () { tr.remove(); };
    v('s-rows').appendChild(tr);
  }
  addRow(); addRow();
  v('s-add').onclick = addRow;
  var dd = new Date(); v('s-date').value = dd.getFullYear() + '-' + ('0' + (dd.getMonth() + 1)).slice(-2) + '-' + ('0' + dd.getDate()).slice(-2);
  v('s-print').onclick = function () {
    var rows = [].map.call(v('s-rows').querySelectorAll('tr'), function (tr) { return '<tr>' + [].map.call(tr.querySelectorAll('input'), function (i) { return '<td>' + esc(i.value) + '</td>'; }).join('') + '</tr>'; }).join('');
    var w = window.open('', '_blank'); if (!w) return alert('Allow pop-ups to print the schedule.');
    w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Window Schedule - ' + esc(v('s-proj').value) + '</title><style>body{font-family:Georgia,serif;margin:28px;color:#222}h1{font-weight:normal;margin:0 0 4px}table{border-collapse:collapse;width:100%;font-size:11px;margin-top:14px}th,td{border:1px solid #999;padding:5px 6px;text-align:left}th{background:#2f4a3a;color:#fff;font-weight:normal}.m{font-size:12px;color:#444}@page{size:landscape;margin:12mm}</style></head><body>' +
      '<h1>Window Schedule</h1><div class="m">Project: ' + esc(v('s-proj').value) + ' &middot; ' + esc(v('s-addr').value) + '<br>Prepared by: ' + esc(v('s-by').value) + ' &middot; Date: ' + esc(v('s-date').value) + '</div>' +
      '<table><tr><th>Tag</th><th>Qty</th><th>Room</th><th>Type</th><th>Frame</th><th>Unit W</th><th>Unit H</th><th>RO W</th><th>RO H</th><th>U-factor</th><th>SHGC</th><th>Glazing</th><th>Grilles</th><th>Notes</th></tr>' + rows + '</table>' +
      '<p class="m">Sizes in inches. U-factor and SHGC are whole-unit NFRC values. Attach manufacturer product data, NFRC labels, performance grade and installation details for submittal. Made with uswindowcompany.com</p></body></html>');
    w.document.close(); setTimeout(function () { w.print(); }, 300);
  };
})();
