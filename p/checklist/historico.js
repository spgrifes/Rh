/* Contagem de peças (SP Grifes): grades + soltas, total de peças, Finalizar contagem e Histórico. Todas as páginas de checklist. */
(function(){
var URL_DB='https://cuiqmczhtcrrxafmzmhh.supabase.co/rest/v1/checklist_contagens';
var KEY_DB='sb_publishable_2A36EPYGbgAXMOPj0Up6yg_IxSsYmak';
var H={apikey:KEY_DB,Authorization:'Bearer '+KEY_DB,'Content-Type':'application/json'};
var main=document.querySelector('main');
if(!main)return;
var cards=[].slice.call(main.querySelectorAll('.card'));
if(!cards.length)return;
var menu=(location.pathname.match(/(checklist-[a-z0-9-]+)/)||[,'checklist'])[1];
var titulo=(typeof CFG!=='undefined'&&CFG&&CFG.titulo)||document.title||menu;
var d=new Date(),dia=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
var KG='c2g-'+menu+'-'+dia,KP='c2p-'+menu+'-'+dia,KQ='c2q-'+menu;
function ld(k,def){try{var v=JSON.parse(localStorage.getItem(k));return v==null?def:v;}catch(e){return def;}}
var gr=ld(KG,{}),so=ld(KP,{}),pg=ld(KQ,'');
function save(){if(typeof pushLive==='function')pushLive();try{localStorage.setItem(KG,JSON.stringify(gr));localStorage.setItem(KP,JSON.stringify(so));localStorage.setItem(KQ,JSON.stringify(pg));}catch(e){}}
function ent(v){return v!==undefined&&v!==null&&v!=='';}
function num(v){var n=parseInt(v,10);return isNaN(n)||n<0?0:n;}
function tot(i){return num(gr[i])*num(pg)+num(so[i]);}
function pouco(g,p){return (g||0)<=2&&(p||0)<6;}
function txt(g,p,q){g=g||0;p=p||0;q=q||0;var t=g*q+p,b=g&&p?g+' grade(s) + '+p+' solta(s)':(p?p+' peça(s) solta(s)':g+' grade(s)');return (q&&t)?t+' peças ('+b+')':b;}

var css=document.createElement('style');
css.textContent='.tabs,.bar,.cnt,.btns,.clr,.st,.sum,.mini,#limpar,#limpar2,#vazio,.empty{display:none!important}.card.hide{display:block!important}'+
'.card.ok,.card.no{border-color:transparent!important}.card.c-ok{border-color:#1fa34a!important}.card.c-no{border-color:#d93025!important}'+
'#hs-top{margin-top:10px;display:flex;align-items:center;justify-content:space-between;gap:10px;font:700 14px system-ui,sans-serif;color:#111}'+
'#hs-top label{display:flex;align-items:center;gap:6px}#hs-top input{width:64px;height:40px;text-align:center;font:800 20px system-ui;border:2px solid #d4af37;border-radius:10px;background:#fff;color:#111}'+
'#hs-tg b{font-size:20px;color:#12783a}'+
'#hs-bot{max-width:660px;margin:18px auto 0;padding:14px;border-radius:14px;background:#fff;border:2px solid #d4af37;text-align:center;font:800 16px system-ui,sans-serif;color:#111}#hs-bot b{font-size:30px;color:#12783a;display:block}'+
'.gr{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:10px;background:#faf8f2;font:700 12px system-ui,sans-serif;color:#555}'+
'.gr label{display:block;text-align:center}.gr small{display:block;font-size:11px;letter-spacing:.5px;margin-bottom:3px}'+
'.gr input{width:100%;height:50px;text-align:center;font:800 24px system-ui;color:#111;background:#fff;border:2px solid #d8d5cd;border-radius:12px;-webkit-appearance:none;appearance:none}.gr input:focus{outline:none;border-color:#d4af37}'+
'.gr .tt{grid-column:1/-1;text-align:center;font-size:15px;color:#111;min-height:20px}.gr .tt b{font-size:20px}.gr .tt.aviso{color:#b3261e;font-size:12px}'+
'#hs-fin{position:sticky;bottom:10px;z-index:30;display:block;width:calc(100% - 24px);max-width:660px;margin:16px auto;padding:16px;border:0;border-radius:14px;background:#d4af37;color:#111;font:800 17px system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.5);cursor:pointer}'+
'#hs-fin.conf{background:#1fa34a;color:#fff}'+
'#hs-msg{max-width:660px;margin:6px auto;padding:10px 14px;border-radius:10px;font:600 14px system-ui,sans-serif;color:#fff;display:none}'+
'#hs-his{max-width:680px;margin:24px auto 90px;padding:0 12px;font-family:system-ui,sans-serif;color:#fff}'+
'#hs-his h2{font-size:18px;margin:0 0 10px;color:#d4af37}'+
'#hs-his details{background:#1b1b1b;border:1px solid #333;border-radius:12px;margin-bottom:8px;overflow:hidden}'+
'#hs-his summary{padding:14px;font-weight:700;font-size:15px;cursor:pointer;display:flex;justify-content:space-between;gap:8px}'+
'#hs-his summary i{font-style:normal;font-weight:600;font-size:12px;opacity:.85}'+
'#hs-his .al{color:#ff6b6b}'+
'.hs-r{display:flex;align-items:center;gap:10px;padding:8px 14px;border-top:1px solid #2a2a2a;font-size:14px}'+
'.hs-r .t{width:48px;height:48px;border-radius:8px;object-fit:cover;background:#333;flex:none;cursor:zoom-in;display:block}'+
'.hs-r .dot{width:48px;height:48px;border-radius:8px;flex:none}'+
'.hs-r .nm2{flex:1;text-transform:uppercase;font-weight:600}'+
'.hs-r .g{font-weight:800;font-size:16px;white-space:nowrap}'+
'.hs-r.low .g{color:#ff6b6b}.hs-r.no{color:#ff6b6b}.hs-r.no .g{font-size:13px}'+
'#hs-z{position:fixed;inset:0;background:rgba(0,0,0,.9);z-index:99;display:none;align-items:center;justify-content:center}#hs-z.on{display:flex}#hs-z img{max-width:96%;max-height:92%;border-radius:10px}';
document.head.appendChild(css);

function nome(c){var e=c.querySelector('.sw b')||c.querySelector('.ph .n')||c.querySelector('.nm');
 if(!e)return'Item';var x=e.cloneNode(true);[].forEach.call(x.querySelectorAll('small,.st'),function(s){s.remove();});return x.textContent.replace(/\s+/g,' ').trim();}
function thumb(c){var i=c.querySelector('img');if(i&&i.src)return{src:i.src};var s=c.querySelector('.sw i');if(s)return{cor:getComputedStyle(s).backgroundColor};return null;}
var nomes=cards.map(nome);

/* barra de cima: peças por grade (uma vez) + total geral */
var top=document.createElement('div');top.id='hs-top';
top.innerHTML='<label>Cada grade tem <input id="hs-q" type="tel" inputmode="numeric" placeholder="?"> peças</label><div id="hs-tg">Total: <b>0</b> peças</div>';
var hd=document.querySelector('header');(hd||document.body).appendChild(top);if(!hd)document.body.insertBefore(top,document.body.firstChild);
var qi=top.querySelector('input');qi.value=pg;
qi.oninput=function(){pg=qi.value.replace(/\D/g,'');save();pintaTudo();};

function pintaCard(i){var c=cards[i],el=c.querySelector('.gr');if(!el)return;
 var eg=ent(gr[i]),ep=ent(so[i]),t=tot(i),tt=el.querySelector('.tt');
 c.classList.toggle('c-ok',(eg||ep)&&t>0);c.classList.toggle('c-no',(eg||ep)&&t===0);
 tt.className='tt';
 if(!eg&&!ep){tt.textContent='';}
 else if(num(gr[i])>0&&!num(pg)){tt.className='tt aviso';tt.textContent='Informe lá em cima quantas peças tem cada grade';}
 else tt.innerHTML='TOTAL: <b>'+t+'</b> peças';}
function pintaTudo(){var s=0;cards.forEach(function(c,i){pintaCard(i);s+=tot(i);});top.querySelector('#hs-tg b').textContent=s;var bb=document.getElementById('hs-bot');if(bb)bb.querySelector('b').textContent=s+' peças';}
function campo(rot){return '<label><small>'+rot+'</small><input type="tel" inputmode="numeric" placeholder="0"></label>';}
cards.forEach(function(c,i){
 c.classList.remove('ok','no','hide');
 var el=document.createElement('div');el.className='gr';
 el.innerHTML=campo('GRADES')+campo('SOLTAS')+'<div class="tt"></div>';
 var ins=el.querySelectorAll('input');c._ins=ins;
 ins[0].value=ent(gr[i])?gr[i]:'';ins[1].value=ent(so[i])?so[i]:'';
 ins[0].oninput=function(){var v=ins[0].value.replace(/\D/g,'');if(v==='')delete gr[i];else gr[i]=v;save();pintaTudo();};
 ins[1].oninput=function(){var v=ins[1].value.replace(/\D/g,'');if(v==='')delete so[i];else so[i]=v;save();pintaTudo();};
 [].forEach.call(ins,function(x){x.onfocus=function(){x.select();};});
 el.onclick=function(e){e.stopPropagation();};
 c.appendChild(el);});
pintaTudo();

var msg=document.createElement('div');msg.id='hs-msg';
var bt=document.createElement('button');bt.id='hs-fin';bt.type='button';bt.textContent='Finalizar contagem';
var his=document.createElement('section');his.id='hs-his';
var z=document.createElement('div');z.id='hs-z';z.innerHTML='<img alt="">';z.onclick=function(){z.classList.remove('on');};
var bot=document.createElement('div');bot.id='hs-bot';bot.innerHTML='SOMA TOTAL DE PEÇAS<b>0 peças</b>';
main.parentNode.insertBefore(bot,main.nextSibling);bot.after(msg);msg.after(bt);pintaTudo();bt.after(his);document.body.appendChild(z);
function aviso(t,cor){msg.style.display='block';msg.style.background=cor||'#333';msg.textContent=t;}
function zoom(src){z.querySelector('img').src=src;z.classList.add('on');}

function coleta(){var it=[];cards.forEach(function(c,i){if(!ent(gr[i])&&!ent(so[i]))return;var t=tot(i);
 if(t>0)it.push({n:nomes[i],s:'ok',g:num(gr[i]),p:num(so[i]),q:num(pg),t:t});else it.push({n:nomes[i],s:'no'});});return it;}

function tot0(){return coleta().reduce(function(a,x){return a+(x.t||0);},0);}
var tmr;function rb(){bt.classList.remove('conf');bt.textContent='Finalizar contagem';delete bt.dataset.c;}
bt.onclick=function(){
 var it=coleta();
 if(!it.length){aviso('Preencha as quantidades em algum item antes de finalizar.','#a33');return;}
 var tot=it.reduce(function(a,x){return a+(x.t||0);},0);
 var sem=it.filter(function(x){return x.s==='ok'&&x.g&&!x.q;}).length;
 if(!bt.dataset.c){bt.dataset.c=1;bt.classList.add('conf');
  bt.textContent=sem?('Falta informar peças por grade em '+sem+' item(ns). Toque de novo para finalizar assim'):'Total '+tot0()+' peças. Toque de novo para confirmar';
  clearTimeout(tmr);tmr=setTimeout(rb,5000);return;}
 rb();bt.disabled=true;bt.textContent='Salvando…';
 var al=it.filter(function(x){return x.s==='ok'&&pouco(x.g,x.p);}).length;
 fetch(URL_DB,{method:'POST',headers:Object.assign({Prefer:'return=minimal'},H),body:JSON.stringify({menu:menu,titulo:titulo,itens:it,alertas:al})})
 .then(function(r){if(!r.ok)throw new Error(r.status);aviso('Contagem salva e enviada. Total: '+tot+' peças. '+(al?al+' item(ns) com poucas grades: aviso enviado.':''),'#1fa34a');carrega();})
 .catch(function(){aviso('Não consegui salvar. Confira a internet e tente de novo.','#a33');})
 .then(function(){bt.disabled=false;bt.textContent='Finalizar contagem';});
};

function quando(s){var x=new Date(s);var p=function(n){return('0'+n).slice(-2);};
 return p(x.getDate())+'/'+p(x.getMonth()+1)+' às '+p(x.getHours())+':'+p(x.getMinutes());}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function carrega(){
 fetch(URL_DB+'?menu=eq.'+encodeURIComponent(menu)+'&select=id,criado_em,itens,alertas&order=criado_em.desc&limit=40',{headers:H})
 .then(function(r){return r.json();}).then(function(rows){
  if(!rows.length){his.innerHTML='<h2>Histórico de contagens</h2><div style="opacity:.7;font-size:14px">Nenhuma contagem finalizada ainda.</div>';return;}
  his.innerHTML='<h2>Histórico de contagens</h2>';
  rows.forEach(function(r,k){
   var tem=r.itens.filter(function(x){return x.s==='ok';}),nao=r.itens.filter(function(x){return x.s==='no';});
   var tt=tem.reduce(function(a,x){return a+(x.t||0);},0);var det=document.createElement('details');if(k===0)det.open=false;
   var h='<summary><span>'+quando(r.criado_em)+(tt?' · '+tt+' peças':'')+'</span><i>'+tem.length+' tem · '+nao.length+' não tem'+(r.alertas?' · <span class="al">'+r.alertas+' alerta(s)</span>':'')+'</i></summary>';
   tem.forEach(function(x){var ix=nomes.indexOf(x.n),t=ix>=0?thumb(cards[ix]):null,low=pouco(x.g,x.p);
    h+='<div class="hs-r'+(low?' low':'')+'">'+(t&&t.src?'<img class="t" src="'+t.src+'" data-z="1">':(t&&t.cor?'<div class="dot" style="background:'+t.cor+'"></div>':'<div class="dot" style="background:#333"></div>'))+
    '<div class="nm2">'+esc(x.n)+'</div><div class="g">'+txt(x.g,x.p,x.q)+(low?' ⚠':'')+'</div></div>';});
   nao.forEach(function(x){var ix=nomes.indexOf(x.n),t=ix>=0?thumb(cards[ix]):null;
    h+='<div class="hs-r no">'+(t&&t.src?'<img class="t" src="'+t.src+'" data-z="1">':(t&&t.cor?'<div class="dot" style="background:'+t.cor+'"></div>':'<div class="dot" style="background:#333"></div>'))+
    '<div class="nm2">'+esc(x.n)+'</div><div class="g">NÃO TEM</div></div>';});
   det.innerHTML=h;his.appendChild(det);});
  [].forEach.call(his.querySelectorAll('img[data-z]'),function(im){im.onclick=function(){zoom(im.src);};});
 }).catch(function(){his.innerHTML='<h2>Histórico de contagens</h2><div style="opacity:.7;font-size:14px">Não foi possível carregar o histórico agora.</div>';});
}

/* AO VIVO: cada digitação é salva na hora; ?ver=1 mostra a contagem em tempo real (somente ver) */
var LIVE='https://cuiqmczhtcrrxafmzmhh.supabase.co/rest/v1/checklist_ao_vivo';
var ver=/[?&]ver=1/.test(location.search),tl;
function pushLive(){if(ver)return;clearTimeout(tl);tl=setTimeout(function(){
 fetch(LIVE+'?on_conflict=menu,dia',{method:'POST',headers:Object.assign({Prefer:'resolution=merge-duplicates,return=minimal'},H),
  body:JSON.stringify({menu:menu,dia:dia,itens:{g:gr,p:so},q:String(pg||''),atualizado:new Date().toISOString()})}).catch(function(){});},900);}
function aplica(row){gr=(row.itens&&row.itens.g)||{};so=(row.itens&&row.itens.p)||{};pg=row.q||'';
 cards.forEach(function(c,i){var n=c._ins;if(!n)return;
  if(document.activeElement!==n[0])n[0].value=ent(gr[i])?gr[i]:'';
  if(document.activeElement!==n[1])n[1].value=ent(so[i])?so[i]:'';});
 if(document.activeElement!==qi)qi.value=pg;pintaTudo();}
function puxa(cb){fetch(LIVE+'?menu=eq.'+encodeURIComponent(menu)+'&dia=eq.'+dia+'&select=itens,q,atualizado',{headers:H})
 .then(function(r){return r.json();}).then(function(rows){cb(rows&&rows[0],null);}).catch(function(e){cb(null,e);});}
if(ver){
 bt.style.display='none';
 cards.forEach(function(c){[].forEach.call(c._ins,function(x){x.readOnly=true;});});qi.readOnly=true;
 var bn=document.createElement('div');bn.style.cssText='margin-top:8px;padding:8px 12px;border-radius:10px;background:#1fa34a;color:#fff;font:800 13px system-ui,sans-serif;text-align:center';
 bn.textContent='● AO VIVO · só para ver · atualiza sozinho';top.parentNode.insertBefore(bn,top);
 var tick=function(){puxa(function(row){if(row){aplica(row);var t=new Date(row.atualizado);bn.textContent='● AO VIVO · última digitação às '+('0'+t.getHours()).slice(-2)+':'+('0'+t.getMinutes()).slice(-2)+':'+('0'+t.getSeconds()).slice(-2);}else bn.textContent='● AO VIVO · ninguém digitou nada hoje ainda';});};
 tick();setInterval(tick,4000);
}else{puxa(function(row){if(!row||!row.itens)return;var KS='c2s-'+menu+'-'+dia,jaV=false;try{jaV=localStorage.getItem(KS)==='1';}catch(e){}
 var G=row.itens.g||{},P=row.itens.p||{},mud=false;
 if(!Object.keys(gr).length&&!Object.keys(so).length){if(Object.keys(G).length||Object.keys(P).length){aplica(row);save();}}
 else if(!jaV){Object.keys(G).forEach(function(k){if(!(k in gr)){gr[k]=G[k];mud=true;}});Object.keys(P).forEach(function(k){if(!(k in so)){so[k]=P[k];mud=true;}});
  if(!pg&&row.q){pg=row.q;mud=true;}
  if(mud){cards.forEach(function(c,i){var n=c._ins;if(!n)return;n[0].value=ent(gr[i])?gr[i]:'';n[1].value=ent(so[i])?so[i]:'';});qi.value=pg;pintaTudo();save();}}
 try{localStorage.setItem(KS,'1');}catch(e){}});}
carrega();
})();
