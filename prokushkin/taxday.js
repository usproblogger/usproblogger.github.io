/* Prokushkin LLC: Tax Day countdown + US debt card (home page only). 2026-12-20 */
(function(){
  function run(){
    var home = document.body.classList.contains('homepage-view') || location.pathname === '/' || location.pathname === '';
    if(!home || document.getElementById('pk-taxcard')) return;
    var css = document.createElement('style');
    css.textContent =
      '#pk-taxcard{background:#fbf6e9;border-radius:10px;padding:30px 40px;box-shadow:0 6px 24px rgba(80,60,20,.08);margin:0 0 40px;text-align:left}' +
      '#pk-taxcard .pk-tl{font:600 12px/1 Montserrat,sans-serif;letter-spacing:3px;color:#9a7b3c;text-transform:uppercase}' +
      '#pk-taxcard .pk-tv{font:700 34px/1.2 "EB Garamond",Garamond,Georgia,serif;color:#55501e;margin-right:12px}' +
      '#pk-taxcard .pk-tn{font:italic 400 19px/1.4 "EB Garamond",Garamond,Georgia,serif;color:#4a463d}' +
      '#pk-taxcard .pk-row{margin:8px 0 0}' +
      '#pk-taxcard hr{border:0;border-top:1px solid #e3d8bf;margin:20px 0}' +
      '#pk-taxcard .pk-src{font:400 12px/1.4 Montserrat,sans-serif;color:#8c8270;margin-top:14px}' +
      '@media (max-width:600px){#pk-taxcard{padding:24px 20px}#pk-taxcard .pk-tv{font-size:28px;display:block}}';
    document.head.appendChild(css);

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
      '<div id="pk-debt" style="display:none"><hr><div class="pk-tl">US National Debt</div>' +
      '<div class="pk-row"><span class="pk-tv" id="pk-dv"></span><span class="pk-tn" id="pk-dd"></span></div>' +
      '<div class="pk-src">Source: U.S. Treasury, Debt to the Penny. Updates each business day.</div></div>';

    var intro = document.querySelector('.pk-intro');
    if(intro && intro.parentNode){ intro.parentNode.insertBefore(card, intro.nextSibling); }
    else { var s = document.currentScript || document.querySelector('script[src*="taxday.js"]'); if(s && s.parentNode) s.parentNode.insertBefore(card, s); else return; }

    var url = 'https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/debt_to_penny?sort=-record_date&page%5Bsize%5D=1&fields=record_date,tot_pub_debt_out_amt';
    fetch(url).then(function(r){return r.json();}).then(function(j){
      var d = j && j.data && j.data[0]; if(!d) return;
      var t = parseFloat(d.tot_pub_debt_out_amt)/1e12; if(!(t > 0)) return;
      var p = d.record_date.split('-');
      document.getElementById('pk-dv').textContent = '$' + t.toFixed(2) + ' trillion';
      document.getElementById('pk-dd').textContent = 'as of ' + MON[parseInt(p[1],10)-1] + ' ' + parseInt(p[2],10) + ', ' + p[0];
      document.getElementById('pk-debt').style.display = 'block';
    }).catch(function(){});
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
