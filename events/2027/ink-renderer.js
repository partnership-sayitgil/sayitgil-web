(()=>{'use strict';
const cache=new Map();
function load(key){if(!cache.has(key))cache.set(key,new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(Error('Missing artwork: '+key));i.src=window.INK_ASSETS[key];}));return cache.get(key);}
function contain(ctx,img,x,y,w,h){const s=Math.min(w/img.width,h/img.height);ctx.drawImage(img,x+(w-img.width*s)/2,y+(h-img.height*s)/2,img.width*s,img.height*s);}
window.drawInkCard=async(c,o)=>{
 const [art,wash]=await Promise.all([load('art-'+o.wish),load('wash-'+o.element.key),document.fonts.ready]);
 const d=o.words,wi=['growth','bond','abundance','courage','calm'].indexOf(o.wish),ei=o.elementIndex;
 c.width=1080;c.height=1920;const ctx=c.getContext('2d');ctx.fillStyle='#FAF8F2';ctx.fillRect(0,0,1080,1920);
 const accent=ei===3?'#657064':ei===2?'#896A30':o.element.hex;
 function text(str,x,y,size=32,color='#202923',max=900,weight=600,align='left'){
  ctx.textAlign=align;ctx.fillStyle=color;ctx.font=`${weight} ${size}px ${o.lang==='ko'?'Paperlogy, Noto':'Noto, Paperlogy'}, sans-serif`;
  while(ctx.measureText(str).width>max&&size>18){size-=1;ctx.font=`${weight} ${size}px Noto, sans-serif`;}
  ctx.fillText(str,x,y);
 }
 text('2027',90,160,90,accent);text(d.titlePlain,990,151,37,'#202923',450,600,'right');
 ctx.strokeStyle='#D1D3C7';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(90,210);ctx.lineTo(990,210);ctx.stroke();
 text(d.yourWish,90,286,28,'#666B63',900,400);
 text(d.wishes[wi],90,425,116,'#202923',680);text(d.symbols[wi],990,416,38,'#546452',240,400,'right');
 ctx.globalAlpha=.48;ctx.drawImage(wash,300,495,730,730);ctx.globalAlpha=1;
 contain(ctx,art,45,470,990,900);
 text(d.cardLines[wi][0],90,1470,59,'#202923',900);text(d.cardLines[wi][1],90,1558,59,'#202923',900);
 text(d.cardBlessing,90,1640,27,'#666B63',900,400);
 ctx.strokeStyle='#D1D3C7';ctx.beginPath();ctx.moveTo(90,1730);ctx.lineTo(990,1730);ctx.stroke();
 text(d.cardColour,90,1792,27,'#666B63',420,400);
 ctx.fillStyle=o.element.hex;ctx.strokeStyle=ei===3?'#99A18F':o.element.hex;ctx.beginPath();ctx.arc(107,1840,15,0,Math.PI*2);ctx.fill();ctx.stroke();
 text(d.colours[ei],142,1851,33,accent,800,400);text(d.brands,990,1851,23,'#666B63',440,400,'right');
};})();
