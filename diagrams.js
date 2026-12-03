'use strict';

const W = 480;
const H = 240;
const rad = angle => angle * Math.PI / 180;
const fmt = value => new Intl.NumberFormat('ru', { maximumFractionDigits: 2 }).format(Math.abs(value) < 1e-9 ? 0 : value);
const pos = ([x,y], size, angle) => [x + size * Math.cos(rad(angle)), y - size * Math.sin(rad(angle))];
const line = ([a,b],[c,d],kind='') => `<line x1="`+a+`" y1="`+b+`" x2="`+c+`" y2="`+d+`" class="`+kind+`"/>`;
const dot = ([x,y],kind='gold',r=4) => `<circle cx="`+x+`" cy="`+y+`" r="`+r+`" class="solid `+kind+`"/>`;
const label = ([x,y], value, kind='', anchor='middle') =>
  `<text x="`+x+`" y="`+y+`" text-anchor="`+anchor+`" class="`+kind+`">`+value+`</text>`;
const circle = ([x,y],r,kind='') => `<circle cx="`+x+`" cy="`+y+`" r="`+r+`" class="`+kind+`"/>`;
const rect = (x,y,width,height,kind='') =>
  `<rect x="`+x+`" y="`+y+`" width="`+width+`" height="`+height+`" rx="2" class="`+kind+`"/>`;
const poly = (points, kind='', closed=true) =>
  `<`+(closed ? 'polygon' : 'polyline')+` points="`+points.map(p=>p.join(',')).join(' ')+`" class="`+kind+`"/>`;
const arc = (o,r,start,end,kind='gold',sector=false) => {
  if (Math.abs(end-start) < .001) return '';
  const startPt=pos(o,r,start);
  const endPt=pos(o,r,end);
  const sweep=end>start ? 0 : 1;
  const move=sector ? `M`+o.join(',')+` L` : 'M';
  return `<path d="`+move+startPt.join(',')+` A`+r+`,`+r+` 0 `+(Math.abs(end-start)>180 ? 1 : 0)+` `+sweep+` `+endPt.join(',')+(sector ? ' Z' : '')+`" class="`+kind+`"/>`;
};
const axes = ([x,y]) => line([30,y],[450,y],'guide') + line([x,25],[x,216],'guide')
  + label([449,y-6],'x') + label([x+14,30],'y');
const point = ([x,y],name,dx=0,dy=-10,color='gold') => dot([x,y],color) + label([x+dx,y+dy],name);
const diagramArt = (shapes,title) => `<svg viewBox="0 0 `+W+` `+H+`" role="img" aria-label="`+title+`">
  <defs><marker id="arrowGold" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" class="gold solid"/></marker><marker id="arrowBlue" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" class="blue solid"/></marker></defs>`+shapes+`</svg>`;
const range = (label,min,max,value,step=1) => ({label,min,max,value,step});
const choice = (label,options) => ({label,options,value:options[0][0]});
const chart = (title,caption,draw,control) => ({title,caption,draw,control});

function unitCircle(degrees, variant) {
  const O = [240,119], r = 82;
  const P = pos(O,r,degrees);
  const X = [P[0],O[1]];
  const Y = [O[0],P[1]];
  const reference = variant === 'shift' ? 180-degrees : variant === 'twice' ? 2*degrees : variant === 'addition' ? degrees+30 : null;
  let shapes = axes(O) + circle(O,r,'outline') + label([326,139],'1') + label([158,139],'−1');
  if (variant === 'special-angles') {
    for (const a of [0,30,45,60,90,120,150,180,270]) {
      shapes += dot(pos(O,r,a),'blue',2.5);
      if (a !== 0 && a !== 180) shapes += label(pos(O,102,a),a+'°','blue');
    }
  }
  shapes += line(O,P,'gold') + line(X,P,'blue dashed') + line(Y,P,'blue dashed') + arc(O,24,0,degrees === 360 ? 359.99 : degrees);
  shapes += point(P,'P',P[0]>=O[0] ? 15 : -15,P[1]<O[1] ? -7 : 16) + dot(X,'gold',3) + dot(Y,'blue',3);
  if (reference !== null) {
    const Q=pos(O,r,reference);
    shapes+=line(O,Q,'blue')+point(Q,'Q',Q[0]>=O[0]?16:-16,Q[1]<O[1]?-7:16,'blue');
  }
  if(variant==='radians') return shapes+label([240,228],degrees+'° ≈ '+fmt(rad(degrees))+' рад','gold');
  shapes += label([15,217],'cos α = '+fmt(Math.cos(rad(degrees))),'gold','start');
  shapes += label([465,217],'sin α = '+fmt(Math.sin(rad(degrees))),'blue','end');
  return shapes;
}

function drawGraph(mode) {
  const O=[240,119], scale=31;
  let shapes=axes(O);
  for (let k=-2;k<=2;k++) {
    const x=O[0]+k*Math.PI*scale;
    shapes+=line([x,25],[x,209],'grid');
    if (k && x>35 && x<445) shapes+=label([x,138],({[-2]:'−2π',[-1]:'−π',1:'π',2:'2π'})[k]);
  }
  const functions={
    sin: Math.sin, cos:Math.cos, tg:Math.tan, ctg:x=>1/Math.tan(x),
    shift:x=>1 + 2*Math.sin(x-Math.PI/2),
    max:x=>Math.max(Math.sin(x),.5),min:x=>Math.min(Math.sin(x),.5),
    sum:x=>Math.sin(x)+Math.sin(x+Math.PI/3)
  };
  const fn=functions[mode];
  function curve(f,style) {
    let segments=[], points=[];
    for(let px=35;px<=445;px+=2) {
      const py=O[1]-f((px-O[0])/scale)*28;
      if(!Number.isFinite(py)||py<28||py>211) {
        if(points.length>1) segments.push(poly(points,style,false));
        points=[];
      } else points.push([px,py]);
    }
    if(points.length>1) segments.push(poly(points,style,false));
    return segments.join('');
  }
  if (mode==='tg' || mode==='ctg') {
    for (let k=-2;k<=2;k++) {
      const x=O[0]+(k+(mode==='tg'?.5:0))*Math.PI*scale;
      if(x>33 && x<447) shapes+=line([x,25],[x,211],'dashed blue');
    }
  }
  if (['shift','max','min','sum'].includes(mode)) shapes+=curve(Math.sin,'dashed blue');
  if (mode==='max'||mode==='min') shapes+=line([35,105],[445,105],'guide');
  if (mode==='sum') shapes+=curve(x=>Math.sin(x+Math.PI/3),'dashed');
  return shapes+curve(fn,'gold');
}

function triangles(variant, value) {
  if (variant==='similar') {
    const a=[[54,180],[192,180],[103,62]];
    const scale=value/10;
    const b=a.map(([x,y])=>[252+(x-54)*scale,180+(y-180)*scale]);
    return poly(a,'gold tint')+poly(b,'blue tint')
      + a.map((p,i)=>point(p,'ABC'[i],i===0?-13:i===1?14:0,i===2?-10:21)).join('')
      + b.map((p,i)=>point(p,['A₁','B₁','C₁'][i],i===0?-12:i===1?14:0,i===2?-10:21,'blue')).join('')
      + label([240,223],'Отношение соответствующих длин: '+fmt(scale));
  }
  if (variant==='right-triangle') {
    const A=[115,180], B=[355,180], C=[201.4,64.8], D=[201.4,180];
    return poly([A,B,C],'gold tint')+line(C,D,'blue dashed')+
      poly([[201.4,180],[212,180],[212,170],[201.4,170]],'blue',false)
      + point(A,'A',-12,16)+point(B,'B',12,16)+point(C,'C')+point(D,'D',0,19,'blue')
      + label([157,206],'q')+label([278,206],'p')+label([217,141],'h','blue')
      + label([145,111],'b')+label([295,109],'a')+label([240,229],'c = AB');
  }
  if (variant==='cosines') {
    const C=[144,171], B=[284,171], A=pos(C,105,value);
    const c=Math.sqrt(4**2+3**2-2*4*3*Math.cos(rad(value)));
    return poly([A,B,C],'gold tint')+arc(C,28,0,value,'blue')
      + point(C,'C',-10,20)+point(B,'B',15,17)+point(A,'A',0,-9)
      + label([221,197],'a = 4')+label([A[0]-18,(A[1]+C[1])/2],'b = 3')
      + label([333,97],'γ = '+value+'°','blue')+label([333,124],'c ≈ '+fmt(c),'gold');
  }
  if (variant==='sines') {
    const O=[240,123], r=82, [A,B,C]=[111,217,336].map(a=>pos(O,r,a));
    return circle(O,r,'blue')+poly([A,B,C],'gold tint')+line(O,A,'blue dashed')+
      point(O,'O',13,-8,'blue')+point(A,'A',-7,-9)+point(B,'B',-14,10)+point(C,'C',13,12)
      + label([224,89],'R','blue')+label([230,182],'a','gold');
  }
  const A=[194,48], B=[94,177], C=[367,177], M=[230.5,177], F=[194,177], G=[218.3,134];
  let shapes=poly([A,B,C],'gold tint')+point(A,'A')+point(B,'B',-15,17)+point(C,'C',15,17);
  if (variant==='area') return shapes+line(A,F,'blue dashed')+point(F,'H',0,17,'blue')+
    poly([F,[207,177],[207,164],[194,164]],'blue',false)+label([182,116],'hₐ','blue')+label([233,214],'a');
  if (value==='bisector') {
    const AB=Math.hypot(A[0]-B[0],A[1]-B[1]), AC=Math.hypot(A[0]-C[0],A[1]-C[1]);
    const D=[B[0]+(C[0]-B[0])*AB/(AB+AC),177];
    return shapes+line(A,D,'blue')+point(D,'D',0,18,'blue')+label([151,209],'BD')+label([295,209],'DC');
  }
  return shapes+line(A,M,'blue')+line(B,[(A[0]+C[0])/2,(A[1]+C[1])/2],'blue dashed')
    +line(C,[(A[0]+B[0])/2,(A[1]+B[1])/2],'blue dashed')+point(M,'M',0,19,'blue')+point(G,'G',12,-8,'blue');
}

function circleDiagram(id,value) {
  const O=[226,121], r=80;
  let shapes=circle(O,r,'outline');
  if(id==='arcs') {
    const P=pos(O,r,value), Q=pos(O,r,0);
    return shapes+arc(O,r,0,value,'gold tint',true)+arc(O,24,0,value,'blue')
      +point(O,'O',-12,16)+point(Q,'A',14,14)+point(P,'B',0,-10)+label([342,83],'α = '+value+'°','blue');
  }
  if(id==='polygon') {
    const pts=Array.from({length:value},(_,i)=>pos(O,r,90-i*360/value));
    const M=pts[0].map((x,i)=>(x+pts[1][i])/2);
    return shapes+poly(pts,'gold tint')+line(O,pts[0],'blue')+line(O,M,'blue dashed')
      +point(O,'O',-9,14,'blue')+label([O[0]-12,79],'R','blue')+label([M[0]+16,M[1]+20],'r','blue')
      +label([363,102],'Сторон: '+value,'gold');
  }
  if(id==='quadrilaterals') {
    const pts = value==='inscribed' ? [132,223,317,32].map(a=>pos(O,r,a)) :
      [[O[0]-r,O[1]-r],[O[0]-r,O[1]+r],[O[0]+r,O[1]+r],[O[0]+r,O[1]-r]];
    return shapes+poly(pts,'gold tint')+pts.map((p,i)=>point(p,'ABCD'[i],i<2?-15:15,i%3?16:-11)).join('')
      + (value==='inscribed' ? label([374,112],'∠A + ∠C = 180°','blue') : label([394,114],'AB + CD','blue')+label([394,138],'= BC + DA','blue'));
  }
  if(id==='angles') {
    if(value==='tangent') {
      const C=pos(O,r,0), B=pos(O,r,75);
      return shapes+line([306,31],[306,211],'blue')+line(C,B,'gold')+arc(O,r,0,75)
        +point(C,'C',-12,18)+point(B,'B')+point([306,39],'T',14,0,'blue');
    }
    if(value==='secants') {
      const P=[390,121];
      const intersection=(dy)=> {
        const k=dy/164, A=1+k*k, B=328, C=164*164-r*r;
        return [(-B-Math.sqrt(B*B-4*A*C))/(2*A),(-B+Math.sqrt(B*B-4*A*C))/(2*A)]
          .map(x=>[P[0]+x,P[1]+k*x]);
      };
      const [A,B]=intersection(.30*164),[C,D]=intersection(-.30*164);
      return shapes+line(A,P,'gold')+line(C,P,'blue')+point(A,'A',-10,-7)+point(B,'B',-2,-10)
        +point(C,'C',-11,15,'blue')+point(D,'D',0,18,'blue')+point(P,'P',12,13);
    }
    if(value==='chords') {
      const A=pos(O,r,148), B=pos(O,r,43), C=pos(O,r,328), D=pos(O,r,223);
      return shapes+line(A,C,'gold')+line(B,D,'blue')+point(O,'P',12,-7)
        +point(A,'A',-10,-6)+point(B,'B',10,-7,'blue')+point(C,'C',12,12)+point(D,'D',-11,12,'blue');
    }
    const A=pos(O,r,141), B=pos(O,r,40), C=pos(O,r,value);
    return shapes+arc(O,r,40,141)+poly([A,C,B],'gold',false)+poly([A,O,B],'blue dashed',false)
      +point(O,'O',0,16,'blue')+point(A,'A',-15,-3)+point(B,'B',14,-3)+point(C,'C',0,18);
  }
  if(value==='chords') {
    const A=pos(O,r,153), B=pos(O,r,333), C=pos(O,r,65), D=pos(O,r,245);
    return shapes+line(A,B,'gold')+line(C,D,'blue')+point(O,'P',15,-8)
      +point(A,'A',-12,-7)+point(B,'B',12,13)+point(C,'C',0,-11,'blue')+point(D,'D',-10,14,'blue');
  }
  const P=[400,121], A=pos(O,r,0), B=pos(O,r,180);
  const T=pos(O,r,Math.acos(r/(P[0]-O[0]))*180/Math.PI);
  return shapes+line(B,P,'gold')+line(P,T,'blue')+line(O,T,'blue dashed')
    +point(O,'O',0,18,'blue')+point(P,'P',13,4)+point(A,'A',0,20)+point(B,'B',0,20)+point(T,'T',0,-12,'blue');
}

function vectorDiagram(id,value) {
  const O=[124,175], A=[193,139], B=[345,64];
  let shapes=axes(O);
  if(id==='coords') {
    const P=[B[0],A[1]];
    return shapes+line(A,B,'gold arrow-gold')+line(A,P,'blue dashed')+line(P,B,'blue dashed')
      +point(A,'A',-12,-7)+point(B,'B',14,2)+label([270,156],'Δx','blue')+label([364,111],'Δy','blue');
  }
  if(id==='lines') {
    const slope=value;
    const y=x=>122-slope*(x-240);
    const paths=[];
    for(const offset of [-34,0]) {
      const points=[];
      for(let x=38;x<=443;x++) if(y(x)+offset>=23&&y(x)+offset<=211) points.push([x,y(x)+offset]);
      paths.push(poly(points,offset ? 'blue dashed' : 'gold',false));
    }
    return shapes+paths.join('')+point([240,122],'P',13,17)+label([400,217],'k = '+fmt(slope),'gold');
  }
  if(id==='midpoint') {
    const p=A.map((x,i)=>x+(B[i]-x)*value/100);
    return shapes+line(A,B,'blue')+point(A,'A',-12,-7)+point(B,'B',14,2)+point(p,'P',0,20)
      +label([354,186],'t = '+fmt(value/100),'gold');
  }
  if(id==='dot') {
    const Q=pos(O,92,value);
    return shapes+line(O,[324,175],'gold arrow-gold')+line(O,Q,'blue arrow-blue')
      +arc(O,26,0,value,'gold')+label([315,163],'u','gold')+label([Q[0]+14,Q[1]-8],'v','blue')
      +label([350,91],'α = '+value+'°','blue')+label([350,118],'cos α = '+fmt(Math.cos(rad(value))),'gold');
  }
  const U=[252,151], V=[218,90], UV=[346,66];
  return shapes+line(O,U,'gold arrow-gold')+line(O,V,'blue arrow-blue')
    +line(U,UV,'blue dashed')+line(V,UV,'guide dashed')+line(O,UV,'gold arrow-gold')
    +label([195,153],'u','gold')+label([163,130],'v','blue')+label([342,53],'u + v','gold');
}

function setDiagram(id, mode) {
  if(id==='numbers') {
    let shapes='';
    for (const [x,y,w,h,text,kind] of [[105,23,270,188,'ℝ','outline'],[130,54,220,148,'ℚ','blue'],[154,87,172,108,'ℤ','outline'],[179,120,122,68,'ℕ','gold tint']]) {
      shapes+=rect(x,y,w,h,kind)+label([x+16,y+22],text,kind.includes('gold')?'gold':'blue');
    }
    return shapes+label([240,159],'1, 2, 3, …')+label([258,110],'−2')+label([270,76],'½')+label([286,46],'√2');
  }
  const A=[194,119], B=[286,119], r=71;
  let shapes='<defs><clipPath id="vennA">'+circle(A,r)+'</clipPath><mask id="outsideB"><rect width="480" height="240" style="fill:white;stroke:none"/><circle cx="286" cy="119" r="71" style="fill:black;stroke:none"/></mask></defs>';
  if(mode==='union') shapes+=circle(A,r,'gold wash')+circle(B,r,'gold wash');
  if(mode==='intersection') shapes+='<g clip-path="url(#vennA)">'+circle(B,r,'gold wash')+'</g>';
  if(mode==='difference') shapes+='<g mask="url(#outsideB)">'+circle(A,r,'gold wash')+'</g>';
  if(mode==='outside') shapes+='<defs><mask id="outsideA"><rect width="480" height="240" style="fill:white;stroke:none"/><circle cx="194" cy="119" r="71" style="fill:black;stroke:none"/></mask></defs><g mask="url(#outsideA)">'+rect(90,24,300,192,'gold wash')+'</g>';
  return shapes+rect(90,24,300,192,'guide')+circle(A,r,'gold')+circle(B,r,'blue')
    +label([154,123],'A','gold')+label([325,123],'B','blue')+label([374,43],'U');
}

function sequenceDiagram(id, n) {
  if(id==='induction') {
    let shapes='';
    const step=26, start=240-n*step/2;
    for(let i=0;i<n;i++) for(let j=0;j<=i;j++)
      shapes+=rect(start+i*step,203-j*step,step-3,step-3,i===n-1?'gold tint':'blue tint');
    return shapes+label([240,230],'Клеток: '+n+' × '+(n+1)+' / 2 = '+(n*(n+1)/2),'gold');
  }
  const values = Array.from({length:n},(_,i)=>{
    if(id==='arithmetic') return 2+3*i;
    if(id==='geometric') return 2**i;
    if(id==='interest') return Math.round(1000*1.1**i);
    const f=[1,1,2,3,5,8,13,21,34];
    return f[i];
  });
  const max=values.at(-1), dx=365/values.length;
  let shapes=line([48,200],[443,200],'guide');
  values.forEach((v,i)=>{
    const height=134*(v/max), x=55+i*dx;
    shapes+=rect(x,200-height,dx-15,height,i===n-1?'gold tint':'blue tint')
      +label([x+(dx-15)/2,190-height],String(v),i===n-1?'gold':'blue')
      +label([x+(dx-15)/2,220],String(i+(id==='interest'?0:1)));
  });
  return shapes;
}

function probabilityDiagram(id,mode) {
  if(id==='union') return setDiagram(id,mode);
  if(id==='outcomes') {
    const marks=[[0,0],[[-12,-12],[12,12]],[[-12,-12],[0,0],[12,12]],[[-12,-12],[12,-12],[-12,12],[12,12]],[[-12,-12],[12,-12],[0,0],[-12,12],[12,12]],[[-12,-13],[12,-13],[-12,0],[12,0],[-12,13],[12,13]]];
    return marks.map((coords,i)=>{
      const x=38+i*72;
      const hit=i+1>mode;
      const points=i===0?[coords]:coords;
      return rect(x,82,55,55,hit?'gold tint':'outline')+
        points.map(([dx,dy])=>dot([x+27.5+dx,109.5+dy],hit?'gold':'blue',3)).join('');
    }).join('')+label([240,184],'Благоприятных исходов: '+(6-mode)+' из 6','gold');
  }
  if(id==='binomial') {
    let row=[1], shapes='';
    for(let i=0;i<=mode;i++) {
      const y=36+i*28;
      row.forEach((n,j)=>{const x=240+(j-i/2)*51;shapes+=rect(x-19,y-17,38,24,i===mode?'gold tint':'blue tint')+label([x,y],String(n));});
      row=[1,...row.slice(1).map((n,j)=>n+row[j]),1];
    }
    return shapes;
  }
  if(id==='conditional') {
    const first=mode==='red'?'К':'С', other=mode==='red'?'С':'К';
    const active=mode==='red'? 'Красный первым' : 'Синий первым';
    return label([103,42],active,'gold')+line([109,123],[240,68],'gold')+line([109,123],[240,172],'blue')
      +point([109,123],first,0,-12)+point([240,68],first,0,-12)+point([240,172],other,0,-12,'blue')
      +label([321,74],mode==='red'?'2/4 — красный':'1/4 — синий','gold','start')
      +label([321,179],mode==='red'?'2/4 — синий':'3/4 — красный','blue','start');
  }
  if(id==='combinatorics') {
    const pairs=mode==='ordered'?['АБ','БА','АВ','ВА','БВ','ВБ']:['АБ','АВ','БВ'];
    return pairs.map((pair,i)=>{
      const x=240+(i-(pairs.length-1)/2)*62;
      return rect(x-25,92,50,45,'gold tint')+label([x,121],pair);
    }).join('')+label([240,185],'Исходов: '+pairs.length,'gold');
  }
  let shapes='';
  for(let i=0;i<3;i++) {
    for(let j=0;j<2;j++) {
      const x=135+i*105,y=100+j*57;
      shapes+=rect(x-35,y-23,70,41,'blue tint')+label([x,y+3],(i+1)+' + '+['А','Б'][j]);
    }
  }
  return shapes+label([240,46],'3 футболки × 2 пары брюк','gold')+label([240,214],'6 комплектов','gold');
}

const visuals = {
  radians: chart('Угол на единичной окружности','Поверните радиус и сравните градусы с радианами.', v=>unitCircle(v,'radians'),range('Угол, °',0,359,60)),
  unit: chart('Проекции радиуса','Пунктир показывает, как получить координаты точки на осях.', v=>unitCircle(v,'unit'),range('Угол, °',0,359,45)),
  'special-angles': chart('Табличные углы на окружности','Выберите угол. Координаты точки дают косинус и синус.',v=>unitCircle(v,'special-angles'),choice('Угол',[['30','30°'],['45','45°'],['60','60°'],['90','90°'],['120','120°'],['150','150°']])),
  identity: chart('Катеты единичного треугольника','Квадраты горизонтальной и вертикальной проекций в сумме дают квадрат радиуса, то есть 1.',v=>unitCircle(v,'identity'),range('Угол, °',0,359,53)),
  shift: chart('Отражение относительно вертикальной оси','У точек P и Q одинаковая высота и противоположные горизонтальные координаты.',v=>unitCircle(v,'shift'),range('Острый угол, °',5,85,30)),
  addition: chart('Поворот на сумму углов','От P с углом α поверните радиус ещё на 30°, чтобы получить Q.',v=>unitCircle(v,'addition'),range('Первый угол, °',0,300,45)),
  twice: chart('Угол и его удвоение','Жёлтый радиус задаёт α, синий — 2α.',v=>unitCircle(v,'twice'),range('Угол, °',5,175,35)),
  'tangent-products': chart('Наклоны двух радиусов','Углы радиусов равны α и α + 30°. Тангенс каждого угла — отношение высоты к горизонтальному смещению.',v=>unitCircle(v,'addition'),range('Первый угол, °',5,55,30)),
  graphs: chart('Графики тригонометрических функций','У тангенса и котангенса синий пунктир отмечает вертикальные асимптоты.',drawGraph,choice('Функция',[['sin','sin x'],['cos','cos x'],['tg','tg x'],['ctg','ctg x']])),
  transforms: chart('Преобразования синусоиды','Пунктиром показан sin x, золотым — результат преобразования.',drawGraph,choice('Преобразование',[['shift','Сдвиг и растяжение'],['max','Максимум с ½'],['min','Минимум с ½']])),
  products: chart('Сложение двух синусоид','Два пунктирных графика — слагаемые. Золотой график показывает их сумму.',()=>drawGraph('sum')),
  similar: chart('Подобные треугольники','Изменяйте размер правого треугольника. Углы и отношение соответствующих сторон сохраняют подобие.',v=>triangles('similar',v),range('Масштаб правой фигуры, %',40,125,75,5)),
  'right-triangle': chart('Высота и проекции катетов','Высота CD делит гипотенузу AB на проекции AD и DB.',()=>triangles('right-triangle')),
  cosines: chart('Сторона напротив угла γ','Стороны a и b фиксированы. Меняйте угол γ и следите, как изменяется сторона c.',v=>triangles('cosines',v),range('Угол γ, °',20,150,60)),
  sines: chart('Треугольник и описанная окружность','Сторона a лежит напротив угла A. Радиус окружности определяет общее отношение в теореме синусов.',()=>triangles('sines')),
  area: chart('Основание и высота','Высота AH перпендикулярна основанию BC. Произведение основания на высоту равно удвоенной площади.',()=>triangles('area')),
  segments: chart('Медиана и биссектриса','Медиана идёт в середину BC, а биссектриса делит BC пропорционально AB и AC.',v=>triangles('segments',v),choice('Линия',[['median','Медианы'],['bisector','Биссектриса A']])),
  arcs: chart('Дуга и сектор','Поворот радиуса изменяет и длину дуги AB, и площадь выделенного сектора.',v=>circleDiagram('arcs',v),range('Центральный угол, °',5,350,70)),
  angles: chart('Углы, образованные хордами и касательными','На вписанном угле сравните дугу AB с ∠ACB. Переключите схему для касательной, хорд и секущих.',v=>circleDiagram('angles',v),choice('Схема',[['251','Вписанный угол'],['tangent','Касательная и хорда'],['chords','Пересечение хорд'],['secants','Две секущие']])),
  power: chart('Степень точки относительно окружности','Из внешней точки все касательные и секущие дают одну степень точки. Для двух пересекающихся хорд сравните произведения частей.',v=>circleDiagram('power',v),choice('Схема',[['tangent','Касательная и секущая'],['chords','Две хорды']])),
  polygon: chart('Вписанный правильный многоугольник','Синий пунктир показывает апофему r — расстояние от центра до середины стороны.',v=>circleDiagram('polygon',v),range('Количество сторон',3,12,6)),
  quadrilaterals: chart('Четырёхугольники и окружности','Переключитесь между вершинами на окружности и сторонами, касающимися окружности.',v=>circleDiagram('quadrilaterals',v),choice('Схема',[['inscribed','Вписанный'],['circumscribed','Описанный']])),
  coords: chart('Координаты вектора','Перемещение от A до B разбивается на горизонтальную и вертикальную составляющие.',()=>vectorDiagram('coords')),
  operations: chart('Сложение по правилу параллелограмма','Диагональ из общего начала равна сумме двух векторов.',()=>vectorDiagram('operations')),
  lines: chart('Наклон прямой','Меняйте k. У двух прямых одинаковый наклон и разные точки пересечения с вертикальной осью.',v=>vectorDiagram('lines',v),range('Наклон k',-1.4,1.4,.5,.1)),
  midpoint: chart('Деление отрезка','Передвиньте P по AB. При 50 % точка совпадает с серединой отрезка.',v=>vectorDiagram('midpoint',v),range('Положение P, %',0,100,50)),
  dot: chart('Угол между векторами','Косинус положителен при остром угле, равен нулю при 90° и отрицателен при тупом.',v=>vectorDiagram('dot',v),range('Угол между векторами, °',0,180,60)),
  arithmetic: chart('Постоянная разность','Каждый следующий столбец выше предыдущего на одну и ту же величину, здесь на 3.',v=>sequenceDiagram('arithmetic',v),range('Число членов',2,8,6)),
  geometric: chart('Постоянный множитель','Высота каждого следующего столбца в два раза больше предыдущей.',v=>sequenceDiagram('geometric',v),range('Число членов',2,8,6)),
  recursion: chart('Числа Фибоначчи','Начиная с третьего столбца, его число равно сумме чисел двух предыдущих.',v=>sequenceDiagram('recursion',v),range('Число членов',2,8,7)),
  interest: chart('Рост с капитализацией','Начальное значение — 1000. На каждом шаге к текущей сумме прибавляется 10 %.',v=>sequenceDiagram('interest',v),range('Число значений, включая начальное',2,8,6)),
  induction: chart('Лестница суммы','При переходе к следующему n дорисовывается новый столбец. Он содержит ровно n клеток.',v=>sequenceDiagram('induction',v),range('Число столбцов',1,6,4)),
  numbers: chart('Вложенные числовые множества','Число внутри меньшей области входит и во все области, которые её содержат.',()=>setDiagram('numbers')),
  venn: chart('Диаграмма Венна','Золотым выделяется результат выбранной операции.',v=>setDiagram('venn',v),choice('Операция',[['union','Объединение A ∪ B'],['intersection','Пересечение A ∩ B']])),
  complement: chart('Разность и дополнение','Разность исключает общую часть с B. Дополнение включает всё, что лежит в U вне A.',v=>setDiagram('complement',v),choice('Операция',[['difference','Разность A ∖ B'],['outside','Дополнение Aᶜ']])),
  count: chart('Таблица всех комплектов','Каждый из трёх столбцов сочетается с каждым из двух рядов.',()=>probabilityDiagram('count')),
  combinatorics: chart('Упорядоченные и неупорядоченные пары','Сравните выбор двух разных букв с учётом порядка и без него.',v=>probabilityDiagram('combinatorics',v),choice('Как считать',[['ordered','Порядок важен'],['unordered','Порядок не важен']])),
  binomial: chart('Треугольник Паскаля','Каждое внутреннее число равно сумме двух чисел над ним. Выделенная строка даёт коэффициенты степени n.',v=>probabilityDiagram('binomial',v),range('Степень n',0,6,4)),
  outcomes: chart('Исходы броска кубика','Золотым выделены грани, на которых выпало число больше порога.',v=>probabilityDiagram('outcomes',v),range('Порог',0,6,4)),
  conditional: chart('Второй шар после известного первого','Меняйте цвет первого шара. Он уже убран из мешка, поэтому для второго остаются четыре варианта.',v=>probabilityDiagram('conditional',v),choice('Первый шар',[['red','Красный'],['blue','Синий']])),
  union: chart('Вероятность объединения','Пересечение уже вошло и в A, и в B. При сложении вероятностей его нужно вычесть один раз.',v=>probabilityDiagram('union',v),choice('Область',[['union','Хотя бы одно событие'],['intersection','Оба события']])),
};

function createDiagram(id) {
  const visual=visuals[id];
  if(!visual) return null;
  const figure=document.createElement('figure');
  figure.className='lesson-visual';
  const title=document.createElement('h3');
  title.textContent=visual.title;
  const art=document.createElement('div');
  art.className='diagram-art';
  const caption=document.createElement('figcaption');
  caption.textContent=visual.caption;
  figure.append(title,art,caption);
  const render=value=>{art.innerHTML=diagramArt(visual.draw(value),visual.title);};
  render(visual.control?.value);
  if(visual.control) {
    const config=visual.control;
    const label=document.createElement('label');
    label.className='diagram-control';
    const text=document.createElement('span');
    text.textContent=config.label;
    label.append(text);
    if(config.options) {
      const select=document.createElement('select');
      for(const [value,name] of config.options) select.add(new Option(name,value));
      select.addEventListener('change',()=>render(select.value));
      label.append(select);
    } else {
      const input=document.createElement('input');
      input.type='range';
      input.min=config.min;
      input.max=config.max;
      input.step=config.step;
      input.value=config.value;
      const output=document.createElement('output');
      output.value=config.value;
      input.addEventListener('input',()=>{
        output.value=input.value;
        render(Number(input.value));
      });
      label.append(input,output);
    }
    figure.insertBefore(label,caption);
  }
  return figure;
}
