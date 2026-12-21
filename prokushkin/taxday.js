/* Prokushkin LLC: Tax Day countdown + taxes owed/paid split + US debt card (all pages; home after intro, other pages above the page text). 2026-12-20 v2 */
(function(){
  function run(){
    var home = document.body.classList.contains('homepage-view') || location.pathname === '/' || location.pathname === '';
    if(document.getElementById('pk-taxcard')) return;
    var css = document.createElement('style');
    css.textContent =
      '#pk-taxcard{background:#fbf6e9;border-radius:10px;padding:30px 40px;box-shadow:0 6px 24px rgba(80,60,20,.08);margin:0 0 40px;text-align:left}' +
      '#pk-taxcard .pk-tl{font:600 12px/1 Montserrat,sans-serif;letter-spacing:3px;color:#9a7b3c;text-transform:uppercase}' +
      '#pk-taxcard .pk-tv{font:700 34px/1.2 "EB Garamond",Garamond,Georgia,serif;color:#55501e;margin-right:12px}' +
      '#pk-taxcard .pk-tn{font:italic 400 19px/1.4 "EB Garamond",Garamond,Georgia,serif;color:#4a463d}' +
      '#pk-taxcard .pk-row{margin:8px 0 0}' +
      '#pk-taxcard hr{border:0;border-top:1px solid #e3d8bf;margin:20px 0}' +
      '#pk-taxcard .pk-src{font:400 12px/1.4 Montserrat,sans-serif;color:#8c8270;margin-top:14px}' +
      '#pk-taxcard .pk-bar{display:flex;height:16px;border-radius:8px;overflow:hidden;margin:16px 0 12px}' +
      '#pk-taxcard .pk-bar span{display:block;height:100%}' +
      '#pk-taxcard .pk-leg{display:flex;flex-wrap:wrap;gap:6px 26px;font:400 14px/1.4 Montserrat,sans-serif;color:#4a463d}' +
      '#pk-taxcard .pk-leg i{display:inline-block;width:11px;height:11px;border-radius:2px;margin-right:7px;vertical-align:-1px}' +
      '#pk-taxcard .pk-leg em{font-style:normal;color:#8c8270}' +
      '#pk-taxcard .pk-eq{display:flex;flex-wrap:wrap;justify-content:center;gap:28px 48px;margin:18px 0 4px}' +
      '#pk-taxcard .pk-eqb{flex:1 1 220px;max-width:300px}' +
      '#pk-taxcard .pk-waf{display:grid;grid-template-columns:repeat(10,1fr);gap:4px;aspect-ratio:1}' +
      '#pk-taxcard .pk-waf i{display:flex;justify-content:center}' +
      '#pk-taxcard .pk-waf i b{display:block;width:42%;height:100%;clip-path:polygon(0 0,100% 0,100% 76%,50% 100%,0 76%);background:#e8e0cc}' +
      '#pk-taxcard .pk-waf i.on b{background:linear-gradient(to bottom,#d98c8c 0 11%,#a9a9a9 11% 18%,#e9b949 18% 76%,#e3c79a 76% 91%,#3a3a3a 91%)}' +
      '#pk-taxcard .pk-x{}' +
      '#pk-taxcard .pk-vid{position:relative;width:100%;aspect-ratio:16/9;border-radius:10px;overflow:hidden;background:#1f2b2f}' +
      '#pk-taxcard .pk-vid iframe{position:absolute;inset:0;width:100%;height:100%;border:0}' +
      '#pk-taxcard .pk-photo{display:block;width:100%;aspect-ratio:1;object-fit:contain;background:#1f2b2f;border-radius:10px}' +
      '#pk-taxcard .pk-live{display:flex;flex-wrap:wrap;gap:20px 48px}' +
      '#pk-taxcard .pk-live>div{flex:1 1 240px}' +
      '#pk-taxcard .pk-live .pk-tv{display:block;font-size:26px;margin:6px 0 2px}' +
      '#pk-taxcard .pk-eqt{font:700 16px/1.3 Montserrat,sans-serif;color:#2f2a22;margin-top:12px}' +
      '#pk-taxcard .pk-eqs{font:italic 400 17px/1.35 "EB Garamond",Garamond,Georgia,serif;color:#4a463d}' +
      '#pk-taxcard .pk-tick{font-variant-numeric:tabular-nums}' +
      '@media (max-width:600px){#pk-taxcard{padding:24px 20px}#pk-taxcard .pk-tv{font-size:28px;display:block}}';
    document.head.appendChild(css);

    var TICK = !/[?&]tick=0/.test(location.search);
    var MON = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var due = new Date(today.getFullYear(), 3, 15);
    if(today > due) due = new Date(today.getFullYear()+1, 3, 15);
    var days = Math.round((due - today)/86400000);
    var dueTxt = MON[due.getMonth()] + ' ' + due.getDate() + ', ' + due.getFullYear();
    var countTxt = days === 0 ? 'Today' : (days === 1 ? '1 day' : days + ' days');
    var noteTxt = days === 0 ? 'is the tax filing deadline, ' + dueTxt : 'until the tax filing deadline, ' + dueTxt;

    var card = document.createElement('div');
    card.id = 'pk-taxcard';
    card.innerHTML =
      '<div class="pk-tl">Tax Day</div>' +
      '<div class="pk-row"><span class="pk-tv">' + countTxt + '</span><span class="pk-tn">' + noteTxt + '</span></div>' +
      '<hr><div class="pk-tl">Taxes Owed and Paid</div>' +
      '<div class="pk-row"><span class="pk-tv">About $110K since 2001</span></div>' +
      '<div class="pk-bar"><span style="width:85%;background:#3f5a45"></span><span style="width:12%;background:#c9a86a"></span><span style="width:3%;background:#8fa3b8"></span></div>' +
      '<div class="pk-leg"><span><i style="background:#3f5a45"></i>Federal <em>about 6 in 7 dollars</em></span><span><i style="background:#c9a86a"></i>Illinois <em>about 1 in 8</em></span><span><i style="background:#8fa3b8"></i>Minnesota <em>about 3 in 100</em></span></div>' +
      '<div class="pk-row" style="margin-top:14px"><span class="pk-tn">That would keep every Chicago Public Library branch in pencils for about 18 years.</span></div>' +
      '<div class="pk-tl" style="margin-top:22px">What about $350 a month in taxes is equivalent to</div>' +
      '<div class="pk-eq"><div class="pk-eqb"><div class="pk-waf">' + (function(){var h='';for(var i=0;i<100;i++){var r=Math.floor(i/10),c=i%10,idx=(9-r)*10+c;h+='<i'+(idx<69?' class="on"':'')+'><b></b></i>';}return h;})() + '</div>' +
      '<div class="pk-eqt">Chicago libraries</div><div class="pk-eqs">about 7 of every 10 dollars spent on pencils each month</div></div>' +
      '<div class="pk-eqb"><img class="pk-photo" src="https://cdn.jsdelivr.net/gh/usproblogger/usproblogger.github.io@edb1536f3de0ed34663d23204de0d1e3b3a33d0c/prokushkin/nps-brook-trout.jpg" alt="Brook trout, Great Smoky Mountains National Park" loading="lazy">' +
      '<div class="pk-eqt">Young fish</div><div class="pk-eqs">about 3,500 a month, like this brook trout from Great Smoky Mountains National Park</div><div class="pk-src" style="margin-top:4px">Photo: National Park Service</div></div></div>' +
      '<div class="pk-row"><span class="pk-tn">Or about a million young fish for Illinois lakes and rivers, roughly two and a half weeks of state hatchery stocking.</span></div>' +
      '<div class="pk-eq"><div class="pk-eqb"><div class="pk-vid"><iframe src="https://www.youtube-nocookie.com/embed/YTAf8ka5f9A" title="Chicago Public Library 150th Anniversary" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div><div class="pk-eqt">Chicago Public Library</div><div class="pk-eqs">150 years of stories</div></div>' +
      '<div class="pk-eqb"><div class="pk-vid"><iframe src="https://www.youtube-nocookie.com/embed/WY6vZwRmqHA" title="Jake Wolf Fish Hatchery: Musky Spawning" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div><div class="pk-eqt">Illinois DNR hatchery</div><div class="pk-eqs">where young fish for Illinois lakes and rivers come from</div></div></div>' +
      '<div class="pk-src">Rounded and approximate; early years, pencil and fish counts estimated. Each pencil is 1% of a month of pencils for all branches.</div>' +
      '<hr><div class="pk-live">' +
      '<div><div class="pk-tl">Alex\'s Taxes, Live Estimate</div><span class="pk-tv pk-tick" id="pk-at"></span><span class="pk-tn">a penny about every 40 seconds at the estimated 2027 pace</span></div>' +
      '<div id="pk-debt" style="display:none"><div class="pk-tl">US National Debt</div><span class="pk-tv" id="pk-dv"></span><span class="pk-tn" id="pk-dd"></span></div>' +
      '</div>' +
      '<div class="pk-src">Debt source: U.S. Treasury, Debt to the Penny, projected live from the latest daily figure.</div>';

    var intro = document.querySelector('.pk-intro');
    var bp = home ? null : (document.querySelector('.blog-posts') || document.querySelector('.post-outer-container') || document.querySelector('.post-outer'));
    if(home && intro && intro.parentNode){ intro.parentNode.insertBefore(card, intro.nextSibling); }
    else if(bp && bp.parentNode){ bp.parentNode.insertBefore(card, bp); }
    else { var s = document.currentScript || document.querySelector('script[src*="taxday.js"]'); if(s && s.parentNode) s.parentNode.insertBefore(card, s); else return; }

    var at = document.getElementById('pk-at');
    if(!TICK){ at.textContent = '$110,000+'; }
    if(TICK){
      var A0 = 110000, T0 = Date.parse('2026-12-20T06:00:00Z'), AR = 8000/31557600;
      (function atick(){ var v = A0 + AR*Math.max(0,(Date.now()-T0)/1000); at.textContent = '$' + v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}); setTimeout(atick, 1000); })();
    }
    var url = 'https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/debt_to_penny?sort=-record_date&page%5Bsize%5D=' + (TICK ? 260 : 1) + '&fields=record_date,tot_pub_debt_out_amt';
    fetch(url).then(function(r){return r.json();}).then(function(j){
      var d = j && j.data && j.data[0]; if(!d) return;
      var t = parseFloat(d.tot_pub_debt_out_amt)/1e12; if(!(t > 0)) return;
      var p = d.record_date.split('-');
      document.getElementById('pk-dv').textContent = '$' + t.toFixed(2) + ' trillion';
      document.getElementById('pk-dd').textContent = 'as of ' + MON[parseInt(p[1],10)-1] + ' ' + parseInt(p[2],10) + ', ' + p[0];
      if(TICK && j.data.length > 1){
        var d0 = j.data[j.data.length-1], base = parseFloat(d.tot_pub_debt_out_amt);
        var t1 = Date.parse(d.record_date+'T23:59:59Z'), t0 = Date.parse(d0.record_date+'T23:59:59Z');
        var rate = (base - parseFloat(d0.tot_pub_debt_out_amt)) / ((t1 - t0)/1000);
        if(rate > 0){
          var dv = document.getElementById('pk-dv'); dv.className += ' pk-tick';
          (function tick(){ var v = base + rate*((Date.now()-t1)/1000); dv.textContent = '$' + v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}); requestAnimationFrame(tick); })();
          document.getElementById('pk-dd').textContent = 'estimated live, growing about $' + Math.round(rate).toLocaleString('en-US') + ' a second';
        }
      }
      document.getElementById('pk-debt').style.display = 'block';
    }).catch(function(){});
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
