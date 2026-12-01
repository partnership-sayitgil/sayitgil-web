(()=>{'use strict';
const cache=new Map(),keys=['growth','bond','abundance','courage','calm'];
function load(key){if(!cache.has(key))cache.set(key,new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(Error('Missing artwork: '+key));i.src=key.startsWith('calli-')?'assets/calligraphy/'+key.slice(6)+'.png':key==='logo'||key==='seal'?'assets/calligraphy/'+(key==='logo'?'logo-black':key)+'.png':window.INK_ASSETS[key];}));return cache.get(key);}
function contain(ctx,img,x,y,w,h){const s=Math.min(w/img.width,h/img.height);ctx.drawImage(img,x+(w-img.width*s)/2,y+(h-img.height*s)/2,img.width*s,img.height*s);}
window.drawInkCard=async(c,o)=>{
 c.stopInkMotion?.();
 const [art,wash,title,symbol,logo,seal]=await Promise.all([load('art-'+o.wish),load('wash-'+o.element.key),load('calli-'+o.wish+'-title'),load('calli-'+o.wish+'-symbol'),load('logo'),load('seal'),document.fonts.ready]);
 const d=o.words,wi=keys.indexOf(o.wish),ei=o.elementIndex;
 c.width=1080;c.height=1920;const ctx=c.getContext('2d');ctx.fillStyle='#FAF8F2';ctx.fillRect(0,0,1080,1920);
 const accent=ei===3?'#657064':ei===2?'#896A30':o.element.hex;
 function text(str,x,y,size=32,color='#202923',max=900,weight=600,align='left'){
  ctx.textAlign=align;ctx.fillStyle=color;const family=o.lang==='ko'?'Paperlogy, Noto':'Noto, Paperlogy';
  ctx.font=`${weight} ${size}px ${family}, sans-serif`;
  while(ctx.measureText(str).width>max&&size>18){size-=1;ctx.font=`${weight} ${size}px ${family}, sans-serif`;}
  ctx.fillText(str,x,y);
 }
 text('2027',90,155,86,accent);text(d.titlePlain,90,213,34,'#202923',670,600);
 contain(ctx,logo,807,65,179.2,175.3);
 ctx.strokeStyle='#D1D3C7';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(90,260);ctx.lineTo(990,260);ctx.stroke();
 text(d.yourWish,90,326,28,'#666B63',900,400);
 contain(ctx,title,80,365,510,240);contain(ctx,symbol,675,448,310,100);
 if(o.lang!=='ko'){text(d.wishes[wi],90,648,35,'#202923',530,600);text(d.symbols[wi],990,648,26,'#546452',340,400,'right');}
 ctx.globalAlpha=.48;ctx.drawImage(wash,300,680,680,680);ctx.globalAlpha=1;
 // Keep the artwork independent of the lettering, wash and card frame.
 const backdrop=document.createElement('canvas');backdrop.width=1080;backdrop.height=1920;backdrop.getContext('2d').drawImage(c,0,0);
 contain(ctx,art,65,660,950,730);
 text(d.cardLines[wi][0],90,1470,59,'#202923',900);text(d.cardLines[wi][1],90,1558,59,'#202923',900);
 text(d.cardBlessing,90,1640,27,'#666B63',735,400);contain(ctx,seal,879,1600,96,96);
 ctx.strokeStyle='#D1D3C7';ctx.beginPath();ctx.moveTo(90,1730);ctx.lineTo(990,1730);ctx.stroke();
 text(d.cardColour,90,1792,27,'#666B63',420,400);
 ctx.fillStyle=o.element.hex;ctx.strokeStyle=ei===3?'#99A18F':o.element.hex;ctx.beginPath();ctx.arc(107,1840,15,0,Math.PI*2);ctx.fill();ctx.stroke();
 text(d.colours[ei],142,1851,33,accent,390,400);text(d.brands,990,1851,23,'#666B63',440,400,'right');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const video=document.createElement('video');video.muted=true;video.defaultMuted=true;video.playsInline=true;video.loop=false;video.preload='auto';
 video.src='assets/motion/'+o.wish+'-once.mp4?v=stable-paper-20261201';
 const film=document.createElement('canvas');film.width=640;film.height=640;const fx=film.getContext('2d',{willReadFrequently:true});
 const matte=document.createElement('canvas');matte.width=640;matte.height=640;const mx=matte.getContext('2d',{willReadFrequently:true});
 let frame=0,last=0,running=false,played=false;
 function paint(){
  ctx.drawImage(backdrop,50,650,980,760,50,650,980,760);
  fx.drawImage(video,0,0,640,640,0,0,640,640);mx.drawImage(video,640,0,640,640,0,0,640,640);
  const pixels=fx.getImageData(0,0,640,640),mask=mx.getImageData(0,0,640,640).data;
  for(let i=0;i<pixels.data.length;i+=4)pixels.data[i+3]=mask[i];
  fx.putImageData(pixels,0,0);contain(ctx,film,65,660,950,730);
 }
 // Display the exact first animation frame from the outset. Revealing the card
 // only starts its clock; it never substitutes artwork or changes its framing.
 await new Promise((resolve,reject)=>{const timeout=setTimeout(()=>reject(Error('Motion frame load timed out')),20000);video.addEventListener('loadeddata',()=>{clearTimeout(timeout);resolve();},{once:true});video.addEventListener('error',()=>{clearTimeout(timeout);reject(Error('Missing motion artwork'));},{once:true});video.load();});
 paint();
 function tick(now){if(!running)return;if(!c.isConnected||reduced.matches){c.stopInkMotion();return;}if(!document.hidden&&now-last>=50){last=now;paint();}frame=requestAnimationFrame(tick);}
 c.stopInkMotion=()=>{running=false;cancelAnimationFrame(frame);video.pause();};
 video.addEventListener('ended',()=>{running=false;cancelAnimationFrame(frame);paint();c.dispatchEvent(new Event('inkmotionend'));});
 c.startInkMotion=()=>{if(played)return;if(reduced.matches){played=true;return;}played=true;running=true;last=0;void video.play().catch(()=>{c.stopInkMotion();c.dispatchEvent(new Event('inkmotionend'));});frame=requestAnimationFrame(tick);};
};})();
