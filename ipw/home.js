/* Investment Properties Wanted homepage: ZIP home values (Zillow Home Value Index, free research data, attribution) (no lead form). */
(function(){
var me=document.currentScript;
var BASE=me&&me.src?me.src.replace(/home\.js.*$/,''):'/ipw/';
(function(){var g=document.createElement('style');g.textContent="@import url(https://fonts.googleapis.com/css2?family=Montserrat:wght@800&display=swap);.Header h1,.header-widget h1,.Header h1 a{font-family:Montserrat,Arial,sans-serif!important;font-weight:800!important;color:#fff!important;letter-spacing:.5px;text-shadow:0 2px 10px rgba(0,0,0,.75),0 0 2px rgba(0,0,0,.6)!important}.Header p,.header-widget p{color:#fff!important;text-shadow:0 1px 6px rgba(0,0,0,.7)}.ReportAbuse,#ReportAbuse1{display:none!important}#ipw .card h2,#ipw .card .sub,.card>h2,.card>.sub{text-align:center!important}#ipw-out .big,#ipw-out .lbl,#ipw-out .chg{text-align:center!important}#footer,footer,.footer,.footer-outer,.footer-inner,#footer .section,#Attribution1,.Attribution,.Attribution .blogger{text-align:left!important;justify-content:flex-start!important;margin-left:0!important;padding-left:12px!important}.centered-top .search,.search,.hamburger-menu,.hamburger-menu-container,.sidebar-container .sidebar-back{display:none!important}.bg-photo{background-image:url("+BASE+"header4.jpg)!important;background-position:center 40%!important;background-size:cover!important}.Attribution .image-attribution,.Attribution .copyright{display:none!important}.Attribution{text-align:left!important}.Attribution .blogger{text-align:left!important}.Attribution .blogger a{font-size:0!important;color:transparent!important;display:inline-block}.Attribution .blogger a svg{display:inline-block!important;margin:0!important}";document.head.appendChild(g);})();
var path=location.pathname;
var isHome=(path==='/'||path===''||/ipwpreview/.test(path))&&!/[?&](q|label|updated-max)=/.test(location.search)&&!document.getElementById('ipw-home');
if(!isHome)return;
var css="#ipw-home{font-family:Roboto,Helvetica,Arial,sans-serif;color:#222;max-width:760px;margin:0 auto;line-height:1.4}#ipw-home .card{background:#fff;margin:14px 0;border-radius:8px;padding:20px;box-shadow:0 1px 4px rgba(0,0,0,.15)}#ipw-home h2{margin:0 0 6px;font-size:22px}#ipw-home .sub{font-size:14px;color:#666;margin-bottom:12px}#ipw-home input{padding:10px;border:1px solid #ccc;border-radius:4px;font-size:16px;box-sizing:border-box}#ipw-home button{background:#e8711a;color:#fff;border:0;padding:11px 18px;border-radius:4px;font-weight:bold;font-size:16px;cursor:pointer}#ipw-home .big{font-size:40px;font-weight:bold;color:#1f3b4d;margin-top:14px}#ipw-home .lbl{font-size:13px;color:#666}#ipw-home .chg{font-weight:bold;font-size:15px}#ipw-home .up{color:#1b8a3a}#ipw-home .dn{color:#c0392b}#ipw-home .row{display:flex;gap:10px;margin-top:12px}#ipw-home .zc{flex:1;background:#f4f6f8;border-radius:4px;padding:10px;font-size:12px;cursor:pointer}#ipw-home .zc b{display:block;font-size:16px;color:#1f3b4d}#ipw-home .src{font-size:12px;color:#888;margin-top:12px}#ipw-home .src a{color:#888}#ipw-home .msg{font-size:14px;color:#1b8a3a;margin-top:8px}";
var st=document.createElement('style');st.textContent=css+".ipw-hide .featured-post-snippet,.ipw-hide .post-outer-container,.ipw-hide #FeaturedPost1,.ipw-hide #Blog1,.ipw-hide #PopularPosts1,.ipw-hide .blog-pager{display:none!important}";document.head.appendChild(st);
document.documentElement.classList.add('ipw-hide');
var EX=[['60626','Rogers Park'],['60130','Forest Park'],['60649','South Shore']];
var h='<div class="card"><h2>What\u2019s your home worth?</h2><div class="sub">Type any U.S. ZIP code</div>'
+'<form id="ipw-f" style="display:flex;gap:8px"><input id="ipw-z" inputmode="numeric" maxlength="5" value="60634" style="flex:1" aria-label="ZIP code"><button>Check</button></form>'
+'<div id="ipw-out"></div><div class="row" id="ipw-ex"></div>'
+'<div class="src">Home values: <a href="https://www.zillow.com/research/data/" target="_blank" rel="noopener">Zillow Home Value Index (ZHVI)</a>, typical value of homes in the middle price tier.</div></div>'
;
var root=document.createElement('div');root.id='ipw-home';root.innerHTML=h;
var anchor=document.querySelector('#FeaturedPost1')||document.querySelector('#Blog1');
if(anchor){anchor.parentNode.insertBefore(root,anchor);}else{me.parentNode.insertBefore(root,me);}
var cache={},meta={asof:'',start:''};
function $(i){return document.getElementById(i)}
function fmt(v){return '$'+Math.round(v).toLocaleString('en-US')}
function get(z){var k=z.slice(0,3);if(cache[k])return Promise.resolve(cache[k][z]);return fetch(BASE+'z/'+k+'.json').then(function(r){if(!r.ok)return {};return r.json()}).then(function(d){cache[k]=d;return d[z]}).catch(function(){return null})}
function mon(s){if(!s)return'';var p=s.split('-');return ['January','February','March','April','May','June','July','August','September','October','November','December'][+p[1]-1]+' '+p[0]}
function spark(s){s=s.filter(function(x){return x!=null});if(s.length<2)return'';var mn=Math.min.apply(0,s),mx=Math.max.apply(0,s)||1,w=320,hh=70;if(mx===mn)mx=mn+1;var pts=s.map(function(v,i){return (i*w/(s.length-1)).toFixed(0)+','+(hh-(v-mn)/(mx-mn)*(hh-8)-4).toFixed(0)}).join(' ');return '<svg width="100%" viewBox="0 0 '+w+' '+hh+'" style="margin-top:10px" preserveAspectRatio="none"><polyline points="'+pts+'" fill="none" stroke="#e8711a" stroke-width="3"/></svg><div class="lbl" style="display:flex;justify-content:space-between"><span>'+meta.start+'</span><span>'+meta.asof.slice(0,4)+'</span></div>'}
function show(z){z=(z||'').replace(/\D/g,'').slice(0,5);if(z.length!==5){$('ipw-out').innerHTML='<p class="lbl">Please enter a 5-digit ZIP code.</p>';return}
 get(z).then(function(r){if(!r){$('ipw-out').innerHTML='<p class="lbl">No home value data for '+z+' yet. Try a nearby ZIP.</p>';return}
  var c=r[1];var ch=c==null?'':'<div class="chg '+(c<0?'dn':'up')+'">'+(c<0?'\u25bc ':'\u25b2 ')+Math.abs(c)+'% over the past year</div>';
  $('ipw-out').innerHTML='<div class="big">'+fmt(r[0])+'</div><div class="lbl">Typical home value in '+z+', '+r[2]+', '+r[3]+' \u00b7 '+mon(meta.asof)+'</div>'+ch+spark(r[4]);});}
fetch(BASE+'meta.json').then(function(r){return r.json()}).then(function(m){meta=m}).catch(function(){}).then(function(){
 show($('ipw-z').value);
 Promise.all(EX.map(function(e){return get(e[0])})).then(function(rs){$('ipw-ex').innerHTML=rs.map(function(r,i){if(!r)return'';var c=r[1];return '<div class="zc" data-z="'+EX[i][0]+'"><b>'+fmt(r[0])+'</b>'+EX[i][0]+' \u00b7 '+EX[i][1]+'<br><span class="'+(c<0?'dn':'up')+'" style="font-weight:bold">'+(c<0?'\u2212':'+')+Math.abs(c)+'% yr</span></div>'}).join('');
  Array.prototype.forEach.call(document.querySelectorAll('#ipw-ex .zc'),function(d){d.onclick=function(){$('ipw-z').value=d.getAttribute('data-z');show(d.getAttribute('data-z'))}})});
});
$('ipw-f').onsubmit=function(e){e.preventDefault();show($('ipw-z').value)};

})();
