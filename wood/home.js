/* Woodwork Specialists (woodworkspecialists.com) - "Builder's Bench" design C. Kushkin Dev, 2026-12-30.
   One engine + one settings object (CFG). To reuse for another business, override window.WOOD_CFG before this script loads. */
(function () {
  var root = document.getElementById('wws');
  if (!root) { root = document.createElement('div'); root.id = 'wws'; (document.currentScript && document.currentScript.parentNode || document.body).appendChild(root); }
  var BASE = (document.currentScript && document.currentScript.src || '').replace(/home\.js.*$/, '');

  // ---------- SETTINGS (swap this block for another shop or a union local) ----------
  var CFG = Object.assign({
    name: 'Woodwork Specialists',
    tagline: 'Measure twice. Pay once.',
    sub: 'Custom cabinets, built-ins and furniture, with honest numbers up front. Price your project with the same tools a cabinet shop uses, then get a free quote.',
    area: 'Chicago and suburbs',
    phone: '', email: '',           // shown in contact box when filled
    formAction: '',                 // Google Form formResponse URL; empty = demo mode
    formFields: {},                 // {name:entry id,...}
    colors: { navy: '#14305a', navy2: '#1d4478', orange: '#ee7a22', kraft: '#d8b98a', paper: '#f6ecd9', ink: '#1d2430' },
    services: [
      ['Custom kitchen cabinets', 'Shaker, flat panel or inset, built to your room in solid wood and cabinet-grade plywood.', 'cab'],
      ['Built-ins and bookcases', 'Window seats, library walls, mudroom lockers and media walls scribed to old walls.', 'shelf'],
      ['Tables and furniture', 'Dining tables, desks and benches in walnut, oak, cherry or maple.', 'table'],
      ['Trim and millwork', 'Crown, wainscot, casing and stair parts matched to your home.', 'trim'],
      ['Closets and pantries', 'Reach-in and walk-in closets and pantry shelving that use every inch.', 'closet'],
      ['Repair and refinishing', 'Fix loose joints, replace doors and drawer fronts, refinish tired wood.', 'fix']
    ],
    gallery: [['g-kitchen.jpg', 'White oak shaker kitchen'], ['g-builtin.jpg', 'Painted built-in with window seat'], ['g-table.jpg', 'Live-edge walnut dining table']],
    footerNote: 'Example photos are illustrations of the kind of work we do.'
  }, window.WOOD_CFG || {});
  var C = CFG.colors;

  // ---------- DATA ----------
  // 4/4 dealer price per board foot, 2026 (CalcCorp hardwood price guide, Jul 2026; BoardFoot Index Dec 2026 report). Janka hardness in lbf (Wood Database).
  var WOOD = {
    'White pine': { p: [2.5, 4], j: 380, use: 'Rustic furniture, shelving, painted projects' },
    'Poplar': { p: [3.5, 6.5], j: 540, use: 'Painted cabinets, drawer boxes, trim' },
    'Red oak': { p: [4.5, 8], j: 1290, use: 'Cabinets, furniture, floors; open grain' },
    'Hickory': { p: [4.5, 8.5], j: 1820, use: 'Rustic cabinets, hard-wearing tops' },
    'Ash': { p: [6, 8.5], j: 1320, use: 'Furniture, bent parts, light modern looks' },
    'Cherry': { p: [6, 9], j: 950, use: 'Fine furniture; darkens to rich red-brown' },
    'Hard maple': { p: [7, 10], j: 1450, use: 'Cabinets, cutting boards, counters' },
    'White oak': { p: [7, 11], j: 1360, use: 'Kitchens, built-ins, outdoor-ready' },
    'Black walnut': { p: [10, 18], j: 1010, use: 'Tables, statement furniture, accents' }
  };
  // Installed price per linear foot, 2026 (HomeGuide custom cabinets and built-in bookshelves guides; LocalGoingRate closets; ushomecosts carpenter labor $40-$100/hr)
  var PROJ = {
    'Custom kitchen cabinets': { u: 'linear ft of cabinets', lo: 500, hi: 1200, def: 20 },
    'Built-in bookcase': { u: 'linear ft of wall', lo: 300, hi: 850, def: 8 },
    'Closet build-out': { u: 'linear ft of closet', lo: 175, hi: 600, def: 6 },
    'Custom furniture piece': { u: 'board feet of wood', lo: 0, hi: 0, def: 30, furn: true }
  };
  var PPI_FALLBACK = null; // filled from ppi.json if the live BLS call fails

  // ---------- HELPERS ----------
  function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
  function money2(n) { return '$' + n.toFixed(2); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function opts(o, sel) { return Object.keys(o).map(function (k) { return '<option' + (k === sel ? ' selected' : '') + '>' + k + '</option>'; }).join(''); }
  var ICON = {
    cab: '<rect x="4" y="6" width="32" height="28" rx="2"/><line x1="20" y1="6" x2="20" y2="34"/><line x1="16" y1="18" x2="16" y2="22"/><line x1="24" y1="18" x2="24" y2="22"/>',
    shelf: '<rect x="6" y="4" width="28" height="32" rx="1"/><line x1="6" y1="14" x2="34" y2="14"/><line x1="6" y1="24" x2="34" y2="24"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="15" y1="9" x2="15" y2="14"/>',
    table: '<rect x="3" y="12" width="34" height="5" rx="1"/><line x1="8" y1="17" x2="8" y2="34"/><line x1="32" y1="17" x2="32" y2="34"/><line x1="8" y1="27" x2="32" y2="27"/>',
    trim: '<path d="M4 8h32v5c-6 0-6 5-12 5H4z"/><line x1="4" y1="24" x2="36" y2="24"/><line x1="4" y1="30" x2="36" y2="30"/>',
    closet: '<rect x="5" y="4" width="30" height="32" rx="1"/><line x1="5" y1="12" x2="35" y2="12"/><path d="M14 12v4M14 16c-3 0-4 4-4 4h8s-1-4-4-4"/><path d="M26 12v4M26 16c-3 0-4 4-4 4h8s-1-4-4-4"/>',
    fix: '<path d="M8 32l14-14"/><path d="M22 18a6 6 0 1 0 8-8l-4 4-3-1-1-3 4-4a6 6 0 0 0-8 8"/>',
    tape: '<rect x="4" y="10" width="20" height="20" rx="4"/><circle cx="14" cy="20" r="4"/><path d="M24 24h12v4H24"/>',
    chart: '<polyline points="4,32 12,22 20,26 28,12 36,8"/><line x1="4" y1="36" x2="36" y2="36"/>',
    calc: '<rect x="8" y="4" width="24" height="32" rx="2"/><rect x="12" y="8" width="16" height="7"/><circle cx="14" cy="21" r="1.2"/><circle cx="20" cy="21" r="1.2"/><circle cx="26" cy="21" r="1.2"/><circle cx="14" cy="28" r="1.2"/><circle cx="20" cy="28" r="1.2"/><circle cx="26" cy="28" r="1.2"/>',
    pro: '<path d="M6 34V14l14-8 14 8v20"/><rect x="15" y="22" width="10" height="12"/>'
  };
  function ic(k, sz) { return '<svg viewBox="0 0 40 40" width="' + (sz || 36) + '" height="' + (sz || 36) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[k] + '</svg>'; }

  // ---------- CSS ----------
  var css = [
    '#wws{--navy:' + C.navy + ';--navy2:' + C.navy2 + ';--or:' + C.orange + ';--kraft:' + C.kraft + ';--paper:' + C.paper + ';--ink:' + C.ink + ';font-family:"Roboto Slab",Rockwell,Georgia,serif;color:var(--ink);background:var(--paper);line-height:1.5;margin:0 auto;max-width:1180px}',
    '#wws *{box-sizing:border-box}#wws a{color:var(--navy2)}',
    '#wws .sans{font-family:-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}',
    '#wws .top{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:14px 26px;background:var(--navy);border-bottom:4px solid var(--or);flex-wrap:wrap}',
    '#wws .brand{color:#fff;text-decoration:none;line-height:1;text-transform:uppercase;font-weight:800;letter-spacing:1px;font-size:1.45rem}#wws .brand small{display:block;font-size:.95rem;letter-spacing:4px;font-weight:600;margin-top:4px}',
    '#wws nav{display:flex;flex-wrap:wrap;gap:4px 20px;align-items:center}#wws nav a{color:var(--or);text-decoration:none;font-weight:700}#wws nav a:hover{color:#fff}#wws nav a.q{background:var(--or);color:#fff;padding:7px 14px;border-radius:5px}#wws nav a.q:hover{filter:brightness(1.08)}',
    '#wws .hero{position:relative;background:#c9a46e center/cover no-repeat;min-height:400px;display:flex;align-items:center;justify-content:center;text-align:center}',
    '#wws .hero:before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(246,236,217,.88) 0,rgba(246,236,217,.62) 45%,rgba(246,236,217,0) 78%)}',
    '#wws .hero .in{position:relative;padding:46px 20px 70px;max-width:760px}',
    '#wws .hero h1{font-size:3.1rem;line-height:1.08;margin:0 0 12px;color:var(--navy);font-weight:800}',
    '#wws .hero p{font-size:1.15rem;margin:0 auto 20px;max-width:620px;color:#1d2430}',
    '#wws .btn{display:inline-block;background:var(--or);color:#fff !important;text-decoration:none;font-weight:700;padding:11px 22px;border-radius:6px;border:0;cursor:pointer;font:inherit;font-weight:700;box-shadow:0 2px 0 rgba(0,0,0,.18)}#wws .btn:hover{filter:brightness(1.07)}#wws .btn.ghost{background:transparent;color:var(--navy) !important;border:2px solid var(--navy);box-shadow:none;margin-left:10px}',
    '#wws .tools{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;padding:0 22px;margin-top:-56px;position:relative;z-index:2;align-items:stretch}#wws .tc.stack label.blk{display:block}#wws .tc label.blk select{width:100%;margin-top:3px}',
    '#wws .tc{background:var(--navy);color:#fff;border-radius:14px;padding:18px 16px;box-shadow:0 8px 18px rgba(20,48,90,.28)}#wws .tc h3{margin:0 0 6px;font-size:1.18rem;text-align:center}#wws .tc .d{font-size:.88rem;text-align:center;color:#d9e3f2;margin:0 0 10px}',
    '#wws .tc label{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:.9rem;margin:6px 0}#wws .tc input,#wws .tc select{width:56%;padding:6px 8px;border-radius:5px;border:0;font:inherit;font-size:.9rem;color:#1d2430}',
    '#wws .tc .btn{width:100%;margin-top:8px;text-align:center}#wws .tc .res{margin-top:10px;font-size:.92rem;text-align:center;min-height:2.6em}#wws .tc .res b{color:#ffd2a8}',
    '#wws .tc svg.ch{width:100%;height:150px;display:block}#wws .tc .pros{display:grid;grid-template-columns:1fr 1fr;gap:10px;text-align:center;margin-top:6px}#wws .tc .pros a{color:#fff;text-decoration:none;font-size:.9rem;display:block;padding:8px 4px;border-radius:8px}#wws .tc .pros a:hover{background:var(--navy2)}#wws .tc .pros svg{color:var(--or);display:block;margin:0 auto 4px}',
    '#wws section{padding:46px 28px 6px}#wws h2{font-size:2rem;color:var(--navy);margin:0 0 6px}#wws .lead{margin:0 0 20px;max-width:760px}',
    '#wws .svc{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}#wws .sv{background:#fffaf1;border:1px solid #e3cfa9;border-left:5px solid var(--or);border-radius:8px;padding:16px}#wws .sv svg{color:var(--navy)}#wws .sv b{display:block;font-size:1.08rem;margin:6px 0 4px;color:var(--navy)}#wws .sv span{font-size:.95rem}',
    '#wws .gal{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}#wws .gal figure{margin:0;background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 3px 10px rgba(0,0,0,.12)}#wws .gal img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block}#wws .gal figcaption{padding:8px 12px;font-size:.92rem}',
    '#wws .steps{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;counter-reset:st}#wws .stp{background:var(--navy);color:#fff;border-radius:10px;padding:16px}#wws .stp:before{counter-increment:st;content:counter(st);display:inline-block;background:var(--or);width:32px;height:32px;border-radius:50%;text-align:center;line-height:32px;font-weight:800;margin-bottom:8px}#wws .stp b{display:block;margin-bottom:4px}#wws .stp span{font-size:.92rem;color:#d9e3f2}',
    '#wws table{width:100%;border-collapse:collapse;background:#fffaf1;font-size:.95rem}#wws th,#wws td{padding:9px 10px;border-bottom:1px solid #e3cfa9;text-align:left}#wws th{background:var(--navy);color:#fff;cursor:pointer;white-space:nowrap}#wws th:hover{background:var(--navy2)}#wws .bar{display:inline-block;height:9px;background:var(--or);border-radius:5px;vertical-align:middle;margin-right:6px}',
    '#wws .ml table input,#wws .ml table select{width:100%;padding:5px;border:1px solid #cdb68c;border-radius:4px;font:inherit;font-size:.9rem}#wws .ml .tot{margin-top:10px;font-size:1.05rem}#wws .ml .x{background:none;border:0;color:#a33;font-size:1.2rem;cursor:pointer}',
    '#wws .faq details{background:#fffaf1;border:1px solid #e3cfa9;border-radius:8px;margin:8px 0;padding:10px 14px}#wws .faq summary{cursor:pointer;font-weight:700;color:var(--navy)}',
    '#wws .qf{display:grid;grid-template-columns:1fr 1fr;gap:12px;background:var(--navy);color:#fff;padding:20px;border-radius:12px}#wws .qf label{display:block;font-size:.92rem}#wws .qf input,#wws .qf select,#wws .qf textarea{width:100%;padding:8px;border:0;border-radius:5px;font:inherit;margin-top:3px;color:#1d2430}#wws .qf .full{grid-column:1/-1}#wws .qf .msg{grid-column:1/-1;color:#ffd2a8;min-height:1.4em}',
    '#wws .note{font-size:.82rem;color:#5b5446}',
    '#wws .foot{margin-top:46px;padding:18px 26px;background:var(--navy);color:#d9e3f2;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;font-size:.9rem}#wws .foot a{color:#fff;text-decoration:none;margin-right:14px}#wws .foot .bl{display:inline-flex;vertical-align:middle;margin-right:14px}',
    '@media(max-width:900px){#wws .tools{grid-template-columns:1fr 1fr}#wws .svc,#wws .gal{grid-template-columns:1fr 1fr}#wws .steps{grid-template-columns:1fr 1fr}}',
    '@media(max-width:600px){#wws .tools,#wws .svc,#wws .gal,#wws .steps,#wws .qf{grid-template-columns:1fr}#wws .hero h1{font-size:2.2rem}#wws .top{justify-content:center}#wws nav{justify-content:center}#wws .btn.ghost{margin:10px 0 0}#wws section{padding:36px 16px 4px}#wws .ml{overflow-x:auto}}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // ---------- UNION LOCAL LAYOUT (used when CFG.union is set, e.g. wood/local58.html); shop layout below is unchanged ----------
  if (CFG.union) { renderUnion(CFG.union); return; }
  function renderUnion(U) {
    var ucss = [
      '#wws .demo{background:#fff3c4;color:#5a4300;text-align:center;font:600 .85rem -apple-system,"Segoe UI",Roboto,Arial,sans-serif;padding:6px 10px;border-bottom:1px solid #e0c766}',
      '#wws .ph{background:#fff3c4;border:1px dashed #c9a400;border-radius:4px;padding:0 4px;font-style:italic;color:#6b5200}',
      '#wws .grid2{display:grid;grid-template-columns:1fr 1fr;gap:16px}#wws .grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}',
      '#wws .card{background:#fffaf1;border:1px solid #e3cfa9;border-left:5px solid var(--or);border-radius:8px;padding:16px}#wws .card h3{margin:0 0 6px;color:var(--navy);font-size:1.15rem}#wws .card p,#wws .card li{font-size:.95rem}#wws .card ul{margin:6px 0;padding-left:18px}',
      '#wws .big{font-size:2.2rem;font-weight:800;color:var(--or);line-height:1.1}',
      '#wws .links a{display:block;background:#fffaf1;border:1px solid #e3cfa9;border-radius:8px;padding:12px 14px;text-decoration:none;font-weight:700;color:var(--navy)}#wws .links a span{display:block;font-weight:400;font-size:.85rem;color:#5b5446}#wws .links a:hover{border-color:var(--or)}',
      '#wws .off td:first-child{font-weight:700;color:var(--navy);width:40%}#wws .off th{cursor:default}',
      '@media(max-width:900px){#wws .grid3{grid-template-columns:1fr 1fr}}@media(max-width:600px){#wws .grid2,#wws .grid3{grid-template-columns:1fr}}'
    ].join('\n');
    var s2 = document.createElement('style'); s2.textContent = ucss; document.head.appendChild(s2);
    function ph(t) { return '<span class="ph">[Placeholder: ' + esc(t) + ']</span>'; }
    function lk(l) { return '<a href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + esc(l[0]) + (l[2] ? '<span class="sans">' + esc(l[2]) + '</span>' : '') + '</a>'; }
    var parts = CFG.name.split(' ');
    var nav = [['#meetings', 'Meetings'], ['#dues', 'Dues'], ['#apprentice', 'Apprenticeship'], ['#benefits', 'Benefits'], ['#news', 'News'], ['#officers', 'Officers'], ['#links', 'Member Links']];
    root.innerHTML =
      '<div class="demo">' + esc(U.demoBanner || 'Demo, not the official site') + '</div>' +
      '<div class="top"><a class="brand" href="#">' + esc(parts.slice(0, 2).join(' ')) + '<small>' + esc(parts.slice(2).join(' ')) + '</small></a><nav>' + nav.map(function (n, i) { return '<a' + (i === 1 ? ' class="q"' : '') + ' href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav></div>' +
      '<div class="hero" style="background-image:url(' + BASE + 'hero.jpg)"><div class="in"><h1>' + esc(CFG.tagline) + '</h1><p>' + esc(CFG.sub) + '</p><a class="btn" href="#meetings">Next Meeting</a><a class="btn ghost" href="#dues">Pay Dues</a></div></div>' +
      '<div class="tools sans">' +
        '<div class="tc"><h3>Next Union Meeting</h3><p class="d">' + esc(U.meetingRule) + '</p><div class="res" id="u-meet"></div></div>' +
        '<div class="tc"><h3>Dues This Quarter</h3><p class="d">Pick your class to see what you owe.</p><label class="blk" style="display:block"><select id="u-cls" style="width:100%">' + U.dues.map(function (d, i) { return '<option value="' + i + '">' + esc(d[0]) + '</option>'; }).join('') + '</select></label><div class="res" id="u-due"></div></div>' +
        '<div class="tc"><h3>Hall Office</h3><p class="d">' + esc(U.address) + '</p><div class="res" id="u-open"></div><p class="d" style="margin-top:6px">' + esc(U.phone) + '</p></div>' +
        '<div class="tc"><h3>Member Quick Links</h3><div class="pros">' + U.quick.map(function (q) { return '<a href="' + esc(q[1]) + '" target="_blank" rel="noopener">' + ic(q[2], 30) + esc(q[0]) + '</a>'; }).join('') + '</div></div>' +
      '</div>' +
      '<section id="meetings"><h2>Meetings</h2><div class="grid2 sans"><div class="card"><h3>Monthly membership meeting</h3><p>' + esc(U.meetingRule) + '</p><p><b>Where:</b> ' + esc(U.meetingPlace) + '</p><p>' + esc(U.meetingNote) + '</p></div><div class="card"><h3>Upcoming dates</h3><ul id="u-dates"></ul><p class="note">Dates are worked out from the second-Tuesday rule. Special called meetings are posted by the Hall. ' + ph('Hall confirms holiday changes') + '</p></div></div></section>' +
      '<section id="dues"><h2>Dues</h2><p class="lead sans">' + esc(U.duesIntro) + '</p><div class="grid2 sans"><div class="ml"><table class="off"><thead><tr><th>Member class</th><th>Per quarter</th></tr></thead><tbody>' + U.dues.map(function (d) { return '<tr><td>' + esc(d[0]) + '</td><td>' + esc(d[2] || money(d[1])) + '</td></tr>'; }).join('') + '</tbody></table></div><div class="card"><h3>Ways to pay</h3><ul>' + U.payWays.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div></div></section>' +
      '<section id="apprentice"><h2>Apprenticeship</h2><p class="lead sans">' + esc(U.apprIntro) + '</p><div class="steps sans">' + U.apprSteps.map(function (s) { return '<div class="stp"><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div>'; }).join('') + '</div></section>' +
      '<section id="benefits"><h2>Benefits</h2><div class="svc sans">' + U.benefits.map(function (b) { return '<div class="sv">' + ic(b[2], 34) + '<b>' + esc(b[0]) + '</b><span>' + esc(b[1]) + '</span></div>'; }).join('') + '</div></section>' +
      '<section id="news"><h2>News and actions</h2><div class="grid3 sans">' + U.news.map(function (n) { return '<div class="card"><p class="note">' + esc(n[0]) + '</p><h3>' + esc(n[1]) + '</h3><p>' + (n[2] === 'PH' ? ph('Hall posts its own news here from a phone, no coding needed') : esc(n[2])) + '</p></div>'; }).join('') + '</div></section>' +
      '<section id="officers"><h2>Officers and contacts</h2><div class="grid2 sans"><div class="ml"><table class="off"><thead><tr><th>Office</th><th>Name</th></tr></thead><tbody>' + U.officers.map(function (o) { return '<tr><td>' + esc(o[0]) + '</td><td>' + esc(o[1]) + '</td></tr>'; }).join('') + '</tbody></table><p class="note">' + esc(U.officersNote) + '</p></div><div class="card"><h3>Contact the Hall</h3><p>' + esc(U.address) + '</p><p>Phone ' + esc(U.phone) + '<br>Fax ' + esc(U.fax) + '<br>Email ' + esc(U.email) + '</p><p>' + esc(U.hoursText) + '</p><p>Business representative: ' + ph('name and cell') + '</p></div></div></section>' +
      '<section id="links"><h2>Member links</h2><div class="grid3 links sans">' + U.links.map(lk).join('') + '</div><p class="note sans">' + esc(U.sourceNote) + '</p></section>' +
      '<div class="foot sans"><span><a href="#meetings">Meetings</a><a href="#dues">Dues</a><a href="#apprentice">Apprenticeship</a><a href="#links">Member Links</a></span><span>' + esc(U.footer) + '</span></div>';
    function $(id) { return document.getElementById(id); }
    // Next meetings: second Tuesday of each month, 7:00 pm Chicago time
    function secondTue(y, m) { var d = new Date(y, m, 1); var off = (2 - d.getDay() + 7) % 7; return new Date(y, m, 1 + off + 7, 19, 0); }
    var now = new Date(), list = [], y = now.getFullYear(), m = now.getMonth();
    while (list.length < 4) { var t = secondTue(y, m); if (t.getTime() + 3 * 3600e3 > now.getTime()) list.push(t); m++; if (m > 11) { m = 0; y++; } }
    var fmt = function (d) { return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }); };
    var days = Math.ceil((new Date(list[0].getFullYear(), list[0].getMonth(), list[0].getDate()) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
    $('u-meet').innerHTML = '<b>' + fmt(list[0]) + '</b><br>7:00 pm' + (days === 0 ? ', tonight' : days === 1 ? ', tomorrow' : ', in ' + days + ' days') + (U.meetingExtra ? '<br><span style="font-size:.85rem">' + esc(U.meetingExtra) + '</span>' : '');
    $('u-dates').innerHTML = list.map(function (d) { return '<li>' + fmt(d) + ', 7:00 pm</li>'; }).join('');
    // Dues: quarter, late fee after the 20th of the first month
    var q = Math.floor(now.getMonth() / 3), qn = ['1st (Jan to Mar)', '2nd (Apr to Jun)', '3rd (Jul to Sep)', '4th (Oct to Dec)'][q];
    function due() { var d = U.dues[+$('u-cls').value]; if (!d[1]) { $('u-due').innerHTML = '<b>' + esc(d[2] || 'No dues') + '</b>'; return; } var late = now.getMonth() % 3 === 0 && now.getDate() > 20 || now.getMonth() % 3 > 0; $('u-due').innerHTML = qn + ' quarter: <b>' + money(d[1]) + '</b>' + (late ? '<br><span style="font-size:.85rem">After the 20th of the quarter\'s first month add the $5 late charge: <b>' + money(d[1] + 5) + '</b></span>' : '<br><span style="font-size:.85rem">Pay by the 20th to skip the $5 late charge.</span>'); }
    $('u-cls').onchange = due; due();
    // Office open now? Mon-Fri 8-4, lunch 12-1, Chicago time
    var ct = new Date(now.toLocaleString('en-US', { timeZone: 'America/Chicago' })), h = ct.getHours() + ct.getMinutes() / 60, wd = ct.getDay();
    var open = wd > 0 && wd < 6 && h >= 8 && h < 16 && !(h >= 12 && h < 13);
    $('u-open').innerHTML = '<b>' + (open ? 'Open now' : (wd > 0 && wd < 6 && h >= 12 && h < 13 ? 'Closed for lunch' : 'Closed now')) + '</b><br><span style="font-size:.85rem">Mon to Fri 8 to 4, lunch 12 to 1</span>';
  }

  // ---------- HTML ----------
  var woodRows = Object.keys(WOOD).map(function (k) { var w = WOOD[k]; return '<tr><td>' + k + '</td><td data-v="' + w.p[0] + '">' + money2(w.p[0]) + ' to ' + money2(w.p[1]) + '</td><td data-v="' + w.j + '"><span class="bar" style="width:' + Math.round(w.j / 1820 * 90) + 'px"></span>' + w.j.toLocaleString('en-US') + '</td><td>' + w.use + '</td></tr>'; }).join('');
  var bLogo = '<a class="bl" href="https://www.blogger.com" title="Powered by Blogger" aria-label="Blogger"><svg width="22" height="22" viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#ff8000"/><path fill="#fff" d="M8 6h5.2a3.3 3.3 0 0 1 3.3 3.3v.4c0 .5.4.9.9.9a1.2 1.2 0 0 1 1.2 1.2v2.9A3.3 3.3 0 0 1 15.3 18H8.7A3.3 3.3 0 0 1 5.4 14.7V8.6A2.6 2.6 0 0 1 8 6zm1.3 3.2a.8.8 0 0 0 0 1.6h3.3a.8.8 0 0 0 0-1.6zm0 4a.8.8 0 0 0 0 1.6h5.4a.8.8 0 0 0 0-1.6z"/></svg></a>';
  var parts = CFG.name.split(' ');
  root.innerHTML =
    '<div class="top"><a class="brand" href="/">' + esc(parts[0]) + '<small>' + esc(parts.slice(1).join(' ')) + '</small></a><nav><a href="#tools">Planning Tools</a><a href="#services">Services</a><a href="#woods">Wood Guide</a><a href="#pros">For Pros</a><a href="#how">How It Works</a><a class="q" href="#quote">Free Quote</a></nav></div>' +
    '<div class="hero" style="background-image:url(' + BASE + 'hero.jpg)"><div class="in"><h1>' + esc(CFG.tagline) + '</h1><p>' + esc(CFG.sub) + '</p><a class="btn" href="#tools">Plan Your Project</a><a class="btn ghost" href="#quote">Get a Free Quote</a></div></div>' +
    '<div class="tools sans" id="tools">' +
      '<div class="tc"><h3>Board-Foot Calculator</h3><p class="d">Wood is sold by the board foot. Enter one board.</p>' +
        '<label>Length (ft)<input id="bf-l" type="number" min="0" step="0.5" value="8"></label><label>Width (in)<input id="bf-w" type="number" min="0" step="0.25" value="6"></label><label>Thickness (in)<input id="bf-t" type="number" min="0" step="0.25" value="1"></label><label>How many<input id="bf-n" type="number" min="1" step="1" value="1"></label><label>Wood<select id="bf-s">' + opts(WOOD, 'Red oak') + '</select></label>' +
        '<button class="btn" id="bf-go">Calculate BF</button><div class="res" id="bf-r"></div></div>' +
      '<div class="tc"><h3>Lumber Price Trend</h3><p class="d">U.S. lumber producer price index, last 24 months.</p><div id="ppi"><p class="d">Loading government data...</p></div></div>' +
      '<div class="tc stack"><h3>Project Cost Estimator</h3><p class="d">Typical 2026 installed prices.</p>' +
        '<label class="blk">Project<select id="pe-p">' + opts(PROJ, 'Custom kitchen cabinets') + '</select></label><label><span id="pe-u">Linear ft</span><input id="pe-n" type="number" min="0" step="1" value="20"></label><label>Wood<select id="pe-s">' + opts(WOOD, 'White oak') + '</select></label><label>Finish level<select id="pe-f"><option>Basic</option><option selected>Mid</option><option>Premium</option></select></label>' +
        '<button class="btn" id="pe-go">Estimate</button><div class="res" id="pe-r"></div></div>' +
      '<div class="tc" id="pros-card"><h3>For Pros</h3><p class="d">Free shop tools, no sign-up.</p><div class="pros">' +
        '<a href="#pros">' + ic('calc', 34) + 'Material List</a><a href="#woods">' + ic('chart', 34) + 'Wood Prices</a><a href="#pros">' + ic('tape', 34) + 'Waste Factor</a><a href="#quote">' + ic('pro', 34) + 'Send a Job</a></div></div>' +
    '</div>' +
    '<section id="services"><h2>What we build</h2><p class="lead">Serving ' + esc(CFG.area) + '. Every piece is measured on site, drawn before it is cut, and priced line by line.</p><div class="svc">' +
      CFG.services.map(function (s) { return '<div class="sv">' + ic(s[2], 34) + '<b>' + esc(s[0]) + '</b><span class="sans">' + esc(s[1]) + '</span></div>'; }).join('') + '</div></section>' +
    '<section id="gallery"><h2>The kind of work we do</h2><div class="gal">' +
      CFG.gallery.map(function (g) { return '<figure><img src="' + BASE + g[0] + '" alt="' + esc(g[1]) + '" loading="lazy"><figcaption class="sans">' + esc(g[1]) + '</figcaption></figure>'; }).join('') + '</div><p class="note sans">' + esc(CFG.footerNote) + '</p></section>' +
    '<section id="how"><h2>How it works</h2><div class="steps sans"><div class="stp"><b>Price it yourself</b><span>Use the tools above for a real ballpark before anyone visits.</span></div><div class="stp"><b>Free measure</b><span>We measure on site and talk wood, finish and hardware.</span></div><div class="stp"><b>Drawing and fixed quote</b><span>You see a drawing and a line-by-line price. No surprises.</span></div><div class="stp"><b>Build and install</b><span>Built in the shop, installed clean, touched up on site.</span></div></div></section>' +
    '<section id="woods"><h2>Wood guide: price and hardness</h2><p class="lead sans">Price per board foot for 4/4 (one-inch) lumber at a hardwood dealer in 2026. Hardness is the Janka rating: higher means it dents less. Tap a column to sort.</p><div class="ml"><table id="wt" class="sans"><thead><tr><th>Wood</th><th>Price per board foot</th><th>Hardness (Janka lbf)</th><th>Best for</th></tr></thead><tbody>' + woodRows + '</tbody></table></div><p class="note sans">Prices: CalcCorp hardwood price guide (July 2026) and BoardFoot Index dealer report (December 2026). Hardness: The Wood Database. Your yard\'s price will vary.</p></section>' +
    '<section id="pros" class="ml"><h2>For Pros: material list</h2><p class="lead sans">Add each part of a job. You get board feet, cost and a buy list with waste included.</p><table class="sans"><thead><tr><th>Part</th><th>Qty</th><th>L (in)</th><th>W (in)</th><th>T (in)</th><th>Wood</th><th>BF</th><th></th></tr></thead><tbody id="ml-b"></tbody></table>' +
      '<p class="sans" style="margin-top:10px"><button class="btn" id="ml-add">Add part</button> <label style="margin-left:12px">Waste factor <select id="ml-w"><option value="1.15">15% (clear stock)</option><option value="1.3" selected>30% (typical)</option><option value="1.5">50% (rough or knotty)</option></select></label></p><div class="tot sans" id="ml-t"></div></section>' +
    '<section class="faq" id="faq"><h2>Straight answers</h2>' +
      '<details><summary>What is a board foot?</summary><p class="sans">A piece of wood 12 inches long, 12 inches wide and 1 inch thick, or 144 cubic inches. Board feet = length (ft) x width (in) x thickness (in) / 12.</p></details>' +
      '<details><summary>Why buy 30% more wood than the plan needs?</summary><p class="sans">Rough boards lose thickness when planed, ends split, and knots get cut out. Most shops plan 15% to 50% waste depending on grade.</p></details>' +
      '<details><summary>Are custom cabinets worth it over stock?</summary><p class="sans">Stock cabinets run about $100 to $300 per linear foot installed; custom runs $500 to $1,200. Custom fits odd walls exactly, uses solid wood, and can be repaired for decades.</p></details>' +
      '<details><summary>Paint grade or stain grade?</summary><p class="sans">Paint grade uses poplar or maple and hides grain; it costs less. Stain grade shows the wood, so the boards are picked for color and grain, which costs more.</p></details>' +
      '<details><summary>How long does a custom job take?</summary><p class="sans">A built-in is usually 3 to 6 weeks from approved drawing to install; a full kitchen 6 to 12 weeks, depending on wood and finish.</p></details>' +
    '</section>' +
    '<section id="quote"><h2>Get a free quote</h2><p class="lead sans">Tell us about the project. We reply within one business day.</p><form class="qf sans" id="qf">' +
      '<label>Name<input name="name" required></label><label>Email<input name="email" type="email" required></label><label>Phone<input name="phone" type="tel"></label><label>ZIP code<input name="zip" inputmode="numeric" maxlength="5"></label>' +
      '<label>Project<select name="project">' + opts(PROJ) + '<option>Trim or millwork</option><option>Repair or refinishing</option><option>Other</option></select></label><label>Wood<select name="wood"><option>Not sure yet</option>' + opts(WOOD) + '</select></label>' +
      '<label class="full">Details<textarea name="notes" rows="4" placeholder="Size, room, timeline, photos you can send later"></textarea></label><div class="full"><button class="btn" type="submit">Send my quote request</button></div><div class="msg" id="qf-m"></div></form></section>' +
    '<div class="foot sans"><span>' + bLogo + '<a href="#tools">Tools</a><a href="#services">Services</a><a href="#woods">Wood Guide</a><a href="#quote">Quote</a></span><span>&copy; ' + new Date().getFullYear() + ' ' + esc(CFG.name) + '</span></div>';

  // ---------- BLOGGER TAKEOVER: hide every theme part except this gadget (theme-agnostic) ----------
  if (!/github\.io$|^localhost$/.test(location.hostname) && CFG.takeover !== false) {
    var tk = document.createElement('style');
    tk.textContent = 'html,body{background:' + C.kraft + ' !important;margin:0 !important;padding:0 !important}.wws-anc{display:block !important;max-width:none !important;width:auto !important;margin:0 auto !important;padding:0 !important;border:0 !important;background:transparent !important;box-shadow:none !important;float:none !important;position:static !important;transform:none !important}.wws-hide{display:none !important}#cookieChoiceInfo{z-index:99}';
    document.head.appendChild(tk);
    var takeover = function () {
      var n = root;
      while (n && n.parentNode && n !== document.body) {
        var par = n.parentNode;
        Array.prototype.forEach.call(par.children, function (sib) { if (sib !== n && !/^(SCRIPT|STYLE|LINK|NOSCRIPT)$/.test(sib.tagName) && sib.id !== 'cookieChoiceInfo') sib.classList.add('wws-hide'); });
        if (par !== document.body) par.classList.add('wws-anc');
        n = par;
      }
      root.style.margin = '0 auto';
    };
    takeover(); document.addEventListener('DOMContentLoaded', takeover); window.addEventListener('load', takeover);
    if (!document.querySelector('meta[name=robots]')) { var mr = document.createElement('meta'); mr.name = 'robots'; mr.content = 'noindex,nofollow'; document.head.appendChild(mr); }
  }

  function $(id) { return document.getElementById(id); }

  // ---------- BOARD FOOT ----------
  function bf() {
    var l = +$('bf-l').value || 0, w = +$('bf-w').value || 0, t = +$('bf-t').value || 0, n = Math.max(1, +$('bf-n').value || 1), s = WOOD[$('bf-s').value];
    var v = l * w * t / 12 * n;
    $('bf-r').innerHTML = v ? '<b>' + v.toFixed(2) + ' BF</b> of ' + esc($('bf-s').value.toLowerCase()) + '<br>about ' + money(v * s.p[0]) + ' to ' + money(v * s.p[1]) + ' at the yard' : 'Enter length, width and thickness.';
  }
  $('bf-go').onclick = bf; ['bf-l', 'bf-w', 'bf-t', 'bf-n', 'bf-s'].forEach(function (i) { $(i).oninput = bf; }); bf();

  // ---------- PROJECT ESTIMATOR ----------
  var FIN = { Basic: 0, Mid: 0.5, Premium: 1 };
  function pe() {
    var P = PROJ[$('pe-p').value], n = +$('pe-n').value || 0, w = WOOD[$('pe-s').value], f = FIN[$('pe-f').value];
    $('pe-u').textContent = P.furn ? 'Board feet' : 'Linear ft';
    var lo, hi;
    if (P.furn) { // wood (with 30% waste) + shop labor 40-100 $/hr, about 1.2 hr per board foot (estimate)
      var wood = n * 1.3, hrs = n * 1.2;
      lo = wood * w.p[0] + hrs * 40; hi = wood * w.p[1] + hrs * 100;
    } else {
      var span = P.hi - P.lo, mid = P.lo + span * f;
      lo = n * (mid - span * 0.2); hi = n * (mid + span * 0.2);
      var wf = (w.p[0] + w.p[1]) / 2 / 7.25; // wood premium vs average species
      lo *= 0.85 + 0.15 * wf; hi *= 0.85 + 0.15 * wf;
      lo = Math.max(lo, n * P.lo * 0.9); hi = Math.min(hi, n * P.hi * 1.15);
    }
    $('pe-r').innerHTML = n ? 'About <b>' + money(lo) + ' to ' + money(hi) + '</b><br><span style="font-size:.8rem">' + (P.furn ? 'wood with 30% waste plus shop time at $40 to $100 an hour' : money(P.lo) + ' to ' + money(P.hi) + ' per linear ft is the U.S. range') + '</span>' : 'Enter a size.';
  }
  $('pe-p').onchange = function () { $('pe-n').value = PROJ[$('pe-p').value].def; pe(); };
  $('pe-go').onclick = pe; ['pe-n', 'pe-s', 'pe-f'].forEach(function (i) { $(i).oninput = pe; }); pe();

  // ---------- LUMBER PPI (BLS WPU081, free public API, CORS open) ----------
  function drawPPI(pts, src) {
    if (!pts || pts.length < 3) { $('ppi').innerHTML = '<p class="d">Price data is unavailable right now.</p>'; return; }
    var W = 260, H = 150, pl = 34, pb = 22, vals = pts.map(function (p) { return p.v; }), mn = Math.min.apply(0, vals), mx = Math.max.apply(0, vals), r = (mx - mn) || 1;
    mn -= r * 0.1; mx += r * 0.1; r = mx - mn;
    function X(i) { return pl + i * (W - pl - 6) / (pts.length - 1); } function Y(v) { return 6 + (H - pb - 6) * (1 - (v - mn) / r); }
    var line = pts.map(function (p, i) { return X(i).toFixed(1) + ',' + Y(p.v).toFixed(1); }).join(' ');
    var area = 'M' + X(0) + ',' + (H - pb) + ' L' + line.replace(/ /g, ' L') + ' L' + X(pts.length - 1) + ',' + (H - pb) + 'Z';
    var g = '', k; for (k = 0; k <= 3; k++) { var v = mn + r * k / 3, y = Y(v); g += '<line x1="' + pl + '" x2="' + (W - 4) + '" y1="' + y + '" y2="' + y + '" stroke="#3b5d8f" stroke-width="1"/><text x="' + (pl - 4) + '" y="' + (y + 4) + '" fill="#cdd8ea" font-size="10" text-anchor="end">' + Math.round(v) + '</text>'; }
    var lab = [0, Math.floor(pts.length / 2), pts.length - 1].map(function (i) { return '<text x="' + X(i) + '" y="' + (H - 6) + '" fill="#cdd8ea" font-size="10" text-anchor="' + (i === 0 ? 'start' : i === pts.length - 1 ? 'end' : 'middle') + '">' + pts[i].m + '</text>'; }).join('');
    var last = pts[pts.length - 1], yr = pts.length > 12 ? pts[pts.length - 13] : pts[0], ch = (last.v / yr.v - 1) * 100;
    $('ppi').innerHTML = '<svg class="ch" viewBox="0 0 ' + W + ' ' + H + '">' + g + '<path d="' + area + '" fill="rgba(238,122,34,.22)"/><polyline points="' + line + '" fill="none" stroke="' + C.orange + '" stroke-width="2.5"/><circle cx="' + X(pts.length - 1) + '" cy="' + Y(last.v) + '" r="4" fill="' + C.orange + '"/>' + lab + '</svg>' +
      '<div class="res">' + last.m + ': index <b>' + last.v.toFixed(1) + '</b><br>' + (ch >= 0 ? 'up ' : 'down ') + Math.abs(ch).toFixed(1) + '% from a year ago</div><p class="d" style="font-size:.75rem;margin:4px 0 0">Source: U.S. Bureau of Labor Statistics, PPI lumber (WPU081)' + (src ? ', ' + src : '') + '</p>';
  }
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function parseBLS(j) {
    var d = j && j.Results && j.Results.series && j.Results.series[0] && j.Results.series[0].data; if (!d) return null;
    return d.filter(function (x) { return /^M(0[1-9]|1[0-2])$/.test(x.period); }).map(function (x) { return { v: +x.value, m: MON[+x.period.slice(1) - 1] + ' ' + String(x.year).slice(2), k: +x.year * 12 + (+x.period.slice(1)) }; }).sort(function (a, b) { return a.k - b.k; }).slice(-24);
  }
  function fallback() { fetch(BASE + 'ppi.json').then(function (r) { return r.json(); }).then(function (j) { drawPPI(parseBLS(j), 'saved copy'); }).catch(function () { drawPPI(null); }); }
  try {
    var ctl = window.AbortController ? new AbortController() : null; var tm = setTimeout(function () { if (ctl) ctl.abort(); }, 9000);
    fetch('https://api.bls.gov/publicAPI/v1/timeseries/data/WPU081', ctl ? { signal: ctl.signal } : {}).then(function (r) { return r.json(); }).then(function (j) { clearTimeout(tm); var p = parseBLS(j); if (p && p.length > 2) drawPPI(p, 'live'); else fallback(); }).catch(function () { clearTimeout(tm); fallback(); });
  } catch (e) { fallback(); }

  // ---------- WOOD TABLE SORT ----------
  var dir = {};
  Array.prototype.forEach.call(document.querySelectorAll('#wt th'), function (th, ci) {
    th.onclick = function () {
      var tb = document.querySelector('#wt tbody'), rows = Array.prototype.slice.call(tb.rows); dir[ci] = !dir[ci];
      rows.sort(function (a, b) { var x = a.cells[ci], y = b.cells[ci], vx = x.getAttribute('data-v'), vy = y.getAttribute('data-v'); var c = vx != null ? (+vx - +vy) : x.textContent.localeCompare(y.textContent); return dir[ci] ? c : -c; });
      rows.forEach(function (r) { tb.appendChild(r); });
    };
  });

  // ---------- MATERIAL LIST ----------
  var ML = [['Side panel', 2, 30, 12, 0.75, 'White oak'], ['Shelf', 4, 34, 11.25, 0.75, 'White oak'], ['Face frame', 1, 96, 2, 0.75, 'Poplar']];
  try { var sv = JSON.parse(localStorage.getItem('wws_ml') || 'null'); if (sv && sv.length) ML = sv; } catch (e) {}
  function mlDraw() {
    $('ml-b').innerHTML = ML.map(function (r, i) {
      var b = r[1] * r[2] * r[3] * r[4] / 144;
      return '<tr><td><input data-i="' + i + '" data-c="0" value="' + esc(r[0]) + '"></td>' + [1, 2, 3, 4].map(function (c) { return '<td><input type="number" min="0" step="any" data-i="' + i + '" data-c="' + c + '" value="' + r[c] + '"></td>'; }).join('') +
        '<td><select data-i="' + i + '" data-c="5">' + opts(WOOD, r[5]) + '</select></td><td>' + b.toFixed(2) + '</td><td><button class="x" data-del="' + i + '" title="Remove">&times;</button></td></tr>';
    }).join('');
    mlTot();
  }
  function mlTot() {
    var wf = +$('ml-w').value, by = {}, tot = 0, lo = 0, hi = 0;
    ML.forEach(function (r) { var b = r[1] * r[2] * r[3] * r[4] / 144 * wf; by[r[5]] = (by[r[5]] || 0) + b; });
    var lines = Object.keys(by).map(function (k) { var b = by[k]; tot += b; lo += b * WOOD[k].p[0]; hi += b * WOOD[k].p[1]; return k + ': buy ' + Math.ceil(b) + ' BF'; });
    $('ml-t').innerHTML = ML.length ? '<b>Buy list (with waste):</b> ' + lines.join(' &middot; ') + '<br><b>Total:</b> ' + tot.toFixed(1) + ' BF, about ' + money(lo) + ' to ' + money(hi) + ' in lumber' : 'Add a part to start.';
    try { localStorage.setItem('wws_ml', JSON.stringify(ML)); } catch (e) {}
  }
  $('ml-b').addEventListener('input', function (e) { var t = e.target, i = t.getAttribute('data-i'); if (i == null) return; var c = +t.getAttribute('data-c'); ML[i][c] = c === 0 || c === 5 ? t.value : (+t.value || 0); var row = t.closest('tr'); var r = ML[i]; row.cells[6].textContent = (r[1] * r[2] * r[3] * r[4] / 144).toFixed(2); mlTot(); });
  $('ml-b').addEventListener('change', function (e) { if (e.target.tagName === 'SELECT') { ML[e.target.getAttribute('data-i')][5] = e.target.value; mlTot(); } });
  $('ml-b').addEventListener('click', function (e) { var d = e.target.getAttribute('data-del'); if (d != null) { ML.splice(+d, 1); mlDraw(); } });
  $('ml-add').onclick = function () { ML.push(['Part ' + (ML.length + 1), 1, 24, 6, 0.75, 'Red oak']); mlDraw(); };
  $('ml-w').onchange = mlTot; mlDraw();

  // ---------- QUOTE FORM ----------
  $('qf').onsubmit = function (e) {
    e.preventDefault(); var f = e.target, m = $('qf-m');
    if (f.zip.value && !/^\d{5}$/.test(f.zip.value)) { m.textContent = 'Please enter a 5-digit ZIP code.'; return; }
    if (!CFG.formAction) { m.textContent = 'Thanks, ' + f.name.value.split(' ')[0] + '. This is a demo page, so nothing was sent. On the live site this goes straight to the shop\'s inbox.'; f.reset(); return; }
    var fd = new FormData(); Object.keys(CFG.formFields).forEach(function (k) { if (f[k]) fd.append('entry.' + CFG.formFields[k], f[k].value); });
    fetch(CFG.formAction, { method: 'POST', mode: 'no-cors', body: fd }).then(function () { m.textContent = 'Thanks! Your request is in. We reply within one business day.'; f.reset(); }).catch(function () { m.textContent = 'Could not send. Please try again in a minute.'; });
  };
})();
