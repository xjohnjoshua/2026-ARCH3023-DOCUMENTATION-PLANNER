function drawSnapshot(canvas, sheet, stage, focus) {
  const ctx = canvas.getContext("2d");
  const ink = "#203a36", faint = "#7c9188", pale = "#dfebe0", orange = "#ad4728";
  const image = families[sheet.family].image;
  const active = new Set(weeklyFeatures(sheet,stage).map(([area])=>area));
  const colors = (area) => (focus ? focus === area : active.has(area)) ? orange : ink;
  function layer(area, callback) {
    ctx.save();
    ctx.strokeStyle = ctx.fillStyle = colors(area);
    if (focus && focus !== area) ctx.globalAlpha = .38;
    callback();
    ctx.restore();
  }
  function line(points, width=1.3, dash=[]) {
    ctx.beginPath();ctx.lineWidth=width;ctx.setLineDash(dash);
    points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    ctx.stroke();ctx.setLineDash([]);
  }
  function box(x,y,w,h,fill,width=1.3) {
    if(fill){const color=ctx.fillStyle;ctx.fillStyle=fill;ctx.fillRect(x,y,w,h);ctx.fillStyle=color;}
    ctx.lineWidth=width;ctx.strokeRect(x,y,w,h);
  }
  function label(str,x,y,size=14,bold=false) {
    ctx.font=(bold?"700 ":"400 ")+size+"px Consolas, monospace";
    ctx.fillText(str,x,y);
  }
  function dot(x,y,r=8) {
    ctx.beginPath();ctx.lineWidth=1.4;ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke();
  }
  function dims(x,y,x2,y2,text) {
    line([[x,y],[x2,y2]]);
    for (const [a,b] of [[x,y],[x2,y2]]) line([[a-4,b+5],[a+4,b-5]]);
    label(text,x===x2?x+8:(x+x2)/2-16,(y+y2)/2-5,12);
  }
  function hatch(x,y,w,h) {
    box(x,y,w,h,pale);
    ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
    for(let i=x-h;i<x+w;i+=9)line([[i,y+h],[i+h,y]],.75);
    ctx.restore();
  }
  function iso(x,y,wide=95,high=58) {
    const shape=[[x,y],[x+wide,y],[x+wide+28,y-23],[x+28,y-23],[x,y]];
    line(shape);line([[x,y],[x,y+high],[x+wide,y+high],[x+wide+28,y+high-23],[x+wide+28,y-23]]);
    line([[x+wide,y],[x+wide,y+high]]);
    line([[x,y+high/2],[x+wide,y+high/2],[x+wide+28,y+high/2-23]]);
  }
  function table(x,y,w,head,rows) {
    box(x,y,w,27,pale);label(head,x+9,y+19,13,true);
    rows.forEach((str,i)=>{box(x,y+27*(i+1),w,27);label(str,x+9,y+27*(i+1)+18,13);});
  }
  function elevation() {
    layer("base",()=>{
      line([[58,355],[582,355]],2.1);
      line([[92,354],[92,136],[387,136],[387,108],[482,108],[482,136],[542,136],[542,354]],2.6);
      if(stage===0){box(612,125,160,122);label("MASSING VIEW",625,219,12);iso(634,157,78,41);}
    });
    if(stage>0){
      layer("left",()=>{
        for(const y of [169,227,286]){
          line([[92,y+42],[542,y+42]],.9);
          for (const x of [115,184,252,320,388,456]){
            box(x,y,41,34,pale);line([[x+20,y],[x+20,y+34]],.8);
          }
        }
        box(122,307,94,48,pale);box(255,306,72,49);box(390,304,99,51,pale);
        line([[167,307],[167,355]]);line([[291,306],[291,355]]);
        line([[92,354],[158,354],[213,363],[542,363]],2.2);
      });
      layer("marks",()=>{
        [101,242,380,529].forEach((x,i)=>{dot(x,92,12);label(String(i+1),x-4,97,13);line([[x,105],[x,363]],.75,[8,5]);});
        [136,211,269,355].forEach((y,i)=>{
          line([[490,y],[603,y]],.8,[5,4]);label(["ROOF","L03","L02","GROUND"][i],548,y-4,11);
        });
      });
    }
    if(stage>1){
      layer("notes",()=>{
        dims(72,211,72,269,"∆");dims(72,269,72,355,"∆");
        line([[329,238],[346,252],[396,252]]);
        box(397,240,52,24,"#f9f9f0");label("EW-01",403,256,12,true);
        line([[470,109],[491,88],[543,88]]);label("ROOF → A003",550,93,12);
      });
      layer("extra",()=>{box(612,124,160,127);iso(634,157,92,62);label("MATCHING MASSING",622,240,12);});
    }
    if(stage>2)layer("proof",()=>{
      box(611,278,162,79,"#eef3e9");label("CROSS-CHECK",622,299,13,true);
      label("OPENINGS ↔ A201",622,321,12);label("LEVELS ↔ A401",622,342,12);
    });
  }
  function plan(kind) {
    const site=["site","demo"].includes(kind);
    const outer=site?[168,153,386,193]:[109,139,453,221];
    const [x,y,w,h]=outer;
    layer("base",()=>{
      if(site){
        box(92,100,530,280);label("SURVEY BOUNDARY",101,93,12);
        line([[72,398],[645,398]],1.4);label("STREET",101,420,13);
        line([[703,139],[703,101],[695,113],[703,101],[711,113]],1.6);label("N",698,90);
      }
      box(x,y,w,h,null,2.6);
      if(!site){
        box(x+12,y+91,w-24,37,null,2);
        line([[x+142,y],[x+142,y+91],[x+142,y+128],[x+142,y+h]],1.6);
        line([[x+304,y],[x+304,y+91],[x+304,y+128],[x+304,y+h]],1.6);
      }
      if(kind==="enlarged" && stage<2){
        box(597,148,175,79);label("INTERIOR ELEVATION",602,166,12);
        iso(621,279,96,57);label("ROOM ISOMETRIC",610,358,12);
      }
      if(kind==="life" && stage===0){box(599,151,188,107);label("LIFE SAFETY LEGEND",611,172,12);}
    });
    if(stage>0)layer("left",()=>{
      if(site){
        dims(92,118,168,118,"SETBACK");dims(92,367,622,367,"LOT");
        line([[105,309],[165,309],[165,370]],1,[5,5]);
        label("+ GRADE",502,385,13);label(kind==="demo"?"EXISTING":"FOOTPRINT",224,205,17,true);
      }else if(kind==="rcp"){
        box(124,154,410,65,pale);label("CL-01  /  HEIGHT AFF",137,185,15);box(124,279,410,64,pale);label("CL-02  /  SEE A003",137,316,15);
      }else if(kind==="life"){
        line([[465,174],[465,245],[223,245],[223,332],[107,332]],3,[10,5]);
        line([[107,332],[121,326],[121,338],[107,332]],2);
        label("TRAVEL DISTANCE",260,239,13,true);label("EXIT WIDTH",112,323,12);
      }else if(kind==="ffe" || kind==="enlarged"){
        for (const a of [138,313,454]) {box(a,165,53,46,pale);box(a+4,169,45,13);box(a,302,62,34,pale);}
        if(kind==="enlarged"){dot(455,304,24);label("CLEARANCE",479,309,12);}
      }else{
        dims(x,111,x+w,111,"OVERALL");dims(x,124,x+142,124,"GRID");
        for(const a of [142,275,429]){box(a,136,46,7,pale);box(a,231,30,7);line([[a,231],[a,209],[a+16,214],[a+24,225]],1);}
      }
    });
    if(stage>0 && !["ffe","enlarged","rcp"].includes(kind))layer("marks",()=>{
      if(kind==="demo"){
        line([[201,176],[477,176],[477,289],[201,289],[201,176]],2,[8,4]);
        line([[201,176],[477,289]]);line([[477,176],[201,289]]);label("REMOVE · KEY NOTE",238,250,15);
      }else if(site){
        line([[624,318],[471,318],[471,280],[588,280],[588,207],[644,207]],2.5,[8,4]);label("TRUCK PATH",492,307,12,true);
      }else if(kind==="life"){
        line([[125,229],[539,229]],3,[9,4]);label("RATED SEPARATION",325,217,13);
        table(599,151,188,"LIFE SAFETY LEGEND",["EXIT / DISCHARGE","FRR → A003","OCCUPANT LOAD"]);
      }else{
        [109,251,413,562].forEach((a,i)=>{dot(a,82,10);label(String(i+1),a-3,86,11);line([[a,93],[a,363]],.75,[6,5]);});
        label("ROOM 201",145,194,13);label("ROOM 202",279,194,13);label("EW-01",460,159,12);
      }
    });
    if(stage>1){
      if(kind==="ffe"||kind==="enlarged"||kind==="rcp")layer("marks",()=>{
        if(kind==="rcp"){
          [153,236,319,402,485].forEach((a)=>{box(a,175,24,11);dot(a+12,307,7);});
          table(596,149,190,"CEILING LEGEND",["L-01 LIGHT FIXTURE","SPRINKLER / DIFFUSER","ACCESS PANEL"]);
        }else{
          label(kind==="ffe"?"EQ-01":"FIXTURE / EQ-01",139,290,13,true);
          dims(109,120,562,120,kind==="ffe"?"CLEAR PATH":"ROOM / CLEARANCE");
          if(kind==="enlarged"){box(597,148,175,79);label("INTERIOR ELEVATION",602,166,12);box(611,176,138,39,pale);}
        }
      });
      if(!["enlarged","ffe"].includes(kind))layer("notes",()=>{
        if(site) table(642,183,143,kind==="demo"?"SITE LEGEND":"SITE STATS",kind==="demo"?["RETAIN","REMOVE","SURVEY GRADE"]:["LOT / GFA","PARKING","BICYCLE"]);
        else if(kind==="plan"){
          dot(570,245,15);label("01",563,241,11);label("A401",558,253,9);line([[556,245],[530,245],[530,338]],1.5,[8,4]);
        }else if(kind==="life")label("TRACE ROUTE TO DISCHARGE",263,379,13);
        else label("VERIFY DEVICES AT BULKHEAD",143,381,13);
      });
      if(kind==="enlarged")layer("extra",()=>{iso(621,279,96,57);label("ROOM ISOMETRIC",610,358,12);});
    }
    if(stage>2)layer("proof",()=>{label(site?"CHECK GRADES, LIMITS AND ACCESS":"COMPARE WITH PARENT PLAN AND LEGEND",111,442,14,true);line([[108,449],[481,449]],1);});
  }
  function cut(kind) {
    const wall=kind==="wall", shaft=kind==="shaft";
    layer("base",()=>{
      if(wall||shaft){box(168,113,106,267,null,2.6);line([[116,382],[332,382]],1.4);}
      else{line([[93,363],[93,145],[554,145],[554,363]],2.4);line([[54,362],[599,362]],2);}
      if(wall && stage<2){
        box(484,123,138,98);box(644,123,138,98);label("DETAIL 1",506,161,13);label("DETAIL 2",666,161,13);
        iso(648,305,84,55);label("ASSEMBLY 3D",623,383,12);
      }
      if(shaft && stage<2){box(452,129,138,102);box(616,129,138,102);label("LEVEL PLANS",467,163,13);iso(631,156,70,46);}
      if(kind==="section" && stage<2){iso(639,147,92,59);label("3D CUT",650,227,13);}
    });
    if(stage>0){
      layer("left",()=>{
        if(wall){
          hatch(179,113,14,264);hatch(214,113,21,264);
          for(const y of [141,222,318])hatch(236,y,124,19);
        }else if(shaft){
          for(const y of [148,205,262,319]){hatch(168,y,38,13);hatch(237,y,37,13);line([[203,y],[236,y-34]],2);}
          line([[218,115],[218,365]],1.4,[6,4]);label("SHAFT / STAIR CUT",119,412,13);
        }else{
          for(const y of [145,205,270,333])hatch(92,y,462,12);
          for(const x of [103,258,407,543])box(x,157,11,182,pale);
          hatch(85,345,485,17);line([[257,333],[407,271],[258,206],[407,156]],2);
        }
      });
      if(!shaft)layer("marks",()=>{
        if(wall){
          [[231,222],[231,318]].forEach(([x,y],i)=>{dot(x,y,27);line([[x+27,y],[x+96,y-34]]);label("DETAIL "+(i+1),x+100,y-34,12);});
        }else{
          [112,265,414,550].forEach((x,i)=>{dot(x,95,10);label(String(i+1),x-3,99,11);line([[x,106],[x,357]],.8,[6,4]);});
          [145,205,270,333].forEach((y,i)=>{line([[554,y],[604,y]],.9,[5,3]);label(["RF","L03","L02","GF"][i],610,y+4,12);});
        }
      });
    }
    if(stage>1){
      layer(shaft?"marks":"notes",()=>{
        if(wall){
          for(const x of [455,631]){
            box(x,121,149,130);hatch(x+16,139,20,75);hatch(x+37,178,91,21);
            line([[x+37,155],[x+65,146],[x+115,146]]);
            label("LAYER NOTE",x+56,141,11);label("REF. A003",x+40,230,12,true);
          }
          dims(166,405,274,405,"LAYERS");
        }else if(shaft){
          dims(143,148,143,205,"∆");dims(168,394,274,394,"CLEAR");
          for(const y of [132,255]){box(478,y,112,84,null,2);box(508,y+15,45,54,pale);dims(482,y+76,588,y+76,"WIDTH");}
        }else{
          dims(75,207,75,270,"∆");dims(75,270,75,333,"∆");
          line([[428,261],[471,235],[528,235]]);label("FL-01 → A003",463,227,12);
          dot(109,191,24);label("A500",119,190,11);
          iso(650,147,93,55);label("3D CUT",650,226,13);
        }
      });
      if(wall||shaft)layer("extra",()=>{iso(648,305,84,55);label(wall?"ASSEMBLY 3D":"SHAFT / STAIR 3D",623,383,12);});
    }
    if(stage>2)layer("proof",()=>{label(wall?"CHECK BOTH CALLOUTS AND A003":"VERIFY LEVELS AND OPENINGS AGAINST PLANS",117,442,14,true);line([[115,448],[510,448]],1);});
  }
  function frontMatter() {
    layer("base",()=>{
      const heads = {cover:"LIVE SHEET INDEX / AUTHORS",notes:"GENERAL NOTES AND SYMBOLS",schedule:"DOORS / WINDOWS / FINISHES",assembly:"ASSEMBLY TYPE LEGEND"};
      table(94,104,303,heads[image],[]);
      box(94,131,303,235);box(448,104,298,262);
    });
    if(image==="cover")layer("left",()=>{
      iso(482,144,94,43);label("KEY PLAN + 3D",612,145,13);box(469,219,256,32,pale);label("OBC MATRIX",484,240,15,true);
    });
    if(stage>0)layer("left",()=>{
      if(image==="assembly"){
        hatch(118,166,19,149);hatch(140,166,30,149);box(171,166,31,149,pale);
        line([[161,203],[234,203]]);label("LAYER",240,208,14);
        line([[192,274],[234,274]]);label("SUBSTRATE",240,279,14);
      }else if(image!=="cover"){
        const rows={cover:["A000  COVER           AUTHOR","A001  NOTES           AUTHOR","A002  SCHEDULES       AUTHOR","A003  ASSEMBLIES      AUTHOR"],notes:["01  GENERAL","02  COORDINATION","03  MATERIALS","04  ABBREVIATIONS"],schedule:["MARK      TYPE       SIZE","D201      D-01       W × H","W02       W-02       W × H","201       ROOM       FINISH"]};
        table(105,145,279,"DRAFT CONTENT",rows[image]);
      }
    });
    if(image==="cover" && stage>0)layer("base",()=>{
      table(105,145,279,"DRAFT SHEET INDEX",["A000  COVER           AUTHOR","A001  NOTES           AUTHOR","A002  SCHEDULES       AUTHOR","A003  ASSEMBLIES      AUTHOR"]);
    });
    if(stage>0 && (stage>1 || image!=="schedule"))layer("marks",()=>{
      const rows={cover:["OCCUPANCY / AREA","HEIGHT / SPRINKLERS","OCCUPANT LOAD"],notes:["○  GRID HEAD","◇  WALL TYPE","→  SECTION / CALLOUT"],schedule:["D201  ↔  A201","W02   ↔  A301","201   ↔  ROOM TAG"],assembly:["EW-01 · EXTERIOR WALL","FRR · STC · R-VALUE","ASSEMBLY SOURCE"]};
      table(469,image==="cover"?253:147,256,image==="cover"?"MATRIX DATA":"CROSS-REFERENCES",rows[image]);
    });
    if(stage>1 && image!=="schedule")layer("notes",()=>label("CHECK AGAINST PRINTED SET",112,406,15,true));
    if(stage>2)layer("proof",()=>{label("RECONCILE TAGS / VALUES WITH SOURCE SHEETS",112,444,14,true);line([[110,451],[556,451]],1);});
  }
  ctx.fillStyle="#f9faf2";ctx.fillRect(0,0,840,520);
  ctx.strokeStyle=faint;box(30,49,780,412);
  ctx.fillStyle=ink;label(sheet.id+"   /   "+sheet.title.toUpperCase(),31,34,15,true);
  if(image==="elevation")elevation();
  else if(["wall","section","shaft"].includes(image))cut(image);
  else if(["cover","notes","schedule","assembly"].includes(image))frontMatter();
  else plan(image);
  ctx.fillStyle=faint;label("SCHEMATIC STUDY  /  WEEK "+weeks[stage].number,31,492,14,true);
  if(families[sheet.family].scale)label(families[sheet.family].scale,440,492,13);
}
