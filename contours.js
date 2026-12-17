// The app's page background: survey-map contour lines, every fifth one heavier, in the text colour
// at 10%. The same made-up landscape as the app (Contours.kt), traced with marching squares.
(()=>{
const c=document.createElement('canvas');c.id='contours';c.setAttribute('aria-hidden','true');document.body.prepend(c);
const probe=document.createElement('i');probe.style.cssText='position:absolute;width:0;height:0;color:var(--ink)';document.body.append(probe);
const GRID=160,LEVELS=30,SPREAD=8,SEED=4.1,ALPHA=.10;
const h=(x,y)=>Math.sin(x*1.3+SEED)+Math.sin(y*1.7-SEED*.7)+.6*Math.sin((x+y)*2.1+SEED*1.3)+.4*Math.sin(x*3.3-y*2.7+SEED*2)+.25*Math.sin(x*5.9+y*4.1);
function draw(){
  const w=innerWidth,H=innerHeight,d=Math.min(devicePixelRatio||1,2);c.width=w*d;c.height=H*d;
  const g=c.getContext('2d');g.scale(d,d);g.strokeStyle=getComputedStyle(probe).color;g.globalAlpha=ALPHA;g.lineCap='round';
  // As many hills across the long side of the screen as the app has across its width.
  const long=Math.max(w,H),cell=long/(GRID-1),nx=Math.ceil(w/cell)+1,ny=Math.ceil(H/cell)+1,unit=SPREAD/GRID;
  const v=[];let lo=1e9,hi=-1e9;
  for(let j=0;j<ny;j++){const r=v[j]=new Float64Array(nx);for(let i=0;i<nx;i++){const z=r[i]=h(i*unit,j*unit);if(z<lo)lo=z;if(z>hi)hi=z}}
  for(let k=0;k<LEVELS;k++){const t=lo+(k+.5)*(hi-lo)/LEVELS;g.lineWidth=k%5===0?1.8:.8;g.beginPath();
    for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=v[j][i],b=v[j][i+1],cc=v[j+1][i+1],dd=v[j+1][i];
      const n=(a>t?8:0)|(b>t?4:0)|(cc>t?2:0)|(dd>t?1:0);if(!n||n===15)continue;
      const x0=i*cell,y0=j*cell,f=(p,q)=>(t-p)/(q-p);
      const T=()=>[x0+cell*f(a,b),y0],R=()=>[x0+cell,y0+cell*f(b,cc)],B=()=>[x0+cell*f(dd,cc),y0+cell],L=()=>[x0,y0+cell*f(a,dd)];
      const s=(p,q)=>{const[ax,ay]=p(),[bx,by]=q();g.moveTo(ax,ay);g.lineTo(bx,by)};
      switch(n){case 1:case 14:s(L,B);break;case 2:case 13:s(B,R);break;case 3:case 12:s(L,R);break;case 4:case 11:s(T,R);break;
        case 5:s(L,T);s(B,R);break;case 6:case 9:s(T,B);break;case 7:case 8:s(L,T);break;case 10:s(L,B);s(T,R)}}
    g.stroke()}}
let tm=0,last='';const again=()=>{clearTimeout(tm);tm=setTimeout(()=>{const k=innerWidth+'x'+innerHeight+getComputedStyle(probe).color;if(k!==last){last=k;draw()}},120)};
addEventListener('resize',again);matchMedia('(prefers-color-scheme: dark)').addEventListener('change',again);again();
})();
