/* US Window Company home (uswindowcompany.com) - craftsman design B. Kushkin Dev, 2026-12-29 */
(function () {
  var root = document.getElementById('uswc');
  if (!root) { root = document.createElement('div'); root.id = 'uswc'; (document.currentScript && document.currentScript.parentNode || document.body).appendChild(root); }
  var BASE = (document.currentScript && document.currentScript.src || '').replace(/home\.js.*$/, '');
  var KEYS = window.USWC_KEYS || { eia: 'jQLnkGmd6trmKB6ngzwj8BzFrJBzgHKdHcNqjQwb', census: 'd9e4a513b7d960d387468c3a10ec0143f84d4914' }; // free public API keys (usproblogger@gmail.com)
  var FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfV6OJANJsCXFBZ3-8eFaU40zxhIAL-ChzNQHGd6qwTwiaS5w/formResponse';
  var F = { name: 2111345088, email: 268408205, phone: 1468772717, zip: 1157821391, count: 349181428, style: 1575277240, material: 268528613, estimate: 1279095000, timeline: 168937334, notes: 1353573248 };

  // Installed cost per window, Fixr 2026 (fixr.com/costs/window-replacement, updated Jan 21, 2026)
  var STYLE = {
    'Double-hung': [300, 1000, 'Both sashes slide and tilt in for cleaning. The classic American window.'],
    'Casement': [400, 1200, 'Hinged at the side, cranks open like a door. Seals tight, catches breezes.'],
    'Awning': [300, 800, 'Hinged at the top, opens outward. Lets air in even when it rains.'],
    'Sliding': [700, 1500, 'Sashes glide sideways. Good for wide openings and easy reach.'],
    'Picture': [300, 1600, 'Fixed glass, no moving parts. Most light, best seal, no airflow.'],
    'Bay': [900, 4500, 'Three windows angled out from the wall. Adds a nook and a view.']
  };
  var MAT = {
    'Vinyl': [350, 800, 'Low cost, low upkeep, the most popular choice.'],
    'Aluminum': [200, 800, 'Slim and strong, but conducts heat; best in mild climates.'],
    'Fiberglass': [400, 1500, 'Very stable and efficient; paintable; lasts decades.'],
    'Composite': [300, 2500, 'Wood look without the rot; wide price range by brand.'],
    'Wood': [600, 2000, 'Warm, traditional, repairable; needs paint or stain over time.']
  };
  // ENERGY STAR Version 7.0 window criteria (max U-factor)
  var ZONES = [
    { name: 'Northern', u: 0.22, minHdd: 5400 },
    { name: 'North-Central', u: 0.25, minHdd: 3600 },
    { name: 'South-Central', u: 0.28, minHdd: 2000 },
    { name: 'Southern', u: 0.32, minHdd: -1 }
  ];

  window.USWC_DATA = { STYLE: STYLE, MAT: MAT, ZONES: ZONES, KEYS: KEYS };
  function loadEnergy() { var sc = document.createElement('script'); sc.src = BASE + 'energy.js'; document.body.appendChild(sc); }
  setTimeout(loadEnergy, 0);
  var css = [
    '#uswc{--oak:#8a5a2b;--oak2:#b07a45;--cream:#f7f0e1;--paper:#fffaf0;--green:#2f4a3a;--green2:#3e6450;--brass:#b8913a;--ink:#2b2219;font-family:Georgia,"Times New Roman",serif;color:var(--ink);background:var(--cream);line-height:1.5;margin:0 auto;max-width:1180px}',
    '#uswc *{box-sizing:border-box}',
    '#uswc a{color:var(--green2)}',
    '#uswc .top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 22px;background:linear-gradient(#6e4520,#8a5a2b);border-bottom:4px solid var(--brass);color:var(--cream)}',
    '#uswc .brand{display:flex;align-items:center;gap:10px;font-size:1.5rem;color:#f3e6c8;text-decoration:none;letter-spacing:.3px}',
    '#uswc .brand svg{flex:none}',
    '#uswc nav a{color:#f3e6c8;text-decoration:none;margin-left:18px;font-size:1rem}',
    '#uswc nav a:hover{color:#fff;text-decoration:underline}',
    '#uswc nav{display:flex;align-items:center;flex-wrap:wrap;justify-content:flex-end}#uswc nav .dd{position:relative;display:inline-block}#uswc nav .ddm{display:none;position:absolute;top:100%;left:10px;background:#fffdf7;border:1px solid #e0d2b4;min-width:190px;z-index:60;box-shadow:0 6px 16px rgba(0,0,0,.25);padding:6px 0;border-radius:3px}#uswc nav .dd:hover .ddm,#uswc nav .dd:focus-within .ddm{display:block}#uswc nav .ddm a{display:block;color:#3b2a14;margin:0;padding:8px 14px}#uswc nav .ddm a:hover{background:#efe4cc;color:#2b2219}#uswc nav .nsep{display:inline-block;width:1px;height:22px;background:rgba(243,230,200,.45);margin-left:18px}#uswc nav a.pill{border:1px solid #e8d6a8;border-radius:999px;padding:4px 14px}#uswc nav a.qbtn{background:var(--brass);color:#2b2219;border-radius:4px;padding:6px 14px;font-weight:bold}#uswc nav a.qbtn:hover{color:#2b2219;filter:brightness(1.1)}',
    '#uswc .hero{position:relative;min-height:420px;background:#3b2a1a center/cover no-repeat;display:flex;align-items:center}',
    '#uswc .hero:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(25,18,10,.72),rgba(25,18,10,.25) 60%,rgba(25,18,10,0))}',
    '#uswc .hero .in{position:relative;padding:40px 6%;max-width:640px;color:#fff}',
    '#uswc .hero h1{font-size:2.6rem;line-height:1.15;margin:0 0 12px;font-weight:normal;text-shadow:0 2px 8px rgba(0,0,0,.5)}',
    '#uswc .hero p.hsub{font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:1.15rem;color:#e2e8f0}#uswc .hero a.protl{color:#f3e6c8;font-size:1rem;margin-left:6px;white-space:nowrap}#uswc .hero a.protl:hover{color:#fff}',
    '#uswc .trust{background:#f8fafc;color:#334155;border-left:4px solid var(--brass);padding:9px 12px;font-size:13.5px;line-height:1.4;border-radius:3px;margin-top:4px;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif}',
    '#uswc .skip{background:#fbf3e2;border:1px solid #e6cf9f;border-left:5px solid #b8913a;border-radius:3px;padding:12px 16px;margin:26px 0 6px}#uswc .skip .k{font-weight:bold;color:#7a5418;margin-bottom:4px}#uswc .skip p{margin:0}',
    '#uswc .spill{font:inherit;font-size:.95rem;padding:7px 16px;border-radius:999px;border:2px solid var(--green);background:#fff;color:var(--green);cursor:pointer;margin:0 8px 8px 0}#uswc .spill.on{background:var(--green);color:#fff}#uswc .spill:hover{filter:brightness(1.05)}#uswc .phook{background:#eef3e8;border-left:4px solid var(--green2);padding:9px 12px;border-radius:3px;margin:6px 0 12px}',
    '#uswc .hero p{font-size:1.15rem;margin:0 0 22px;text-shadow:0 1px 4px rgba(0,0,0,.6)}',
    '#uswc .btn{display:inline-block;padding:11px 20px;border-radius:4px;font:inherit;font-size:1rem;cursor:pointer;text-decoration:none;border:2px solid var(--brass);margin:0 10px 10px 0}',
    '#uswc .btn.light{background:#fdf6e6;color:var(--ink)}',
    '#uswc .btn.green{background:var(--green);color:#fff;border-color:#c9a85a}',
    '#uswc .btn:hover{filter:brightness(1.08)}',
    '#uswc section.blk{padding:40px 5%}',
    '#uswc h2{font-weight:normal;font-size:1.9rem;margin:0 0 6px;color:var(--green)}',
    '#uswc .sub{margin:0 0 22px;color:#5a4a38}',
    '#uswc .bench{display:grid;grid-template-columns:minmax(280px,420px) 1fr;gap:28px;align-items:start}',
    '#uswc .sheet{background:var(--paper) repeating-linear-gradient(transparent 0 31px,#e8dcc4 31px 32px);border:1px solid #d8c7a3;box-shadow:0 10px 24px rgba(60,40,15,.25);padding:22px 22px 18px;transform:rotate(-.6deg);border-radius:2px;position:relative}',
    '#uswc .sheet:before{content:"";position:absolute;top:-12px;left:50%;width:90px;height:22px;margin-left:-45px;background:linear-gradient(#c9a85a,#9d7a2c);border-radius:3px;box-shadow:0 2px 4px rgba(0,0,0,.3)}',
    '#uswc .sheet h3{margin:4px 0 14px;font-weight:normal;font-size:1.35rem;text-align:center}',
    '#uswc label.f{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:0 0 12px;font-style:italic}',
    '#uswc label.f select,#uswc label.f input{font:inherit;font-style:normal;width:58%;padding:5px 8px;border:0;border-bottom:2px solid var(--oak2);background:transparent;color:var(--ink)}',
    '#uswc .total{margin-top:14px;padding:12px;border:2px dashed var(--oak2);text-align:center;background:#fff6e2}',
    '#uswc .total b{display:block;font-size:1.9rem;color:var(--green);font-weight:normal}',
    '#uswc .small{font-size:.82rem;color:#6a5a46}',
    '#uswc .facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px}',
    '#uswc .card{background:#fffdf7;border:1px solid #e0d2b4;border-left:5px solid var(--green2);padding:16px 16px 14px;border-radius:3px;box-shadow:0 3px 8px rgba(60,40,15,.08)}',
    '#uswc .card .k{font-size:.8rem;text-transform:uppercase;letter-spacing:1px;color:var(--oak)}',
    '#uswc .card .v{font-size:1.6rem;color:var(--green);margin:2px 0}',
    '#uswc .mats{display:grid;grid-template-columns:repeat(5,1fr);gap:14px}',
    '#uswc .styles{display:grid;grid-template-columns:repeat(6,1fr);gap:10px}',
    '#uswc .st{display:block;background:#fffdf7;border:1px solid #d9c9a6;border-radius:4px;padding:10px 6px;text-align:center;cursor:pointer;transition:transform .15s,box-shadow .15s}',
    '#uswc .st:hover,#uswc .st.on{transform:translateY(-3px);box-shadow:0 8px 16px rgba(60,40,15,.18);border-color:var(--brass)}',
    '#uswc .st svg{width:60px;height:60px}',
    '#uswc .st b{display:block;font-weight:normal;font-size:1.1rem;margin-top:6px}',
    '#uswc .st span{display:none}','#uswc .more{display:inline-block;margin-top:16px;font-size:1.05rem}',
    '#uswc .st em{display:block;font-style:normal;color:var(--green2);margin-top:4px;font-size:.8rem}',
    '#uswc .wood{background:linear-gradient(90deg,#7a4e25,#9b6a3a 20%,#85572b 45%,#a5733f 70%,#7e5129);color:#f8ecd2}',
    '#uswc .wood h2{color:#fff3d6}',
    '#uswc .wood .sub{color:#f1dfba}',
    '#uswc form.q{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:760px}',
    '#uswc form.q input,#uswc form.q select,#uswc form.q textarea{font:inherit;padding:10px;border:1px solid #c9a85a;border-radius:3px;background:#fffaf0;color:var(--ink);width:100%}',
    '#uswc form.q textarea{grid-column:1/-1;min-height:80px}',
    '#uswc form.q .full{grid-column:1/-1}',
    '#uswc .ok{background:#e9f2ea;color:#1f3b2a;border:1px solid #9cc0a5;padding:14px;border-radius:4px;max-width:760px}',
    '#uswc .faq details{background:#fffdf7;border:1px solid #e0d2b4;border-radius:3px;margin:0 0 10px;padding:12px 16px}',
    '#uswc .faq summary{cursor:pointer;font-size:1.08rem}',
    '#uswc footer.ft{background:#2b2219;color:#d9c8a6;padding:22px 5%;font-size:.85rem}',
    '#uswc footer.ft a{color:#e8cf95}',
    '#uswc footer.ft .bb{margin-top:12px;line-height:0}#uswc footer.ft .bb a{display:inline-block;opacity:.85}#uswc footer.ft .bb a:hover{opacity:1}',
    '#uswc .gd{display:grid;grid-template-columns:300px 1fr;gap:24px;align-items:start;background:#fffdf7;border:1px solid #e0d2b4;border-radius:4px;padding:18px;margin:0 0 22px;box-shadow:0 3px 8px rgba(60,40,15,.08)}',
    '#uswc .gd img{width:100%;border-radius:3px;display:block}',
    '#uswc .gd h3{margin:0 0 4px;font-weight:normal;font-size:1.5rem;color:var(--green)}',
    '#uswc .gd .pc{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px}',
    '#uswc .gd ul{margin:4px 0 0 18px;padding:0}',
    '#uswc .toc a{margin-right:14px}',
    '#uswc .pl-top{display:flex;flex-wrap:wrap;gap:16px}',
    '#uswc .pl-top label{display:flex;flex-direction:column;font-size:.9rem;color:#5a4a38}',
    '#uswc .pl-top input,#uswc .pl-top select,#uswc .pl-row input,#uswc .pl-row select{font:inherit;padding:7px 9px;border:1px solid #cdb98f;border-radius:3px;background:#fffdf7}',
    '#uswc table.sch input{width:100%;min-width:84px;font:inherit;font-size:.85rem;padding:4px;border:1px solid #e0d2b4;background:#fff}',
    '#uswc a.card.bf{display:block;text-decoration:none;color:inherit;cursor:pointer}#uswc a.card.bf:hover{box-shadow:0 6px 14px rgba(60,40,15,.22)}',
    '#uswc table.ct a{text-decoration:underline}',
    '#uswc .exg{display:grid;grid-template-columns:repeat(var(--n,5),minmax(0,1fr));gap:12px;margin-top:18px}@media (max-width:900px){#uswc .exg{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width:480px){#uswc .exg{grid-template-columns:1fr}}#uswc .exg figure{margin:0;background:#fffdf7;border:1px solid #e0d2b4;border-radius:3px;overflow:hidden}#uswc .exg img{width:100%;aspect-ratio:4/3;height:auto;object-fit:cover;display:block;cursor:zoom-in}#uswc .exg figcaption{padding:8px 10px;font-size:.9rem}#uswc .exg figcaption a{font-size:.75rem;color:#6b5a3e}',
    '#uswc table.ct:not(.sch) tr:first-child th{cursor:pointer;user-select:none}#uswc table.ct:not(.sch) tr:first-child th:after{content:" \\2195";opacity:.45;font-size:.85em}#uswc table.ct th.s-asc:after{content:" \\25B2";opacity:1}#uswc table.ct th.s-desc:after{content:" \\25BC";opacity:1}',
    '#uswc .pl-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;background:#fffdf7;border:1px solid #e0d2b4;border-radius:4px;padding:10px;margin:0 0 8px}',
    '#uswc .pl-row .r-room{width:130px}#uswc .pl-row input[type=number]{width:70px}',
    '#uswc .pl-row .btn{margin:0;padding:7px 12px;font-size:.9rem}',
    '#uswc .r-del{border:0;background:none;font-size:1.5rem;color:#8a5a2b;cursor:pointer}',
    '#uswc .pl-h{font-weight:normal;color:var(--green);font-size:1.4rem;margin:26px 0 10px}',
    '#uswc .pl-scroll{overflow-x:auto}',
    '#uswc .ex-ctl{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 10px}#uswc .ex-ctl .btn{margin:0;padding:7px 12px}',
    '#uswc details.proof{background:#fffdf7;border:1px dashed #cdb98f;padding:10px 14px;margin:16px 0}#uswc details.proof summary{cursor:pointer;color:var(--green2)}',
    '#uswc .pm{position:fixed;inset:0;background:rgba(20,14,8,.7);z-index:9999;display:flex;align-items:center;justify-content:center;padding:14px}#uswc .pm[hidden]{display:none}',
    '#uswc .pm-in{background:var(--cream);max-width:960px;width:100%;max-height:94vh;overflow:auto;padding:18px;border-radius:6px}',
    '#uswc .pm-st{position:sticky;bottom:52px;background:#fff7e0;border:1px solid #e0c27a;border-radius:3px;padding:8px 10px;margin:6px 0;font-size:.95rem}#uswc .pm-st:empty{display:none}#uswc .pm-st.ok{background:#eef3e8;border-color:#9fbf98}#uswc .pm-st.flash{animation:pmf .6s 2}@keyframes pmf{50%{background:#f6c76b}}#uswc .pm-bt{position:sticky;bottom:0;background:var(--cream);padding:8px 0 2px}#uswc .btn.dis{opacity:.55}',
    '#uswc .pm-in canvas{max-width:100%;display:block;margin:10px 0;cursor:crosshair;border:1px solid #cdb98f}#uswc .pm-ref{margin:8px 0}',
    '#uswc table.ct{border-collapse:collapse;width:100%;max-width:640px;background:#fffdf7}',
    '#uswc table.ct th,#uswc table.ct td{border:1px solid #e0d2b4;padding:9px 12px;text-align:left}',
    '#uswc table.ct th{background:#2f4a3a;color:#fff;font-weight:normal}',
    '#uswc .card ul,#uswc ul.tips{margin:6px 0 0 18px;padding:0}',
    '#uswc ul.tips li{margin:0 0 6px}',
    '@media(max-width:760px){#uswc .top{flex-direction:column}#uswc nav a{margin:0 8px}#uswc .hero h1{font-size:1.9rem}#uswc .bench{grid-template-columns:1fr}#uswc form.q{grid-template-columns:1fr}#uswc .sheet{transform:none}#uswc .mats{grid-template-columns:1fr 1fr}#uswc .styles{grid-template-columns:repeat(3,1fr)}#uswc .gd{grid-template-columns:1fr}}'
  ].join('\n');
  var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);

  function svgStyle(n) {
    var f = 'fill="#fdf6e6" stroke="#6e4520" stroke-width="4"', g = 'fill="#dcebf2" stroke="#6e4520" stroke-width="2"';
    var o = '<svg viewBox="0 0 100 100" aria-hidden="true">';
    if (n === 'Double-hung') o += '<rect x="22" y="8" width="56" height="84" ' + f + '/><rect x="28" y="14" width="44" height="34" ' + g + '/><rect x="28" y="52" width="44" height="34" ' + g + '/><line x1="50" y1="14" x2="50" y2="48" stroke="#6e4520" stroke-width="2"/>';
    else if (n === 'Casement') o += '<rect x="22" y="8" width="56" height="84" ' + f + '/><rect x="28" y="14" width="44" height="72" ' + g + '/><path d="M28 14 L64 50 L28 86" fill="none" stroke="#b8913a" stroke-width="2" stroke-dasharray="4 3"/>';
    else if (n === 'Awning') o += '<rect x="14" y="24" width="72" height="52" ' + f + '/><rect x="20" y="30" width="60" height="40" ' + g + '/><path d="M20 30 L50 62 L80 30" fill="none" stroke="#b8913a" stroke-width="2" stroke-dasharray="4 3"/>';
    else if (n === 'Sliding') o += '<rect x="8" y="24" width="84" height="52" ' + f + '/><rect x="14" y="30" width="36" height="40" ' + g + '/><rect x="50" y="30" width="36" height="40" ' + g + '/><path d="M58 50 h20 m-6 -5 l6 5 l-6 5" fill="none" stroke="#b8913a" stroke-width="2"/>';
    else if (n === 'Picture') o += '<rect x="10" y="16" width="80" height="68" ' + f + '/><rect x="16" y="22" width="68" height="56" ' + g + '/><path d="M20 70 l18 -18 l12 10 l16 -20 l14 28z" fill="#b9d3c0"/>';
    else o += '<path d="M10 30 L30 18 L70 18 L90 30 L90 82 L10 82z" ' + f + '/><rect x="16" y="34" width="14" height="42" ' + g + '/><rect x="34" y="26" width="32" height="50" ' + g + '/><rect x="70" y="34" width="14" height="42" ' + g + '/>';
    return o + '</svg>';
  }
  function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
  function opts(obj, sel) { return Object.keys(obj).map(function (k) { return '<option' + (k === sel ? ' selected' : '') + '>' + k + '</option>'; }).join(''); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var logo = '<svg width="34" height="34" viewBox="0 0 40 40"><rect x="3" y="3" width="34" height="34" rx="2" fill="#f3e6c8" stroke="#b8913a" stroke-width="3"/><rect x="8" y="8" width="24" height="24" fill="#6e4520"/><line x1="20" y1="8" x2="20" y2="32" stroke="#f3e6c8" stroke-width="3"/><line x1="8" y1="20" x2="32" y2="20" stroke="#f3e6c8" stroke-width="3"/></svg>';

  var INFO = {
    'Double-hung': { img: 'st-double-hung.jpg', how: 'Two sashes that both slide up and down. Most tilt inward so you can wash the outside glass from inside the house.', pros: ['Fits almost any traditional home', 'Open top for warm air out, bottom for cool air in', 'Easy to clean from inside'], cons: ['More moving parts and seals than fixed glass', 'Hard to open over a counter'], best: 'Bedrooms, living rooms, older and historic homes' },
    'Casement': { img: 'st-casement.jpg', how: 'One sash hinged on the side that swings outward with a crank, like a door.', pros: ['Seals tightly when closed, so very efficient', 'Opens fully to catch side breezes', 'Easy to crank over a sink or counter'], cons: ['Sash can hit decks, walkways or bushes', 'Crank hardware wears over time'], best: 'Kitchens, over counters, hard-to-reach spots' },
    'Awning': { img: 'st-awning.jpg', how: 'Hinged at the top, it swings outward from the bottom, forming a little roof over the opening.', pros: ['Can stay open in light rain', 'Good privacy when set high on a wall', 'Tight seal like a casement'], cons: ['Smaller openings, not for emergency exit', 'Screens sit inside'], best: 'Bathrooms, basements, above other windows' },
    'Sliding': { img: 'st-sliding.jpg', how: 'Sashes glide sideways on a track. One side moves, or both.', pros: ['Simple, few parts, easy to use', 'Great for wide, short openings', 'Does not swing into the yard'], cons: ['Only half the window opens', 'Tracks collect dirt and need cleaning'], best: 'Ranch homes, bedrooms, basements, modern styles' },
    'Picture': { img: 'st-picture.jpg', how: 'One big pane of fixed glass. It does not open at all.', pros: ['Most light and the best view', 'Best seal and lowest cost per square foot', 'No hardware to break'], cons: ['No airflow', 'Large glass can heat a room in summer sun'], best: 'Living rooms with a view, stairwells, beside operable windows' },
    'Bay': { img: 'st-bay.jpg', how: 'Three windows set at angles so they push out from the wall, usually a picture window flanked by two that open.', pros: ['Adds a seat or nook and real floor space', 'Light from three directions', 'Big curb appeal'], cons: ['Highest cost and may need extra support', 'More roof and seal work to keep dry'], best: 'Living rooms, dining rooms, breakfast nooks' }
  };
  function srange(k) { var a = 1e9, b = 0; Object.keys(MAT).forEach(function (m) { a = Math.min(a, (STYLE[k][0] + MAT[m][0]) / 2); b = Math.max(b, (STYLE[k][1] + MAT[m][1]) / 2); }); return [a, b]; }
  var SKIP = {"Double-hung": "Skip double-hung if the window sits over a counter or sink where lifting a sash is awkward, or in a windy, very cold spot where you want the tightest seal. A casement cranks open easily and seals tighter.", "Casement": "Skip casements where the sash would swing out over a deck, walkway or patio, or in wide, short openings. A slider or double-hung fits better there.", "Awning": "Skip an awning as a bedroom&#39;s only window: most are too small to meet egress rules. Also skip it if you want a wide-open breeze, since awnings open only partway.", "Sliding": "Skip sliders for the tightest seal in a cold, windy climate: they usually leak more air than casements, and only half the window opens.", "Picture": "Skip a picture window anywhere you need fresh air or an escape route, since it does not open. On hot, sunny west walls, plan low-SHGC glass or shading.", "Bay": "Skip a bay on a tight budget or a wall with no room to project. Bays need structural support, a roof cap and often a permit, and they cost the most.", "Vinyl": "Skip vinyl if you want dark colors on a hot, sunny wall (dark vinyl can warp), very large openings that need a stiff frame, or a real wood look on a historic home.", "Aluminum": "If you live in a cold climate with freezing winters, standard aluminum frames conduct heat too easily. Skip standard aluminum unless you upgrade to a thermally broken frame, or choose fiberglass or vinyl for better winter savings.", "Fiberglass": "Skip fiberglass on a tight budget in a mild climate: it costs more than vinyl, and the extra energy savings there are small.", "Composite": "Skip composite if you want real wood inside, or the lowest price: it sits in the mid-to-high range and fewer brands offer it.", "Wood": "Skip wood if you do not want to repaint or reseal every few years, or for spots that get soaked, like bathrooms and beach homes, unless it is clad wood."};
  function skipHTML(k, noun) { return SKIP[k] ? '<div class="skip"><div class="k">Who should skip ' + noun + '?</div><p>' + SKIP[k] + '</p></div>' : ''; }
  var TOP = '<div class="top"><a class="brand" href="/">' + logo + 'US Window Company</a><nav><a href="/#est">Cost Estimator</a><a href="/p/energy-planner.html">Energy Planner</a><span class="dd"><a class="ddh" href="/p/window-styles.html">Compare Windows &#9662;</a><span class="ddm"><a href="/p/window-styles.html">6 Window Styles</a><a href="/p/frame-materials.html">5 Frame Materials</a></span></span><a href="/#faq">Guides</a><span class="nsep"></span><a class="pill" href="/p/for-pros.html">For Pros</a><a class="qbtn" href="/#quote">Free Quote</a></nav></div>';

  var TIPS = {
    'Double-hung': { more: 'Double-hung windows are the default in most American homes built before 1980. Because both sashes move, you can drop the top sash a few inches and raise the bottom one, letting hot air escape high while cool air comes in low. Tilt-in sashes mean no ladder to wash the outside glass.', tips: ['Ask for tilt-in sashes and a full-length balance system', 'Check that the meeting rail locks pull the sashes tight', 'Match the grille pattern to the rest of the house for curb appeal'], sizes: 'Common sizes run 24 to 48 inches wide and 36 to 72 inches tall.' },
    'Casement': { more: 'Casement windows swing out on side hinges and are pulled tight against the frame when locked, which makes them among the most airtight operable windows. The open sash also acts like a scoop, catching breezes that slide past the house.', tips: ['Check how far the sash swings and what it will hit outside', 'Ask for stainless or coated crank hardware in humid climates', 'Choose a fold-down crank handle so blinds hang straight'], sizes: 'Usually 14 to 36 inches wide per sash; wider openings use a pair.' },
    'Awning': { more: 'Awning windows hinge at the top and push out at the bottom, so the glass itself sheds rain while the window is open. They are often stacked above or below a picture window to add airflow without giving up the view.', tips: ['Place them high for privacy in bathrooms', 'Pair with a picture window for light plus ventilation', 'Confirm local egress rules before using one in a bedroom'], sizes: 'Often 24 to 48 inches wide and 18 to 36 inches tall.' },
    'Sliding': { more: 'Sliders move sideways on a track, so there is no crank or balance to wear out. They suit wide, short openings in ranch and mid-century homes and are easy to operate for kids and older adults.', tips: ['Ask for a removable sash so you can clean the outside', 'Look for rollers rather than plastic glides on the track', 'Keep the track clear; dirt is the main cause of sticking'], sizes: 'Typically 36 to 84 inches wide and 24 to 60 inches tall.' },
    'Picture': { more: 'A picture window is a single fixed pane with no moving parts. That gives the most glass, the clearest view and the tightest seal of any style, and it usually costs the least per square foot of light.', tips: ['Use low-E glass with a lower solar gain on sunny walls', 'Flank it with casements or put an awning below it if you need air', 'Ask about tempered glass near doors and floors'], sizes: 'Can be made very large, often 4 to 8 feet wide.' },
    'Bay': { more: 'A bay window is three units set at angles, usually a large picture window in the middle and two operable windows on the sides. It pushes out from the wall, adding a seat or a nook and pulling light in from three directions.', tips: ['Ask whether it needs a support cable or knee braces', 'Insulate the seat board and the small roof above', 'Budget for interior trim and a seat cushion'], sizes: 'Commonly 6 to 10 feet wide, projecting 1 to 2 feet.' }
  };
  function slug(k) { return k.toLowerCase() + '-windows'; }
  var pm = location.pathname.match(/\/p\/([a-z-]+)-windows\.html/) || location.search.match(/[?&]type=([a-z-]+)/);
  var TYPE = pm && Object.keys(STYLE).filter(function (k) { return k.toLowerCase() === pm[1]; })[0];

  var MINFO = {
    'Vinyl': { img: 'mt-vinyl.jpg', life: '20 to 40 years', upkeep: 'Very low: wash with soap and water', climate: 'Most climates; very hot sun can warp dark colors', how: 'Vinyl frames are extruded PVC with hollow chambers inside that trap air for insulation. They never need paint, and they are the most common replacement window in the US.', pros: ['Lowest cost for good efficiency', 'No painting, no rot', 'Wide choice of styles and sizes'], cons: ['Few color options, hard to paint', 'Can expand and contract in extreme heat', 'Bulkier frames than fiberglass or aluminum'], tips: ['Ask for welded corners, not screwed', 'Look for multi-chamber frames and foam fill', 'Choose white or light colors in hot, sunny spots'] },
    'Aluminum': { img: 'mt-aluminum.jpg', life: '20 to 30 years', upkeep: 'Low: check seals and finish', climate: 'Mild and coastal climates; less ideal in cold winters', how: 'Aluminum frames are strong and thin, so they hold big panes with slim sightlines. Metal conducts heat, so good ones use a thermal break, a plastic strip that separates the inside from the outside.', pros: ['Slim, modern look and big glass', 'Strong and light', 'Durable powder-coat finishes'], cons: ['Loses more heat than other frames', 'Can sweat or frost in cold weather', 'Can dent'], tips: ['Insist on thermally broken frames', 'Check the U-factor against ENERGY STAR for your zone', 'Ask about salt-air rated finishes near the coast'] },
    'Fiberglass': { img: 'mt-fiberglass.jpg', life: '30 to 50 years', upkeep: 'Low: repaint only if you want a new color', climate: 'All climates, including very hot and very cold', how: 'Fiberglass frames are glass fibers set in resin. They expand and contract at almost the same rate as the glass, so seals stay tight through hot summers and cold winters.', pros: ['Very stable and energy efficient', 'Strong, so frames can be slimmer than vinyl', 'Can be painted'], cons: ['Costs more than vinyl', 'Fewer installers and brands', 'Factory colors can be limited'], tips: ['Ask whether the frame is fully fiberglass or a blend', 'Choose a factory finish for the longest-lasting color', 'Compare at least two brands, since prices vary widely'] },
    'Composite': { img: 'mt-composite.jpg', life: '30 to 50 years', upkeep: 'Low', climate: 'All climates', how: 'Composite frames blend wood fibers with polymers or resins. They give the look and stiffness of wood without the rot, and many have a wood-grain finish.', pros: ['Wood look without rot or insects', 'Stable and efficient', 'Low maintenance'], cons: ['Wide price range by brand', 'Not quite the feel of real wood', 'Repairs can be harder than wood'], tips: ['Ask exactly what the composite is made of', 'Check the warranty on the finish, not just the frame', 'Get quotes from more than one brand'] },
    'Wood': { img: 'mt-wood.jpg', life: '30 years or more with care', upkeep: 'Higher: paint or stain every few years', climate: 'Cold climates insulate well; protect from constant moisture', how: 'Wood frames insulate naturally and suit traditional and historic homes. Many new wood windows have aluminum or vinyl cladding outside, so the weather side needs little care while the inside stays real wood.', pros: ['Warm, classic look inside', 'Good natural insulation', 'Can be repaired and refinished'], cons: ['Highest upkeep', 'Can rot if water gets in', 'Costs more'], tips: ['Consider clad wood for less exterior upkeep', 'Keep paint and caulk in good shape', 'In historic districts, check rules before replacing'] }
  };
  function mslug(m) { return m.toLowerCase() + '-windows'; }
  var mm = location.pathname.match(/\/p\/([a-z]+)-windows\.html/) || location.search.match(/[?&]mat=([a-z]+)/);
  var MATP = mm && Object.keys(MAT).filter(function (x) { return x.toLowerCase() === mm[1]; })[0];
  function ul(a) { return '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  var FOOT = '<footer class="ft">US Window Company is an independent homeowner guide. Prices are national ranges from Fixr (2026); lifespans are typical ranges. Example photos are illustrations. &copy; ' + new Date().getFullYear() + ' US Window Company<div class="bb"><a href="https://www.blogger.com" target="_blank" rel="noopener" title="Powered by Blogger" aria-label="Blogger"><svg viewBox="0 0 24 24" width="22" height="22"><rect width="24" height="24" rx="5" fill="#f57d00"/><path fill="#fff" d="M8 6h5a3 3 0 0 1 3 3v.6a1 1 0 0 0 1 1 1.4 1.4 0 0 1 1 1.4V15a3 3 0 0 1-3 3H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm1.6 3.2a.8.8 0 0 0 0 1.6h2.8a.8.8 0 0 0 0-1.6zm0 4a.8.8 0 0 0 0 1.6h4.8a.8.8 0 0 0 0-1.6z"/></svg></a></div></footer>';

  var cmb = location.pathname.match(/\/p\/([a-z]+)-([a-z-]+)-windows\.html/) || location.search.match(/[?&]combo=([a-z]+)-([a-z-]+)/);
  var CF = cmb && Object.keys(MAT).filter(function (x) { return x.toLowerCase() === cmb[1]; })[0];
  var CS = cmb && Object.keys(STYLE).filter(function (x) { return x.toLowerCase() === cmb[2]; })[0];
  if (CF && CS) {
    var I2 = INFO[CS], M2 = MINFO[CF], T2 = TIPS[CS], lo2 = (STYLE[CS][0] + MAT[CF][0]) / 2, hi2 = (STYLE[CS][1] + MAT[CF][1]) / 2;
    var nm = CF + ' ' + CS.toLowerCase() + ' windows';
    document.title = CF + ' ' + CS + ' Windows: Cost, Energy, Pros and Cons | US Window Company';
    var pros2 = [I2.pros[0], M2.pros[0], I2.pros[1], M2.pros[1]], cons2 = [I2.cons[0], M2.cons[0], M2.cons[1]];
    root.innerHTML = TOP + '<div class="hero" style="min-height:300px;background-image:url(' + BASE + I2.img + ')"><div class="in"><h1>' + nm + '</h1><p>' + money(lo2) + ' to ' + money(hi2) + ' per window, installed. ' + MAT[CF][2] + '</p><a class="btn light" href="/?style=' + encodeURIComponent(CS) + '&mat=' + encodeURIComponent(CF) + '#est">Estimate my cost</a><a class="btn green" href="/#quote">Get free quotes</a></div></div>' +
      '<section class="blk"><div class="gd"><div><img src="' + BASE + M2.img + '" alt="' + CF + ' frame example" loading="lazy"></div><div><h3>What you get</h3><p>' + I2.how + ' ' + M2.how + '</p><div class="pc"><div><b style="font-weight:normal;color:#3e6450">Good</b>' + ul(pros2) + '</div><div><b style="font-weight:normal;color:#8a5a2b">Watch out</b>' + ul(cons2) + '</div></div><p class="small"><b>Best for:</b> ' + I2.best + '. <b>Climate:</b> ' + M2.climate + '. <b>Upkeep:</b> ' + M2.upkeep + '.</p></div></div>' +
      '<div id="uswc-combo" data-style="' + CS + '" data-frame="' + CF + '"><p class="small">Loading energy numbers...</p></div>' +
      '<h2 style="margin-top:30px">Buying tips</h2><div class="tips">' + ul([T2.tips[0], M2.tips[0], T2.tips[1], M2.tips[1]]) + '</div>' +
      '<p style="margin-top:24px"><a class="btn green" href="/?style=' + encodeURIComponent(CS) + '&mat=' + encodeURIComponent(CF) + '#est">Price ' + nm + ' for my home</a><a class="btn light" href="/p/energy-planner.html">Energy Planner</a></p>' +
      '<p class="small">More: <a href="/p/' + CS.toLowerCase() + '-windows.html">All ' + CS.toLowerCase() + ' windows</a> &middot; <a href="/p/' + CF.toLowerCase() + '-windows.html">All ' + CF.toLowerCase() + ' frames</a> &middot; <a href="/p/window-styles.html">Compare styles</a> &middot; <a href="/p/frame-materials.html">Compare frames</a></p></section>' + FOOT;
    return;
  }
  if (/\/p\/for-pros/.test(location.pathname) || /[?&]view=pros/.test(location.search)) {
    document.title = 'For Pros: Window Code Checker, Rough Opening Calculator, Spec Glossary | US Window Company';
    root.innerHTML = TOP + '<div id="uswc-pros"></div>' + FOOT;
    var ps2 = document.createElement('script'); ps2.src = BASE + 'pros.js'; document.body.appendChild(ps2);
    return;
  }
  if (/\/p\/energy-planner/.test(location.pathname) || /[?&]view=planner/.test(location.search)) {
    document.title = 'Window Energy Planner: Cost and Savings by ZIP | US Window Company';
    root.innerHTML = TOP + '<div id="uswc-planner"></div>' + FOOT;
    return;
  }
  if (MATP) {
    var M = MINFO[MATP], mv = MAT[MATP];
    document.title = MATP + ' Window Frames: Cost, Pros and Cons | US Window Company';
    var mrows = Object.keys(STYLE).map(function (k) { var lo = (STYLE[k][0] + mv[0]) / 2, hi = (STYLE[k][1] + mv[1]) / 2; return '<tr><td><a href="/p/' + k.toLowerCase() + '-windows.html">' + k + '</a></td><td>' + money(lo) + ' to ' + money(hi) + '</td></tr>'; }).join('');
    var mothers = Object.keys(MAT).filter(function (x) { return x !== MATP; }).map(function (x) { return '<a href="/p/' + mslug(x) + '.html">' + x + '</a>'; }).join(' &middot; ');
    root.innerHTML = TOP + '<div class="hero" style="min-height:300px;background-image:url(' + BASE + M.img + ')"><div class="in"><h1>' + MATP + ' window frames</h1><p>' + mv[2] + '</p><a class="btn light" href="/?mat=' + encodeURIComponent(MATP) + '#est">Estimate my cost</a><a class="btn green" href="/#quote">Get free quotes</a></div></div>' +
      '<section class="blk"><h2>How ' + MATP.toLowerCase() + ' frames work</h2><p>' + M.how + '</p>' +
      '<div class="facts"><div class="card"><div class="k">Typical cost</div><div class="v" style="font-size:1.2rem">' + money(mv[0]) + ' to ' + money(mv[1]) + '</div><div class="small">per window, installed</div></div><div class="card"><div class="k">Lifespan</div><div class="v" style="font-size:1.2rem">' + M.life + '</div></div><div class="card"><div class="k">Upkeep</div><p style="margin:6px 0 0">' + M.upkeep + '</p></div><div class="card"><div class="k">Best climate</div><p style="margin:6px 0 0">' + M.climate + '</p></div></div>' +
      '<h2 style="margin-top:30px">Cost by window style</h2><p class="sub">Installed, per window, in ' + MATP.toLowerCase() + '. 2026 national ranges.</p><table class="ct"><tr><th>Style</th><th>Per window</th></tr>' + mrows + '</table>' +
      '<div class="facts" style="margin-top:24px"><div class="card"><div class="k">Good</div>' + ul(M.pros) + '</div><div class="card" style="border-left-color:#8a5a2b"><div class="k">Watch out</div>' + ul(M.cons) + '</div></div>' +
      '<div id="uswc-en" data-kind="material" data-name="' + MATP + '"></div>' +
      '<h2 style="margin-top:30px">Buying tips</h2><div class="tips">' + ul(M.tips) + '</div>' +
      skipHTML(MATP, MATP === 'Aluminum' ? 'standard aluminum' : MATP.toLowerCase() + ' frames') +
      '<p style="margin-top:24px"><a class="btn green" href="/?mat=' + encodeURIComponent(MATP) + '#est">Price ' + MATP.toLowerCase() + ' windows for my home</a></p>' +
      '<p class="small">Other materials: ' + mothers + ' &middot; <a href="/p/frame-materials.html">Compare all</a></p></section>' + FOOT;
    return;
  }
  if (/\/p\/frame-materials/.test(location.pathname) || /[?&]view=materials/.test(location.search)) {
    document.title = 'Window Frame Materials Compared | US Window Company';
    var crow = Object.keys(MAT).map(function (m) { return '<tr><td><a href="/p/' + mslug(m) + '.html">' + m + '</a></td><td>' + money(MAT[m][0]) + ' to ' + money(MAT[m][1]) + '</td><td>' + MINFO[m].life + '</td><td>' + MINFO[m].upkeep.split(':')[0] + '</td></tr>'; }).join('');
    root.innerHTML = TOP + '<section class="blk"><h2>Window frame materials, compared</h2><p class="sub">The frame decides how long a window lasts, how much care it needs and a good part of the price. Prices are 2026 national ranges per window, installed.</p>' +
      '<table class="ct" style="max-width:none"><tr><th>Material</th><th>Per window</th><th>Lifespan</th><th>Upkeep</th></tr>' + crow + '</table>' +
      Object.keys(MAT).map(function (m) { var M = MINFO[m]; return '<div class="gd" style="margin-top:22px"><div><img src="' + BASE + M.img + '" alt="' + m + ' window frame example" loading="lazy"></div><div><h3>' + m + '</h3><div class="small" style="color:#2f4a3a;font-size:1rem">' + money(MAT[m][0]) + ' to ' + money(MAT[m][1]) + ' each &middot; lasts ' + M.life + '</div><p>' + M.how + '</p><div class="pc"><div><b style="font-weight:normal;color:#3e6450">Good</b>' + ul(M.pros) + '</div><div><b style="font-weight:normal;color:#8a5a2b">Watch out</b>' + ul(M.cons) + '</div></div><a class="btn light" style="margin-top:8px" href="/p/' + mslug(m) + '.html">Full ' + m.toLowerCase() + ' guide</a></div></div>'; }).join('') +
      '<p style="margin-top:26px"><a class="btn green" href="/#est">Estimate my cost</a><a class="btn light" href="/#quote">Get free local quotes</a></p></section>' + FOOT;
    return;
  }
  var EXAMPLES = {"Double-hung": {"p": [["Andersen", "400 Series and 100 Series", "Wood with clad exterior, or Fibrex composite", "https://www.andersenwindows.com/windows-and-doors/windows/single-hung-and-double-hung-windows"], ["Pella", "250 Series and Impervia", "Vinyl, or fiberglass", "https://www.pella.com/shop/windows/double-hung/"], ["Marvin", "Elevate and Ultimate", "Fiberglass outside with wood inside, or clad wood", "https://www.marvin.com/products/windows/double-hung"]], "ph": [{"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Row_of_three-over-three_double-hung_sash_windows_at_Poughkeepsie%2C_NY%2C_train_station.jpg/960px-Row_of_three-over-three_double-hung_sash_windows_at_Poughkeepsie%2C_NY%2C_train_station.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Train station, Poughkeepsie, New York", "by": "Daniel Case", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Row_of_three-over-three_double-hung_sash_windows_at_Poughkeepsie,_NY,_train_station.jpg"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/2012_house_Annisquam_Gloucester_Massachusetts_USA_8297133497.jpg/960px-2012_house_Annisquam_Gloucester_Massachusetts_USA_8297133497.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Historic house, Annisquam, Massachusetts", "by": "Doug Kerr", "lic": "CC BY-SA 2.0", "page": "https://commons.wikimedia.org/wiki/File:2012_house_Annisquam_Gloucester_Massachusetts_USA_8297133497.jpg"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Fell-Usher_House.jpg/960px-Fell-Usher_House.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Fell-Usher House, Baltimore, Maryland", "by": "Smash the Iron Cage", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Fell-Usher_House.jpg"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/GA_Savannah_Sturges_House01.jpg/960px-GA_Savannah_Sturges_House01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Sturges House, Savannah, Georgia", "by": "Ebyabe", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:GA_Savannah_Sturges_House01.jpg"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Willow_Chapel_School_Capon_Springs_WV_2009_07_19_09.jpg/960px-Willow_Chapel_School_Capon_Springs_WV_2009_07_19_09.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Willow Chapel School, Capon Springs, West Virginia", "by": "Quercus montana", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Willow_Chapel_School_Capon_Springs_WV_2009_07_19_09.jpg"}]}, "Casement": {"p": [["Andersen", "400 Series and 100 Series", "Wood with clad exterior, or Fibrex composite", "https://www.andersenwindows.com/windows-and-doors/windows/casement-windows"], ["Pella", "Impervia and 250 Series", "Fiberglass, or vinyl", "https://www.pella.com/shop/windows/casement/"], ["Marvin", "Essential and Elevate", "All fiberglass, or fiberglass with wood inside", "https://www.marvin.com/products/windows/casement"]], "ph": [{"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Frederick_C._Robie_House.JPG/960px-Frederick_C._Robie_House.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Robie House by Frank Lloyd Wright, Chicago", "by": "Teemu08", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Frederick_C._Robie_House.JPG"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Casement_windows_in_Shadyside%2C_Pittsburgh.jpg/960px-Casement_windows_in_Shadyside%2C_Pittsburgh.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Casement windows, Shadyside, Pittsburgh", "by": "Dllu", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Casement_windows_in_Shadyside,_Pittsburgh.jpg"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/16th-century_cottage_at_Felsted_Essex_England.jpg/960px-16th-century_cottage_at_Felsted_Essex_England.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "16th-century cottage, Felsted, England", "by": "Acabashi", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:16th-century_cottage_at_Felsted_Essex_England.jpg"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Old_World_Cottages%2C_Nos_1_and_2%2C_Vinehall_Street%2C_East_Sussex_optimized.jpg/960px-Old_World_Cottages%2C_Nos_1_and_2%2C_Vinehall_Street%2C_East_Sussex_optimized.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Old World Cottages, East Sussex, England", "by": "David Anstiss, optimized by Acabashi", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Old_World_Cottages,_Nos_1_and_2,_Vinehall_Street,_East_Sussex_optimized.jpg"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/18th-century_wing_in_courtyard_of_Parham_House%2C_West_Sussex%2C_England.jpg/960px-18th-century_wing_in_courtyard_of_Parham_House%2C_West_Sussex%2C_England.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Parham House, West Sussex, England", "by": "Acabashi", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:18th-century_wing_in_courtyard_of_Parham_House,_West_Sussex,_England.jpg"}]}, "Awning": {"p": [["Andersen", "100 Series and 400 Series", "Fibrex composite, or wood with clad exterior", "https://www.andersenwindows.com/windows-and-doors/windows/awning-windows"], ["Pella", "250 Series and Impervia", "Vinyl, or fiberglass", "https://www.pella.com/shop/windows/awning/"], ["Marvin", "Elevate and Ultimate", "Fiberglass outside with wood inside, or clad wood", "https://www.marvin.com/products/windows/awning"]], "ph": [{"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/%C3%85pent_vaskeromsvindu.JPG/960px-%C3%85pent_vaskeromsvindu.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Open awning window on a wood-sided house, Norway", "by": "Øyvind Holmstad", "lic": "CC0", "page": "https://commons.wikimedia.org/wiki/File:%C3%85pent_vaskeromsvindu.JPG"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/INTERIOR_FRONT_ENTRY_OF_HONOLUA_STORE_%28NOTE_AWNING_WINDOWS_AND_TONGUE_and_GROOVE_CEILING%29%2C_OBLIQUE%2C_LOOKING_NORTHWEST._-_Honolua_Store_and_Warehouse%2C_502_Office_Street%2C_Kapalua%2C_Maui_HABS_HI-521-9.tif/lossy-page1-960px-thumbnail.tif.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Awning windows at the front entry, Honolua Store, Maui", "by": "Historic American Buildings Survey", "lic": "Public domain", "page": "https://commons.wikimedia.org/wiki/File:INTERIOR_FRONT_ENTRY_OF_HONOLUA_STORE_(NOTE_AWNING_WINDOWS_AND_TONGUE_and_GROOVE_CEILING),_OBLIQUE,_LOOKING_NORTHWEST._-_Honolua_Store_and_Warehouse,_502_Office_Street,_Kapalua,_Maui_HABS_HI-521-9.tif"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/CLOSE-UP_VIEW_OF_PROJECTED_STEEL_WINDOWS_AT_BUILDING_NO._1_FACING_NORTH._VENTILATORS_SHOWN_AT_TOP_OR_ROOF._-_U.S._Naval_Base%2C_Pearl_Harbor%2C_Ordinance_Operations_Building%2C_West_Loch_HABS_HI%2C2-PEHA%2C38-5.tif/lossy-page1-960px-thumbnail.tif.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Steel awning windows, Pearl Harbor naval building, Hawaii", "by": "Historic American Buildings Survey", "lic": "Public domain", "page": "https://commons.wikimedia.org/wiki/File:CLOSE-UP_VIEW_OF_PROJECTED_STEEL_WINDOWS_AT_BUILDING_NO._1_FACING_NORTH._VENTILATORS_SHOWN_AT_TOP_OR_ROOF._-_U.S._Naval_Base,_Pearl_Harbor,_Ordinance_Operations_Building,_West_Loch_HABS_HI,2-PEHA,38-5.tif"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Bergen_skuteviksveien_-_von_der_ohes_vei_RK_Skuteviken_IMG_5213.jpg/960px-Bergen_skuteviksveien_-_von_der_ohes_vei_RK_Skuteviken_IMG_5213.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Top-hinged windows propped open, Bergen, Norway", "by": "Bjoertvedt", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Bergen_skuteviksveien_-_von_der_ohes_vei_RK_Skuteviken_IMG_5213.jpg"}]}, "Sliding": {"p": [["Andersen", "100 Series gliding", "Fibrex composite", "https://www.andersenwindows.com/windows-and-doors/windows/sliding-windows"], ["Milgard", "Tuscany and Trinsic", "Vinyl", "https://www.milgard.com/windows/sliding-windows"], ["Marvin", "Elevate glider", "Fiberglass outside with wood inside", "https://www.marvin.com/products/windows/sliding"]], "ph": [{"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Windows_in_Home_Improvement_Store_22.jpg/960px-Windows_in_Home_Improvement_Store_22.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Two-panel sliding window on display", "by": "Stilfehler", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Windows_in_Home_Improvement_Store_22.jpg"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/%E7%AA%93%E3%81%A8%E3%83%99%E3%83%B3%E3%83%81_%282885923411%29.jpg/960px-%E7%AA%93%E3%81%A8%E3%83%99%E3%83%B3%E3%83%81_%282885923411%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Sliding window and bench, Japan", "by": "minato kaidou", "lic": "CC BY-SA 2.0", "page": "https://commons.wikimedia.org/wiki/File:%E7%AA%93%E3%81%A8%E3%83%99%E3%83%B3%E3%83%81_(2885923411).jpg"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/%E9%87%91%E5%9F%8E%E8%8B%91_%E6%9B%B8%E9%99%A2_%E7%B8%81%E5%81%B4_%282%29.jpg/960px-%E9%87%91%E5%9F%8E%E8%8B%91_%E6%9B%B8%E9%99%A2_%E7%B8%81%E5%81%B4_%282%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Sliding glass windows along a veranda, Japan", "by": "Gryffindor", "lic": "CC0", "page": "https://commons.wikimedia.org/wiki/File:%E9%87%91%E5%9F%8E%E8%8B%91_%E6%9B%B8%E9%99%A2_%E7%B8%81%E5%81%B4_(2).jpg"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Fukuoka-j%C5%8D_Shiomi-yagura_The_mus%C5%8Dmado_J%C5%8Dnai_Ch%C5%AB%C5%8D-ku_Fukuoka_20250425_150424.jpg/960px-Fukuoka-j%C5%8D_Shiomi-yagura_The_mus%C5%8Dmado_J%C5%8Dnai_Ch%C5%AB%C5%8D-ku_Fukuoka_20250425_150424.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Musōmado sliding lattice window, Fukuoka Castle, Japan", "by": "Hirho", "lic": "CC BY 4.0", "page": "https://commons.wikimedia.org/wiki/File:Fukuoka-j%C5%8D_Shiomi-yagura_The_mus%C5%8Dmado_J%C5%8Dnai_Ch%C5%AB%C5%8D-ku_Fukuoka_20250425_150424.jpg"}]}, "Picture": {"p": [["Andersen", "400 Series and 100 Series", "Wood with clad exterior, or Fibrex composite", "https://www.andersenwindows.com/windows-and-doors/windows/picture-windows"], ["Milgard", "Trinsic and Tuscany", "Vinyl, slim frames", "https://www.milgard.com/windows/picture-windows"], ["Marvin", "Modern and Elevate", "Fiberglass outside with wood inside", "https://www.marvin.com/products/windows/picture"]], "ph": [{"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Farnsworth_House_2006.jpg/960px-Farnsworth_House_2006.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Farnsworth House by Mies van der Rohe, Plano, Illinois", "by": "Carol M. Highsmith", "lic": "Public domain", "page": "https://commons.wikimedia.org/wiki/File:Farnsworth_House_2006.jpg"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Glass_House_2006.jpg/960px-Glass_House_2006.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Glass House by Philip Johnson, New Canaan, Connecticut", "by": "Carol M. Highsmith", "lic": "Public domain", "page": "https://commons.wikimedia.org/wiki/File:Glass_House_2006.jpg"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Eames_House_2.jpg/960px-Eames_House_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Eames House, Los Angeles", "by": "Ilpo's Sojourn", "lic": "CC BY 2.0", "page": "https://commons.wikimedia.org/wiki/File:Eames_House_2.jpg"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Gropius_House%2C_Lincoln%2C_Massachusetts_-_Front_View.JPG/960px-Gropius_House%2C_Lincoln%2C_Massachusetts_-_Front_View.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Gropius House, Lincoln, Massachusetts", "by": "Daderot", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Gropius_House,_Lincoln,_Massachusetts_-_Front_View.JPG"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Mid-century_modern_window.jpg/960px-Mid-century_modern_window.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Mid-century modern window wall, Spokane, Washington", "by": "Sandykayz", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Mid-century_modern_window.jpg"}]}, "Bay": {"p": [["Andersen", "400 Series bay and bow", "Wood with clad exterior", "https://www.andersenwindows.com/windows-and-doors/windows/bay-windows-bow-windows"], ["Pella", "Bay and bow windows", "Wood or vinyl, built from casement or double-hung units", "https://www.pella.com/shop/windows/bay/"], ["Marvin", "Ultimate and Elevate bay and bow", "Clad wood, or fiberglass with wood inside", "https://www.marvin.com/products/windows/bay-and-bow"]], "ph": [{"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Ukrainian_Village_Architecture_-_Chicago_-_Illinois_-_USA_-_01.jpg/960px-Ukrainian_Village_Architecture_-_Chicago_-_Illinois_-_USA_-_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Bay windows, Ukrainian Village, Chicago", "by": "Adam Jones, Ph.D.", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Ukrainian_Village_Architecture_-_Chicago_-_Illinois_-_USA_-_01.jpg"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Painted_Ladies_San_Francisco_January_2013_panorama_2.jpg/960px-Painted_Ladies_San_Francisco_January_2013_panorama_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Painted Ladies bay windows, San Francisco", "by": "King of Hearts", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Painted_Ladies_San_Francisco_January_2013_panorama_2.jpg"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Harley_Clarke_Mansion_Evanston_Illinois_Bay_Window_2019-0266.jpg/960px-Harley_Clarke_Mansion_Evanston_Illinois_Bay_Window_2019-0266.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Bay window inside Harley Clarke Mansion, Evanston, Illinois", "by": "Paul R. Burley", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Harley_Clarke_Mansion_Evanston_Illinois_Bay_Window_2019-0266.jpg"}, {"src": "https://upload.wikimedia.org/wikipedia/commons/0/06/Vernon_Avenue.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled", "cap": "Row houses with bays, Vernon Avenue, Chicago (historic)", "by": "Burnhamandroot", "lic": "CC BY-SA 3.0", "page": "https://commons.wikimedia.org/wiki/File:Vernon_Avenue.jpg"}, {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Lengerich_Bahnhofstrasse_18_Haus_Jasper_02.jpg/960px-Lengerich_Bahnhofstrasse_18_Haus_Jasper_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail", "cap": "Bay window on Haus Jasper, Lengerich, Germany", "by": "J.-H. Janßen", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Lengerich_Bahnhofstrasse_18_Haus_Jasper_02.jpg"}]}};
  function exHTML(k) {
    var E = EXAMPLES[k]; if (!E) return '';
    var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
    return '<h2 style="margin-top:30px">Real examples</h2><p class="sub">Real product lines you can ask a dealer about, and real buildings with ' + k.toLowerCase() + ' windows. We are independent and not paid by these makers.</p>' +
      '<div class="facts" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">' + E.p.map(function (p) { return '<a class="card bf" href="' + p[3] + '" target="_blank" rel="noopener"><div class="k">' + esc(p[0]) + '</div><div class="v" style="font-size:1.1rem">' + esc(p[1]) + '</div><div class="small">' + esc(p[2]) + '</div><div class="small" style="color:#3e6450;margin-top:6px">See it on ' + esc(p[0]) + '.com &rarr;</div></a>'; }).join('') + '</div>' +
      (E.ph.length ? '<div class="exg" style="--n:' + E.ph.length + '">' + E.ph.map(function (x) { return '<figure><img loading="lazy" src="' + x.src + '" alt="' + esc(x.cap) + '"><figcaption>' + esc(x.cap) + '<br><a href="' + x.page + '" target="_blank" rel="noopener">Photo: ' + esc(x.by) + ', ' + esc(x.lic) + ', via Wikimedia Commons</a></figcaption></figure>'; }).join('') + '</div>' : '');
  }
  if (TYPE) {
    var k = TYPE, I = INFO[k], T = TIPS[k], st = STYLE[k];
    document.title = k + ' Windows: Cost, Pros and Cons | US Window Company';
    var rows = Object.keys(MAT).map(function (m) { var lo = (st[0] + MAT[m][0]) / 2, hi = (st[1] + MAT[m][1]) / 2; return '<tr><td>' + m + '</td><td>' + money(lo) + ' to ' + money(hi) + '</td><td>' + money(lo * 8) + ' to ' + money(hi * 8) + '</td></tr>'; }).join('');
    var others = Object.keys(STYLE).filter(function (x) { return x !== k; }).map(function (x) { return '<a href="/p/' + slug(x) + '.html">' + x + '</a>'; }).join(' &middot; ');
    root.innerHTML = TOP + '<div class="hero" style="min-height:300px;background-image:url(' + BASE + I.img + ')"><div class="in"><h1>' + k + ' windows</h1><p>' + I.how + '</p><a class="btn light" href="/?style=' + encodeURIComponent(k) + '#est">Estimate my cost</a><a class="btn green" href="/#quote">Get free quotes</a></div></div>' +
      '<section class="blk"><div class="gd" style="grid-template-columns:120px 1fr"><div>' + svgStyle(k) + '</div><div><h3>How they work</h3><p>' + T.more + '</p><p class="small">' + T.sizes + '</p></div></div>' +
      '<h2>What ' + k.toLowerCase() + ' windows cost</h2><p class="sub">Installed, per window, by frame material. 2026 national ranges; your quote depends on size, glass and access.</p>' +
      '<table class="ct"><tr><th>Frame</th><th>Per window</th><th>8 windows</th></tr>' + rows + '</table>' +
      '<div class="facts" style="margin-top:24px"><div class="card"><div class="k">Good</div><ul>' + I.pros.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div><div class="card" style="border-left-color:#8a5a2b"><div class="k">Watch out</div><ul>' + I.cons.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div><div class="card"><div class="k">Best for</div><p style="margin:6px 0 0">' + I.best + '</p></div></div>' +
      '<div id="uswc-en" data-kind="style" data-name="' + k + '"></div>' +
      exHTML(k) +
      '<h2 style="margin-top:30px">Buying tips</h2><ul class="tips">' + T.tips.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
      skipHTML(k, k === 'Picture' || k === 'Bay' ? 'a ' + k.toLowerCase() + ' window' : k.toLowerCase() + ' windows') +
      '<p style="margin-top:24px"><a class="btn green" href="/?style=' + encodeURIComponent(k) + '#est">Price ' + k.toLowerCase() + ' windows for my home</a></p>' +
      '<p class="small">Other styles: ' + others + ' &middot; <a href="/p/window-styles.html">Compare all</a></p></section>' +
      '<footer class="ft">US Window Company is an independent homeowner guide. Prices are national ranges from Fixr (2026). Example photos are illustrations. &copy; ' + new Date().getFullYear() + ' US Window Company<div class="bb"><a href="https://www.blogger.com" target="_blank" rel="noopener" title="Powered by Blogger" aria-label="Blogger"><svg viewBox="0 0 24 24" width="22" height="22"><rect width="24" height="24" rx="5" fill="#f57d00"/><path fill="#fff" d="M8 6h5a3 3 0 0 1 3 3v.6a1 1 0 0 0 1 1 1.4 1.4 0 0 1 1 1.4V15a3 3 0 0 1-3 3H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm1.6 3.2a.8.8 0 0 0 0 1.6h2.8a.8.8 0 0 0 0-1.6zm0 4a.8.8 0 0 0 0 1.6h4.8a.8.8 0 0 0 0-1.6z"/></svg></a></div></footer>';
    return;
  }
  if (/\/p\/window-styles/.test(location.pathname) || /[?&]view=styles/.test(location.search)) {
    document.title = 'Window Styles Explained | US Window Company';
    root.innerHTML = TOP + '<section class="blk"><h2>Window styles, explained</h2><p class="sub">How each one works, what it costs installed, and where it shines. Prices are 2026 national ranges per window.</p><p class="toc small">' +
      Object.keys(STYLE).map(function (k) { return '<a href="#g-' + k.toLowerCase() + '">' + k + '</a>'; }).join('') + '</p>' +
      Object.keys(STYLE).map(function (k) {
        var I = INFO[k];
        return '<div class="gd" id="g-' + k.toLowerCase() + '"><div><img src="' + BASE + I.img + '" alt="' + k + ' window example" loading="lazy"></div><div><h3>' + k + ' windows</h3><div class="small" style="color:#2f4a3a;font-size:1rem">' + money(srange(k)[0]) + ' to ' + money(srange(k)[1]) + ' each, installed</div><p>' + I.how + '</p>' +
          '<div class="pc"><div><b style="font-weight:normal;color:#3e6450">Good</b><ul>' + I.pros.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div><div><b style="font-weight:normal;color:#8a5a2b">Watch out</b><ul>' + I.cons.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></div>' +
          '<p class="small" style="margin-top:10px"><b>Best for:</b> ' + I.best + '</p><a class="btn light" style="margin-top:6px" href="/p/' + k.toLowerCase() + '-windows.html">Full ' + k.toLowerCase() + ' guide</a><a class="btn green" style="margin-top:6px" href="/?style=' + encodeURIComponent(k) + '#est">Price ' + k.toLowerCase() + ' windows</a></div></div>';
      }).join('') +
      '<p class="small">Example photos are illustrations. Ready to compare real offers? <a href="/#quote">Get free local quotes</a>.</p></section>' +
      '<footer class="ft">US Window Company is an independent homeowner guide. Prices are national ranges from Fixr (2026). &copy; ' + new Date().getFullYear() + ' US Window Company<div class="bb"><a href="https://www.blogger.com" target="_blank" rel="noopener" title="Powered by Blogger" aria-label="Blogger"><svg viewBox="0 0 24 24" width="22" height="22"><rect width="24" height="24" rx="5" fill="#f57d00"/><path fill="#fff" d="M8 6h5a3 3 0 0 1 3 3v.6a1 1 0 0 0 1 1 1.4 1.4 0 0 1 1 1.4V15a3 3 0 0 1-3 3H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm1.6 3.2a.8.8 0 0 0 0 1.6h2.8a.8.8 0 0 0 0-1.6zm0 4a.8.8 0 0 0 0 1.6h4.8a.8.8 0 0 0 0-1.6z"/></svg></a></div></footer>';
    return;
  }

  root.innerHTML =
    TOP.replace('/#est','#est').replace('/#quote','#quote').replace('/#faq','#faq') +
    '<div class="hero" style="background-image:url(' + BASE + 'hero.jpg)"><div class="in"><h1>Real numbers. Honest window comparisons.</h1><p class="hsub">Compare window styles, frame materials, local costs and energy savings with zero sales pressure, using the same NFRC ratings and building-code rules the pros work from.</p><a class="btn green" href="#est">Launch Cost Estimator</a><a class="protl" href="/p/for-pros.html">Are you a pro? Jump to Pro Tools &rarr;</a></div></div>' +
    '<section class="blk" id="est"><h2>What will new windows cost?</h2><p class="sub">Installed prices per window from 2026 national cost data. Enter your ZIP and we look up your climate, energy prices and the age of homes near you.</p>' +
    '<div class="bench"><div class="sheet"><h3>Window Worksheet</h3>' +
    '<label class="f">windows <input id="w-n" type="number" min="1" max="60" value="8"></label>' +
    '<label class="f">style <select id="w-s">' + opts(STYLE, 'Double-hung') + '</select></label>' +
    '<label class="f">material <select id="w-m">' + opts(MAT, 'Vinyl') + '</select></label>' +
    '<label class="f">old windows <select id="w-o"><option value="0.9">single-pane or metal</option><option value="0.5" selected>old double-pane</option><option value="0.35">newer double-pane</option></select></label>' +
    '<label class="f">ZIP <input id="w-z" inputmode="numeric" maxlength="5" placeholder="e.g. 60601"></label>' +
    '<div class="total">estimated cost<b id="w-t">$0</b><span class="small" id="w-pw"></span></div>' +
    '<button type="button" class="btn green t3b" id="w-t3" style="margin:12px 0 0">Save to My Top 3</button><p class="small" style="margin:10px 0 0">Ranges blend the style and the frame material. Custom sizes, upper floors and rotted frames cost more. Always get 2 to 3 written quotes.</p></div>' +
    '<div><div class="facts" id="w-facts"><div class="card"><div class="k">Your area</div><div class="v">Enter a ZIP</div><div class="small">We will show local facts here.</div></div></div>' +
    '<p class="small" id="w-src" style="margin-top:14px"></p></div></div></section>' +
    '<section class="blk" id="styles" style="background:#efe4cc"><h2>Window styles, plainly</h2><p class="sub">Tap a style to see how it works, with photos, pros and cons.</p><div class="styles">' +
    Object.keys(STYLE).map(function (k) { return '<a class="st" style="text-decoration:none;color:inherit" href="/p/' + k.toLowerCase() + '-windows.html">' + svgStyle(k) + '<b>' + k + '</b><span>' + STYLE[k][2] + '</span><em>' + money(srange(k)[0]) + ' to ' + money(srange(k)[1]) + ' each</em></a>'; }).join('') +
    '</div><a class="more" href="/p/window-styles.html">See every style explained, with photos, pros and cons &rarr;</a><h3 style="font-weight:normal;margin:30px 0 10px;color:#2f4a3a">Frame materials</h3><div class="mats">' +
    Object.keys(MAT).map(function (k) { return '<a class="card" style="display:block;text-decoration:none;color:inherit" href="/p/' + k.toLowerCase() + '-windows.html"><div class="k">' + k + '</div><div class="v" style="font-size:1.2rem">' + money(MAT[k][0]) + ' to ' + money(MAT[k][1]) + '</div><div class="small">' + MAT[k][2] + '</div></a>'; }).join('') +
    '</div><a class="more" href="/p/frame-materials.html">Compare all frame materials, with photos, lifespan and upkeep &rarr;</a></section>' +
    '<section class="blk wood" id="quote"><h2>Get free local quotes</h2><p class="sub">No pressure, no obligation. Tell us about your windows and local installers can follow up with written quotes.</p><div id="q-wrap"><form class="q" id="q-form">' +
    '<input name="name" placeholder="Your name" required><input name="email" type="email" placeholder="Email" required>' +
    '<input name="phone" placeholder="Phone (optional)"><input name="zip" placeholder="ZIP code" inputmode="numeric" required>' +
    '<select name="timeline"><option value="">When are you planning?</option><option>As soon as possible</option><option>1 to 3 months</option><option>3 to 6 months</option><option>Just researching</option></select>' +
    '<input name="count" placeholder="Number of windows">' +
    '<textarea name="notes" placeholder="Anything else? Drafts, foggy glass, a bay you love..."></textarea>' +
    '<label class="full small" style="color:#f1dfba"><input type="checkbox" required style="width:auto;margin-right:6px">I agree that window installers may contact me about my request.</label>' +
    '<div class="full"><button class="btn light" type="submit">Request my free quotes</button><div class="trust">&#128274; Zero spam. No pushy sales calls. No obligation. Your details are never sold to third-party telemarketers.</div></div></form></div></section>' +
    '<section class="blk faq" id="faq"><h2>Guides: straight answers</h2>' +
    '<details><summary>Repair or replace?</summary><p>Replace when frames are soft or rotted, glass fogs between panes (a failed seal), or sashes stick and leak air. A single cracked pane or worn weatherstripping is usually a repair.</p></details>' +
    '<details><summary>What does ENERGY STAR mean for windows?</summary><p>ENERGY STAR Version 7.0 sets a maximum U-factor (heat loss) by climate zone: 0.22 Northern, 0.25 North-Central, 0.28 South-Central, 0.32 Southern. Lower is better. Look for the NFRC label on the window.</p></details>' +
    '<details><summary>Insert or full-frame replacement?</summary><p>An insert fits a new window inside the existing frame and costs less. Full-frame removes everything to the studs; it is the right call when the frame is damaged or you want a different size.</p></details>' +
    '<details><summary>When is the best time to buy?</summary><p>Installers are busiest in spring and summer. Fall and winter often bring shorter waits and better labor prices.</p></details>' +
    '<details><summary>How many quotes should I get?</summary><p>Two to three written quotes that list the brand, series, U-factor, installation type and warranty, so you compare the same thing.</p></details></section>' +
    '<footer class="ft">US Window Company is an independent homeowner guide. Prices are national ranges from Fixr (2026); local energy prices from the U.S. Energy Information Administration; climate from Open-Meteo; home ages from the U.S. Census Bureau ACS 5-year survey; efficiency criteria from ENERGY STAR. Estimates are approximate. &copy; ' + new Date().getFullYear() + ' US Window Company<div class="bb"><a href="https://www.blogger.com" target="_blank" rel="noopener" title="Powered by Blogger" aria-label="Blogger"><svg viewBox="0 0 24 24" width="22" height="22"><rect width="24" height="24" rx="5" fill="#f57d00"/><path fill="#fff" d="M8 6h5a3 3 0 0 1 3 3v.6a1 1 0 0 0 1 1 1.4 1.4 0 0 1 1 1.4V15a3 3 0 0 1-3 3H8a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm1.6 3.2a.8.8 0 0 0 0 1.6h2.8a.8.8 0 0 0 0-1.6zm0 4a.8.8 0 0 0 0 1.6h4.8a.8.8 0 0 0 0-1.6z"/></svg></a></div></footer>';

  var $ = function (id) { return document.getElementById(id); };
  var local = null; // {city,state,lat,lon,hdd,cdd,elec,gas,year}

  function calc() {
    var n = Math.max(1, Math.min(60, +$('w-n').value || 1));
    var st = STYLE[$('w-s').value], m = MAT[$('w-m').value];
    var lo = (st[0] + m[0]) / 2, hi = (st[1] + m[1]) / 2;
    $('w-t').textContent = money(lo * n) + ' to ' + money(hi * n);
    $('w-pw').textContent = money(lo) + ' to ' + money(hi) + ' per window, installed';
    if (local) renderFacts(n);
    return money(lo * n) + ' - ' + money(hi * n);
  }
  function zoneOf(hdd) { for (var i = 0; i < ZONES.length; i++) if (hdd >= ZONES[i].minHdd) return ZONES[i]; return ZONES[3]; }
  function renderFacts(n) {
    var L = local, h = [];
    h.push('<div class="card"><div class="k">Your area</div><div class="v">' + esc(L.city) + ', ' + esc(L.state) + '</div><div class="small">ZIP ' + esc(L.zip) + '</div></div>');
    if (L.year) {
      var age = new Date().getFullYear() - L.year;
      h.push('<div class="card"><div class="k">Typical home here</div><div class="v">Built ' + L.year + '</div><div class="small">Median year built, about ' + age + ' years ago.' + (L.year < 1990 ? ' Many still have original or first-replacement windows.' : '') + '</div></div>');
    }
    if (L.hdd != null) {
      var z = zoneOf(L.hdd);
      h.push('<div class="card"><div class="k">Climate</div><div class="v">' + z.name + '</div><div class="small">' + L.hdd.toLocaleString() + ' heating and ' + L.cdd.toLocaleString() + ' cooling degree days last year. ENERGY STAR windows here: U-factor ' + z.u + ' or lower.</div></div>');
      var uOld = +$('w-o').value, dU = Math.max(0, uOld - z.u), area = 15 * n, sav = 0, parts = [];
      if (L.gas) { var heat = dU * area * L.hdd * 24 / (0.9 * 100000) * (L.gas / 10.37); sav += heat; }
      if (L.elec) { var cool = dU * area * L.cdd * 24 / (3412 * 3) * (L.elec / 100); sav += cool; }
      if (L.gas) parts.push('gas $' + (L.gas / 10.37).toFixed(2) + '/therm');
      if (L.elec) parts.push('power ' + L.elec + '¢/kWh');
      if (sav > 0) h.push('<div class="card"><div class="k">Possible yearly savings</div><div class="v">about ' + money(sav) + '</div><div class="small">Heat flow through ' + n + ' windows of about 15 sq ft each, old vs. ENERGY STAR glass, at ' + esc(L.state) + ' prices (' + parts.join(', ') + '). Rough estimate; drafts and sun add more.</div></div>');
    }
    if (window.USWCE && L.hdd != null && L.elec) h.push('<div class="card" style="grid-column:1/-1"><div class="k">Best fit for ' + esc(L.city) + '</div>' + USWCE.bestHTML(L, "gas", 15) + '<a class="btn green" href="/p/energy-planner.html">Plan my windows: energy, cost and savings</a></div>');
    $('w-facts').innerHTML = h.join('');
  }
  function j(u) { return Promise.race([fetch(u).then(function (r) { if (!r.ok) throw r.status; return r.json(); }), new Promise(function (_, rej) { setTimeout(function () { rej('timeout'); }, 9000); })]); }
  function lookup(zip) {
    if (!/^\d{5}$/.test(zip)) return;
    $('w-facts').innerHTML = '<div class="card"><div class="k">Looking up</div><div class="v">ZIP ' + zip + '</div><div class="small">One moment...</div></div>';
    j('https://api.zippopotam.us/us/' + zip).then(function (d) {
      var p = d.places[0]; local = { zip: zip, city: p['place name'], state: p['state abbreviation'], lat: +p.latitude, lon: +p.longitude };
      var y = new Date().getFullYear() - 1, tasks = [];
      tasks.push(j('https://archive-api.open-meteo.com/v1/archive?latitude=' + local.lat + '&longitude=' + local.lon + '&start_date=' + y + '-01-01&end_date=' + y + '-12-31&daily=temperature_2m_mean&temperature_unit=fahrenheit').then(function (w) {
        var t = w.daily.temperature_2m_mean, hd = 0, cd = 0; t.forEach(function (x) { if (x == null) return; if (x < 65) hd += 65 - x; else cd += x - 65; });
        local.hdd = Math.round(hd); local.cdd = Math.round(cd);
      }).catch(function () {}));
      if (KEYS.eia) {
        var e = 'https://api.eia.gov/v2/', q = '&frequency=annual&data%5B0%5D=' ;
        tasks.push(j(e + 'electricity/retail-sales/data/?api_key=' + KEYS.eia + q + 'price&facets%5Bsectorid%5D%5B%5D=RES&facets%5Bstateid%5D%5B%5D=' + local.state + '&sort%5B0%5D%5Bcolumn%5D=period&sort%5B0%5D%5Bdirection%5D=desc&length=1').then(function (r) { local.elec = +r.response.data[0].price; }).catch(function () {}));
        tasks.push(j(e + 'natural-gas/pri/sum/data/?api_key=' + KEYS.eia + q + 'value&facets%5Bprocess%5D%5B%5D=PRS&facets%5Bduoarea%5D%5B%5D=S' + local.state + '&sort%5B0%5D%5Bcolumn%5D=period&sort%5B0%5D%5Bdirection%5D=desc&length=1').then(function (r) { local.gas = +r.response.data[0].value; }).catch(function () {}));
      }
      if (KEYS.census) tasks.push(j('https://api.census.gov/data/2022/acs/acs5?get=B25035_001E&for=zip%20code%20tabulation%20area:' + zip + '&key=' + KEYS.census).then(function (r) { var v = +r[1][0]; if (v > 1800) local.year = v; }).catch(function () {}));
      return Promise.all(tasks).then(function () { try { if (local.hdd != null && local.elec) localStorage.setItem('uswc_local', JSON.stringify(local)); } catch (x) {} calc(); var qz = document.querySelector('#q-form [name=zip]'); if (qz && !qz.value) qz.value = zip; });
    }).catch(function () { $('w-facts').innerHTML = '<div class="card"><div class="k">ZIP not found</div><div class="v">Try another</div><div class="small">Enter a 5-digit US ZIP code.</div></div>'; });
  }
  ['w-n', 'w-s', 'w-m', 'w-o'].forEach(function (id) { $(id).addEventListener('input', calc); $(id).addEventListener('change', calc); });
  $('w-z').addEventListener('input', function () { var z = this.value.replace(/\D/g, ''); if (z.length === 5) lookup(z); });
  $('q-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var fd = new FormData(this), body = new URLSearchParams();
    ['name', 'email', 'phone', 'zip', 'count', 'timeline', 'notes'].forEach(function (k) { body.append('entry.' + F[k], fd.get(k) || ''); });
    body.append('entry.' + F.style, $('w-s').value); body.append('entry.' + F.material, $('w-m').value); body.append('entry.' + F.estimate, calc());
    fetch(FORM, { method: 'POST', mode: 'no-cors', body: body }).finally(function () {
      $('q-wrap').innerHTML = '<div class="ok">Thank you. Your request is in. A local installer may reach out with a written quote. Compare at least two, and ask for the U-factor and warranty in writing.</div>';
    });
  });
  $('w-t3').addEventListener('click', function () {
    var sN = $('w-s').value, mN = $('w-m').value, st = STYLE[sN], m = MAT[mN], it = { style: sN, frame: mN, lo: (st[0] + m[0]) / 2, hi: (st[1] + m[1]) / 2, sav: null, tag: '' };
    if (local && window.USWCE) { try { var o = USWCE.oldWin('0.55', 15, local, 'gas'), e = USWCE.newWin(sN, mN, 15, local, 'gas'); it.sav = o.cost - e.cost; it.tag = USWCE.tagFor ? USWCE.tagFor(sN, mN, local) : ''; } catch (x) {} }
    if (window.USWCT3) USWCT3.add(it);
  });
  try { var pre = localStorage.getItem('uswc_t3_quote'); if (pre) { var qn = document.querySelector('#q-form [name=notes]'); if (qn && !qn.value) qn.value = pre; localStorage.removeItem('uswc_t3_quote'); } } catch (x) {}
  var ps = (location.search.match(/[?&]style=([^&]+)/) || [])[1]; if (ps && STYLE[decodeURIComponent(ps)]) $('w-s').value = decodeURIComponent(ps);
  var pq = (location.search.match(/[?&]mat=([^&]+)/) || [])[1]; if (pq && MAT[decodeURIComponent(pq)]) $('w-m').value = decodeURIComponent(pq);
  calc();
})();

/* uswc: click any table header to sort (2026-12-30) */
(function () {
  if (window.__uswcSort) return; window.__uswcSort = 1;
  function val(t) {
    t = (t || '').replace(/,/g, '').trim();
    var m = t.match(/-?\d+(\.\d+)?/);
    return m ? parseFloat(m[0]) : null;
  }
  document.addEventListener('click', function (ev) {
    var th = ev.target.closest && ev.target.closest('#uswc table.ct th');
    if (!th || (ev.target.closest('a,button,input,select'))) return;
    var tr = th.parentNode, table = th.closest('table');
    if (table.classList.contains('sch') || tr !== table.querySelector('tr')) return;
    var idx = Array.prototype.indexOf.call(tr.children, th);
    var body = tr.parentNode, rows = [], n = tr.nextElementSibling;
    while (n) { if (n.tagName === 'TR') rows.push(n); n = n.nextElementSibling; }
    if (tr.parentNode.tagName === 'THEAD') { var tb = table.querySelector('tbody'); if (!tb) return; body = tb; rows = Array.prototype.slice.call(tb.children); }
    var dir = th.classList.contains('s-asc') ? -1 : 1;
    Array.prototype.forEach.call(tr.children, function (c) { c.classList.remove('s-asc', 's-desc'); });
    th.classList.add(dir === 1 ? 's-asc' : 's-desc');
    var allNum = rows.every(function (r) { var c = r.children[idx]; return c && val(c.textContent) !== null; });
    rows.sort(function (a, b) {
      var x = a.children[idx] ? a.children[idx].textContent : '', y = b.children[idx] ? b.children[idx].textContent : '';
      return dir * (allNum ? val(x) - val(y) : x.localeCompare(y));
    });
    rows.forEach(function (r) { body.appendChild(r); });
  });
})();

/* uswc: photo popup (2026-12-30) */
(function () {
  if (window.__uswcLb) return; window.__uswcLb = 1;
  var st = document.createElement('style');
  st.textContent = '#uswc-lb{position:fixed;inset:0;background:rgba(20,14,8,.9);z-index:99999;display:none;align-items:center;justify-content:center;flex-direction:column;padding:20px;box-sizing:border-box}#uswc-lb.on{display:flex}#uswc-lb img{max-width:94vw;max-height:80vh;object-fit:contain;box-shadow:0 8px 30px rgba(0,0,0,.6);background:#fff}#uswc-lb .cap{color:#f3ead8;font:15px Georgia,serif;margin-top:12px;text-align:center;max-width:90vw}#uswc-lb .cap a{color:#e8d9b5}#uswc-lb button{position:absolute;background:rgba(255,255,255,.15);color:#fff;border:0;font-size:28px;line-height:1;width:46px;height:46px;border-radius:50%;cursor:pointer}#uswc-lb .x{top:14px;right:14px}#uswc-lb .pv{left:14px;top:50%}#uswc-lb .nx{right:14px;top:50%}';
  document.head.appendChild(st);
  var lb = document.createElement('div'); lb.id = 'uswc-lb';
  lb.innerHTML = '<button class="x" aria-label="Close">&times;</button><button class="pv" aria-label="Previous">&#8249;</button><img alt=""><div class="cap"></div><button class="nx" aria-label="Next">&#8250;</button>';
  document.body.appendChild(lb);
  var list = [], idx = 0, img = lb.querySelector('img'), cap = lb.querySelector('.cap');
  function show(i) { idx = (i + list.length) % list.length; var f = list[idx]; img.src = f.querySelector('img').src; img.alt = f.querySelector('img').alt; cap.innerHTML = f.querySelector('figcaption').innerHTML; var multi = list.length > 1; lb.querySelector('.pv').style.display = lb.querySelector('.nx').style.display = multi ? '' : 'none'; }
  function close() { lb.classList.remove('on'); img.src = ''; }
  document.addEventListener('click', function (e) {
    var im = e.target.closest && e.target.closest('#uswc .exg img');
    if (im) { var g = im.closest('.exg'); list = Array.prototype.slice.call(g.querySelectorAll('figure')); show(list.indexOf(im.closest('figure'))); lb.classList.add('on'); return; }
    if (!lb.classList.contains('on')) return;
    if (e.target.closest('.pv')) { show(idx - 1); return; }
    if (e.target.closest('.nx')) { show(idx + 1); return; }
    if (e.target.closest('.cap a')) return;
    if (e.target === lb || e.target.closest('.x') || e.target === img) close();
  });
  document.addEventListener('keydown', function (e) { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') show(idx - 1); else if (e.key === 'ArrowRight') show(idx + 1); });
})();

/* uswc: My Top 3 comparison (2026-12-30) */
(function () {
  if (window.USWCT3) return;
  var KEY = 'uswc_top3';
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '[]').slice(0, 3); } catch (e) { return []; } }
  function save(a) { try { localStorage.setItem(KEY, JSON.stringify(a.slice(0, 3))); } catch (e) {} }
  function m(v) { return '$' + Math.round(v).toLocaleString(); }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  var st = document.createElement('style');
  st.textContent = '#t3d{position:fixed;left:0;right:0;bottom:0;z-index:9990;background:#2f4a3a;color:#f7f0e1;box-shadow:0 -4px 16px rgba(0,0,0,.3);font-family:Georgia,serif;display:none}#t3d.on{display:block}#t3d .hd{display:flex;align-items:center;justify-content:space-between;padding:8px 16px;cursor:pointer}#t3d .hd b{font-size:1.05rem}#t3d .bd{padding:0 16px 12px}#t3d.min .bd{display:none}#t3d .cs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}#t3d .c{background:#fffdf7;color:#2b2219;border-radius:3px;padding:8px 10px;position:relative;font-size:.9rem}#t3d .c b{display:block;font-size:1rem}#t3d .c .tg{display:inline-block;background:#b8913a;color:#2b2219;font-size:.75rem;padding:1px 7px;border-radius:999px;margin-top:4px}#t3d .c .x{position:absolute;top:2px;right:6px;border:0;background:none;font-size:18px;cursor:pointer;color:#7a5418}#t3d .c.e{background:rgba(255,255,255,.08);color:#d9e4d6;border:1px dashed rgba(255,255,255,.3)}#t3d .ac{margin-top:10px}#t3d .ac button,#t3d .ac a{display:inline-block;background:#fdf6e6;color:#2b2219;border:2px solid #b8913a;border-radius:4px;padding:7px 14px;margin:0 8px 6px 0;font:inherit;font-size:.95rem;cursor:pointer;text-decoration:none}#t3d .ac a.q{background:#b8913a}@media(max-width:700px){#t3d .cs{grid-template-columns:1fr}}#uswc button.t3s{font:inherit;font-size:.8rem;border:1px solid #b8913a;background:#fdf6e6;border-radius:999px;padding:2px 9px;cursor:pointer;white-space:nowrap}#uswc button.t3s.on{background:#2f4a3a;color:#fff}body.t3pad{padding-bottom:200px}';
  document.head.appendChild(st);
  var d = document.createElement('div'); d.id = 't3d'; document.body.appendChild(d);
  function draw() {
    var a = load(); d.classList.toggle('on', a.length > 0); document.body.classList.toggle('t3pad', a.length > 0 && !d.classList.contains('min'));
    var cards = a.map(function (it, i) { return '<div class="c"><button class="x" data-t3x="' + i + '" title="Remove">&times;</button><b>' + esc(it.style) + ' + ' + esc(it.frame) + '</b>Est. cost: ' + m(it.lo) + ' to ' + m(it.hi) + ' per window<br>Est. annual energy savings: ' + (it.sav != null ? m(it.sav) + ' per window' : 'enter a ZIP') + (it.tag ? '<br><span class="tg">' + esc(it.tag) + '</span>' : '') + '</div>'; });
    for (var k = a.length; k < 3; k++) cards.push('<div class="c e">Empty slot. Tap Save to My Top 3 on any option.</div>');
    d.innerHTML = '<div class="hd"><b>My Window Comparison (' + a.length + ' of 3)</b><span>' + (d.classList.contains('min') ? '&#9650; show' : '&#9660; hide') + '</span></div><div class="bd"><div class="cs">' + cards.join('') + '</div><div class="ac"><button type="button" id="t3pdf">Download Comparison PDF</button><a class="q" href="/#quote" id="t3q">Get Quotes for These Options</a><button type="button" id="t3clr">Clear</button></div></div>';
    document.querySelectorAll('#uswc button.t3s').forEach(function (b) { var on = a.some(function (x) { return x.style + x.frame === b.getAttribute('data-s') + b.getAttribute('data-f'); }); b.classList.toggle('on', on); b.textContent = on ? 'Saved' : '+ Top 3'; });
  }
  function add(it) {
    var a = load().filter(function (x) { return x.style + x.frame !== it.style + it.frame; });
    if (a.length >= 3) a.shift();
    a.push(it); save(a); d.classList.remove('min'); draw();
  }
  function pdf() {
    var a = load(); if (!a.length) return;
    var w = window.open('', '_blank'); if (!w) return alert('Allow pop-ups to save the comparison.');
    var rows = a.map(function (it) { return '<tr><td>' + esc(it.style) + '</td><td>' + esc(it.frame) + '</td><td>' + m(it.lo) + ' to ' + m(it.hi) + '</td><td>' + (it.sav != null ? m(it.sav) : '-') + '</td><td>' + esc(it.tag || '') + '</td></tr>'; }).join('');
    w.document.write('<!doctype html><html><head><title>My Window Comparison</title><style>body{font-family:Georgia,serif;margin:30px;color:#2b2219}h1{font-weight:normal;margin:0 0 4px}table{border-collapse:collapse;width:100%;margin-top:16px}th,td{border:1px solid #999;padding:8px 10px;text-align:left}th{background:#efe4cc}.m{font-size:12px;color:#555;margin-top:16px}</style></head><body><h1>My Window Comparison</h1><div>US Window Company, ' + new Date().toLocaleDateString() + '</div><table><tr><th>Window style</th><th>Frame material</th><th>Est. installed cost per window</th><th>Est. annual energy savings per window</th><th>Best for</th></tr>' + rows + '</table><p class="m">Estimates for one 3 by 5 ft window vs. an old double-pane window, using 2026 national installed-cost ranges and your local energy prices. Get 2 to 3 written quotes; ask for the NFRC U-factor and warranty in writing. Made with uswindowcompany.com</p></body></html>');
    w.document.close(); setTimeout(function () { w.print(); }, 300);
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest('#t3d .hd')) { d.classList.toggle('min'); draw(); return; }
    var x = t.closest('[data-t3x]'); if (x) { var a = load(); a.splice(+x.getAttribute('data-t3x'), 1); save(a); draw(); return; }
    if (t.closest('#t3pdf')) { pdf(); return; }
    if (t.closest('#t3clr')) { save([]); draw(); return; }
    if (t.closest('#t3q')) { var a2 = load(); try { localStorage.setItem('uswc_t3_quote', 'Interested in: ' + a2.map(function (it) { return it.style + ' + ' + it.frame; }).join('; ')); } catch (z) {} if (location.pathname === '/' || location.pathname === '') { var qn = document.querySelector('#q-form [name=notes]'); if (qn) { qn.value = localStorage.getItem('uswc_t3_quote'); localStorage.removeItem('uswc_t3_quote'); } } return; }
    var b = t.closest('#uswc button.t3s'); if (b) { try { add(JSON.parse(b.getAttribute('data-t3'))); } catch (z) {} }
  });
  window.USWCT3 = { add: add, draw: draw };
  draw();
  new MutationObserver(function () { if (document.querySelector('#uswc button.t3s:not([data-d])')) { document.querySelectorAll('#uswc button.t3s').forEach(function (b) { b.setAttribute('data-d', 1); }); draw(); } }).observe(document.documentElement, { childList: true, subtree: true });
})();

/* uswc: glossary tooltips (2026-12-30) */
(function () {
  if (window.__uswcTip) return; window.__uswcTip = 1;
  var DEF = { 'u-factor': 'U-factor: how fast heat escapes through the whole window. Lower is better; ENERGY STAR Northern zone needs 0.22 or lower.', 'shgc': 'SHGC (solar heat gain coefficient): the share of the sun\u2019s heat that gets through the glass, from 0 to 1. Lower keeps rooms cooler in summer.', 'thermal break': 'Thermal break: a plastic or resin strip inside a metal frame that stops heat from flowing straight through the metal.', 'thermally broken': 'Thermally broken: a metal frame with a plastic or resin strip inside that stops heat from flowing straight through the metal.' };
  var RE = /\b(U-factor|SHGC|thermal break|thermally broken)\b/i, done = {};
  var st = document.createElement('style');
  st.textContent = '#uswc .tip{border-bottom:1px dotted currentColor;cursor:help}#uswc .tip:after{content:"?";display:inline-block;font:bold 10px/14px Arial,sans-serif;width:14px;height:14px;text-align:center;border-radius:50%;background:#b8913a;color:#fff;margin-left:3px;vertical-align:super}#uswc-tt{position:fixed;z-index:100000;max-width:280px;background:#2b2219;color:#f7f0e1;font:14px/1.4 Georgia,serif;padding:9px 12px;border-radius:4px;box-shadow:0 4px 14px rgba(0,0,0,.35);display:none;pointer-events:none}';
  document.head.appendChild(st);
  var tt = document.createElement('div'); tt.id = 'uswc-tt'; document.body.appendChild(tt);
  function wrap(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { var p = n.parentNode; if (!p || p.closest('a,button,script,style,select,option,textarea,.tip,.top,#uswc-tt,#t3d,h1')) return NodeFilter.FILTER_REJECT; return RE.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP; } });
    var list = []; while (w.nextNode()) list.push(w.currentNode);
    list.forEach(function (n) {
      var mm = n.nodeValue.match(RE); if (!mm) return; var key = mm[1].toLowerCase(), inTh = !!n.parentNode.closest('th');
      if (!inTh && done[key]) return; if (!inTh) done[key] = 1;
      var after = n.splitText(mm.index); after.splitText(mm[1].length);
      var sp = document.createElement('span'); sp.className = 'tip'; sp.tabIndex = 0; sp.setAttribute('data-tip', DEF[key]); sp.textContent = after.nodeValue; after.parentNode.replaceChild(sp, after);
    });
  }
  function show(el) { tt.textContent = el.getAttribute('data-tip'); tt.style.display = 'block'; var r = el.getBoundingClientRect(), x = Math.min(window.innerWidth - tt.offsetWidth - 8, Math.max(8, r.left)), y = r.bottom + 6; if (y + tt.offsetHeight > window.innerHeight) y = r.top - tt.offsetHeight - 6; tt.style.left = x + 'px'; tt.style.top = y + 'px'; }
  document.addEventListener('mouseover', function (e) { var t = e.target.closest && e.target.closest('#uswc .tip'); if (t) show(t); });
  document.addEventListener('mouseout', function (e) { if (e.target.closest && e.target.closest('#uswc .tip')) tt.style.display = 'none'; });
  document.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('#uswc .tip'); if (t) show(t); else tt.style.display = 'none'; });
  window.addEventListener('scroll', function () { tt.style.display = 'none'; }, { passive: true });
  var pend = 0;
  function run() { pend = 0; var r = document.getElementById('uswc'); if (r) wrap(r); }
  new MutationObserver(function () { if (!pend) { pend = 1; setTimeout(run, 150); } }).observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(run, 300);
})();
