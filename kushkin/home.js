/* Kushkin Photography home: film-strip rows. 2026-12-21 smaller photos */
(function(){
  if(document.getElementById('kk')) return;
  var B='https://cdn.jsdelivr.net/gh/usproblogger/usproblogger.github.io@74fef490d4416eee374b9bffeba09bd49354d52b/kushkin/img/';
  var ROWS=[
    ['Most Loved','loved',[['wrigley','Walking past Wrigley Field in November'],['redline','Red Line over Rogers Park in the fall leaves'],['passage','A warm-lit passage on a blue Chicago night'],['viaduct','Under the viaducts and elevated tracks at dusk']]],
    ['Chicago Streets & Trains','streets',[['wilson','Dusk on the Wilson platform, looking south to the Loop'],['library','Afternoon light inside the Chinatown library'],['divvy','Divvy break on the lakefront, skyline in the haze']]],
    ['Parks, Lakes & Autumn','autumn',[['path','Golden afternoon on a Chicago park path'],['marsh','Golden trees by the marsh, late October'],['pond','Fall colors mirrored in a still Chicago pond'],['koi','Koi under the willows in an Illinois pond'],['leaf','Leaf-covered path through the woods']]]
  ];
  var AR={"wrigley": 1.3333, "redline": 0.75, "passage": 0.7981, "viaduct": 0.7775, "wilson": 1.3333, "library": 1.8913, "divvy": 1.3333, "path": 2.0752, "marsh": 0.7981, "pond": 0.7975, "koi": 0.8769, "leaf": 0.7894};
  var css=document.createElement('style');
  css.textContent=
    'html,body{background:#1b1a19!important;margin:0}'+
    'body>*:not(#kk):not(#kk-lb):not(script):not(style){display:none!important}'+
    '#kk{color:#f0e9dd;font-family:"EB Garamond",Georgia,serif;max-width:1400px;margin:0 auto;padding:44px 0 30px}'+
    '#kk header{text-align:center;padding:0 20px}'+
    '#kk h1{font:italic 400 64px/1.1 "EB Garamond",Georgia,serif;margin:0;color:#f0e9dd}'+
    '#kk .sub{font-size:20px;color:#a89c8c;margin:10px 0 16px}'+
    '#kk nav a{font:400 14px/1 Montserrat,Helvetica,Arial,sans-serif;letter-spacing:1px;color:#d8cfc2;text-decoration:none;margin:0 14px}'+
    '#kk nav a:hover{color:#c9a86a}'+
    '#kk .lnk{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin:26px 0 8px}'+
    '#kk .lnk a{display:inline-flex;align-items:center;gap:10px;font:400 15px/1 Montserrat,Helvetica,Arial,sans-serif;letter-spacing:1px;color:#d8cfc2;text-decoration:none;border:1px solid #6b5f52;border-radius:26px;padding:13px 24px}'+
    '#kk .lnk a:hover{color:#c9a86a;border-color:#c9a86a}'+
    '#kk .lnk svg{width:18px;height:18px;fill:currentColor}'+
    '#kk section{margin:46px auto 0;max-width:900px}'+
    '#kk h2{font:400 28px/1.2 "EB Garamond",Georgia,serif;margin:0 0 16px;padding:0 40px;color:#f0e9dd}'+
    '#kk .strip{display:flex;gap:12px;padding:0 40px}'+
    '#kk .strip a{display:block;min-width:0;cursor:zoom-in}'+
    '#kk .strip img{display:block;width:100%;height:auto;border-radius:2px}'+
    '#kk .txt{max-width:720px;margin:56px auto 0;padding:0 24px}#kk .txt h2{padding:0;margin-bottom:22px}#kk .txt p{font-size:21px;line-height:1.6;color:#d8cfc2;margin:0 0 18px}#kk .btn{display:inline-block;border:1px solid #c9a86a;color:#c9a86a;padding:12px 22px;font:400 15px Montserrat,Helvetica,Arial,sans-serif;letter-spacing:1px;text-decoration:none}#kk .btn:hover{background:#c9a86a;color:#1b1a19}'+
    '#kk footer{text-align:center;color:#7d7266;font-size:15px;margin-top:50px}'+
    '#kk-lb{position:fixed;inset:0;background:rgba(10,10,10,.94);display:none;align-items:center;justify-content:center;flex-direction:column;z-index:9999;cursor:zoom-out}'+
    '#kk-lb img{max-width:94vw;max-height:84vh}'+
    '#kk-lb p{color:#d8cfc2;font:italic 18px "EB Garamond",Georgia,serif;margin:14px 20px 0;text-align:center}'+
    '@media(max-width:700px){#kk h1{font-size:46px}#kk h2{padding:0 18px;font-size:24px}#kk .strip{padding:0 26px;gap:6px}#kk h2{padding:0 26px}#kk nav a{margin:0 8px;font-size:13px}}';
  document.head.appendChild(css);
  var fl=document.createElement('link'); fl.rel='stylesheet'; fl.href='https://fonts.googleapis.com/css2?family=EB+Garamond:ital@0;1&family=Montserrat:wght@400&display=swap'; document.head.appendChild(fl);
  var P=location.pathname, page=/\/p\/about/.test(P)?'about':(/\/p\/contact/.test(P)?'contact':(/\/p\/social/.test(P)?'social':(/\/p\/buy/.test(P)?'buy':'home')));
  var h='<header><a href="/" style="text-decoration:none"><h1>Kushkin</h1></a><div class="sub">photos of Chicagoland</div><nav><a href="/">Galleries</a><a href="/p/about.html">About</a><a href="/p/social.html">Social</a><a href="/p/buy.html">Buy Prints</a><a href="/p/contact.html">Contact</a></nav>'+'</header>';
  if(page==='about'){
    h+='<section class="txt"><h2>About</h2><p>Kushkin is a Chicago photographer drawn to the city\'s quieter moments: L platforms at dusk, warm-lit alleys, lakefront paths and parks in full autumn color.</p><p>Most photos are taken on foot, on the way somewhere, in whatever light the day gives. Several have been shared and well received on Reddit, including a November walk past Wrigley Field.</p><p>Prints and licensing are available through Shutterstock and Adobe Stock.</p></section>';
  } else if(page==='contact'){
    h+='<section class="txt"><h2>Contact</h2><p>For prints, licensing or a question about a photo, send a message on Instagram.</p><p><a class="btn" href="https://www.instagram.com/kushkinphotography/" target="_blank" rel="noopener">@kushkinphotography</a></p></section>';
  } else if(page==='social'){
    h+='<section class="txt"><h2>Social</h2><p>New photos show up here first. Follow along for L platforms, lakefront walks and Chicago parks through the seasons.</p><div class="lnk"><a href="https://www.instagram.com/kushkinphotography/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 8.2A3.2 3.2 0 1112 8.8a3.2 3.2 0 010 6.4zM17.3 5.5a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4zM12 2.2c2.7 0 3 0 4 .1 1 .1 1.6.2 2 .4.5.2.9.4 1.3.8.4.4.7.8.8 1.3.2.4.3 1 .4 2 .1 1 .1 1.4.1 4.1s0 3-.1 4.1c-.1 1-.2 1.6-.4 2-.2.5-.4.9-.8 1.3-.4.4-.8.7-1.3.8-.4.2-1 .3-2 .4-1 .1-1.4.1-4 .1s-3 0-4.1-.1c-1-.1-1.6-.2-2-.4a3.4 3.4 0 01-1.3-.8 3.4 3.4 0 01-.8-1.3c-.2-.4-.3-1-.4-2C2.2 15 2.2 14.7 2.2 12s0-3 .1-4.1c.1-1 .2-1.6.4-2 .2-.5.4-.9.8-1.3.4-.4.8-.7 1.3-.8.4-.2 1-.3 2-.4 1-.1 1.4-.1 4.1-.1z"/></svg>Instagram</a><a href="https://www.reddit.com/user/DjMr999/submitted/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M22 12.1a2.2 2.2 0 00-3.7-1.5 10.8 10.8 0 00-5.8-1.8l1-4.6 3.2.7a1.6 1.6 0 101.6-1.6 1.6 1.6 0 00-1.5 1l-3.6-.8a.4.4 0 00-.5.3l-1.1 5.1a10.8 10.8 0 00-5.9 1.8 2.2 2.2 0 10-2.4 3.6 4.3 4.3 0 000 .7c0 3.4 4 6.2 8.9 6.2s8.9-2.8 8.9-6.2a4.3 4.3 0 000-.7A2.2 2.2 0 0022 12.1zM7.3 13.7a1.6 1.6 0 111.6 1.6 1.6 1.6 0 01-1.6-1.6zm8.9 4.2a5.8 5.8 0 01-4.2 1.3 5.8 5.8 0 01-4.2-1.3.4.4 0 01.6-.6 4.9 4.9 0 003.6 1.1 4.9 4.9 0 003.6-1.1.4.4 0 01.6.6zm-.3-2.6a1.6 1.6 0 111.6-1.6 1.6 1.6 0 01-1.6 1.6z"/></svg>Reddit</a></div></section>';
  } else if(page==='buy'){
    h+='<section class="txt"><h2>Buy Prints</h2><p>Kushkin photos are available to license and download in full resolution through these stock sites.</p><div class="lnk"><a href="https://www.shutterstock.com/g/Alexandre+Pr" target="_blank" rel="noopener">Shutterstock</a><a href="https://stock.adobe.com/contributor/213705073/Kushkin" target="_blank" rel="noopener">Adobe Stock</a></div></section>';
  }
  if(page==='home') ROWS.forEach(function(r){
    h+='<section id="kk-'+r[1]+'"><h2>'+r[0]+'</h2><div class="strip">';
    r[2].forEach(function(p){h+='<a style="flex:'+AR[p[0]]+' 1 0" href="'+B+p[0]+'.jpg" data-c="'+p[1]+'"><img src="'+B+p[0]+'.jpg" alt="'+p[1]+'" loading="lazy"></a>';});
    h+='</div></section>';
  });
  h+='<footer><a href="/" style="color:inherit;text-decoration:none">&copy; Kushkin</a></footer>';
  var kk=document.createElement('div'); kk.id='kk'; kk.innerHTML=h;
  var lb=document.createElement('div'); lb.id='kk-lb'; lb.innerHTML='<img alt=""><p></p>';
  document.body.insertBefore(kk,document.body.firstChild); document.body.appendChild(lb);
  kk.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.strip a'); if(!a) return; e.preventDefault(); lb.querySelector('img').src=a.href; lb.querySelector('p').textContent=a.getAttribute('data-c'); lb.style.display='flex';});
  lb.addEventListener('click',function(){lb.style.display='none';});
  document.addEventListener('keydown',function(e){if(e.key==='Escape') lb.style.display='none';});
  document.title=page==='home'?'Kushkin Photography':({about:'About',contact:'Contact',social:'Social',buy:'Buy Prints'}[page]+' | Kushkin Photography');
})();
