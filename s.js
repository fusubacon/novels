(function(){var d=document.documentElement,b=document.querySelectorAll('.sw button'),T=document.body.dataset;
function show(){b.forEach(function(x){x.setAttribute('aria-pressed',x.value==d.dataset.lang)});document.title=d.dataset.lang=='zh'?T.zh:T.en}
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
b.forEach(function(x){x.onclick=function(){var r=scrollY/Math.max(1,d.scrollHeight-innerHeight);d.dataset.lang=x.value;d.lang=x.value=='zh'?'zh-CN':'en';put('novel-lang',x.value);
var u=new URL(location);if(u.searchParams.has('lang')){u.searchParams.delete('lang');history.replaceState(null,'',u)}show();scrollTo(0,r*(d.scrollHeight-innerHeight))}});
if(T.n)put('heaven-at',T.n);else{var n=null;try{n=localStorage.getItem('heaven-at')}catch(e){}var c=document.getElementById('cont');if(c&&/^\d\d$/.test(n||'')&&n!='01'){c.href=c.dataset.base+n+'/';c.hidden=false}}show()})()