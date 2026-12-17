"use strict";
const shades={
  neutral:['#b6adfb','#e1dcff','#8676db'],
  hot:['#ffcf58','#ffe9a4','#efa634'],
  set:['#7cddbc','#c3f6dc','#4bb18f'],
  quiet:['#d9dce8','#eef0f6','#babed2']
};
const ink="#302952";
function hue(f,i){
 if(f.done.includes(i))return 'set';
 if(f.active.includes(i))return 'hot';
 if(i<f.from||i>f.to)return 'quiet';
 return 'neutral'
}
function canvas(body,w=700,h=310,desc="Өгөгдлийн дүрслэл"){
 return `<svg class="drawing" role="img" aria-label="${esc(desc)}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet">${body}</svg>`
}
function textAt(x,y,value,cls="",size=18){
 return `<text text-anchor="middle" class="${cls}" x="${x}" y="${y}" font-size="${size}">${esc(value)}</text>`
}
function cube(width,height,d,colors,value,fs=21){
 const [a,b,c]=shades[colors],w=width,t=-height,l=-w/2,r=w/2,q=d*.72;
 return `<g class="box">
 <path stroke="none" fill="#514576" opacity=".13" d="M${l} 0h${w}l${d} -${q} 8 6 -${d} ${q}h-${w}Z"/>
 <path class="face" fill="${b}" d="M${l} ${t}l${d} -${q}h${w}l-${d} ${q}Z"/>
 <path class="face" fill="${c}" d="M${r} ${t}l${d} -${q}v${height}l-${d} ${q}Z"/>
 <rect class="face" x="${l}" y="${t}" width="${w}" height="${height}" rx="1.4" fill="${a}"/>
 </g>${textAt(0,t+Math.min(25,height/2)+fs*.31,value,"",fs)}`
}
function swapArc(x1,y1,x2,y2,solid){
 const top=Math.min(y1,y2)-37,mid=(x1+x2)/2;
 return `<g fill="none" stroke="var(--ink)" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round">
 <path d="M${x1} ${y1} C${x1} ${top+10}, ${mid-15} ${top}, ${mid} ${top} S${x2} ${top+5}, ${x2} ${y2}" ${solid?'':'stroke-dasharray="5 5"'}/>
 <path d="M${x1-6} ${y1-8}l6 8 6 -8M${x2-6} ${y2-8}l6 8 6 -8"/></g>`
}
function moveCells(el,old){
 if(!old)return;
 const seen=new Set();
 el.querySelectorAll('[data-key]').forEach((node,i)=>{
   const key=node.getAttribute('data-key'),from=old.findIndex((item,j)=>item.key===key&&!seen.has(j));
   if(from<0)return;
   seen.add(from);
   const delta=old[from].x-Number(node.dataset.x);
   if(!delta||!node.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   const anim=node.firstElementChild;
   if(delta<0)node.parentNode.appendChild(node);
   anim.animate([{transform:`translate(${delta}px,0px)`},{transform:`translate(${delta*.5}px,${delta<0?-19:12}px)`},{transform:"translate(0px,0px)"}],{duration:Math.min(385,interval()*.82),easing:'ease-in-out'});
 })
}
function bars(f,small){
 const v=f.values,n=v.length,min=Math.min(0,...v),max=Math.max(1,...v)-min,w=700,h=small?388:307,pitch=Math.min(94,(w-58)/n),bw=Math.min(65,pitch*.66),d=bw*.22;
 const base=h-(small?53:42), heights=v.map(x=>(small?44:31)+((x-min)/max)*(small?204:154));
 const x=i=>w/2+(i-(n-1)/2)*pitch-d/2;
 let blocks='',notes='',index='';
 v.forEach((value,i)=>{
   const col=hue(f,i),active=col==='hot';
   blocks+=`<g transform="translate(${x(i)} ${base})" data-key="${esc(value)}" data-x="${x(i)}"><g>${cube(bw,heights[i],d,col,value,small?(value>99?21:27):value>99?17:21)}</g></g>`;
   if(active)index+=`<path stroke="var(--ink)" stroke-width="2" d="M${x(i)-10} ${base+13} h20" stroke-linecap="round"/>`;
   index+=textAt(x(i),base+(small?43:33),i,active?'index highlight':'index');
 });
 if(f.kind==='compareSwap'&&f.active.length===2){
   const [i,j]=f.active;
   notes+=swapArc(x(i)+d/2,base-heights[i]-d-6,x(j)+d/2,base-heights[j]-d-6,false);
 }
 return canvas(blocks+index+notes,w,h,`${v.join(', ')}. Сонгосон утгууд ${f.active.map(i=>v[i]).join(', ')}`)
}
function tree(f,small){
 const nodes=f.nodes||f.values.map((x,i)=>({x,left:2*i+1<f.values.length?2*i+1:-1,right:2*i+2<f.values.length?2*i+2:-1}));
 let pts=[],edges='',content='',order=0,levels=0;
 function place(i,depth){
   if(i<0)return;let nn=nodes[i];levels=Math.max(levels,depth);
   place(nn.left,depth+1);pts[i]={x:order++,depth};place(nn.right,depth+1)
 }
 if(!nodes.length)return canvas(textAt(330,150,'Хоосон','dim'),660,300,'Хоосон мод');
 place(0,0);
 const w=small?530:660,h=levels>4?380:300,dx=(w-108)/(nodes.length-1||1),dy=(h-80)/(levels||1);
 pts.forEach(p=>{p.x=nodes.length===1?w/2:54+p.x*dx;p.y=37+p.depth*dy});
 pts.forEach(({x,y},i)=>{
   const nn=nodes[i];for(const j of [nn.left,nn.right])if(j>=0){
     edges+=`<path d="M${x} ${y}L${pts[j].x} ${pts[j].y}" stroke="var(--muted)" stroke-width="2.5" stroke-linecap="round"/>`;
   }
   const color=shades[hue(f,i)],r=levels>4?22:27;
   content+=`<g transform="translate(${x} ${y})"><circle cy="4" r="${r}" fill="${color[2]}" stroke="${ink}" stroke-width="2"/><circle r="${r}" fill="${color[0]}" stroke="${ink}" stroke-width="2"/>${textAt(0,7,nn.x,'',22)}</g>`;
 });
 return canvas(edges+content,w,h,'Модны зангилаанууд '+f.values.join(', '))
}
function drawTable(f){

 let s='';
 f.values.forEach((str,i)=>{
   const y=51+52*i;
   s+=textAt(70,y-12,'h = '+i,'dim',18);
   const parts=str.split(' · ');
   s+=`<path d="M110 ${y-18} h${Math.max(42,parts.length*91-38)}" stroke="var(--muted)" stroke-width="2.5"/>`;
   parts.forEach((value,j)=>s+=`<g transform="translate(${162+91*j} ${y})">${cube(62,36,6,value==='∅'?'quiet':hue(f,i),value,18)}</g>`);
 });
 return canvas(s,630,292,'Хэш хүснэгтийн нүднүүд '+f.values.join(', '))
}
function rowOfCells(f,small){
 const v=f.values,n=v.length,w=small?550:700,h=small?316:285;
 let s='',ix='',marks='';
 const isStack=f.view==='stack';
 if(isStack){
   s+=`<path d="M${w/2-86} 38v218h172V38" fill="none" stroke-width="3" stroke="var(--muted)" stroke-linejoin="round"/>`;
   v.forEach((x,i)=>{const y=245-i*51;
     s+=`<g transform="translate(${w/2-6} ${y})">${cube(138,39,8,hue(f,i),x)}</g>`;
     if(i===n-1)s+=textAt(w/2+136,y-14,"Орой","highlight",19);
   });
 }else{
   const linked=f.view==='linked';
   const step=Math.min(96,(w-48)/n),bw=Math.min(69,step*(linked ? .61 : .78)),base=h/2+33;
   v.forEach((x,i)=>{
     const pos=w/2+(i-(n-1)/2)*step-4;
     if(linked&&i<n-1)s+=`<path d="M${pos+bw/2+7} ${base-27}h${step-bw-11}m-6 -5 6 5 -6 5" stroke-width="2.5" stroke="var(--dim)" fill="none"/>`;
     const color=hue(f,i);
     s+=`<g transform="translate(${pos} ${base})" data-key="${esc(x)}" data-x="${pos}" opacity="${color === 'quiet' ? .42 : 1}"><g>${cube(bw,62,9,color,x,small?25:22)}</g></g>`;
     ix+=textAt(pos,base+31,i,'index');
     const tag=f.labels[i];
     if(tag)marks+=textAt(pos,base-89,tag,'highlight',small?22:18);
   });
 }
 if(!n)s+=textAt(w/2,h/2,"Хоосон","dim");
 if(f.aux)marks+=textAt(w/2,h-15,f.aux,'highlight',small?21:18);
 return canvas(s+ix+marks,w,h,v.join(', '));
}
function diagram(f,motion){
 const el=$('draw'),small=el.clientWidth<510;
 let old=motion?Array.from(el.querySelectorAll('[data-key]'),node=>({key:node.dataset.key,x:Number(node.dataset.x)})):null;
 const renderers={bars,tree,table:drawTable,cells:rowOfCells,stack:rowOfCells,linked:rowOfCells};
 el.innerHTML=renderers[f.view](f,small);
 moveCells(el,old)
}
