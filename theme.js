/* ===== theme.js: ألوان هادية لخريطة المترو (بدل الأحمر الغامق والأصفر والأزرق) ===== */
(()=>{
const css=document.createElement('style');css.textContent=`
.metro{background:#f5f8fc!important;color:var(--ink)!important;border:1px solid #e3e9f2!important}
.metro h2{color:var(--ink)!important}.metro .note{color:#5b6478!important}
.metro .legend{color:#5b6478!important}.metro .legend b{border:1px solid #d5dce8}
.metro .legend .note{flex-basis:100%}
`;document.head.appendChild(css);
const MC={A1:'#5bbfae',A2:'#93a8ee',B1:'#f0b37e',B2:'#c7a6e6'};const mc=lv=>MC[lv]||MC.A1;
drawMetro=function(){const s=$('#metroSvg');if(!s)return;const W=s.clientWidth||700,H=s.clientHeight||170,n=L.length,ci=curIdx();
 const narrow=W<560,pad=narrow?30:62,rows=narrow||n>16?2:1,per=Math.ceil(n/rows);let g='';const pts=L.map((l,i)=>{const r=Math.floor(i/per),k=i%per,dir=r%2?-1:1;const span=W-pad*2;const x=dir>0?W-pad-k*span/(per-1):pad+k*span/(per-1);const y=rows===1?H/2:(r===0?H*0.3:H*0.75);return[x,y]});
 for(let i=0;i<n-1;i++)g+=`<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[i+1][0]}" y2="${pts[i+1][1]}" stroke="${mc(L[i+1].lv)}" stroke-width="7" stroke-linecap="round"/>`;
 L.forEach((l,i)=>{const[x,y]=pts[i],ok=S.done[i]>=70,c=mc(l.lv);g+=`<a href="#path" data-open="${i}"><circle cx="${x}" cy="${y}" r="${i===ci?12:8}" fill="${ok?c:'#fff'}" stroke="${i===ci?'#2f3b57':c}" stroke-width="${i===ci?4:3}"/>${ok?`<path d="M${x-4} ${y}l3 3 6-6" stroke="#fff" stroke-width="2.5" fill="none"/>`:''}</a>`;
  if(!narrow||i===ci)g+=`<text x="${x}" y="${y+(i%2?-20:30)}" fill="#5b6478" font-size="12" text-anchor="middle" font-family="IBM Plex Sans Arabic">${esc(l.t)}</text>`});
 const[tx,ty]=pts[ci];g+=`<g transform="translate(${tx-26},${ty-42})"><rect width="52" height="22" rx="11" fill="#2f3b57"/><text x="26" y="15" fill="#fff" font-size="11.5" text-anchor="middle" font-family="IBM Plex Sans Arabic">إنت هنا</text><path d="M26 22v6" stroke="#2f3b57" stroke-width="2"/></g>`;
 s.innerHTML=g;
 const lg=document.querySelector('.metro .legend');if(lg&&!lg.dataset.soft){lg.dataset.soft=1;lg.innerHTML=`<span><b style="background:#2f3b57"></b>إنت هنا</span><span><b style="background:#fff"></b>لسه</span><span><b style="background:${MC.A1}"></b>A1</span><span><b style="background:${MC.A2}"></b>A2</span><span><b style="background:${MC.B1}"></b>B1</span><span>الدايرة المليانة = خلّصتها</span>`}};
const _g=go;go=function(x){_g(x);if(document.querySelector('#v-today.on'))drawMetro()};
if(document.querySelector('#v-today.on'))drawMetro();
})();
