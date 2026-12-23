/* Help Wanted NYC - Sign of the Day. Public-domain / CC0 help wanted images from Wikimedia Commons. */
(function(){
var CUR=["\"Open for Business – Help Wanted!\" cartoon by Leon Israel, 1911.jpg","'Help Wanted-- Female' Atlantic City tryout ad July 1926.jpg","Adv. in \"Billboard\" (Help Wanted) LCCN2014713264.jpg","Help Wanted, series no. 500, copyright 1909 by A. Blue (NBY 3258).jpg","Help Wanted, series no. 500, copyright 1909 by A. Blue (NBY 7421).jpg","Help Wanted, series no. 500, copyright 1909 by A. Blue (NBY 8794).jpg","Help Wanted - Male (1920) - 1.jpg","Help Wanted - Male (1920) - 2.jpg","Help Wanted Male lobby card.jpg","Help wanted - C.J. Taylor. LCCN2012648510.jpg","Indoor Sports - Looking Over the Help Wanted Columns in the Boarding House.jpg","Lee's Supermarket help wanted sign.jpg","Wanted-Male help; Wanted-Female help LCCN2002719601.jpg","Wolfe-Help-Wanted-Male-1.jpg"];
var SKIP=/evacuee|NARA - 537668|VHS|Admin help|\.pdf|\.tif/i;
var LABELS=["Medium: optimism. On loan from capitalism.","Still accepting applications. Probably.","Salary: competitive with nothing.","Hours: yes.","Benefits: the sign itself.","Experience required: all of it."];
var el=document.getElementById('hw-sotd');
if(!el){el=document.createElement('div');el.id='hw-sotd';var s=document.currentScript;s&&s.parentNode.insertBefore(el,s);}
var st=document.createElement('style');
st.textContent="#hw-sotd{max-width:620px;margin:24px auto;font-family:Georgia,serif;text-align:center}#hw-sotd .k{font:700 12px/1 Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#b00}#hw-sotd .f{background:#f4efe4;border:10px solid #222;box-shadow:0 6px 18px rgba(0,0,0,.25);padding:14px;margin:12px 0}#hw-sotd img{max-width:100%;max-height:520px;display:block;margin:0 auto}#hw-sotd .t{font-size:18px;margin:10px 0 2px}#hw-sotd .l{font-style:italic;color:#555;font-size:14px}#hw-sotd .c{font:12px Arial,sans-serif;color:#777;margin-top:6px}#hw-sotd .c a{color:#777}#hw-sotd button{margin-top:8px;font:12px Arial,sans-serif;background:#222;color:#fff;border:0;padding:7px 14px;cursor:pointer}";
document.head.appendChild(st);
var day=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
function clean(n){return n.replace(/\.(jpg|jpeg|png)$/i,'').replace(/ LCCN\d+/,'').replace(/ \(NBY \d+\)/,'').replace(/ - \d$/,'').replace(/-/g,function(m){return m}).trim();}
function show(list,i,lic){
 var n=list[((i%list.length)+list.length)%list.length];
 var img='https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(n)+'?width=900';
 var page='https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(n.replace(/ /g,'_'));
 el.innerHTML='<div class="k">Sign of the Day</div><div class="f"><img alt="" loading="lazy" src="'+img+'"></div><div class="t">'+clean(n).replace(/</g,'&lt;')+'</div><div class="l">'+LABELS[((i%LABELS.length)+LABELS.length)%LABELS.length]+'</div><div class="c">'+(lic||'Public domain')+', via <a href="'+page+'" target="_blank" rel="noopener">Wikimedia Commons</a></div><button type="button">Next sign</button>';
 el.querySelector('button').onclick=function(){show(list,i+1,null)};
}
show(CUR,day);
try{
 fetch('https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch='+encodeURIComponent('intitle:"help wanted" filetype:bitmap')+'&gsrnamespace=6&gsrlimit=50&prop=imageinfo&iiprop=extmetadata&format=json&origin=*')
 .then(function(r){return r.json()}).then(function(d){
  if(!d.query)return;var out=[];
  Object.keys(d.query.pages).forEach(function(k){var p=d.query.pages[k];var m=(p.imageinfo&&p.imageinfo[0].extmetadata)||{};var l=(m.LicenseShortName||{}).value||'';var t=p.title.replace(/^File:/,'');
   if(/public domain|^cc0|no restrictions/i.test(l)&&!SKIP.test(t))out.push(t);});
  CUR.forEach(function(c){if(out.indexOf(c)<0)out.push(c)});
  out.sort();if(out.length>CUR.length)show(out,day);
 }).catch(function(){});
}catch(e){}
})();
