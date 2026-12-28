(function(){
  var v=document.querySelector('.vitre');if(!v)return;
  var c=v.querySelector('canvas'),x=c.getContext('2d'),r=v.querySelector('.raclette'),b=v.querySelector('.salir'),calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var L,H,T,der=null,auto=0,angle=0;
  function salir(){
    var d=Math.min(2,devicePixelRatio||1),q=v.getBoundingClientRect();L=q.width;H=q.height;T=Math.max(96,H*.27);
    c.width=L*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);x.globalCompositeOperation='source-over';
    var g=x.createLinearGradient(0,0,L*.4,H);g.addColorStop(0,'rgba(203,201,184,.86)');g.addColorStop(.55,'rgba(186,184,166,.8)');g.addColorStop(1,'rgba(160,155,133,.9)');x.fillStyle=g;x.fillRect(0,0,L,H);
    var i,a,y,k;
    for(i=0;i<L*H/420;i++){k=Math.random();x.fillStyle=k<.6?'rgba(255,255,250,'+(.05+Math.random()*.22)+')':'rgba(92,84,60,'+(.04+Math.random()*.16)+')';x.beginPath();x.arc(Math.random()*L,Math.random()*H,Math.pow(Math.random(),4)*7+.5,0,7);x.fill()}
    for(i=0;i<L/13;i++){a=Math.random()*L;y=Math.random()*H*.7;k=40+Math.random()*H*.45;g=x.createLinearGradient(0,y,0,y+k);g.addColorStop(0,'rgba(255,255,250,0)');g.addColorStop(1,'rgba(255,255,250,'+(.1+Math.random()*.25)+')');x.strokeStyle=g;x.lineWidth=1+Math.random()*2.5;x.beginPath();x.moveTo(a,y);x.quadraticCurveTo(a+3,y+k*.5,a-1,y+k);x.stroke()}
    der=null;b.hidden=true;
  }
  function lame(p){var n=T/2;return[[p[0]-Math.sin(angle)*n,p[1]+Math.cos(angle)*n],[p[0]+Math.sin(angle)*n,p[1]-Math.cos(angle)*n]]}
  function passer(p,tour){
    if(der){
      var dx=p[0]-der[0],dy=p[1]-der[1];if(Math.abs(dx)+Math.abs(dy)<1)return;
      var a=lame(der),but=Math.atan2(dy,dx);angle+=Math.atan2(Math.sin(but-angle),Math.cos(but-angle))*tour;var z=lame(p);
      x.globalCompositeOperation='destination-out';x.fillStyle=x.strokeStyle='#000';x.lineJoin='round';x.lineWidth=3;x.beginPath();x.moveTo(a[0][0],a[0][1]);x.lineTo(a[1][0],a[1][1]);x.lineTo(z[1][0],z[1][1]);x.lineTo(z[0][0],z[0][1]);x.closePath();x.fill();x.stroke();
    }
    der=p;r.style.opacity=1;r.style.height=T+'px';r.style.transform='translate('+p[0]+'px,'+p[1]+'px) translate(-100%,-50%) rotate('+angle+'rad)';
  }
  function chemin(t){
    var n=Math.ceil(H/(T*.8)),u=t*n,l=Math.min(n-1,Math.floor(u)),f=u-l,s=l%2?-1:1,e=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2,y=T*.42+l*(H-T*.84)/(n-1);
    if(f>.82&&l<n-1)y+=(f-.82)/.18*(H-T*.84)/(n-1);
    return[L/2+s*(e-.5)*(L+T*1.3),y];
  }
  /* Le visiteur essuie lui-même : rien ne part tout seul. Dès qu'il s'arrête, la raclette termine, puis on peut resalir. */
  var sale=true,tm=0,bout=null,ind=v.querySelector('.invite');
  function lacher(){r.style.opacity=0;der=null}
  function propre(){auto++;clearTimeout(tm);sale=false;lacher();c.style.transition='opacity .5s';c.style.opacity=0;v.classList.remove('libre');b.hidden=false}
  function remettre(){auto++;clearTimeout(tm);sale=true;lacher();c.style.transition='none';c.style.opacity=1;v.classList.add('libre');salir();if(ind)ind.classList.remove('vu')}
  function net(){var m=document.createElement('canvas'),k=0,i,q;m.width=m.height=16;q=m.getContext('2d');q.drawImage(c,0,0,16,16);q=q.getImageData(0,0,16,16).data;for(i=3;i<q.length;i+=4)if(q[i]<70)k++;return k/256}
  function nettoyer(){
    if(!sale)return;if(calme)return propre();
    var t0=0,moi=++auto,k0=0;angle=0;der=null;
    requestAnimationFrame(function pas(t){if(moi!==auto)return;t0=t0||t;var k=(t-t0)/2600;if(k>=1)return propre();for(;k0<k;k0+=.004)passer(chemin(k0),.3);requestAnimationFrame(pas)});
  }
  function geste(p){
    if(!sale)return;auto++;passer(p,.35);if(ind)ind.classList.add('vu');
    clearTimeout(tm);tm=setTimeout(function(){if(net()>.6)propre();else nettoyer()},1100);
  }
  function pt(e){var q=v.getBoundingClientRect();return[e.clientX-q.left,e.clientY-q.top]}
  v.addEventListener('touchstart',function(e){if(e.target===b||!sale)return;auto++;der=null;bout=pt(e.touches[0]);geste(bout)},{passive:true});
  v.addEventListener('touchmove',function(e){if(e.target!==b)geste(pt(e.touches[0]))},{passive:true});
  v.addEventListener('touchend',lacher);v.addEventListener('touchcancel',lacher);
  v.addEventListener('pointermove',function(e){if(e.pointerType!=='touch'&&e.target!==b)geste(pt(e))});
  v.addEventListener('pointerleave',function(e){if(e.pointerType!=='touch'&&sale)lacher()});
  b.addEventListener('click',remettre);
  remettre();
  addEventListener('resize',function(){var q=v.getBoundingClientRect();if(Math.abs(q.width-L)<2&&Math.abs(q.height-H)<2)return;if(sale)remettre();else{L=q.width;H=q.height}});
})();
document.querySelectorAll('.compare').forEach(function(c){var i=c.querySelector('input'),m=function(){c.style.setProperty('--p',i.value+'%')};i.addEventListener('input',m);m()});
var f=document.getElementById('f');
if(f){
  var ecrire=function(){
    var v=function(n){return f.elements[n].value.trim()},s=[].map.call(f.querySelectorAll('[name=quoi]:checked'),function(e){return e.value});
    var m='Bonjour, je voudrais un devis pour '+(s.length>1?s.slice(0,-1).join(', ')+' et '+s[s.length-1]:s[0]||'un nettoyage')+(v('ou')?', à '+v('ou'):'')+'. C’est pour '+v('qui')+'.'+(v('det')?' '+v('det')+(/[.!?]$/.test(v('det'))?'':'.'):'')+(v('nom')?' '+v('nom'):'');
    document.getElementById('bulle').textContent=m;var a=document.getElementById('sms');if(a.dataset.num)a.href='sms:'+a.dataset.num+'?&body='+encodeURIComponent(m);
  };
  f.addEventListener('input',ecrire);f.addEventListener('submit',function(e){e.preventDefault()});ecrire();
}
