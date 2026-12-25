// ChewMod's portrait mesh. +Y is up, +Z faces the camera.
// Every vertex goes through the same z-buffer and wireframe path as the wardrobe.
function sculptGiraffe(traits, {form, add, face, coat, ink, vertices}) {
  const [ , , hat, glasses] = traits;
  const spot = [147, 71, 22], mane = [88, 45, 24], cream = [255, 219, 161];
  const sand = [244, 189, 135], lip = [176, 103, 67], nose = [88, 51, 33];
  const tau = Math.PI * 2;
  function ball(color, x, y, z, rx, ry, rz, tag="", sides=10, roll=0, tilt=0) {
    const first = vertices.length;
    form(color,sides,[-.999,-.79,-.44,0,.44,.79,.999].map(h=>{
      const r=Math.sqrt(1-h*h);
      return [y+ry*h,rx*r,rz*r,x,z];
    }),.56,tag);
    for(let i=first;i<vertices.length;i++){
      const p=vertices[i].p, dx=p[0]-x, dy=p[1]-y;
      p[0]=x+dx*Math.cos(roll)-dy*Math.sin(roll);
      p[1]=y+dx*Math.sin(roll)+dy*Math.cos(roll);
      p[2]+=dx*tilt;
    }
  }
  function double(a,b,c,color){
    face(a,b,c,color,.92);face(c,b,a,color,.92);
  }
  // Model the coat as rings, so each patch follows the curved surface exactly.
  function skin(rows, spots, sides) {
    const rings=rows.map(([y,w,d,x,z])=>Array.from({length:sides},(_,i)=>{
      const angle=tau*i/sides;
      return add([x+w*Math.sin(angle),y,z+d*Math.cos(angle)]);
    }));
    for(let j=1;j<rows.length;j++)for(let i=0;i<sides;i++){
      const n=(i+1)%sides;
      const a=rings[j-1][i],b=rings[j-1][n],c=rings[j][i],d=rings[j][n];
      const color=(u,v)=>{
        const theta=(i+u)*tau/sides, y=rows[j-1][0]*(1-v)+rows[j][0]*v;
        for(const [cx,cy,rx,ry,slant] of spots){
          const dy=(y-cy)/ry;
          const dx=(Math.atan2(Math.sin(theta-cx),Math.cos(theta-cx))+dy*slant)/rx;
          if(Math.abs(dx)**2.6+Math.abs(dy)**2.6<1)return spot;
        }
        return coat;
      };
      face(a,b,c,color(.33,.33),.44);face(b,d,c,color(.67,.67),.44);
    }
  }
  
  const neckStart=vertices.length;
  const neck=Array.from({length:23},(_,i)=>{
    const t=i/22;
    return [-2.04+t*2.01,.53-.135*t,.5-.10*t,.47*(1-t),-.54+.48*t];
  });
  skin(neck,[[.12,-1.53,.38,.22,-.13],[-.9,-1.08,.43,.26,.14],[.74,-.9,.53,.22,-.07],
    [.02,-.53,.37,.18,.07],[1.54,-1.45,.48,.29,-.2],[2.3,-.7,.48,.27,.05],
    [3,-1.3,.5,.23,.1],[4.2,-1.62,.47,.32,-.1],[-1.9,-.59,.42,.25,.13]],28);
  for(let i=0;i<9;i++){
    const t=i/8;
    ball(mane,.48-.5*t,-1.82+t*2.66,-1.03+.52*t,.127,.245,.15,"",6);
  }
  for(let j=neckStart;j<vertices.length;j++) vertices[j].neck=true;
  skin([[-.55,.16,.18,0,.18],[-.49,.52,.48,0,.15],[-.36,.7,.66,0,.12],
    [-.22,.78,.76,0,.09],[-.08,.84,.804,0,.06],[.05,.865,.835,0,.04],
    [.16,.87,.831,0,.024],[.25,.865,.815,0,.022],[.33,.85,.793,0,.015],
    [.42,.83,.773,0,.01],[.51,.795,.73,0,.01],[.59,.766,.695,0,0],
    [.66,.72,.642,0,0],[.73,.68,.603,0,0],[.80,.61,.55,0,0],
    [.855,.535,.49,0,0],[.90,.45,.41,0,0],[.94,.335,.32,0,0],
    [.976,.21,.218,0,0],[.996,.01,.01,0,0]],
    [[.43,.813,.295,.165,.04],[-.4,.867,.288,.12,-.08],[-1.16,.596,.31,.158,.1],
    [1.35,.21,.33,.185,.05],[1.1,-.17,.31,.16,-.12],[-1.32,-.055,.27,.23,-.14],
    [2.12,.57,.47,.22,.14],[2.5,-.09,.39,.19,.07],[-2.32,.24,.4,.28,.13],
    [-2.44,.76,.3,.16,-.04],[3,.43,.25,.14,-.03],[.05,.135,.15,.087,.01]],36);
  for (const side of [-1,1]) {
    // Folded ears with a raised golden rim and recessed inner facets.
    const contour=[[.57,.58,.02],[.76,.84,.04],[1.09,.961,.035],[1.44,1.016,-.056],
       [1.36,.684,.06],[1.18,.476,.114],[.91,.408,.123],[.71,.414,.097]];
    const center=[1.01,.658,.025];
    const ring=contour.map(([x,y,z])=>add([side*x,y,z]));
    const inner=contour.map(([x,y,z])=>add([side*(.75*x+.25*center[0]),.75*y+.25*center[1],z+.034]));
    const concha=add([side*center[0],center[1],.014]);
    const back=add([side*1.03,.694,-.165]);
    for(let i=0;i<ring.length;i++){
      const n=(i+1)%ring.length;
      double(ring[i],ring[n],inner[i],coat);double(inner[n],inner[i],ring[n],coat);
      double(inner[i],inner[n],concha,i<3?[190,114,72]:[235,163,123]);
      double(ring[n],ring[i],back,coat);
    }
    const root=hat && ![7,10].includes(hat) ? .56 : .40;
    form(coat,9,[[.676,.138,.12,side*root,-.044],[.95,.127,.11,side*(root+.036),-.08],
      [1.264,.094,.102,side*(root+.1),-.086],[1.333,.102,.11,side*(root+.11),-.09]],.58);
    ball(mane,side*(root+.115),1.344,-.095,.169,.143,.16,"",8);
    // Flat, sleepy black eyes with small butter-coloured catchlights.
    const x=side*.425;
    form(ink,12,[[.253,.155,.042,x,.724],[.275,.219,.065,x,.727],
      [.393,.22,.062,x,.728],[.422,.16,.035,x,.719]],.84,'eye');
    if(!glasses||[2,5,8,10].includes(glasses)){
      const lightStart=vertices.length;
      form(cream,8,[[.301,.063,.019,x-.026,.81+.012*side],[.382,.067,.019,x-.026,.81+.012*side]],.7,'eye');
      for(let j=lightStart;j<vertices.length;j++) vertices[j].glint=side;
    }
  }
  // A wide upper muzzle, separate chewing jaw and a stem anchored in the mouth.
  form(sand,16,[[-.54,.272,.25,0,.89],[-.481,.54,.432,0,.866],[-.404,.696,.53,0,.852],
    [-.277,.76,.565,0,.833],[-.069,.719,.533,0,.807],[.064,.631,.476,0,.795],
    [.143,.456,.376,0,.809],[.158,.18,.2,0,.82]],.57);
  for(const s of [-1,1])ball(nose,s*.23,-.058,1.326,.044,.089,.045,"",8,-s*.51,-s*.24);
  form(lip,16,[[-.518,.347,.277,0,.96],[-.466,.531,.426,0,.878],[-.438,.537,.436,0,.868]],.55,'jaw');
  form([237,176,125],16,[[-.65,.157,.14,0,.843],[-.608,.407,.341,0,.878],
    [-.531,.549,.423,0,.875],[-.465,.583,.446,0,.867],[-.426,.55,.408,0,.828]],.54,'jaw');
  ball(nose,-.25,-.438,1.299,.221,.024,.025,'jaw',10,-.07,.24);
  function stem(a,b,w,col){
    const dx=b[0]-a[0],dy=b[1]-a[1],r=Math.hypot(dx,dy);
    const ids=[a,b].map(([x,y,z])=>[-1,1].map(s=>add([x+s*w*dy/r,y-s*w*dx/r,z],'jaw')));
    double(ids[0][0],ids[0][1],ids[1][1],col);
    double(ids[0][0],ids[1][1],ids[1][0],col);
  }
  const brass=[275,185,40], silver=[201,208,224], jade=[43,170,123], ivory=[258,241,219];
  const mouth=traits[6]||0, ears=traits[7]||0;
  const gum=[259,116,168], leaf=[93,137,49];
  const jaw=(c,x,y,z,w,h=w,d=w,roll=0)=>ball(c,x,y,z,w,h,d,'jaw',8,roll);
  if(mouth===0){
    stem([-.30,-.437,1.335],[-.86,-.45,1.316],.015,[102,113,24]);
    stem([-.85,-.45,1.316],[-1.177,-.53,1.25],.012,[119,121,36]);
    for(let i=0;i<5;i++)jaw([209,166,70],-.96-i*.048,-.475-.012*i+(i%2?-.027:.014),1.32,.047,.024,.025,i%2?.57:-.27);
  }else if(mouth===3){
    jaw(gum,-.51,-.51,1.55,.302);jaw([255,225,222],-.44,-.365,1.8,.064,.038,.025,-.45);
  }else if(mouth===5){
    stem([-.32,-.42,1.316],[-.921,-.705,1.46],.025,ivory);
    jaw([238,57,37],-.96,-.72,1.49,.164);jaw([275,168,125],-.91,-.66,1.625,.039);
  }else if(mouth===7){
    stem([-.28,-.438,1.36],[-.81,-.584,1.405],.033,[42,154,194]);
    stem([-.807,-.584,1.405],[-.918,-.85,1.423],.031,[42,154,194]);
    for(let i=0;i<3;i++)jaw(ivory,-.80-i*.023,-.58-.045*i,1.418,.04,.013,.035,-.42);
  }else if(mouth!==1){
    stem([-.31,-.44,1.344],[-1.035,-.543,1.351],.019,mouth===6?mane:leaf);
    if(mouth===4){
      for(let i=0;i<7;i++)jaw(ivory,-1.04+Math.cos(i*tau/7)*.108,-.533+Math.sin(i*tau/7)*.108,1.37,.098,.055,.04,i*tau/7);
      jaw(brass,-1.04,-.533,1.436,.078);
    }else if(mouth===2){
      for(let i=0;i<3;i++)jaw(jade,-1.02+Math.cos(i*tau/3)*.09,-.54+Math.sin(i*tau/3)*.09,1.388,.115,.101,.045,i*tau/3);
    }else{
      jaw(leaf,-.946,-.46,1.36,.16,.054,.043,-.53);
      jaw([133,166,67],-.776,-.58,1.36,.131,.046,.04,.67);
    }
  }
  // Closed polygonal tubes have thickness in all views, including side-on exports.
  function hoop(cx,cy,cz,r,w,color,lean=0){
    const bands=Array.from({length:14},(_,i)=>{
      const a=i*tau/14;
      return Array.from({length:6},(_,j)=>{
        const b=j*tau/6,t=r+w*Math.cos(b);
        return add([cx+Math.cos(a)*t,cy+Math.sin(a)*t,cz+w*Math.sin(b)+lean*t*Math.cos(a)]);
      });
    });
    bands.forEach((row,i)=>row.forEach((v,j)=>{
      const next=bands[(i+1)%bands.length],k=(j+1)%6;
      face(v,next[j],next[k],color,.7);
      face(v,next[k],row[k],color,.7);
    }));
  }
  for(const side of [-1,1]){
    const x=side*1.133;
    const stud=(color,y=.525,w=.063)=>ball(color,x,y,.166,w,w,.055,"",8);
    switch(ears){
      case 1:hoop(x,.398,.144,.126,.029,brass,side*.43);break;
      case 2:stud(ivory,.532,.082);break;
      case 3:stud(brass);hoop(x,.402,.17,.057,.014,brass);ball(jade,x,.256,.161,.078,.129,.074,"",6);break;
      case 4:
        if(side<0){stud(brass);break;}
        hoop(x,.457,.137,.072,.017,brass);
        for(let j=0;j<5;j++)ball(brass,x+.056*Math.cos(j*tau/5),.292+.056*Math.sin(j*tau/5),.174,.114,.05,.04,"",5,j*tau/5);
        break;
      case 5:for(const q of [0,.09])hoop(side*(1.254+q*.57),.59+q,.053,.081,.024,silver,side*1.1);break;
      case 6:hoop(x,.431,.143,.094,.023,brass);hoop(x+side*.115,.484,.13,.07,.021,brass);break;
      case 7:stud(mane,.543,.093);ball(brass,x,.543,.219,.068,.068,.048,"",6);break;
    }
  }
}
