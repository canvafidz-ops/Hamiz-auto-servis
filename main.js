(function(){
  var cfg={};try{cfg=JSON.parse(document.getElementById('cfg').textContent)}catch(e){}
  var $=function(s){return document.querySelector(s)};
  // nav
  var b=$('#burger'),n=$('#nav');
  function setNav(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Tutup menu':'Buka menu')}
  b.addEventListener('click',function(){setNav(!n.classList.contains('open'))});
  n.addEventListener('click',function(e){if(e.target.closest('a'))setNav(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')setNav(false)});
  var yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();
  // jam buka (WIB)
  function wib(){
    var p=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Jakarta',weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()),o={};
    p.forEach(function(x){o[x.type]=x.value});
    var d={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[o.weekday];
    return {d:d,t:parseInt(o.hour,10)+parseInt(o.minute,10)/60};
  }
  function pad(h){return (h<10?'0':'')+h+'.00'}
  function status(){
    var s=$('#status'),t=$('#statustxt');if(!s||!t||!cfg.hours)return;
    var w=wib(),h=cfg.hours[w.d],open=h&&w.t>=h[0]&&w.t<h[1];
    if(open){s.dataset.state='open';t.textContent='Buka sekarang · tutup '+pad(h[1])}
    else{
      var nd=w.d,nh=null,i;
      if(h&&w.t<h[0]){nh=h[0];nd=w.d}
      else{for(i=1;i<=7;i++){var dd=(w.d+i)%7;if(cfg.hours[dd]){nd=dd;nh=cfg.hours[dd][0];break}}}
      var lbl=(nd===w.d)?'hari ini':(nd===(w.d+1)%7?'besok':cfg.days[nd]);
      s.dataset.state='closed';t.textContent='Tutup · buka '+lbl+' '+pad(nh);
    }
    var li=document.querySelector('#hrs li[data-d="'+w.d+'"]');if(li)li.classList.add('today');
  }
  status();setInterval(status,60000);
  // booking -> WA
  var f=$('#bk'),a=$('#bkwa');
  function msg(){
    var v=function(id){return (f.querySelector(id).value||'').trim()};
    var m='Halo Hamiz Auto Service, saya ingin booking service.\n';
    if(v('#f-nama'))m+='Nama: '+v('#f-nama')+'\n';
    m+='Layanan: '+v('#f-svc')+'\n';
    if(v('#f-mobil'))m+='Mobil: '+v('#f-mobil')+'\n';
    if(v('#f-ket'))m+='Keluhan: '+v('#f-ket')+'\n';
    m+='Kapan bengkel bisa menerima mobil saya? Terima kasih.';
    a.href='https://wa.me/'+cfg.wa+'?text='+encodeURIComponent(m);
  }
  if(f&&a){f.addEventListener('input',msg);f.addEventListener('change',msg);f.addEventListener('submit',function(e){e.preventDefault()});msg()}
  // lightbox
  var lb=$('#lb'),li=$('#lbi');
  document.querySelectorAll('.g').forEach(function(g){g.addEventListener('click',function(){
    li.src=g.dataset.full;li.alt=g.dataset.alt||'';
    if(lb.showModal)lb.showModal();else lb.setAttribute('open','');
  })});
  $('#lbx').addEventListener('click',function(){lb.close()});
  lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});
})();
