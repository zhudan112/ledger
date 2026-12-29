/* 猪蛋记账 · 手绘场景层（每款皮肤专属构图 + 动效，风格参考墨竹清风）
   导出的 window.ZD_FX(theme) 由 applySettings() 调用，只渲染当前皮肤一层 SVG，其它主题不占资源。
   排除：液态玻璃 / 东方古风（除墨竹清风自有 #zdGf）/ 极简主义 */
(function(){
var NS='http://www.w3.org/2000/svg',W=390,H=780,A={};
function S(i){return '<svg class="fxsvg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid slice" xmlns="'+NS+'">'+i+'</svg>';}
function T(t,a,k){var s='<'+t;if(a)for(var n in a){var v=a[n];if(v!=null&&v!==false)s+=' '+n+'="'+v+'"';}return k!=null?s+'>'+k+'</'+t+'>':s+'/>';}
function st(d,l,x){var s='';if(d)s+='--d:'+d+'s;';if(l)s+='--dl:'+l+'s;';if(x)s+='--x:'+x+'px;';return s?s.replace(/^/,'style="')+'"':null;}
function R(sd){sd=sd||1;return function(){sd=(sd*9301+49297)%233280;return sd/233280;};}
function rep(n,fn){var s='';for(var i=0;i<n;i++)s+=fn(i);return s;}
function R2(n){return Math.round(n*100)/100;}
/* 随机散布圆点（星、雪、尘、荧光） */
function dots(n,col,op,sd,x0,x1,y0,y1,r0,r1,cl){var r=R(sd),s='';x0=x0==null?8:x0;x1=x1==null?382:x1;y0=y0==null?10:y0;y1=y1==null?420:y1;r0=r0==null?.8:r0;r1=r1==null?2:r1;
  for(var i=0;i<n;i++){var x=R2(x0+r()*(x1-x0)),y=R2(y0+r()*(y1-y0)),rr=R2(r0+r()*(r1-r0));
    s+=T('circle',{cx:x,cy:y,r:rr,fill:col,'fill-opacity':R2(op*(.5+r()*.5)),'class':cl,style:cl?st(R2(3+r()*5),-R2(r()*6)):null});}
  return s;}
/* 飘落物（叶、花瓣、雪、纸屑） */
function fall(n,col,op,sd,kind){var r=R(sd),s='';for(var i=0;i<n;i++){var x=R2(20+r()*350),y=R2(-40+r()*140),sc=R2(.6+r()*.9),rot=R2(r()*360),d=R2(11+r()*10),dl=-R2(r()*18);
    var body;if(kind==='petal')body=T('ellipse',{cx:x,cy:y,rx:R2(5*sc),ry:R2(3.4*sc),fill:col,'fill-opacity':op,transform:'rotate('+rot+' '+x+' '+y+')'});
    else if(kind==='dot')body=T('circle',{cx:x,cy:y,r:R2(1.6*sc+.6),fill:col,'fill-opacity':op});
    else if(kind==='sq')body=T('rect',{x:x,y:y,width:R2(7*sc),height:R2(5*sc),fill:col,'fill-opacity':op,transform:'rotate('+rot+' '+x+' '+y+')'});
    else body=T('path',{d:'M'+x+' '+y+'q'+R2(6*sc)+' '+R2(-9*sc)+' '+R2(13*sc)+' '+R2(2*sc)+'q'+R2(-7*sc)+' '+R2(7*sc)+' '+R2(-13*sc)+' '+R2(-2*sc)+'z',fill:col,'fill-opacity':op});
    s+=T('g',{'class':'fa',style:st(d,dl)},body);}
  return s;}
/* 松树 / 竹林 / 草丛 */
function pine(x,y,h,col,op,cl){var w=R2(h*.42);return T('path',{d:'M'+x+' '+(y-h)+'L'+R2(x+w)+' '+y+'L'+R2(x-w)+' '+y+'ZM'+x+' '+(R2(y-h*.62))+'L'+R2(x+w*1.18)+' '+(R2(y-h*.18))+'L'+R2(x-w*1.18)+' '+(R2(y-h*.18))+'z',fill:col,'fill-opacity':op,'class':cl});}
function pineRow(n,y0,y1,col,op,sd){var r=R(sd),s='';for(var i=0;i<n;i++){var x=R2(-10+i*(410/n)+r()*14),y=R2(y0+r()*(y1-y0)),h=R2(70+r()*110);s+=pine(x,y,h,col,R2(op*(.6+r()*.4)),'sw');}return s;}
function tufts(n,y0,y1,col,op,sd){var r=R(sd),s='';for(var i=0;i<n;i++){var x=R2(r()*390),y=R2(y0+r()*(y1-y0)),h=R2(14+r()*18);s+=T('path',{d:'M'+x+' '+y+'q-4 -'+h+' -9 -'+R2(h*1.2)+'M'+x+' '+y+'q0 -'+R2(h*1.15)+' 2 -'+R2(h*1.25)+'M'+x+' '+y+'q5 -'+R2(h*.9)+' 10 -'+h,fill:'none',stroke:col,'stroke-width':1.6,'stroke-linecap':'round','stroke-opacity':R2(op*(.6+r()*.4)),'class':'sw'});}return s;}
function cloud(x,y,s,col,op,x0){return '<path d="M'+x+' '+y+'a'+R2(s*.5)+' '+R2(s*.5)+' 0 0 1 '+R2(s*.55)+' -'+R2(s*.42)+'a'+R2(s*.42)+' '+R2(s*.42)+' 0 0 1 '+R2(s*.62)+' '+R2(s*.22)+'a'+R2(s*.34)+' '+R2(s*.34)+' 0 0 1 '+R2(s*.22)+' '+R2(s*.6)+'h-'+R2(s*1.3)+'a'+R2(s*.36)+' '+R2(s*.36)+' 0 0 1-'+R2(s*.08)+' -'+R2(s*.4)+'z" fill="'+col+'" fill-opacity="'+op+'"'+opt(x0)+'/>';}
/* 波浪 / 山脊 / 沙丘 */
function wave(y,col,op,amp,ph,x0){return '<path d="M-20 '+y+'q'+(95*amp/10)+' -'+ph+' 190 0t210 0v'+(790-y)+'H-20z" fill="'+col+'" fill-opacity="'+op+'"'+opt(x0)+'/>';}
function ridge(pts,col,op,x0){return '<path d="'+pts+'" fill="'+col+'" fill-opacity="'+op+'"'+opt(x0)+'/>';}
/* 星星 / 雪花 / 风车星芒 */
function star(x,y,r,col,op,x0){var p='';for(var i=0;i<10;i++){var a=Math.PI/5*i-Math.PI/2,rr=i%2?r*.44:r;p+=(i?'L':'M')+R2(x+Math.cos(a)*rr)+' '+R2(y+Math.sin(a)*rr);}return '<path d="'+p+'z" fill="'+col+'" fill-opacity="'+op+'"'+opt(x0)+'/>';}
function flake(x,y,r,col,op,x0){var p='';for(var i=0;i<3;i++){var a=Math.PI/3*i;p+='M'+R2(x-Math.cos(a)*r)+' '+R2(y-Math.sin(a)*r)+'L'+R2(x+Math.cos(a)*r)+' '+R2(y+Math.sin(a)*r);}return '<g'+opt(x0)+'><path d="'+p+'" fill="none" stroke="'+col+'" stroke-width="1.1" stroke-opacity="'+op+'" stroke-linecap="round"/></g>';}
/* 简洁绘图构件：p=填充路径 k=描边路径 ci=圆 el=椭圆 rc=矩形 */
function opt(x){var s='';if(x){if(x.c)s+=' class="'+x.c+'"';if(x.s)s+=' style="'+x.s+'"';if(x.t)s+=' transform="'+x.t+'"';}return s;}
function p(d,f,o,x){return '<path d="'+d+'" fill="'+(f||'none')+'"'+(o!=null?' fill-opacity="'+o+'"':'')+opt(x)+'/>';}
function k(d,c,w,o,x){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+(w||2)+'" stroke-linecap="round" stroke-linejoin="round"'+(o!=null?' stroke-opacity="'+o+'"':'')+opt(x)+'/>';}
function ci(x,y,r,f,o,x0){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(o!=null?' fill-opacity="'+o+'"':'')+opt(x0)+'/>';}
function el(x,y,rx,ry,f,o,x0){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"'+(o!=null?' fill-opacity="'+o+'"':'')+opt(x0)+'/>';}
function rc(x,y,w,h,rx,f,o,x0){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(rx||0)+'" fill="'+f+'"'+(o!=null?' fill-opacity="'+o+'"':'')+opt(x0)+'/>';}
/* ========== 星舰科幻 ========== */
A.starship=function(){var g=dots(58,'#e6f0ff',.9,11,0,390,0,540,.6,1.6,'tw');
 g+=ci(322,84,32,'#22d3ee',.16,{c:'fl',s:st(9)});
 g+='<ellipse cx="322" cy="84" rx="60" ry="16" fill="none" stroke="#38bdf8" stroke-opacity=".35" stroke-width="1.4" transform="rotate(-16 322 84)"/>';
 g+=p('M14 686q70-118 198-126 130-8 164 126z','#0c1626',.92)+rc(146,548,58,30,8,'#1d3050',1)+rc(160,530,30,22,6,'#23395e',1);
 g+=ci(330,600,44,'#fb7185',.26,{c:'br',s:st(5)})+k('M300 616h62M314 632h34','#fb7185',3,.45);
 g+=k('M44 132l42 12-42 12 16-12z','#fff',2,.6,{c:'bl',s:st(9)});
 return S(g);};
A.quantum=function(){var g='';
 g+='<ellipse cx="195" cy="330" rx="152" ry="52" fill="none" stroke="#a855f7" stroke-opacity=".5" stroke-width="1.6" transform="rotate(24 195 330)"/>';
 g+='<ellipse cx="195" cy="330" rx="152" ry="52" fill="none" stroke="#22d3ee" stroke-opacity=".5" stroke-width="1.6" transform="rotate(-24 195 330)"/>';
 g+='<circle cx="195" cy="330" r="52" fill="none" stroke="#c084fc" stroke-opacity=".4" stroke-width="1.6"/>';
 g+=ci(195,330,26,'#a855f7',.35,{c:'br',s:st(4)})+ci(195,330,10,'#ede9fe',.9);
 g+=dots(40,'#c4b5fd',.8,17,10,380,60,560,.7,1.8,'tw');
 g+=k('M40 640q80-30 150 0t160-6','#22d3ee',1.4,.3,{c:'dr',s:st(10)})+k('M40 676q80-30 150 0t160-6','#a855f7',1.4,.24,{c:'dr',s:st(13)});
 return S(g);};
A.cyber=function(){var g='';
 g+=ci(292,150,86,'#f43f5e',.14,{c:'fl',s:st(10)});
 g+='<circle cx="292" cy="150" r="52" fill="none" stroke="#06b6d4" stroke-opacity=".35" stroke-width="2" stroke-dasharray="6 10" class="sp" style="--d:32s"/>';
 var h=[70,120,52,150,88,110,60];
 for(var i=0;i<7;i++){var x=i*56-8,hh=h[i];g+=rc(x,700-hh,46,hh,2,'#0b1018',.95)+rc(x+8,706-hh,10,12,1,'#f43f5e',.5,{c:'tw',s:st(R2(2.6+i%3),-R2(i%4))});}
 g+=rc(0,700,390,80,0,'#080c12',1)+k('M0 420h390','#06b6d4',1,.18)+k('M0 470h390','#06b6d4',1,.12);
 return S(g);};
A.deephatch=function(){var g='';
 g+='<circle cx="128" cy="176" r="92" fill="#0e1520" stroke="#38bdf8" stroke-opacity=".45" stroke-width="6"/>';
 g+=ci(128,176,70,'#1a2333',.9)+ci(156,150,40,'#ff8a3d',.28)+ci(112,206,26,'#38bdf8',.3);
 g+=rep(8,function(i){var a=i*Math.PI/4;return ci(R2(128+Math.cos(a)*92),R2(176+Math.sin(a)*92),3.4,'#38bdf8',.6);});
 g+=dots(36,'#cfe4ff',.7,23,220,382,20,420,.6,1.6,'tw');
 g+=ci(322,600,26,'#ff8a3d',.55,{c:'fk',s:st(2.4)})+ci(322,600,60,'#ff8a3d',.12,{c:'br',s:st(3)});
 g+=rc(60,640,270,110,10,'#141b26',.96)+k('M84 664h222M84 712h222','#38bdf8',2,.2)+rc(176,690,40,12,3,'#38bdf8',.5);
 g+=rep(5,function(i){return ci(78+i*58,730,2.4,'#5b7a9e',.6);});
 return S(g);};
A.ocean=function(){var g='';
 g+=p('M120 -20l40 560h-90z','#38bdf8',.1,{c:'dr',s:st(16)})+p('M270 -20l70 560h-96z','#38bdf8',.08,{c:'dr',s:st(20)});
 g+=p('M-20 620q120-40 240 0t190-10v180H-20z','#06101c',.9)+p('M40 700q90-40 180 0t150-8v90H40z','#040c16',.95);
 g+='<g class="fl" style="--d:9s"><path d="M110 320a44 44 0 0144 44q0 46-44 84-44-38-44-84a44 44 0 0144-44z" fill="#38bdf8" fill-opacity=".3"/><path d="M110 448q-22 26-14 52M110 448q22 26 14 52M110 448v56" stroke="#818cf8" stroke-width="2" stroke-opacity=".5" fill="none"/></g>';
 g+='<g class="fl" style="--d:12s;--dl:-5s"><path d="M282 240a30 30 0 0130 30q0 32-30 58-30-26-30-58a30 30 0 0130-30z" fill="#818cf8" fill-opacity=".26"/><path d="M282 328q-16 18-10 36M282 328q16 18 10 36" stroke="#38bdf8" stroke-width="1.6" stroke-opacity=".5" fill="none"/></g>';
 g+=rep(9,function(i){return ci(40+i*38+(i%3)*10,640-(i%4)*40,4+(i%3),'#7dd3fc',.35,{c:'fl',s:st(6+i%4,-i)});});
 g+=k('M28 660q6-50 16-90M56 660q-6-46-14-78M352 664q-4-52 10-92','#34d399',2,.4,{c:'sw',s:st(6)});
 g+=dots(26,'#a5f3fc',.6,29,20,370,300,660,.8,2,'tw');
 return S(g);};
/* ========== 暗夜质感 ========== */
A.dark=function(){var g='';
 g+=k('M60 150l58-46 62 26 44-52 58 20','#f59e0b',1.3,.6)+rep(5,function(i){return ci([60,118,180,224,282][i],[150,104,130,78,98][i],3,'#fbbf24',.95,{c:'tw',s:st(3,-i)});});
 g+=p('M300 96a40 40 0 100 76 32 32 0 010-76z','#f59e0b',.5,{c:'fl',s:st(10)});
 g+=dots(40,'#fcd34d',.6,31,0,390,30,420,.6,1.8,'tw');
 g+=p('M-10 700l90-90 70 60 80-110 86 120 74-70v180H-10z','#101014',1)+k('M-10 700l90-90 70 60 80-110 86 120 74-70','#f59e0b',1.2,.25);
 g+=ci(74,640,30,'#f59e0b',.14,{c:'br',s:st(6)})+ci(300,660,22,'#f59e0b',.12,{c:'br',s:st(8)});
 return S(g);};
A.forest=function(){var g='';
 g+=ci(302,120,40,'#a7f3d0',.24,{c:'br',s:st(8)})+ci(302,120,26,'#d1fae5',.6);
 g+=pineRow(11,640,680,'#04100b',.95,41)+pineRow(7,700,740,'#020806',1,43);
 g+=p('M-20 560q100-20 200 0t230-6v40H-20z','#34d399',.07,{c:'dr',s:st(18)})+p('M-20 610q120-18 210 2t220-4v30H-20z','#34d399',.06,{c:'dr',s:st(22)});
 g+=dots(16,'#6ee7b7',.9,47,40,350,420,660,1.6,3,'tw')+dots(34,'#d1fae5',.6,49,0,390,20,380,.6,1.6,'tw');
 return S(g);};
A.steam=function(){var g='';
 g+=ci(112,300,62,'#17110d',1)+'<circle cx="112" cy="300" r="62" fill="none" stroke="#c98b4b" stroke-opacity=".55" stroke-width="7" stroke-dasharray="10 9" class="sp" style="--d:40s"/>'+ci(112,300,18,'#c98b4b',.6);
 g+=ci(286,236,36,'#17110d',1)+'<circle cx="286" cy="236" r="36" fill="none" stroke="#e0b879" stroke-opacity=".5" stroke-width="5" stroke-dasharray="7 7" class="spr" style="--d:26s"/>'+ci(286,236,10,'#e0b879',.6);
 g+=k('M112 300L286 236M112 362h112q40 0 40 40v120','#c98b4b',6,.4);
 g+=cloud(210,120,90,'#e0b879',.16,{c:'fl',s:st(8)})+cloud(300,180,60,'#e0b879',.12,{c:'fl',s:st(11,-4)});
 g+=rc(0,640,390,140,0,'#120c08',1)+k('M0 640h390','#c98b4b',2,.25)+rep(6,function(i){return rc(34+i*62,676,44,60,4,'#1e1610',1)+k('M44 '+(700+i%2*14)+'h24','#e0b879',1.6,.3);});
 g+=ci(330,700,30,'#c98b4b',.14,{c:'br',s:st(6)});
 return S(g);};
A.midnight=function(){var g='';
 g+='<circle cx="195" cy="250" r="120" fill="none" stroke="#6366f1" stroke-opacity=".35" stroke-width="2"/>';
 g+=rep(12,function(i){var a=i*Math.PI/6;return k('M'+R2(195+Math.cos(a)*112)+' '+R2(250+Math.sin(a)*112)+'L'+R2(195+Math.cos(a)*122)+' '+R2(250+Math.sin(a)*122),'#818cf8',1.4,.45);});
 g+='<g class="sp" style="--d:120s"><path d="M195 250V140" stroke="#a5b4fc" stroke-width="3" stroke-opacity=".7" stroke-linecap="round"/><path d="M195 250l54 22" stroke="#a5b4fc" stroke-width="2" stroke-opacity=".55" stroke-linecap="round"/></g>'+ci(195,250,6,'#c7d2fe',.9);
 var h=[50,80,36,96,60,74,44];for(var i=0;i<7;i++){g+=rc(i*58-14,700-h[i]*1.6,50,h[i]*1.6,2,'#0c1024',.95);}
 g+=rc(0,700,390,80,0,'#070a14',1)+dots(46,'#c7d2fe',.8,53,0,390,10,520,.6,1.8,'tw');
 return S(g);};
A.plum=function(){var g='';
 g+=ci(310,110,34,'#f9a8d4',.22,{c:'br',s:st(7)})+ci(310,110,22,'#fbcfe8',.5);
 g+=k('M-10 210q80 6 130 60t120 30M120 270q14-60 54-84M236 246q30 6 44 40','#3b1d33',7,.85)+k('M-10 360q70 10 110 54t100 24','#3b1d33',4,.55);
 g+=rep(9,function(i){var q=[[38,236],[86,250],[130,266],[160,206],[178,190],[214,300],[252,292],[286,292],[320,300]][i];return ci(q[0],q[1],6,'#f472b6',.85,{c:'tw',s:st(3,-i)})+ci(q[0],q[1],2,'#fff',.7);});
 g+=fall(7,'#f9a8d4',.7,57,'petal')+dots(30,'#fbcfe8',.5,59,0,390,20,380,.6,1.6,'tw');
 return S(g);};
A.lion=function(){var g='';
 g+=dots(36,'#fde68a',.65,61,0,390,10,380,.6,1.6,'tw')+'<circle cx="195" cy="210" r="70" fill="none" stroke="#c8a24a" stroke-opacity=".4" stroke-width="2" class="pu" style="--d:5s"/>';
 g+=rep(16,function(i){var a=i*Math.PI/8;return k('M'+R2(195+Math.cos(a)*74)+' '+R2(210+Math.sin(a)*74)+'L'+R2(195+Math.cos(a)*108)+' '+R2(210+Math.sin(a)*108),'#c8a24a',3,.5);});
 g+=ci(195,210,66,'#1a1a22',.95)+p('M141 176q54-42 108 0-8 74-54 96-46-22-54-96z','#c8a24a',.3);
 g+=ci(172,196,7,'#fde68a',.95)+ci(218,196,7,'#fde68a',.95)+p('M186 232q9 8 18 0l-9 12z','#7a8fd6',.8);
 g+=k('M30 640q80-60 170-20M210 620q80-50 150 10','#7a8fd6',2,.3,{c:'dr',s:st(12)})+p('M-10 720q120-60 250-18t150-4v86H-10z','#0b0c12',1);
 return S(g);};
/* ========== 自然大地 ========== */
A.moss=function(){var g='';
 g+=el(120,650,150,84,'#d9e6d2',.7)+el(120,636,150,84,'#cfe0c6',.9)+el(300,690,120,70,'#c6d9bc',.9);
 g+=rep(18,function(i){var r=R(71),x=R2(20+r()*330),y=R2(600+r()*130);return ci(x,y,R2(3+r()*7),'#5b8a4e',.35,{c:'br',s:st(R2(5+r()*4),-R2(r()*5))});});
 g+=tufts(9,600,700,'#4d7c42',.55,73)+ci(160,624,17,'#a3c98b',.5)+k('M152 624h16M160 618v14','#fff',1.2,.5);
 g+=ci(232,668,9,'#fef3c7',.85,{c:'tw',s:st(3)})+ci(96,600,6,'#fef3c7',.8,{c:'tw',s:st(4,-1)});
 g+=ci(60,120,34,'#fffbe8',.5,{c:'br',s:st(9)})+dots(14,'#a3c98b',.5,75,20,370,80,520,.8,2.2,'fl');
 return S(g);};
A.dune=function(){var g='';
 g+=ci(304,124,46,'#fbbf24',.45,{c:'br',s:st(8)})+ci(304,124,26,'#fde68a',.75);
 g+=wave(560,'#e8d3a4',.9,6,26)+wave(622,'#ddc48c',.9,8,18)+wave(700,'#c9a86a',.95,7,14);
 g+=p('M0 560q70-70 150-30 60-90 150-40 40-40 90-10v90H0z','#ecd9ac',.8);
 g+=rep(3,function(i){var x=90+i*72,y=604-i*4;return p('M'+x+' '+y+'q6-16 18-14l4-8 6 10q16 4 10 14l-6 14h-10l-2-10h-10l-2 10h-8z','#8a6a3c',.55,{c:'dr',s:st(18+i*3,-i*4)});});
 g+=dots(20,'#fff7d6',.8,77,20,370,560,720,.8,2,'tw')+p('M60 250q20-10 40 0q-20 8-40 0zM120 220q16-8 32 0q-16 6-32 0z','#8a6a3c',.5,{c:'fl',s:st(9)});
 return S(g);};
A.leather=function(){var g='';
 g+=rc(56,150,278,470,18,'#7a4b2a',.9)+rc(72,166,246,438,12,'#8a5630',1)+k('M96 172v426','#f3e3d0',2,.45);
 g+=rep(12,function(i){return k('M96 '+(190+i*34)+'v14','#f3e3d0',2,.5);})+rc(250,150,54,26,4,'#c08a5e',.9)+rc(268,196,18,90,6,'#b4472f',.85);
 g+=p('M170 330q40-58 86-24-34 52-86 24z','#f3e3d0',.16)+k('M176 324q40-40 76-18','#f3e3d0',1.6,.4)+k('M122 520h150M122 552h96','#3f2413',3,.5);
 g+=p('M20 96q40-40 90-10t80-8 120 14','#7a4b2a',.14,{c:'dr',s:st(14)})+dots(14,'#f3e3d0',.4,79,30,360,80,180,.8,2,'fl');
 return S(g);};
A.sunset=function(){var g='';
 g+=ci(195,470,86,'#fb923c',.32,{c:'br',s:st(9)})+ci(195,470,54,'#fdba74',.85);
 g+=cloud(60,300,80,'#fff7ed',.5,{c:'dr',s:st(16)})+cloud(250,250,70,'#ffe4c4',.45,{c:'dr',s:st(20,-4)})+cloud(140,380,60,'#fff1e0',.35,{c:'dr',s:st(24)});
 g+=p('M-20 530q120-34 220 6t210-14v260H-20z','#b45309',.55)+p('M-20 590q130-30 230 8t190-10v210H-20z','#7c2d12',.6);
 g+=k('M96 336q10-10 20 0M130 316q8-8 16 0M212 300q10-10 20 0','#7c2d12',2,.5,{c:'fl',s:st(8)})+dots(18,'#fde68a',.7,83,20,370,520,640,.8,2,'tw');
 return S(g);};
A.aurora=function(){var g='';
 g+=k('M-20 180q120-150 240-30t200-60','#2dd4bf',44,.26,{c:'dr',s:st(15)})+k('M-20 240q130-140 250-20t190-70','#a78bfa',36,.22,{c:'dr',s:st(19,-4)})+k('M-20 130q110-120 220-20t210-40','#34d399',22,.18,{c:'dr',s:st(23,-2)});
 g+=dots(54,'#e0f2fe',.85,89,0,390,10,420,.6,1.7,'tw')+pineRow(13,620,660,'#03100b',.95,91)+pineRow(8,700,730,'#010705',1,93);
 g+=p('M-20 700h430v100H-20z','#04120c',1)+ci(60,700,60,'#2dd4bf',.1,{c:'br',s:st(7)})+ci(330,690,70,'#a78bfa',.08,{c:'br',s:st(9)});
 return S(g);};
/* ========== 四季物语 ========== */
A.spring=function(){var g='';
 g+=k('M400 60q-90 24-140 82','#8a5a3c',7,.8)+k('M330 96q-10-34-44-44M300 150q-30-8-46-36M360 92q-24 20-26 52','#8a5a3c',4,.65);
 g+=rep(10,function(i){var q=[[262,94],[286,74],[252,140],[232,152],[316,60],[346,120],[300,96],[270,120],[356,80],[240,116]][i];return ci(q[0],q[1],R2(5+i%3),i%2?'#f9a8d4':'#fbcfe8',.85,{c:'tw',s:st(3,-i)});});
 g+=fall(9,'#f9a8d4',.75,101,'petal')+tufts(12,600,720,'#7cb342',.55,103);
 g+=k('M120 250q16-14 32 0M112 238q22-18 48 0','#e07a9a',2,.5,{c:'fl',s:st(6)})+dots(12,'#c8e6a0',.5,105,20,370,300,560,1,2.6,'fl');
 return S(g);};
A.summer=function(){var g='';
 g+=ci(310,120,44,'#fbbf24',.5,{c:'br',s:st(8)})+ci(310,120,28,'#fde68a',.8);
 g+=wave(600,'#38bdf8',.28,6,20,{c:'wv',s:st(14)})+wave(660,'#0284c7',.32,8,16,{c:'wv',s:st(18,-6)})+wave(714,'#0369a1',.36,7,12,{c:'wv',s:st(22,-10)});
 g+=p('M150 560l36 90h-72z','#fff7d6',.85)+k('M150 560v96M116 604q34 18 68 0','#c2410c',2.4,.6);
 g+=k('M40 140q10-10 22 0M74 120q8-8 18 0M230 180q10-10 22 0','#0284c7',2.2,.55,{c:'fl',s:st(8)});
 g+=rep(8,function(i){return ci(60+i*40,650-(i%3)*26,3+i%2,'#fff',.4,{c:'fl',s:st(5+i%3,-i)});})+dots(12,'#ffe08a',.6,107,20,370,200,520,1,2.4,'tw');
 return S(g);};
A.autumn=function(){var g='';
 g+=k('M-10 120q110 16 170 78M80 160q6-40 40-56M180 190q26-6 44-32','#5b3a22',8,.8);
 g+=rep(8,function(i){var q=[[40,138],[96,164],[144,184],[120,110],[74,150],[176,200],[206,158],[212,120]][i];return p('M'+q[0]+' '+q[1]+'q16-12 30 2-14 16-30-2z',i%2?'#d97706':'#c2410c',.8,{c:'tw',s:st(3,-i)});});
 g+=fall(12,'#d97706',.8,109)+fall(6,'#c2410c',.7,111);
 g+=el(190,700,220,70,'#b45309',.28)+el(120,720,120,40,'#92400e',.2)+dots(14,'#fde68a',.5,113,20,370,300,600,1,2.4,'fl');
 return S(g);};
A.winter=function(){var g='';
 g+=ci(320,110,36,'#dbeafe',.45,{c:'br',s:st(9)});
 g+=pineRow(7,620,664,'#2c4a63',.85,115)+p('M-20 650q110-40 220 8t210-8v130H-20z','#e2edf6',.9)+p('M-20 710q130-24 230 6t190-6v70H-20z','#f2f8fd',.95);
 g+=ci(196,676,22,'#fff',.9)+ci(196,632,17,'#fff',.9)+ci(184,628,2.6,'#1e293b',.8)+ci(204,628,2.6,'#1e293b',.8)+p('M192 640l6 8 6-8-6 4z','#f97316',.9)+k('M176 658h40M196 612v-14','#94a3b8',2,.6);
 g+=fall(30,'#fff',.9,117,'dot')+flake(70,200,12,'#93c5fd',.7,{c:'sp',s:st(40)})+flake(320,260,9,'#bfdbfe',.6,{c:'spr',s:st(50)});
 return S(g);};
/* ========== 节日限定 ========== */
A.christmas=function(){var g='';
 g+=p('M296 700l-62-110h34l-44-84h28l-44-92-44 92h28l-44 84h34l-62 110z','#14532d',.95)+k('M296 660V540','#78350f',0);
 g+=rep(6,function(i){var q=[[266,640],[326,640],[282,596],[320,596],[296,560],[296,500]][i];return ci(q[0],q[1],6,i%2?'#fde047':'#f87171',.9,{c:'tw',s:st(2.6,-i*.6)});});
 g+=star(296,396,16,'#fde047',.95,{c:'br',s:st(4)});
 g+=rc(40,690,58,42,5,'#b91c1c',.95)+rc(63,690,12,42,0,'#fbbf24',.9)+rc(48,676,26,14,4,'#dc2626',.9);
 g+=k('M-20 130q120 46 240 6t190 10','#14532d',5,.7)+rep(7,function(i){return ci(24+i*56,150+Math.sin(i)*18,5,i%2?'#f87171':'#fde047',.85,{c:'tw',s:st(3,-i)});});
 g+=fall(34,'#fff',.9,119,'dot')+dots(22,'#fef9c3',.7,121,0,390,10,400,.7,2,'tw');
 return S(g);};
A.newyear=function(){var g='';
 g+=k('M-10 70q200 34 400 0','#b91c1c',3,.7);
 g+=rep(3,function(i){var x=90+i*110;return '<g class="sw" style="--d:'+(4+i)+'s;--dl:-'+i+'s"><path d="M'+x+' 88v34" stroke="#b91c1c" stroke-width="2"/><ellipse cx="'+x+'" cy="150" rx="34" ry="28" fill="#dc2626" fill-opacity=".9"/><ellipse cx="'+x+'" cy="150" rx="22" ry="17" fill="none" stroke="#fde047" stroke-opacity=".55" stroke-width="1.6"/><path d="M'+x+' 178v26" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/></g>';});
 g+=p('M195 300l62 62-62 62-62-62z','#dc2626',.9)+k('M182 348h26M182 366h26M195 330v52','#fde68a',2.6,.8);
 g+=rep(6,function(i){var a=-Math.PI/2+i*Math.PI/3;return k('M'+R2(310+Math.cos(a)*14)+' '+R2(140+Math.sin(a)*14)+'L'+R2(310+Math.cos(a)*44)+' '+R2(140+Math.sin(a)*44),'#fbbf24',2,.6,{c:'tw',s:st(2+i*.3,-i)});});
 g+=wave(660,'#fde68a',.3,6,16,{c:'wv',s:st(16)})+dots(26,'#fca5a5',.7,123,10,380,200,620,1,2.6,'fl');
 return S(g);};
A.halloween=function(){var g='';
 g+=ci(310,110,50,'#fef3c7',.24,{c:'br',s:st(9)})+ci(310,110,34,'#fef3c7',.5);
 g+='<g class="fl" style="--d:7s"><path d="M96 300q-30-40 10-52 8-44 54-34 44 8 34 50 34 14 8 44-14 26-52 22-40 12-54-30z" fill="#f8fafc" fill-opacity=".32"/><circle cx="112" cy="286" r="6" fill="#1c1113"/><circle cx="148" cy="282" r="6" fill="#1c1113"/><ellipse cx="130" cy="304" rx="9" ry="12" fill="#1c1113" fill-opacity=".45"/></g>';
 g+=rep(3,function(i){var x=60+i*58,y=194-i*14;return k('M'+x+' '+y+'q10-14 20 0q10-14 20 0','#1c1113',3,.75,{c:'fl',s:st(4+i,-i)});});
 g+=p('M120 690q-14-40 26-48-4-42 40-40 44-2 40 40 40 8 26 48z','#f97316',.85)+k('M170 648v42','#7c2d12',2.4,.5);
 g+=p('M256 700q-12-34 22-40-2-36 34-34 38 0 34 34 34 6 22 40z','#ea580c',.8);
 g+=dots(20,'#c084fc',.6,125,20,370,240,600,1,2.6,'tw')+dots(16,'#fdba74',.5,127,20,370,300,600,1,2.4,'fl');
 return S(g);};
A.lantern=function(){var g='';
 g+=k('M-10 60q200 60 400 0','#7c2d12',3,.55);
 g+=rep(4,function(i){var x=60+i*92,y=120+i%2*54;return '<g class="sw" style="--d:'+(4.4+i*.6)+'s;--dl:-'+i+'s"><path d="M'+x+' 62v34" stroke="#7c2d12" stroke-width="2"/><ellipse cx="'+x+'" cy="'+(y+40)+'" rx="26" ry="30" fill="#fde047" fill-opacity=".8"/><ellipse cx="'+x+'" cy="'+(y+40)+'" rx="14" ry="26" fill="none" stroke="#f97316" stroke-opacity=".6" stroke-width="1.6"/><path d="M'+x+' '+(y+70)+'v22" stroke="#dc2626" stroke-width="3" stroke-linecap="round"/></g>';});
 g+=wave(620,'#fed7aa',.5,6,18,{c:'wv',s:st(18)});
 g+=rep(4,function(i){var x=76+i*80;return ci(x,668-i%2*12,15,'#fde68a',.85,{c:'fl',s:st(6+i,-i)})+k('M'+(x-10)+' '+(668-i%2*12+16)+'h20','#f97316',2,.5);});
 g+=dots(24,'#fde047',.7,129,10,380,180,640,1,2.6,'tw')+dots(10,'#fb923c',.5,131,40,350,240,560,1.6,3.2,'fl');
 return S(g);};
/* ========== 复古怀旧 ========== */
A.polaroid=function(){var g='';
 g+=rc(56,220,126,150,6,'#fffdf8',.96,{t:'rotate(-9 119 295)'})+rc(68,232,102,98,3,'#c9d4e0',.9,{t:'rotate(-9 119 295)'})+k('M78 306q22-40 44-18t36-20','#8fa3b8',2,.6,{t:'rotate(-9 119 295)'});
 g+=rc(176,300,128,152,6,'#fffdf8',.96,{t:'rotate(6 240 376)'})+rc(188,312,104,100,3,'#dccdb8',.9,{t:'rotate(6 240 376)'})+k('M200 386q28-36 52-14t32-16','#a8927a',2,.6,{t:'rotate(6 240 376)'});
 g+=rc(92,486,120,140,6,'#fffdf8',.95,{t:'rotate(-4 152 556)'})+rc(104,498,96,92,3,'#c7d7b8',.9,{t:'rotate(-4 152 556)'});
 g+=rc(90,206,54,18,2,'#f4c9a8',.8,{t:'rotate(-9 117 215)'})+rc(238,292,50,17,2,'#f6d7a7',.75,{t:'rotate(8 263 300)'});
 g+=dots(40,'#8a6b4f',.4,133,20,370,60,640,.6,1.6)+dots(10,'#e07a5f',.4,135,40,350,200,700,1,2.4,'fl');
 return S(g);};
A.vintage=function(){var g='';
 g+=rc(0,0,44,780,0,'#14100d',.95)+rc(346,0,44,780,0,'#14100d',.95);
 g+=rep(10,function(i){return rc(8,20+i*76,18,24,3,'#d4a574',.5)+rc(364,20+i*76,18,24,3,'#d4a574',.5);});
 g+=k('M230 80l150 620h-90L170 80z','#ffedc2',26,.07,{c:'bm',s:st(6)})+ci(240,96,16,'#ffe9b0',.8,{c:'fk',s:st(3)});
 g+=k('M120 200q40 30 0 60M110 300q40 30 0 60M280 400q40 30 0 60','#d4a574',1.4,.35)+dots(30,'#ffe6bd',.5,137,50,340,80,600,.7,2,'fl');
 return S(g);};
A.arcade=function(){var g='';
 g+=rc(46,180,300,380,14,'#0b0b20',.9)+k('M46 200q150 40 300 0','#ff2ea6',3,.5);
 g+=rep(2,function(r){var ox=110+r*150;return p('M'+ox+' 300h18v18h18v18h-18v18h18v18h-18v18h-60v-18h-18v-18h18v-18h-18v-18h18v-18h42z','#00e5ff',.85,{c:'fl',s:st(5+r*2,-r)});});
 g+=rc(70,380,30,6,0,'#ff2ea6',.8)+rc(110,400,30,6,0,'#fde047',.8)+rep(5,function(i){var a=i*Math.PI/5;return k('M250 440L'+R2(250+Math.cos(a)*30)+' '+R2(440+Math.sin(a)*30),'#fde047',3,.7,{c:'tw',s:st(2,-i)});});
 g+=k('M150 640h20l16-46 16 46h20','#ff2ea6',5,.85)+rc(0,604,390,4,0,'#00e5ff',.16,{c:'sc',s:st(7)})+rc(0,684,390,96,0,'#08081a',.95)+dots(20,'#a78bfa',.6,139,20,370,120,560,1,2.2,'tw');
 return S(g);};
A.cassette=function(){var g='';
 g+=rc(46,250,300,190,18,'#e8dcc6',.96)+rc(46,250,300,44,18,'#c96f3b',.8)+k('M46 316h300M46 404h300','#3e7c8a',2,.35);
 g+=ci(126,352,34,'#f8f1e2',1)+ci(126,352,12,'#3e7c8a',.9)+ci(266,352,34,'#f8f1e2',1)+ci(266,352,12,'#3e7c8a',.9)+k('M126 352h140','#8a6b4f',3,.5);
 g+=k('M60 268q60-40 120 0t130 0','#c96f3b',3,.7,{c:'dr',s:st(12)})+rep(9,function(i){var h=10+((i*37)%40);return rc(70+i*28,688-h,14,h,3,i%2?'#c96f3b':'#3e7c8a',.55,{c:'br',s:st(R2(1.6+i%3),-i*.2)});});
 g+=dots(16,'#8a6b4f',.4,141,20,370,80,240,.7,2,'fl');
 return S(g);};
/* ========== 材质工坊 ========== */
A.brushed=function(){var g='';
 g+=rc(0,0,390,780,0,'#dfe4e9',0)+rep(26,function(i){return k('M-20 '+(20+i*30)+'h430','#5b6b7c',1,.07,{c:'dr',s:st(R2(9+i%4),-i*.6)});});
 g+=p('M60 180h270v300H60z','#9aa7b8',.22)+k('M60 180h270v300H60z','#5b6b7c',2,.35);
 g+=rep(4,function(i){return ci(80+(i%2)*230,200+Math.floor(i/2)*260,7,'#5b6b7c',.45)+ci(80+(i%2)*230,200+Math.floor(i/2)*260,3,'#f1f5f9',.9);});
 g+=k('M-20 470L410 300','#fff',16,.16,{c:'bm',s:st(5)})+dots(16,'#f8fafc',.5,143,20,370,400,700,1,2.4,'tw');
 return S(g);};
A.walnut=function(){var g='';
 g+=el(-20,120,150,90,'none',null,{})+rep(7,function(i){return '<ellipse cx="-10" cy="110" rx="'+(160+i*34)+'" ry="'+(96+i*20)+'" fill="none" stroke="#6e411c" stroke-opacity="'+(.26-i*.02)+'" stroke-width="3" transform="rotate(18 -10 110)"/>';});
 g+=el(-10,110,52,30,'#8b5a2b',.55,{t:'rotate(18 -10 110)'});
 g+=p('M220 640q40-70 110-56-6 74-110 56z','#c08552',.55)+k('M232 628q40-30 82-34','#6e411c',2,.4);
 g+=k('M120 660h220','#6e411c',2,.3)+dots(14,'#6e411c',.35,145,20,370,240,600,1,2.4,'fl');
 return S(g);};
A.marble=function(){var g='';
 g+=k('M-20 200q120 60 200 0t230 40','#5b6d82',2,.3)+k('M-20 340q140-50 220 20t210-30','#a8b4c4',3,.4)+k('M40 640q100-110 200-40t150-70','#5b6d82',2,.28,{c:'dr',s:st(14)});
 g+=k('M110 80q70 40 60 110M300 520q-60 50-30 120','#d6c08a',2,.5);
 g+=p('M-20 560l200-130 160 60-180 140z','#fff',.25,{c:'dr',s:st(16)})+p('M-20 600l200-130 160 60-180 140z','#a8b4c4',.14);
 g+=ci(90,140,60,'#fff',.22,{c:'br',s:st(10)})+dots(18,'#5b6d82',.3,147,20,370,80,700,1,2.4,'tw');
 return S(g);};
A.terrazzo=function(){var g='';
 g+=p('M0 540h390v240H0z','#e9e3d8',.9);
 var cs=['#c26a4a','#4f8a8b','#5a78aa','#8a8f8a','#d9a44a'];
 g+=rep(34,function(i){var r=R(149),x=R2(r()*380),y=R2(560+r()*200),w=R2(8+r()*12);return p('M'+x+' '+y+'l'+w+' '+R2(w*.5)+' -'+R2(w*.3)+' '+w+' -'+R2(w*.7)+' '+R2(w*.3)+'z',cs[i%5],.7,{});});
 g+=rep(16,function(i){var r=R(151),x=R2(r()*370),y=R2(120+r()*340);return ci(x,y,R2(3+r()*5),cs[i%5],.3,{c:'fl',s:st(R2(5+i%4),-i)});});
 g+=k('M0 540h390','#c26a4a',2,.3);
 return S(g);};
A.terracotta=function(){var g='';
 g+=p('M120 760q-22-90 10-130h110q32 40 10 130z','#b5532f',.85)+k('M132 660h110','#7c351d',3,.5)+rep(3,function(i){return k('M'+(140+i*32)+' 690v56','#7c351d',2,.25);});
 g+=p('M-10 700q60-40 90 10t60-6v90H-10z','#c26a4a',.7,{c:'dr',s:st(16)});
 g+=k('M250 300q-16 100 6 180M282 320q14 88-4 160','#d98a63',3,.6)+rep(5,function(i){return el(258+i*6,360+i*30,8,5,'#f4d9c0',.6);});
 g+=ci(300,150,42,'#fde68a',.3,{c:'br',s:st(8)})+dots(14,'#7c351d',.3,153,20,370,200,560,1,2.4,'fl');
 return S(g);};
/* ========== 织物肌理 ========== */
A.linen=function(){var g='';
 g+=k('M-10 150q200 26 400 0','#a88452',2,.6);
 g+=rep(3,function(i){return '<g class="sw" style="--d:'+(5+i*.8)+'s;--dl:-'+i+'s"><path d="M'+(84+i*110)+' 160l14 180h-70l14-180z" fill="'+['#fffdf6','#f3e6cf','#e8d9bd'][i]+'" fill-opacity=".85"/><path d="M'+(66+i*110)+' 316q32 22 64 0" stroke="#a88452" stroke-width="2" stroke-opacity=".4" fill="none"/></g>';});
 g+=ci(150,520,12,'#a88452',.5)+ci(150,520,4,'#fff',.8)+ci(240,560,12,'#c9aa7a',.5)+ci(240,560,4,'#fff',.8);
 g+=k('M40 640q160-30 310 0','#a88452',2,.3)+dots(16,'#a88452',.35,155,20,370,200,620,1,2.4,'fl');
 return S(g);};
A.denim=function(){var g='';
 g+=p('M120 220h150v180q-40 60-75 34-35 26-75-34z','#1b3559',.85)+k('M128 230h134v168q-34 50-67 30-33 20-67-30z','#8fb8e8',2,.5,{c:'dr',s:st(0)});
 g+='<path d="M136 240h118v158q-30 46-59 26-29 20-59-26z" fill="none" stroke="#dbeafe" stroke-opacity=".55" stroke-width="1.6" stroke-dasharray="6 6"/>';
 g+=k('M0 640q100-30 200 0t190-6','#8fb8e8',2,.3)+k('M0 680q120-24 210 2t180-4','#8fb8e8',2,.22);
 g+=facts();
 function facts(){var s='';s+=ci(140,232,6,'#c9a06a',.8)+ci(250,232,6,'#c9a06a',.8);for(var i=0;i<10;i++){s+=k('M'+(60+i*30)+' 700l'+((i%2)?8:-8)+' 26','#8fb8e8',1.2,.3);}return s;}
 g+=dots(18,'#cfe3ff',.5,157,20,370,80,600,.8,2.2,'tw');
 return S(g);};
A.xuan=function(){var g='';
 g+=rc(40,180,310,230,6,'#fdfbf3',.9)+rc(30,168,20,254,10,'#c9ad7a',.95)+rc(340,168,20,254,10,'#c9ad7a',.95);
 g+=k('M80 250h230M80 292h200M80 334h150','#6b5334',3,.35);
 g+=k('M40 560L230 470','#7a4b2a',7,.9)+p('M22 588l22-46 22 12-22 46z','#3b2413',.9)+k('M24 584q22-10 40-4','#f3e3d0',2,.5);
 g+=rc(300,600,40,40,4,'#b4473a',.85)+k('M310 612h20v16h-20zM316 608v24','#fdfbf3',2,.7);
 g+=dots(12,'#8a6b45',.35,159,20,370,200,600,1,2.4,'fl');
 return S(g);};
A.tracing=function(){var g='';
 g+=ci(120,280,90,'none',null)+'<circle cx="120" cy="280" r="90" fill="none" stroke="#6b7f95" stroke-opacity=".45" stroke-width="1.6"/>'+'<circle cx="120" cy="280" r="56" fill="none" stroke="#6b7f95" stroke-opacity=".3" stroke-width="1.2"/>';
 g+=k('M120 280L196 224','#6b7f95',2,.6)+k('M120 280l14 96','#6b7f95',2,.5);
 g+=p('M220 620l140 40-40 70-140-40z','#fff',.4)+k('M220 620l140 40-40 70-140-40z','#6b7f95',1.6,.5);
 g+=k('M70 600L210 470l16 16L86 620z','#9fb2c6',14,.5)+p('M198 456l30 30-16 16-30-30z','#6b7f95',.5);
 g+=k('M-20 520L410 380','#fff',30,.28,{c:'bm',s:st(7)})+dots(14,'#6b7f95',.3,161,20,370,120,600,1,2.4,'fl');
 return S(g);};
/* ========== 数字复古 ========== */
A.crt=function(){var g='';
 g+=rc(28,140,334,400,18,'#08120c',.96)+rc(48,160,294,340,10,'#04120a',1)+k('M48 170q147 26 294 0','#39ff88',2,.25);
 g+=rep(4,function(i){return rc(70,210+i*44,120+((i*67)%120),10,2,'#39ff88',.4,{c:'fk',s:st(R2(7+i),-i*2)});});
 g+=rc(120,420,26,14,2,'#39ff88',.75,{c:'fk',s:st(1.2)})+k('M160 440h90','#7dffb0',2,.4);
 g+=rc(48,150,294,4,0,'#7dffb0',.22,{c:'sc',s:st(6)})+ci(195,580,60,'#39ff88',.14,{c:'br',s:st(5)});
 g+=rc(0,700,390,80,0,'#030604',1)+dots(18,'#39ff88',.5,163,20,370,560,700,1,2.2,'tw');
 return S(g);};
A.pixel=function(){var g='';
 g+=rc(0,0,390,780,0,'#0b0b1a',0)+rep(9,function(i){return rc(i*46,660+((i%3)*10),40,40,0,i%3?'#151530':'#1d1d3c',.9);});
 g+=p('M150 300h18v18h18v18h18v36h18v18h-18v36h-18v18h-18v18h-36v-18h-18v-18h-18v-36h-18v-18h18v-36h18v-18h18z','#fb7185',.85,{c:'br',s:st(4)});
 g+=rc(60,200,80,24,0,'#4cc9f0',.45)+rc(76,176,48,24,0,'#4cc9f0',.35)+rc(250,240,60,18,0,'#ffd166',.4,{c:'fl',s:st(8)});
 g+=rep(10,function(i){return rc(40+i*32,140+((i*53)%200),10,10,0,'#ffd166',.5,{c:'tw',s:st(R2(2+i%3),-i*.4)});});
 g+=dots(20,'#c4b5fd',.55,165,20,370,380,640,1.6,2.6,'tw');
 return S(g);};
A.neon=function(){var g='';
 g+=k('M60 200l80 60-90 56 90 56-80 60','#ff2ea6',10,.55,{c:'fk',s:st(4)})+k('M60 200l80 60-90 56 90 56-80 60','#ffd1ef',3,.8,{c:'fk',s:st(4)});
 g+='<circle cx="290" cy="330" r="70" fill="none" stroke="#00e5ff" stroke-opacity=".5" stroke-width="10" class="fk" style="--d:5s"/>';
 g+='<circle cx="290" cy="330" r="70" fill="none" stroke="#cffcff" stroke-width="3" class="fk" style="--d:5s"/>';
 g+=k('M160 560q60-40 120 0t110-10','#00e5ff',6,.4,{c:'dr',s:st(9)})+ci(80,620,50,'#ff2ea6',.14,{c:'br',s:st(6)})+ci(310,620,50,'#00e5ff',.12,{c:'br',s:st(8)});
 g+=dots(26,'#ff8ad1',.7,167,20,370,80,640,1,2.6,'tw');
 return S(g);};
A.eink=function(){var g='';
 g+=rc(64,130,262,470,10,'#f4f4f0',.95)+k('M64 130h262v470H64z','#b9b9b4',2,.6);
 g+=k('M96 190h200M96 232h180M96 274h200M96 316h140M96 380h200M96 422h170M96 464h190','#333',3,.4);
 g+=p('M300 130v80l-16-20-16 20v-80z','#222',.75)+rc(88,540,150,14,7,'#555',.35)+rc(88,570,90,14,7,'#555',.25);
 g+=dots(26,'#333',.12,169,20,370,80,700,1,2.4,'tw')+k('M-20 640q120-30 220 0t210-6','#222',1.4,.16);
 return S(g);};
/* ========== 自然奇材 ========== */
A.obsidian=function(){var g='';
 g+=p('M-20 780V430l120-60 110 90 90-120 100 120v320z','#0b0c14',.95);
 g+=p('M100 370l110 90-70 120-90-70z','#161a2b',.9)+k('M100 370l110 90-70 120-90-70','#8b9cff',1.6,.35)+k('M210 460l90-120 100 120','#a9b4ff',1.4,.28);
 g+=rep(4,function(i){return '<ellipse cx="195" cy="'+(200+i*34)+'" rx="'+(150-i*26)+'" ry="'+(26-i*4)+'" fill="none" stroke="#8b9cff" stroke-opacity="'+(.2-i*.03)+'" stroke-width="1.2" class="br" style="--d:'+(6+i)+'s"/>';});
 g+=dots(24,'#c0c8ff',.75,171,20,370,60,400,.8,2.4,'tw')+ci(300,160,44,'#8b9cff',.12,{c:'br',s:st(7)});
 return S(g);};
A.stardust=function(){var g='';
 g+=rep(46,function(i){var a=i*.42,r=8+i*3.6;return ci(R2(195+Math.cos(a)*r*1.5),R2(300+Math.sin(a)*r),R2(1+i%3),i%3?'#c4b5fd':'#f0abfc',R2(.35+i%5*.1),{c:'tw',s:st(R2(2+i%4),-i*.2)});});
 g+=ci(195,300,30,'#c4b5fd',.2,{c:'br',s:st(6)})+k('M40 120L120 90','#e0f2fe',2,.4,{c:'bl',s:st(7)})+ci(120,90,3,'#fff',.9);
 g+=k('M250 170l44-22 40 16 36-26','#a5b4fc',1.2,.4)+rep(4,function(i){return ci([250,294,334,370][i],[170,148,164,138][i],2.6,'#e0f2fe',.85,{c:'tw',s:st(3,-i)});});
 g+=p('M-20 700q120-40 230 0t200-10v90H-20z','#0a0d1c',.9)+dots(40,'#fff',.8,173,0,390,10,660,.6,1.8,'tw');
 return S(g);};
A.ice=function(){var g='';
 g+=dots(24,'#9bd7ff',.9,175,10,380,180,640,.8,2.6,'tw');
 g+='<g class="br" style="--d:8s"><path d="M195 200l72 42v84l-72 42-72-42v-84z" fill="#cfeaff" fill-opacity=".5" stroke="#5aa9e6" stroke-opacity=".55" stroke-width="2"/><path d="M195 200v168M123 242l144 84M267 242l-144 84" stroke="#fff" stroke-opacity=".5" stroke-width="1.4" fill="none"/></g>';
 g+=flake(70,520,26,'#5aa9e6',.5,{c:'sp',s:st(60)})+flake(320,590,20,'#5aa9e6',.45,{c:'spr',s:st(70)})+flake(310,200,14,'#9bd7ff',.6,{c:'sp',s:st(50)});
 g+=p('M-20 700q110-34 220 4t210-8v84H-20z','#dcefff',.85)+ci(195,560,90,'#fff',.25,{c:'br',s:st(9)});
 return S(g);};
A.lava=function(){var g='';
 g+=ci(195,470,110,'#ff6b2c',.22,{c:'br',s:st(6)})+ci(195,470,60,'#ffb347',.38,{c:'br',s:st(4)});
 g+=p('M-20 760l170-290h90l170 290z','#140a08',.96)+p('M150 470h90l-45-50z','#ff6b2c',.7,{c:'fk',s:st(2.4)});
 g+=k('M195 480q-20 60-50 90t-30 80M210 500q16 56 44 80t24 70M150 600q-30 30-40 60','#ff8a3d',4,.65,{c:'bm',s:st(5)})+k('M195 480q-20 60-50 90t-30 80M210 500q16 56 44 80t24 70','#ffe08a',1.6,.6);
 g+=rep(14,function(i){var x=R2(60+(i*47)%270),y=R2(200+i*22);return ci(x,y,R2(1.4+i%3*.8),'#ffb347',.75,{c:'fl',s:st(R2(3+i%4),-i*.7)});});
 g+=rc(0,720,390,60,0,'#0c0505',1)+dots(12,'#ff6b2c',.5,177,20,370,560,720,1,2.2,'tw');
 return S(g);};
A.mossstone=function(){var g='';
 g+=el(180,700,150,40,'#c6d1bd',.8);
 g+=el(170,660,86,46,'#8d968a',.95)+el(170,648,86,42,'#a3ab9d',.95)+el(130,640,44,20,'#5b8a4e',.6);
 g+=el(180,596,58,32,'#9aa294',.95)+el(180,586,58,30,'#b1b8a8',.95)+el(160,578,30,14,'#5b8a4e',.6);
 g+=el(178,548,34,20,'#a3ab9d',.95)+el(172,542,20,10,'#6b9a5e',.6);
 g+=k('M290 690q10-50 28-70M300 690q-6-44-22-62M316 690q2-46 18-64','#4d7c42',2.4,.55,{c:'sw',s:st(5)})+ci(120,600,5,'#e0f2fe',.8,{c:'tw',s:st(3)})+tufts(5,650,700,'#4d7c42',.5,179);
 g+=ci(60,110,30,'#fffbe8',.45,{c:'br',s:st(9)})+dots(12,'#8fb07a',.4,181,20,370,120,520,1,2.4,'fl');
 return S(g);};
/* ========== 潮流实验 ========== */
A.memphis=function(){var g='';
 g+=ci(96,240,52,'none',null,{t:'rotate(-14 96 240)'})+k('M44 240a52 52 0 10104 0 52 52 0 10-104 0','#ff3d8b',7,.5,{c:'dr',s:st(12)});
 g+=p('M250 190l58 96h-116z','#00b8d9',.55,{c:'sw',s:st(8)})+p('M250 190l58 96h-116z','#00b8d9',0,{});
 g+=k('M40 400q26-26 52 0t52 0t52 0','#ffd166',6,.85,{c:'wv',s:st(9)});
 g+=rep(3,function(i){return rep(3,function(j){return ci(280+j*22,380+i*22,5,i%2?'#e11d48':'#00b8d9',.6);});});
 g+=rc(70,560,140,16,8,'#ff3d8b',.5,{c:'dr',s:st(10)})+rc(160,620,80,80,6,'none',null,{t:'rotate(16 200 660)'});
 g+=k('M160 620h80v80h-80z','#18181b',4,.35,{t:'rotate(16 200 660)'})+dots(20,'#18181b',.25,183,20,370,80,700,1.4,2.2,'tw');
 return S(g);};
A.vapor=function(){var g='';
 g+=ci(195,300,110,'#ff71ce',.16,{c:'br',s:st(8)})+ci(195,300,110,'#ff71ce',.5);
 g+=rep(6,function(i){return rc(90,236+i*24,210,7,0,'#12081f',.85);});
 g+=k('M60 620h270M40 660h310M20 700h350','#01cdfe',1.6,.3)+k('M195 560L90 700M195 560l70 140M195 560l-34 140M195 560l42 140','#ff71ce',1.4,.35);
 g+=k('M60 560q-6-70 10-110','#0b0512',8,.9)+k('M62 440q-34-10-48-36M64 440q30-16 42-44M60 470q-36 6-52-8M66 470q34 0 48-18','#0b0512',5,.9);
 g+=dots(22,'#ffd1ef',.7,185,20,370,80,520,1,2.6,'tw');
 return S(g);};
/* ========== 纹样图鉴 ========== */
A.dots=function(){var g='';
 g+=rep(3,function(i){var x=90+i*110,y=240-i*30,c=['#ec4899','#f472b6','#e11d48'][i];return '<g class="fl" style="--d:'+(6+i)+'s;--dl:-'+i+'s"><ellipse cx="'+x+'" cy="'+y+'" rx="26" ry="32" fill="'+c+'" fill-opacity=".45"/><path d="M'+(x-8)+' '+(y+62)+'l8 10 8-10" stroke="#be185d" stroke-width="2" fill="none"/></g>';});
 g+=rep(24,function(i){var a=i*.26;return ci(R2(195+Math.cos(a)*(120+i*4)),R2(520+Math.sin(a)*46),R2(2+i%3),'#ec4899',R2(.1+i%4*.05));});
 g+=dots(26,'#f472b6',.6,187,20,370,90,600,1,2.6,'tw')+k('M0 650h390','#ec4899',1.4,.2);
 return S(g);};
A.plaid=function(){var g='';
 g+=p('M70 180h250v300H70z','#f4eadf',.9)+k('M70 180h250v300H70z','#b45309',2,.4);
 g+=rep(6,function(i){return k('M'+(100+i*40)+' 180v300','#b45309',6,.28,{c:'dr',s:st(R2(10+i),-i)});});
 g+=rep(5,function(i){return k('M70 '+(220+i*50)+'h250','#d97706',7,.24,{c:'dr',s:st(R2(12+i*1.4),-i)});});
 g+=rep(7,function(i){return k('M'+(78+i*36)+' 480v26','#b45309',2,.5);});
 g+=k('M-20 620q120-30 220 2t210-8','#b45309',2,.3)+dots(16,'#b45309',.3,189,20,370,500,700,1,2.4,'fl');
 return S(g);};
A.stripes=function(){var g='';
 g+=p('M150 240h60l22 340h-104z','#2563eb',.55)+rep(5,function(i){return rc(141,300+i*60,76,26,2,'#fff',.7);});
 g+=p('M150 240l40-50 40 50z','#1e40af',.8)+ci(190,272,14,'#fde68a',.9,{c:'fk',s:st(4)});
 g+=wave(640,'#38bdf8',.35,7,18,{c:'wv',s:st(14)})+wave(700,'#2563eb',.35,8,14,{c:'wv',s:st(20,-4)});
 g+=k('M60 170q10-10 22 0M100 150q8-8 18 0M300 190q10-10 22 0','#2563eb',2,.5,{c:'fl',s:st(8)})+dots(18,'#93c5fd',.6,191,20,370,380,620,1,2.4,'tw');
 return S(g);};
A.checker=function(){var g='';
 g+=k('M140 150v330','#52525b',4,.7)+p('M140 150l150 26-150 30z','#18181b',.4,{c:'wv',s:st(10)});
 g+=rep(4,function(i){return rc(140+i*24,150+i*4,22,22,0,i%2?'#fff':'#18181b',.8);});
 g+=p('M-20 600h430v180H-20z','#f5f5f4',.45)+rep(8,function(i){return rc(i*52,600,26,26,0,i%2?'#18181b':'#fff',.75);});
 g+=rep(6,function(i){return rc(i*52,652,26,26,0,i%2?'#fff':'#18181b',.75);});
 g+=ci(300,300,44,'#52525b',.18,{c:'br',s:st(8)})+dots(14,'#18181b',.3,193,20,370,120,560,1,2.4,'tw');
 return S(g);};
A.herringbone=function(){var g='';
 g+=p('M-20 780V560L195 440l215 120v220z','#f0ebe3',.6);
 g+=rep(6,function(i){var y=470+i*44,w=215-i*4;return k('M195 '+y+'L'+(195-w)+' '+(y+44)+'M195 '+y+'L'+(195+w)+' '+(y+44),'#78716c',5,.25-i*.02,{c:'dr',s:st(R2(10+i),-i)});});
 g+=k('M-20 560L195 440l215 120','#78716c',2,.35)+dots(20,'#78716c',.3,195,20,370,80,520,1,2.4,'tw')+ci(80,180,50,'#a8a29e',.16,{c:'br',s:st(9)});
 return S(g);};
A.seigaiha=function(){var g='';
 g+=rep(9,function(i){var x=30+(i%3)*150+((i/3|0)%2)*75,y=560+((i/3|0))*70;return '<circle cx="'+x+'" cy="'+y+'" r="78" fill="none" stroke="#1d4ed8" stroke-opacity=".22" stroke-width="3"/><circle cx="'+x+'" cy="'+y+'" r="52" fill="none" stroke="#1d4ed8" stroke-opacity=".16" stroke-width="2.4"/>';});
 g+=p('M120 300q40-60 96-20l-14 34q-36-22-58 12z','#1d4ed8',.5,{c:'fl',s:st(8)})+k('M216 280v82','#1e40af',3,.4)+ci(150,296,4,'#fde68a',.9);
 g+=wave(430,'#60a5fa',.25,6,18,{c:'wv',s:st(15)})+dots(18,'#1d4ed8',.4,197,20,370,120,420,1,2.4,'tw');
 return S(g);};
A.lattice=function(){var g='';
 g+=rc(100,140,200,300,6,'#f7efe3',.55)+k('M100 140h200v300H100z','#8b5a2b',4,.7);
 g+=rep(4,function(i){return k('M'+(140+i*40)+' 140v300','#8b5a2b',3,.5);});
 g+=rep(5,function(i){return k('M100 '+(190+i*50)+'h200','#8b5a2b',3,.5);});
 g+=k('M-10 520q80-60 150-6M60 560q40-40 80-10','#4d7c42',4,.6)+rep(4,function(i){var q=[[46,470],[86,486],[120,516],[74,540]][i];return p('M'+q[0]+' '+q[1]+'q18-14 34 2-16 18-34-2z','#4d7c42',.55,{c:'tw',s:st(4,-i)});});
 g+=dots(16,'#8b5a2b',.3,199,20,370,480,700,1,2.4,'fl')+ci(300,200,36,'#f8fafc',.5,{c:'br',s:st(9)});
 return S(g);};
A.halftone=function(){var g='';
 g+=rep(70,function(i){var r=10+(i%5);return ci(30+(i%10)*38,170+Math.floor(i/10)*32,r,'#18181b',R2(.1+((i*37)%10)*.02));});
 g+=p('M230 240l40-70 22 56 70-10-34 54 58 44-70 6 6 70-62-40-40 62-8-70-70-8 54-46-36-60z','#f59e0b',.85,{c:'br',s:st(5)});
 g+=k('M200 460h150q40 0 40 40v40q0 40-40 40H200l-40 34 8-34q-30 0-30-40v-40q0-40 30-40z','#e11d48',3,.6);
 g+=k('M180 520h130M180 556h90','#e11d48',3,.5)+dots(20,'#f59e0b',.45,201,20,370,600,720,1,2.4,'tw');
 return S(g);};
A.snowflake=function(){var g='';
 g+=flake(110,220,56,'#0284c7',.5,{c:'sp',s:st(80)})+flake(290,320,40,'#0284c7',.45,{c:'spr',s:st(64)})+flake(180,480,26,'#60a5fa',.5,{c:'sp',s:st(48)});
 g+=fall(26,'#e0f2fe',.9,203,'dot')+p('M-20 700q110-40 220 4t210-10v90H-20z','#dbeafe',.85);
 g+=dots(22,'#7dd3fc',.6,205,20,370,80,600,1,2.4,'tw');
 return S(g);};
A.camouflage=function(){var g='';
 g+=rep(8,function(i){var x=R2(30+(i*67)%330),y=R2(180+((i*131)%380)),w=R2(60+(i*29)%80);return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+(w*.55)+'" fill="'+['#4d7c2f','#8aa85a','#6b7a4a'][i%3]+'" fill-opacity=".42" transform="rotate('+((i*37)%60)+' '+x+' '+y+')"/>';});
 g+=k('M-20 520q90-80 170-20M40 560q60-50 120-10','#3f6212',5,.5)+rep(5,function(i){var q=[[30,470],[80,430],[130,470],[170,520],[70,520]][i];return p('M'+q[0]+' '+q[1]+'q20-16 38 2-18 20-38-2z','#3f6212',.6,{c:'tw',s:st(4,-i)});});
 g+=p('M240 580q60-90 130-40-30 70-130 40z','#4d7c2f',.5)+k('M250 574q50-50 110-34','#3f6212',2,.4);
 g+=dots(14,'#8aa85a',.5,207,20,370,80,560,1,2.4,'fl');return S(g);};
A.circuit=function(){var g='';
 g+=rc(150,240,100,100,10,'#0c2b22',.95)+k('M150 240h100v100h-100z','#10b981',2,.5)+rep(4,function(i){return k('M'+(160+i*24)+' 300h-40v70','#10b981',2,.35);});
 g+=k('M80 200h70v40M120 380v60h120M250 290h70v70M290 200v-40h60M120 540h-60v70M300 410v90h-60','#34d399',2,.4);
 g+=rep(8,function(i){var q=[[80,200],[150,240],[120,440],[320,290],[290,160],[350,160],[60,610],[300,500]][i];return ci(q[0],q[1],4,'#6ee7b7',.8,{c:'tw',s:st(3,-i)});});
 g+=rc(0,660,390,120,0,'#05130f',.95)+k('M0 660h390','#10b981',1.6,.3)+dots(18,'#34d399',.4,209,20,370,80,660,1,2.2,'tw');
 return S(g);};
A.rain=function(){var g='';
 g+=rc(60,130,270,400,8,'#0e1826',.6)+k('M60 130h270v400H60z','#93c5fd',4,.45)+k('M195 130v400','#93c5fd',4,.4)+k('M60 330h270','#93c5fd',4,.4);
 g+=rep(16,function(i){var x=R2(70+(i*37)%250),y=R2(150+((i*91)%350));return k('M'+x+' '+y+'v'+(12+i%3*8),'#7dd3fc',1.8,R2(.3+(i%4)*.1));});
 g+=rep(8,function(i){var x=80+(i*41)%240,y=180+((i*77)%320);return ci(x,y,5,'#bfdbfe',.4,{c:'fl',s:st(6+i%4,-i)});});
 g+=rep(6,function(i){return ci(60+i*58,620+((i%2)*18),22,'#38bdf8',.1,{c:'tw',s:st(4,-i)});});
 g+=dots(22,'#7dd3fc',.6,211,20,370,80,700,1,2.6,'tw');
 return S(g);};
/* ========== 幻彩纹章 ========== */
A.zebra=function(){var g='';
 g+=p('M-20 780V400q60-50 130-10t120-70q70-40 160 20v440z','#f4f4f5',.9);
 g+=rep(6,function(i){return k('M'+(10+i*64)+' 780q10-120 '+(i%2?26:-18)+'-220t10-160','#18181b',10,.5,{c:'dr',s:st(R2(11+i),-i)});});
 g+=k('M300 560q-6 40 8 80M300 560q26 8 40-10M300 560q-30 6-42-14','#3f3f46',4,.6);
 g+=ci(300,560,16,'#18181b',.7)+k('M-20 640L100 520M40 640L160 520','#e4e4e7',2,.4);
 g+=dots(18,'#18181b',.25,213,20,370,80,560,1,2.4,'tw');
 return S(g);};
A.leopard=function(){var g='';
 g+=p('M-20 780V420q110-60 220 6t210-24v378z','#f5e6cf',.85);
 g+=rep(22,function(i){var x=R2(20+(i*53)%350),y=R2(430+((i*97)%300));return '<circle cx="'+x+'" cy="'+y+'" r="'+(6+i%4)+'" fill="none" stroke="#92400e" stroke-opacity=".6" stroke-width="2.4" class="br" style="--d:'+(5+i%5)+'s;--dl:-'+i*.3+'s"/>';});
 g+=k('M60 300q40-90 120-60-20 80-120 60z','#92400e',.4)+k('M62 296q50-60 108-48','#78350f',2,.4,{c:'sw',s:st(7)});
 g+=ci(300,180,42,'#fbbf24',.35,{c:'br',s:st(8)})+dots(16,'#92400e',.35,215,20,370,80,420,1,2.4,'tw');
 return S(g);};
A.tiedye=function(){var g='';
 g+=ci(195,360,140,'#8b5cf6',.2,{c:'br',s:st(12)})+ci(195,360,104,'none',null)+'<circle cx="195" cy="360" r="104" fill="none" stroke="#ec4899" stroke-opacity=".3" stroke-width="12"/>';
 g+=rep(3,function(i){return '<circle cx="195" cy="360" r="'+(74-i*22)+'" fill="none" stroke="'+['#c084fc','#f0abfc','#67e8f9'][i]+'" stroke-opacity=".35" stroke-width="9" class="br" style="--d:'+(6+i*2)+'s"/>';});
 g+=k('M195 260v200M95 360h200','#eff6ff',3,.6)+p('M195 200l18 40h-36zM195 520l18-40h-36z','#a855f7',.7);
 g+=dots(22,'#c4b5fd',.55,217,20,370,80,600,1,2.6,'tw');
 return S(g);};
A.kaleido=function(){var g='';g+='<g class="sp" style="--d:90s">';
 g+=rep(12,function(i){var a=i*Math.PI/6;return '<path d="M195 360L'+R2(195+Math.cos(a)*170)+' '+R2(360+Math.sin(a)*170)+'A170 170 0 0 1 '+R2(195+Math.cos(a+Math.PI/6)*170)+' '+R2(360+Math.sin(a+Math.PI/6)*170)+'z" fill="'+['#7c3aed','#06b6d4','#ec4899'][i%3]+'" fill-opacity=".14"/>';});
 g+=rep(12,function(i){var a=i*Math.PI/6;return ci(R2(195+Math.cos(a)*110),R2(360+Math.sin(a)*110),12,i%2?'#e0476a':'#06b6d4',.4);});
 g+='</g>'+ci(195,360,44,'#ede9fe',.7,{c:'br',s:st(7)})+ci(195,360,16,'#7c3aed',.8);
 g+=dots(18,'#c4b5fd',.5,219,20,370,60,700,1,2.4,'tw');
 return S(g);};
A.aztec=function(){var g='';
 g+=p('M74 700h242v22H74zM100 650h190v22H100zM130 606h130v22H130zM160 570h70v20h-70z','#b45309',.32);
 g+=p('M104 560l40-60h102l40 60z','#0f766e',.3);
 g+=ci(195,300,86,'#b45309',.16)+'<circle cx="195" cy="300" r="86" fill="none" stroke="#0f766e" stroke-opacity=".4" stroke-width="3" class="sp" style="--d:70s"/>';
 g+=rep(8,function(i){var a=i*Math.PI/4;return k('M'+R2(195+Math.cos(a)*40)+' '+R2(300+Math.sin(a)*40)+'L'+R2(195+Math.cos(a)*78)+' '+R2(300+Math.sin(a)*78),'#0f766e',4,.4);});
 g+=ci(195,300,26,'#b45309',.5)+ci(195,300,8,'#0f766e',.8)+dots(16,'#b45309',.35,221,20,370,80,560,1,2.4,'tw');
 return S(g);};
A.chevron=function(){var g='';
 g+=rep(4,function(i){var y=560+i*50;return k('M-20 '+(y+50)+'L60 '+y+'l70 50 70-50 70 50 70-50 70 50','#0d9488',10,.34-i*.06,{c:'dr',s:st(R2(9+i),-i)});});
 g+=p('M-20 780V520l80-90 76 90 74-60 70 60 70-80 60 80v260z','#0d9488',.2);
 g+=k('M120 220l40-60 40 60M100 320l60-90 60 90M180 250l24-36 24 36','#22c55e',6,.5,{c:'fl',s:st(7)});
 g+=dots(20,'#22c55e',.45,223,20,370,80,520,1,2.4,'tw');
 return S(g);};
A.starfield=function(){var g='';
 g+=rep(60,function(i){var a=i*.36,r=6+i*2.6;return ci(R2(195+Math.cos(a)*r*1.5),R2(340+Math.sin(a)*r),R2(1+i%3),i%4?'#c7d2fe':'#67e8f9',R2(.4+i%4*.12),{c:'tw',s:st(R2(2+i%3),-i*.2)});});
 g+=ci(195,340,24,'#a78bfa',.25,{c:'br',s:st(7)})+k('M40 130L140 96','#e0f2fe',2,.45,{c:'bl',s:st(6)})+ci(140,96,3,'#fff',.9);
 g+=dots(40,'#fff',.8,225,0,390,10,660,.6,1.6,'tw')+p('M-20 720q110-40 210 0t200-10v90H-20z','#060a16',.9);
 return S(g);};
A.neongrid=function(){var g='';
 g+=ci(195,300,100,'#f43f5e',.14)+'<circle cx="195" cy="300" r="98" fill="none" stroke="#f43f5e" stroke-opacity=".5" stroke-width="5" class="br" style="--d:7s"/>';
 g+=rep(7,function(i){return rc(70,236+i*18,250,8,0,'#070810',.9);});
 g+=k('M-20 700h430M-20 740h430','#22d3ee',1.6,.3)+rep(9,function(i){return k('M'+(30+i*44)+' 600L'+(195+(i-4)*120)+' 760','#f43f5e',1.4,.22);});
 g+=k('M-20 560h430','#22d3ee',2,.4)+p('M80 560h230l-20-40H108z','#0b0f18',.95)+ci(120,548,8,'#22d3ee',.9,{c:'fk',s:st(2)})+ci(280,548,8,'#f43f5e',.9,{c:'fk',s:st(2.4)});
 g+=dots(20,'#f43f5e',.5,227,20,370,80,520,1,2.4,'tw');
 return S(g);};
/* ========== 艺术画派 ========== */
A.bauhaus=function(){var g='';
 g+=ci(120,250,70,'#d92b2b',.8,{c:'dr',s:st(12)})+p('M200 340l120-110 90 110z','#1d4ed8',.75,{c:'sw',s:st(9)});
 g+=rc(60,430,90,200,0,'#0f766e',.7)+rep(3,function(i){return rc(180+i*46,430,30,120-((i*33)%60),0,i%2?'#d92b2b':'#111',.55,{c:'br',s:st(R2(5+i),-i)});});
 g+=k('M40 680h310','#111',5,.5)+ci(300,170,26,'#111',.75,{c:'fl',s:st(8)})+dots(14,'#111',.3,229,20,370,80,700,1,2.2,'tw');
 return S(g);};
A.mondrian=function(){var g='';
 g+=p('M60 160h270v440H60z','#f7f7f5',.9)+p('M60 160h120v180H60z','#d62828',.75)+p('M250 380h80v220h-80z','#003049',.7)+p('M180 560h70v40h-70z','#f2c14e',.85);
 g+=k('M60 160h270v440H60zM240 160v440M60 380h270M60 460h270M240 540h90','#111',9,.92);
 g+='<circle cx="330" cy="250" r="32" fill="none" stroke="#d62828" stroke-opacity=".6" stroke-width="6" class="fl" style="--d:9s"/>';
 g+=dots(12,'#111',.25,231,20,370,80,700,1,2.2,'tw');return S(g);};
A.popart=function(){var g='';
 g+=rep(60,function(i){var r=8+(i%5)*2;return ci(40+(i%10)*36,180+Math.floor(i/10)*40,r,'#00c2ff',R2(.08+((i*31)%8)*.02));});
 g+=p('M195 280l34 76 84-14-50 68 58 62-86 4 12 84-52-58-52 58 12-84-86-4 58-62-50-68 84 14z','#ff2d75',.8,{c:'br',s:st(5)});
 g+=k('M120 640h150q40 0 40 34v20q0 30-40 30H120l-34 26 6-26q-24 0-24-30v-20q0-34 24-34z','#111',4,.8)+k('M126 690h120M126 718h80','#111',4,.6);
 g+=dots(16,'#e11d48',.4,233,20,370,150,600,1,2.4,'tw');return S(g);};
A.ukiyoe=function(){var g='';
 g+=p('M-20 720q70-160 190-140 80 14 60 90-16 58-80 46 40-20 28-56-16-42-84-16Q40 660 10 780H-20z','#1d4e89',.75,{c:'dr',s:st(14)});
 g+=p('M150 700q60-90 130-60 60 24 40 80-12 40-54 30 26-12 14-36-14-26-56-8-34 16-50 64h-60z','#1d4e89',.5,{c:'dr',s:st(17,-4)});
 g+=rep(4,function(i){return k('M'+(90+i*46)+' '+(560+i*8)+'q-10-26-30-34M'+(100+i*46)+' '+(560+i*8)+'q4-24-8-40','#e0f2fe',4,.55,{c:'fl',s:st(R2(6+i),-i)});});
 g+=ci(120,240,52,'#c84b31',.85,{c:'br',s:st(10)})+p('M230 420l120-110 110 110z','#3f7d52',.5);
 g+=rc(0,740,390,40,0,'#0f2d4a',.9)+dots(14,'#e0f2fe',.5,235,20,370,80,520,1,2.4,'tw');return S(g);};
/* ========== 建筑与空间 ========== */
A.artdeco=function(){var g='';
 g+=rep(9,function(i){var a=Math.PI+i*Math.PI/8;return k('M195 560L'+R2(195+Math.cos(a)*150)+' '+R2(560+Math.sin(a)*150),'#d4af37',3,.4);});
 g+=rep(3,function(i){return k('M'+(195-(70+i*50))+' '+(600+i*36)+'h'+(140+i*100),'#d4af37',4,.45-i*.1);});
 g+=ci(195,560,26,'#f0d78c',.85,{c:'br',s:st(7)})+p('M195 200l40 80h-80z','#d4af37',.75,{c:'fl',s:st(8)});
 g+=k('M60 240h270M60 268h270','#d4af37',3,.4)+dots(20,'#f0d78c',.55,237,20,370,80,620,1,2.4,'tw');return S(g);};
A.blueprint=function(){var g='';
 g+=rep(9,function(i){return k('M'+(30+i*44)+' 120v560','#67e8f9',1,.12);})+rep(12,function(i){return k('M40 '+(130+i*48)+'h310','#67e8f9',1,.12);});
 g+=k('M90 420V300h120v120M90 420h180v140H90zM270 420v140M150 480h60v60h-60z','#93c5fd',3,.7);
 g+=k('M90 260h120M105 254v12M195 254v12M70 300v120M64 320h12M64 400h12','#67e8f9',2,.5);
 g+=k('M320 200l40 60-40 60','#67e8f9',3,.45,{c:'dr',s:st(9)})+ci(360,260,4,'#e0f2fe',.8,{c:'tw',s:st(3)})+dots(18,'#93c5fd',.5,239,20,370,80,640,1,2.2,'tw');return S(g);};
A.glassbrick=function(){var g='';
 g+=rc(40,160,310,360,8,'#bfe0f2',.35);
 g+=rep(4,function(i){return rep(6,function(j){var x=48+i*76,y=168+j*58;return rc(x,y,66,48,8,'#dbeeff',R2(.3+((i+j)%3)*.14))+'<path d="M'+(x+8)+' '+(y+8)+'l24-6" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/>';});});
 g+=k('M-20 600L410 440','#fff',28,.22,{c:'bm',s:st(7)})+k('M40 160h310v360H40z','#4b83a6',5,.5)+dots(16,'#8cc4e0',.5,241,20,370,100,700,1,2.4,'tw');return S(g);};
A.brutalist=function(){var g='';
 g+=p('M40 700V420h140v280z','#787f84',.8)+p('M200 700V300h150v400z','#8b9296',.85)+p('M90 420V560h70v140z','#26292b',.4);
 g+=p('M200 300h150l-40-40h-150z','#5e6468',.7)+k('M210 340v360M250 340v360M290 340v360M330 340v360','#26292b',2,.3);
 g+=k('M230 300v-70M250 300v-90M270 300v-60','#b91c1c',3,.5,{c:'sw',s:st(7)})+rc(0,700,390,80,0,'#1e2022',.9)+dots(14,'#cfd2d4',.35,243,20,370,80,560,1,2.2,'tw');return S(g);};
/* ========== 自然光影 ========== */
A.auroraflow=function(){var g='';
 g+=k('M-20 150q110-120 230-20t200-50','#2dd4bf',38,.24,{c:'dr',s:st(16)})+k('M-20 240q130-130 250-20t190-60','#a855f7',30,.2,{c:'dr',s:st(20,-4)})+k('M-20 330q120-100 240-10t180-40','#34d399',18,.16,{c:'dr',s:st(24)});
 g+=dots(44,'#e0f2fe',.8,245,0,390,10,400,.6,1.7,'tw');
 g+=p('M-20 600h430v180H-20z','#0a1622',.9)+k('M-20 620q120-30 220 4t210-8','#2dd4bf',2,.25,{c:'wv',s:st(14)})+k('M-20 660q130-24 230 4t180-6','#a855f7',2,.18,{c:'wv',s:st(18,-4)});
 g+=ci(195,650,70,'#2dd4bf',.08,{c:'br',s:st(8)});return S(g);};
A.sunsetcloud=function(){var g='';
 g+=ci(195,470,80,'#f97316',.35,{c:'br',s:st(9)})+ci(195,470,48,'#fdba74',.85);
 g+=cloud(50,260,90,'#fff1e6',.5,{c:'dr',s:st(17)})+cloud(240,210,80,'#fbcfe8',.4,{c:'dr',s:st(21,-4)})+cloud(130,340,70,'#fff7ed',.4,{c:'dr',s:st(25)});
 g+=k('M96 300q12-12 24 0M140 276q10-10 20 0M236 260q12-12 24 0','#c2410c',2.2,.5,{c:'fl',s:st(8)});
 g+=p('M-20 560q120-40 230 0t200-10v230H-20z','#9a3412',.4)+dots(18,'#fde68a',.7,247,20,370,480,620,.8,2,'tw');return S(g);};
A.biolum=function(){var g='';
 g+=p('M-20 780V520q120-40 230 4t200-14v270z','#031018',.9);
 g+=rep(22,function(i){var x=R2(10+(i*61)%370),y=R2(540+((i*97)%200));return ci(x,y,R2(2+i%3),i%3?'#22d3ee':'#34d399',R2(.3+i%4*.12),{c:'tw',s:st(R2(2.4+i%3),-i*.3)});});
 g+=k('M-20 500q120-30 230 2t200-10','#22d3ee',2.4,.25,{c:'wv',s:st(14)})+k('M-20 540q130-24 230 4t190-8','#34d399',2,.2,{c:'wv',s:st(18,-4)});
 g+='<g class="fl" style="--d:9s"><path d="M110 260a36 36 0 0136 36q0 40-36 72-36-32-36-72a36 36 0 0136-36z" fill="#22d3ee" fill-opacity=".24"/><path d="M110 368q-18 22-12 44M110 368q18 22 12 44" stroke="#34d399" stroke-width="2" stroke-opacity=".5" fill="none"/></g>';
 g+=rep(3,function(i){return p('M'+(230+i*44)+' '+(320+i*20)+'q22-12 40 0q-18 12-40 0z','#34d399',.4,{c:'fl',s:st(R2(6+i),-i)});});
 g+=dots(30,'#a5f3fc',.55,249,20,370,180,660,.8,2,'tw');return S(g);};
A.sunbeam=function(){var g='';
 g+=k('M60 -20L300 780h140L200 -20z','#fff9d6',60,.14,{c:'bm',s:st(6)})+k('M220 -20L380 780h80L300 -20z','#fff9d6',38,.1,{c:'bm',s:st(8)});
 g+=pineRow(6,660,700,'#23451f',.85,251)+p('M-20 690q110-40 220 0t210-10v100H-20z','#1c3a18',.85);
 g+=rep(18,function(i){return ci(R2(60+(i*59)%300),R2(120+i*26),R2(1.4+i%3*.7),'#fffde7',R2(.4+i%4*.14),{c:'fl',s:st(R2(4+i%4),-i*.5)});});
 g+=tufts(7,650,700,'#3f6b2f',.5,253)+dots(16,'#ffe08a',.5,255,20,370,120,560,1,2.4,'tw');return S(g);};
/* ========== 手账与纸张 ========== */
A.gridnote=function(){var g='';
 g+=rep(7,function(i){return k('M'+(40+i*50)+' 150v420','#e07a5f',1,.14);})+rep(9,function(i){return k('M40 '+(150+i*50)+'h350','#e07a5f',1,.14);});
 g+=rc(200,180,120,34,4,'#f9d9a8',.85,{t:'rotate(-7 260 197)'})+rc(70,560,150,60,10,'#cbd5e1',.9)+rc(84,552,54,24,8,'#94a3b8',1)+k('M110 590h70','#64748b',2,.6);
 g+=k('M90 250q60-30 90 30t80-10','#3d5a80',3,.6,{c:'dr',s:st(10)})+k('M110 240l-22 8 10 22','#3d5a80',3,.6)+p('M300 470q22-26 40 0-18 26-40 0z','#c25b4e',.65,{c:'tw',s:st(4)});
 g+=k('M250 380q30-24 50 0M290 350q20-10 40 0','#c25b4e',2.4,.5,{c:'fl',s:st(7)})+dots(14,'#3d5a80',.3,257,20,370,120,640,1,2.2,'tw');return S(g);};
A.sticky=function(){var g='';
 g+=rc(56,200,150,150,4,'#fef08a',.92,{t:'rotate(-6 131 275)'})+k('M78 250h100M78 280h80M78 310h96','#b45309',3,.35,{t:'rotate(-6 131 275)'});
 g+=rc(190,300,140,140,4,'#fbcfe8',.92,{t:'rotate(5 260 370)'})+k('M210 350h96M210 378h74','#be185d',3,.32,{t:'rotate(5 260 370)'});
 g+=rc(100,440,150,140,4,'#bae6fd',.9,{t:'rotate(-3 175 510)'})+k('M120 490h96M120 518h70','#0369a1',3,.32,{t:'rotate(-3 175 510)'});
 g+=rep(3,function(i){return ci(128+i*120,232+ (i%2)*40,7,'#eab308',.9)+ci(126+i*120,230+(i%2)*40,3,'#fff',.8);});
 g+=rc(270,180,44,16,3,'#f472b6',.7,{t:'rotate(-20 292 188)'})+dots(12,'#b45309',.3,259,20,370,120,640,1,2.2,'fl');return S(g);};
A.chalkboard=function(){var g='';
 g+=rc(30,140,330,420,8,'#0f1a16',.9)+rc(24,132,342,436,10,'none',null)+'<rect x="24" y="132" width="342" height="436" rx="10" fill="none" stroke="#8b5a2b" stroke-width="10" stroke-opacity=".85"/>';
 g+=k('M80 260q26-30 52 0t52 0','#f8fafc',4,.7,{c:'dr',s:st(9)})+k('M100 250l-16-14M136 250l16-14','#f8fafc',3,.6);
 g+=p('M250 230l16 32 36-4-26 24 12 34-34-20-34 20 12-34-26-24 36 4z','#fbbf24',.8,{c:'tw',s:st(5)});
 g+=k('M90 400q40 30 80 0M210 420q30-20 60 0t60 0','#f472b6',4,.55,{c:'fl',s:st(8)})+k('M110 480h160M110 520h110','#f8fafc',3,.4);
 g+=dots(20,'#e2e8f0',.4,261,20,370,120,620,1,2.4,'fl')+ci(80,600,30,'#f472b6',.1,{c:'br',s:st(8)});return S(g);};
A.cyanotype=function(){var g='';
 g+=rc(0,0,390,780,0,'#0b2b54',.55)+rc(50,160,170,200,4,'#0d1f3a',.6)+k('M50 160h170v200H50z','#93c5fd',4,.6);
 g+=p('M120 340q-26-50 14-80 40 30 14 80z','#e0f2fe',.5)+k('M134 340v-70M134 300l-20-16M134 290l22-18M134 318l-24-20M134 310l26-20','#e0f2fe',2,.6);
 g+=rc(230,360,130,160,4,'#0d1f3a',.5)+k('M230 360h130v160H230z','#93c5fd',4,.55)+k('M250 460q40-50 90-10','#bfdbfe',3,.5);
 g+=rep(4,function(i){var q=[[64,174],[206,174],[64,346],[206,346]][i];return p('M'+q[0]+' '+q[1]+'l26 0-26 26z','#e0f2fe',.4);});
 g+=rc(240,150,80,18,3,'#93c5fd',.5,{t:'rotate(8 280 159)'})+dots(20,'#bfdbfe',.5,263,20,370,80,660,1,2.2,'tw');return S(g);};
/* ========== 潮流肌理 ========== */
A.claymorph=function(){var g='';
 g+=el(120,300,90,74,'#e9d5ff',.85,{c:'br',s:st(9)})+el(112,288,48,26,'#f5f0ff',.7)+ci(96,292,8,'#7c3aed',.6)+ci(140,292,8,'#7c3aed',.6)+k('M100 322q22 18 44 0','#7c3aed',4,.6);
 g+=el(290,460,70,58,'#fbcfe8',.8,{c:'fl',s:st(8)})+el(284,450,34,18,'#fff1f8',.6)+ci(320,560,34,'#ddd6fe',.75,{c:'fl',s:st(10,-3)});
 g+=rep(6,function(i){return ci(60+i*58,660+((i%2)*16),R2(10+i%4*4),['#c4b5fd','#f9a8d4','#a5b4fc'][i%3],.55,{c:'br',s:st(R2(4+i%3),-i)});});
 g+=k('M-20 620q110 30 210-10t200 10','#a78bfa',14,.16)+dots(16,'#a78bfa',.4,265,20,370,80,620,1,2.4,'tw');return S(g);};
A.neumorph=function(){var g='';
 g+=rc(70,220,250,140,34,'#e4e7ec',1)+k('M70 254v-0M70 240q0-20 20-20h210q20 0 20 20','#fff',4,.7,{t:'translate(-2 -2)'})+k('M70 360h250','#b9c0cc',4,.5,{t:'translate(2 2)'});
 g+=ci(120,290,26,'#4f6ef7',.85)+ci(114,284,9,'#c7d2fe',.6)+rc(180,278,100,20,10,'#d7dbe3',1)+ci(270,288,14,'#fff',.9);
 g+=rc(110,440,170,90,26,'#e4e7ec',1)+k('M120 520h150','#b9c0cc',4,.45)+rc(140,462,50,46,20,'#7c93ff',.8,{c:'br',s:st(6)})+ ci(214,485,16,'#cbd5e1',1);
 g+=dots(14,'#4f6ef7',.3,267,20,370,80,660,1,2.2,'tw');return S(g);};
A.laser=function(){var g='';
 g+=k('M-20 500q120-200 250-60t180-140','#ff5ea8',26,.3,{c:'dr',s:st(13)})+k('M-20 540q140-180 260-40t170-120','#22d3ee',20,.26,{c:'dr',s:st(17,-4)})+k('M-20 460q110-160 240-30t190-110','#a3e635',12,.2,{c:'dr',s:st(21)});
 g+=p('M60 220l120-40 20 130-120 40z','#fff',.3)+k('M60 220l120-40 20 130-120 40z','#fff',2,.6)+k('M60 220l20 130M180 180l20 130','#e9d5ff',1.6,.5);
 g+=star(300,600,26,'#fff',.85,{c:'br',s:st(5)})+star(120,620,14,'#22d3ee',.85,{c:'tw',s:st(4)})+dots(26,'#e9d5ff',.6,269,20,370,80,660,1,2.4,'tw');return S(g);};
A.vhs=function(){var g='';
 g+=rc(50,180,290,220,6,'#0b0716',.9)+k('M50 180h290v220H50z','#ff4fd8',2,.5);
 g+=rep(5,function(i){return rc(60,210+i*38,60+((i*67)%200),14,2,i%2?'#38e8ff':'#ff4fd8',.35,{c:'dr',s:st(R2(3+i),-i)});});
 g+=p('M150 470l80 40-80 40z','#38e8ff',.8,{c:'fk',s:st(2.4)})+k('M250 480h70M250 510h46','#ff4fd8',4,.55,{c:'fk',s:st(3)});
 g+=rc(0,620,390,6,0,'#38e8ff',.3,{c:'sc',s:st(5)})+rc(0,700,390,80,0,'#0d0916',.95)+dots(22,'#ff4fd8',.55,271,20,370,80,600,1,2.4,'tw');return S(g);};
/* ========== 大师画作 ========== */
A.starrynight=function(){var g='';
 g+=k('M30 200q60-70 130-30M140 160q70-40 130 20M60 300q80-50 150 0t130-30','#38bdf8',8,.35,{c:'dr',s:st(16)});
 g+=k('M180 120q40-26 70 6t-30 44-46-24 20-34','#facc15',6,.55,{c:'sp',s:st(26)})+rep(6,function(i){var q=[[70,160],[120,220],[250,140],[300,210],[340,130],[210,250]][i];return ci(q[0],q[1],9,'#fde047',.8,{c:'tw',s:st(R2(3+i*.5),-i)});});
 g+=p('M20 700q40-150 80-120t50 90q30-70 70-40t50 70z','#0b1b2a',.9)+p('M-20 700q80-60 180-30t250-10v120H-20z','#0d2137',.9);
 g+=ci(120,620,26,'#fde047',.7,{c:'br',s:st(7)})+dots(34,'#93c5fd',.6,261,20,370,60,560,.8,2.2,'tw');return S(g);};
A.scream=function(){var g='';
 g+=k('M-20 180q120-70 200 0t130 60M-20 260q130-60 210 10t120 40M-20 340q120-50 200 10t140 30','#f97316',16,.3,{c:'dr',s:st(16)});
 g+=k('M-20 220q130-60 200 0t150 50','#38bdf8',10,.26,{c:'dr',s:st(20,-4)})+k('M-20 300q130-60 210 10t120 40','#fb7185',8,.2,{c:'dr',s:st(24)});
 g+=p('M-20 780V620l180-90 250 40v210z','#2a1f16',.85)+k('M-20 620L160 530l290 40','#1a120c',10,.8);
 g+=p('M250 560q-16-40 14-52 12-30 44-20 30 10 22 46 18 26-8 42-26 14-52 6-16-6-20-22z','#111827',.85)+ci(292,520,5,'#fde68a',.9)+ci(324,520,5,'#fde68a',.9)+ci(340,690,30,'#f97316',.12,{c:'br',s:st(8)});
 g+=dots(20,'#fdba74',.5,273,20,370,80,560,1,2.4,'tw');return S(g);};
A.sunflowers=function(){var g='';
 g+=p('M150 420h100l-14 190h-72z','#c98a2e',.85)+k('M150 420h100','#8a5a1b',4,.6)+k('M160 620h80','#8a5a1b',6,.5);
 g+=rep(5,function(i){var x=120+i*40,y=[300,250,320,270,340][i];var s='';s+=k('M195 560Q'+((195+x)/2)+' '+(400+i*40)+' '+x+' '+y,'#5a7f3c',4,.65);s+='<g class="sw" style="--d:'+(5+i*.6)+'s;--dl:-'+i+'s">';for(var j=0;j<10;j++){var a=j*Math.PI/5;s+=ci(R2(x+Math.cos(a)*20),R2(y+Math.sin(a)*20),7,'#facc15',.85);}s+=ci(x,y,12,'#8a5a1b',.9)+'</g>';return s;});
 g+=k('M-20 700q120-30 220 0t210-10','#c98a2e',2,.3)+dots(16,'#facc15',.5,275,20,370,80,620,1,2.4,'tw');return S(g);};
A.waterlilies=function(){var g='';
 g+=k('M-20 260q60-90 140-40M40 300q50-70 120-30','#4f8f86',6,.4,{c:'sw',s:st(9)})+k('M60 340q60-40 110-10','#4f8f86',4,.35);
 g+=p('M-20 620h430v180H-20z','#2f6b63',.5)+p('M-20 560q120-40 230 0t200-10v60H-20z','#3f8f86',.4);
 g+=rep(5,function(i){var x=60+i*72,y=620+((i%2)*40);return '<ellipse cx="'+x+'" cy="'+y+'" rx="34" ry="13" fill="#4f8f86" fill-opacity=".75" class="fl" style="--d:'+(6+i)+'s;--dl:-'+i+'s"/><path d="M'+(x-12)+' '+y+'h24" stroke="#e9f5ef" stroke-width="2" stroke-opacity=".5"/>';});
 g+=rep(3,function(i){var x=120+i*90,y=600-i*16;return ci(x,y,14,'#f0abfc',.8,{c:'br',s:st(7+i)})+ci(x,y,5,'#fef3c7',.9);});
 g+=dots(22,'#e9f5ef',.55,277,20,370,120,540,1,2.4,'tw');return S(g);};
A.klimt=function(){var g='';
 g+=rep(10,function(i){return rep(6,function(j){var x=30+i*34,y=180+j*62;return rc(x,y,28,26,2,(i+j)%3?'#eab308':'#78350f',(i+j)%3?.5:.35)+'<circle cx="'+(x+14)+'" cy="'+(y+13)+'" r="6" fill="none" stroke="#fde68a" stroke-opacity=".6" stroke-width="1.6"/>';});});
 g+=k('M195 560q-10-90-70-140M195 560q20-110 90-150M195 560q-40-80-40-180','#3f2b0a',9,.85,{c:'sw',s:st(8)});
 g+=rep(5,function(i){var q=[[110,410],[150,390],[270,400],[250,440],[130,470]][i];return p('M'+q[0]+' '+q[1]+'q22-22 44 0-22 22-44 0z','#f59e0b',.65,{c:'tw',s:st(4,-i)});});
 g+=k('M-20 620q120-40 230 0t200-10','#eab308',4,.45)+dots(22,'#fde68a',.6,279,20,370,80,620,1,2.4,'tw');return S(g);};
A.greatwave=function(){var g='';
 g+=p('M-20 780V430q90-90 190-40 70 36 46 110-18 56-80 44 44-18 34-56-14-44-84-24Q60 490 20 780z','#1d4e89',.8,{c:'dr',s:st(13)});
 g+=rep(5,function(i){return k('M'+(70+i*34)+' '+(430+i*10)+'q-14-26-38-30M'+(80+i*34)+' '+(430+i*10)+'q6-24-8-40','#e0f2fe',5,.6,{c:'fl',s:st(R2(6+i),-i)});});
 g+=p('M230 440l90-90 90 90z','#1e3a5f',.65)+p('M296 396l24-46 24 46z','#e0f2fe',.7)+ci(90,150,40,'#f8fafc',.35,{c:'br',s:st(9)});
 g+=dots(26,'#e0f2fe',.6,281,20,370,120,560,1,2.4,'tw');return S(g);};
A.impression=function(){var g='';
 g+=ci(120,300,46,'#f97316',.6,{c:'br',s:st(8)})+ci(120,300,20,'#fbbf24',.9);
 g+=k('M100 380q10-16 0-30M116 400q12-18 2-34M140 390q10-16 0-30','#fdba74',6,.4,{c:'dr',s:st(12)});
 g+=k('M-20 520q120-24 220 4t210-8','#64748b',10,.3,{c:'wv',s:st(16)})+k('M-20 580q130-20 230 6t190-10','#475569',14,.26,{c:'wv',s:st(20,-4)});
 g+=p('M60 560h90l-14 30h-62z','#334155',.85)+k('M105 560v-56','#334155',3,.7)+p('M280 570h80l-12 26h-56z','#475569',.7);
 g+=dots(22,'#e2e8f0',.5,283,20,370,80,640,1,2.4,'tw');return S(g);};
A.poppies=function(){var g='';
 g+=rep(5,function(i){return k('M'+(30+i*88)+' '+(700)+'q-10-60 '+(i%2?16:-14)+'-120','#4d7c0f',4,.6,{c:'sw',s:st(R2(6+i),-i)});});
 g+=rep(8,function(i){var x=30+i*48,y=[560,620,590,660,600,640,570,610][i];return '<g class="sw" style="--d:'+(4+i*.4)+'s;--dl:-'+i+'s"><circle cx="'+x+'" cy="'+y+'" r="16" fill="#dc2626" fill-opacity=".75"/><circle cx="'+x+'" cy="'+y+'" r="6" fill="#1c1917" fill-opacity=".8"/></g>';});
 g+=cloud(80,220,80,'#fff',.45,{c:'dr',s:st(16)})+cloud(270,180,70,'#f8fafc',.4,{c:'dr',s:st(20,-4)});
 g+=p('M-20 700h430v100H-20z','#4d7c0f',.35)+dots(20,'#ea580c',.5,285,20,370,500,680,1,2.4,'tw');return S(g);};
/* ========== 高级质感 ========== */
A.silk=function(){var g='';
 g+=k('M-20 300q120-120 240-20t190-60','#e8d7a8',40,.4,{c:'dr',s:st(14)})+k('M-20 380q140-100 250-10t170-50','#c9a227',26,.28,{c:'dr',s:st(18,-4)})+k('M-20 230q110-100 230-10t190-50','#fff8e6',14,.4,{c:'dr',s:st(16,-2)});
 g+=ci(120,590,44,'#c9a227',.22,{c:'br',s:st(8)})+ci(120,590,18,'#8a6d16',.5)+k('M120 610q-16 60-6 90M132 610q10 54 4 82','#c9a227',4,.6,{c:'sw',s:st(7)});
 g+=dots(20,'#fff8e6',.6,287,20,370,80,640,1,2.4,'tw');return S(g);};
A.velvet=function(){var g='';
 g+=rep(7,function(i){return k('M'+(40+i*52)+' 60q'+((i%2)?26:-26)+' 220 0 420','#3b4a86',26,.3,{c:'dr',s:st(R2(11+i),-i)});});
 g+=k('M-20 520q120-60 240 0t190-20','#1a2444',30,.6)+k('M-20 540q120-56 240 0t190-20','#7c8cff',4,.4,{c:'wv',s:st(14)});
 g+=k('M300 540q-6 60 6 96','#a78bfa',6,.7,{c:'sw',s:st(6)})+rep(5,function(i){return k('M'+(292+i*6)+' '+(660+i*8)+'l6 40','#a78bfa',3,.55,{c:'sw',s:st(6,-i*.3)});});
 g+=dots(22,'#c7d2fe',.5,289,20,370,80,560,1,2.4,'tw');return S(g);};
A.enamel=function(){var g='';
 g+=p('M180 240q60-40 100 20 26 36-58 150-84-114-58-150 16-40 16-20z','#2f6fed',.8,{c:'br',s:st(9)});
 g+=k('M170 300q20-46 62-40','#7cb2ff',6,.7)+k('M170 300q20-46 62-40','#e0edff',2.4,.9)+ci(290,470,14,'#2f6fed',.6,{c:'fl',s:st(8)})+ci(110,520,10,'#7cb2ff',.6,{c:'fl',s:st(10,-3)});
 g+=k('M70 640q120-30 240 0','#2f6fed',5,.5)+rep(5,function(i){return k('M'+(90+i*48)+' 650v24','#2f6fed',3,.4);});
 g+=dots(22,'#7cb2ff',.55,291,20,370,80,620,1,2.4,'tw');return S(g);};
A.onyx=function(){var g='';
 g+=el(195,340,110,140,'#08080b',.95)+k('M125 240q90-70 170 0','#9ca3af',3,.55)+k('M110 420q80 80 180 10','#6b7280',2,.4);
 g+=ci(160,290,40,'#e5e7eb',.16,{c:'br',s:st(9)})+k('M120 500q100 30 160-40','#e5e7eb',2,.35,{c:'dr',s:st(12)});
 g+=star(310,200,16,'#e5e7eb',.7,{c:'tw',s:st(4)})+dots(24,'#e5e7eb',.45,293,20,370,80,640,1,2.2,'tw');return S(g);};
A.rosegold=function(){var g='';
 g+='<circle cx="150" cy="330" r="70" fill="none" stroke="#c0785f" stroke-opacity=".7" stroke-width="14" class="br" style="--d:9s"/>';
 g+='<circle cx="236" cy="400" r="56" fill="none" stroke="#e8b19a" stroke-opacity=".65" stroke-width="12" class="fl" style="--d:10s"/>';
 g+=ci(150,330,14,'#fff3ef',.9,{c:'tw',s:st(4)})+rep(5,function(i){var r=R(295),x=R2(40+r()*310),y=R2(180+r()*360);return p('M'+x+' '+y+'q14-12 26 4-12 14-26-4z','#e8b19a',.6,{c:'fl',s:st(R2(6+i),-i)});});
 g+=dots(18,'#e8b19a',.5,297,20,370,80,640,1,2.4,'tw');return S(g);};
A.graphite=function(){var g='';
 g+=p('M60 620l180-360 40 20-180 360z','#4b5563',.55)+p('M240 260l30-60 30-10-20 50z','#374151',.7);
 g+=rep(5,function(i){return k('M'+(50+i*22)+' 640q60-20 120 0','#4b5563',2,.35,{c:'dr',s:st(R2(9+i),-i)});});
 g+=rep(4,function(i){return rc(230+i*30,180+((i*37)%80),8,90,3,'#9aa3b2',.5,{c:'fl',s:st(R2(6+i),-i)});});
 g+=dots(22,'#4b5563',.35,299,20,370,80,640,1,2.4,'tw');return S(g);};
A.emerald=function(){var g='';
 g+=p('M140 300h110l60 70-70 150h-90l-70-150z','#10b981',.55,{c:'br',s:st(8)})+k('M140 300h110l60 70-70 150h-90l-70-150z','#34d399',3,.7)+k('M140 300l60 70 50-70M200 370v150M130 370h140','#a7f3d0',2,.5);
 g+=star(310,260,18,'#a7f3d0',.8,{c:'tw',s:st(4)})+star(90,470,12,'#34d399',.7,{c:'tw',s:st(5,-2)})+ci(195,370,90,'#34d399',.1,{c:'br',s:st(9)});
 g+=dots(22,'#6ee7b7',.5,301,20,370,80,640,1,2.4,'tw');return S(g);};
A.sapphire=function(){var g='';
 g+=ci(195,340,96,'#3b82f6',.5,{c:'br',s:st(8)})+k('M195 244a96 96 0 100 192 96 96 0 000-192','#60a5fa',3,.7)+k('M195 280l54 60-54 60-54-60z','#93c5fd',2,.6)+k('M141 340h108M195 280v120','#dbeafe',1.6,.5);
 g+=star(195,340,30,'#e0f2fe',.85,{c:'tw',s:st(4)})+star(310,220,12,'#93c5fd',.7,{c:'tw',s:st(5,-2)})+ci(90,480,10,'#60a5fa',.6,{c:'fl',s:st(9)});
 g+=dots(22,'#93c5fd',.5,303,20,370,80,640,1,2.4,'tw');return S(g);};
A.opal=function(){var g='';
 g+=el(195,350,96,124,'#e9e3ff',.7,{c:'br',s:st(9)})+k('M195 226a96 124 0 100 248 96 124 0 000-248','#8b5cf6',2.4,.6);
 g+=rep(7,function(i){var r=R(305),x=R2(120+r()*150),y=R2(260+r()*180);return el(x,y,R2(10+r()*18),R2(7+r()*12),['#f0abfc','#67e8f9','#fde68a','#a7f3d0'][i%4],.55,{c:'tw',s:st(R2(4+i%3),-i)});});
 g+=ci(160,300,26,'#fff',.6,{c:'fl',s:st(8)})+dots(20,'#c4b5fd',.5,307,20,370,80,640,1,2.4,'tw');return S(g);};
A.bronze=function(){var g='';
 g+=ci(195,340,90,'#c98f52',.55,{c:'br',s:st(9)})+ci(195,340,90,'none',null)+'<circle cx="195" cy="340" r="90" fill="none" stroke="#e7c08a" stroke-opacity=".7" stroke-width="6"/>';
 g+=p('M195 300l30 42-30 42-30-42z','#15100b',.7)+k('M195 320v44M175 342h40','#e7c08a',3,.7);
 g+=rep(6,function(i){var a=-Math.PI/2+i*Math.PI/3;var x=R2(195+Math.cos(a)*116),y=R2(340+Math.sin(a)*116);return p('M'+x+' '+y+'q16-10 26 6-16 12-26-6z','#c98f52',.6,{c:'tw',s:st(R2(4+i%3),-i)});});
 g+=dots(20,'#e7c08a',.5,309,20,370,80,640,1,2.4,'tw');return S(g);};
A.cloudjade=function(){var g='';
 g+=rc(140,250,110,140,40,'#5f9183',.55,{c:'br',s:st(9)})+ci(195,310,18,'#eef3ef',.8)+k('M150 300q30-30 60-10t40-20','#a7c9bb',3,.6);
 g+=k('M195 390q-14 60-4 96M208 390q10 52 4 88','#5f9183',5,.7,{c:'sw',s:st(7)})+rep(5,function(i){return k('M'+(190+i*4)+' '+(486+i*10)+'l6 34','#5f9183',3,.55,{c:'sw',s:st(7,-i*.3)});});
 g+=cloud(90,560,80,'#5f9183',.3,{c:'dr',s:st(16)})+dots(20,'#a7c9bb',.5,311,20,370,80,620,1,2.4,'tw');return S(g);};
A.noirgold=function(){var g='';
 g+=k('M50 160h290v420H50z','#d4af37',3,.65)+k('M70 180h250v380H70z','#d4af37',1.4,.4);
 g+=k('M50 160h70v70M340 160h-70v70M50 580h70v-70M340 580h-70v-70','#d4af37',4,.8);
 g+=rep(9,function(i){return k('M'+(84+i*28)+' 360l14-20 14 20-14 20z','#d4af37',1.6,.4,{c:'dr',s:st(R2(10+i),-i)});});
 g+=ci(195,270,42,'#d4af37',.14,{c:'br',s:st(7)})+dots(22,'#f0d78c',.55,313,20,370,80,640,1,2.4,'tw');return S(g);};
/* ========== 氛围光感 ========== */
A.dawn=function(){var g='';
 g+=ci(195,520,110,'#f59e0b',.24,{c:'br',s:st(9)})+ci(195,520,60,'#fde68a',.85);
 g+=rep(9,function(i){var a=Math.PI+0.2+i*Math.PI/11;return k('M195 520L'+R2(195+Math.cos(a)*210)+' '+R2(520+Math.sin(a)*210),'#fbbf24',3,.22,{c:'dr',s:st(R2(12+i),-i)});});
 g+=p('M-20 640q120-50 230-10t200-20v150H-20z','#b45309',.35)+p('M-20 700q130-40 240 0t190-16v90H-20z','#7c2d12',.4);
 g+=k('M96 300q12-12 24 0M140 276q10-10 20 0M236 260q12-12 24 0','#c2410c',2.2,.45,{c:'fl',s:st(8)})+dots(18,'#fde68a',.6,315,20,370,120,560,1,2.4,'tw');return S(g);};
A.dusk=function(){var g='';
 g+=ci(195,420,90,'#a78bfa',.24,{c:'br',s:st(10)})+ci(195,420,48,'#f472b6',.5);
 g+=dots(40,'#e9d5ff',.7,317,0,390,20,440,.6,1.8,'tw');
 g+=p('M-20 780V600h50v-70h60v40h50v-90h70v60h50v-40h70v70h40v140z','#14101f',.92);
 g+=rep(6,function(i){return rc(40+i*58,640-((i*37)%40),10,12,2,'#fbd38d',.6,{c:'tw',s:st(R2(2.6+i%3),-i*.4)});});
 g+=dots(18,'#c084fc',.45,319,20,370,500,700,1,2.4,'tw');return S(g);};
A.misty=function(){var g='';
 g+=p('M-20 520q100-60 200-20t210-30v90H-20z','#9fb2c6',.35,{c:'dr',s:st(18)})+p('M-20 600q120-40 220-10t190-20v90H-20z','#b8c7d4',.35,{c:'dr',s:st(22,-4)});
 g+=p('M-20 660h430v120H-20z','#8fa1b3',.4)+k('M60 460q50-70 120-40t90-20','#6b7f95',4,.35,{c:'dr',s:st(20)})+k('M250 470q40-50 90-30','#6b7f95',3,.3,{c:'dr',s:st(24,-6)});
 g+=p('M34 470h150l30 50H24z','#5b6d80',.4,{c:'dr',s:st(26)});
 g+=rep(12,function(i){return k('M'+R2(30+(i*43)%340)+' '+R2(140+i*22)+'l-6 20','#9fb2c6',1.6,.35,{c:'fa',s:st(R2(7+i%3),-i)});});
 g+=dots(14,'#eef1f4',.5,321,20,370,80,620,1,2.4,'tw');return S(g);};
A.glowlight=function(){var g='';
 g+=ci(195,300,120,'#f59e0b',.16,{c:'br',s:st(10)})+ci(195,300,66,'#fde68a',.5,{c:'br',s:st(7)})+ci(195,300,34,'#fff7e6',.8);
 g+=rep(8,function(i){var a=i*Math.PI/4;return k('M'+R2(195+Math.cos(a)*80)+' '+R2(300+Math.sin(a)*80)+'L'+R2(195+Math.cos(a)*130)+' '+R2(300+Math.sin(a)*130),'#fbbf24',3,.18,{c:'dr',s:st(R2(11+i),-i)});});
 g+=rep(22,function(i){var r=R(323),x=R2(20+r()*350),y=R2(120+r()*500);return ci(x,y,R2(1.4+r()*2.4),'#fffbe8',R2(.3+r()*.4),{c:'fl',s:st(R2(5+r()*5),-R2(r()*8))});});
 g+=p('M-20 700q120-40 230 0t200-10v90H-20z','#f59e0b',.14)+dots(16,'#fde68a',.5,325,20,370,80,640,1,2.4,'tw');return S(g);};
A.rose=function(){var g='';
 g+=ci(310,130,44,'#fda4af',.26,{c:'br',s:st(9)})+ci(310,130,26,'#ffe4e6',.55);
 g+=rep(3,function(i){var x=[110,220,150][i],y=[430,500,580][i];var s='';for(var j=3;j>0;j--){s+='<circle cx="'+x+'" cy="'+y+'" r="'+(j*14)+'" fill="none" stroke="'+['#e11d48','#fb7185','#fecdd3'][i]+'" stroke-opacity=".55" stroke-width="5" class="br" style="--d:'+(6+i+j)+'s;--dl:-'+i+'s"/>';}s+=ci(x,y,7,'#9f1239',.6)+k('M'+x+' '+(y+40)+'v60','#4c0519',4,.55);return s;});
 g+=fall(9,'#fb7185',.65,327,'petal')+dots(30,'#fecdd3',.5,329,0,390,20,400,.6,1.8,'tw');return S(g);};
A.deepsea=function(){var g='';
 g+=p('M-20 500q120-30 230 4t200-14v270H-20z','#031620',.9)+p('M-20 660q130-30 240 4t190-10v120H-20z','#02101a',.95);
 g+=rep(4,function(i){return k('M'+(60+i*42)+' 340q16-40 '+(i%2?10:-10)+'-70','#22d3ee',4,.3,{c:'sw',s:st(R2(6+i),-i)});});
 g+=rep(3,function(i){return p('M'+(250+i*50)+' '+(300+i*40)+'q30-16 56 0-26 16-56 0z','#22d3ee',.35,{c:'fl',s:st(R2(6+i),-i)});});
 g+=p('M40 250q30-14 62 0l-20 20 6 26-24-18-24 18 6-26z','#0e7490',.5,{c:'dr',s:st(11)});
 g+=ci(195,700,90,'#22d3ee',.08,{c:'br',s:st(7)})+dots(26,'#a5f3fc',.55,331,20,370,320,700,1,2.6,'tw');return S(g);};
A.candle=function(){var g='';
 g+=ci(195,330,110,'#f59e0b',.14,{c:'br',s:st(6)})+ci(195,330,54,'#fbbf24',.24,{c:'br',s:st(4)});
 g+=rc(170,360,50,170,8,'#f8ecd8',.95)+rc(170,360,50,22,8,'#e6d4b8',.9)+k('M182 400v20M196 392v34','#e6d4b8',6,.6,{c:'fl',s:st(0)});
 g+='<g class="fk" style="--d:1.6s"><path d="M195 360q-16-20-2-44 6 14 12 0 16 22 2 44-6 10-12 0z" fill="#f59e0b" fill-opacity=".9"/><path d="M195 356q-8-12-1-24 3 8 7 0 8 12 0 24-3 5-6 0z" fill="#fef3c7" fill-opacity=".95"/><path d="M195 338v-12" stroke="#fef3c7" stroke-width="2" stroke-opacity=".7"/></g>';
 g+=p('M140 530h110v90q0 20-20 20h-70q-20 0-20-20z','#8a6b4a',.7)+rc(150,600,90,10,5,'#3f2d1c',.8);
 g+=dots(26,'#fde68a',.65,333,40,350,120,520,1,2.6,'tw');return S(g);};
A.glacier=function(){var g='';
 g+=k('M-20 200q120-90 240-20t190-50','#7dd3fc',30,.2,{c:'dr',s:st(18)});
 g+=p('M60 560l70-130 60 60 50-110 90 180z','#cfeaff',.75)+p('M60 560l70-130 40 40-50 90z','#eaf6ff',.7,{c:'fl',s:st(9)})+k('M60 560l70-130 60 60 50-110 90 180','#38bdf8',2,.5);
 g+=p('M-20 580q120-24 230 4t200-10v206H-20z','#bae6fd',.55)+k('M-20 620q130-16 240 6t180-8','#38bdf8',2,.35,{c:'wv',s:st(15)});
 g+=fall(26,'#fff',.9,335,'dot')+dots(18,'#38bdf8',.5,337,20,370,80,520,1,2.4,'tw');return S(g);};
/* ========== 触感材质 ========== */
A.suede=function(){var g='';
 g+=p('M-20 560q120-40 230 0t200-16v236H-20z','#a1785a',.55);
 g+=rep(22,function(i){return k('M'+(14+i*18)+' 580q-6 80 4 150','#c9a88c',3,.35,{c:'dr',s:st(R2(10+i%4),-i*.4)});});
 g+=k('M80 260q90-60 190-20','#c9a88c',22,.3,{c:'dr',s:st(15)})+ci(280,300,26,'#a1785a',.6,{c:'br',s:st(7)})+ci(280,300,10,'#3f2a1a',.6);
 g+=k('M-20 700q120-30 230 0t200-10','#8a6248',2,.35)+dots(20,'#efe4d6',.5,339,20,370,80,560,1,2.4,'tw');return S(g);};
A.canvas=function(){var g='';
 g+=rc(40,160,310,360,4,'#efece2',.9)+k('M40 160l310 0M40 520l310 0M40 160l0 360M350 160l0 360','#8a7a52',12,.85);
 g+=k('M70 360q60-90 140-40t130-50','#8a7a52',20,.28,{c:'dr',s:st(13)})+k('M80 420q80-60 150-20t110-40','#bcae86',16,.4,{c:'dr',s:st(17,-4)});
 g+=rep(3,function(i){return ci(120+i*90,300+((i*53)%80),8,'#bcae86',.55,{c:'fl',s:st(R2(6+i),-i)});});
 g+=k('M300 580l60 30-40 50','#8a7a52',4,.5,{c:'sw',s:st(8)})+dots(20,'#8a7a52',.3,341,20,370,80,640,1,2.2,'tw');return S(g);};
A.cork=function(){var g='';
 g+=rc(30,140,330,320,8,'#d9b27c',.55)+k('M30 140h330v320H30z','#b07d3c',6,.6);
 g+=rep(34,function(i){var r=R(343),x=R2(40+r()*310),y=R2(150+r()*300);return ci(x,y,R2(2+r()*4),'#8a5a28',R2(.2+r()*.3));});
 g+=rc(80,200,110,90,4,'#fff8e6',.9,{t:'rotate(-5 135 245)'})+rc(210,260,110,90,4,'#fdecc8',.9,{t:'rotate(4 265 305)'});
 g+=ci(135,210,7,'#b91c1c',.9)+ci(265,270,7,'#b91c1c',.9)+k('M135 218q60 40 130 52','#7c4a20',2,.6,{c:'dr',s:st(11)});
 g+=dots(16,'#b07d3c',.4,345,20,370,500,700,1,2.2,'fl');return S(g);};
A.slate=function(){var g='';
 g+=p('M-20 780V520l110-40 130 60 150-70v310z','#14171a',.9)+p('M-20 640l110-50 140 40 150-60v210H-20z','#1b2025',.9);
 g+=k('M-20 520l110-40 130 60 150-70','#8ea3b5',1.6,.3)+k('M-20 640l110-50 140 40 150-60','#8ea3b5',1.4,.22);
 g+=k('M70 420q80-50 150-10t110-30','#b8c7d4',3,.4,{c:'dr',s:st(14)})+rep(5,function(i){return k('M'+(90+i*46)+' 300l'+((i%2)?18:-12)+' -26','#8ea3b5',2,.35,{c:'tw',s:st(R2(4+i),-i)});});
 g+=dots(18,'#b8c7d4',.35,347,20,370,80,560,1,2.2,'tw');return S(g);};
A.copper=function(){var g='';
 g+=p('M130 360h130l20 130q-16 70-86 70t-86-70z','#d97757',.6,{c:'br',s:st(8)})+k('M130 360h130','#8a3d24',4,.6)+k('M126 470q-56-10-56-56t70-40','#8a3d24',8,.65);
 g+=k('M150 420q20-20 46 0','#f0a887',6,.5)+rep(8,function(i){var r=R(349),x=R2(140+r()*130),y=R2(400+r()*140);return ci(x,y,R2(3+r()*5),'#4f9c84',R2(.2+r()*.2),{c:'tw',s:st(R2(4+i%3),-i)});});
 g+=p('M-20 640q120-30 230 0t200-10v90H-20z','#17100d',.5)+dots(18,'#f0a887',.45,351,20,370,80,620,1,2.4,'tw');return S(g);};
A.paper=function(){var g='';
 g+=rc(50,180,270,300,2,'#f6f1e4',.92,{t:'rotate(-3 185 330)'})+rc(70,240,270,300,2,'#fbf7ec',.9,{t:'rotate(2 205 390)'});
 g+=k('M70 300q140-20 270-4M72 360q140-18 266-2','#a8894c',1.4,.25)+k('M76 520q90-16 180-6','#a8894c',1.4,.2);
 g+=k('M120 240q40-14 80 0t80-6','#cdb482',3,.5,{c:'dr',s:st(14)})+rep(6,function(i){return k('M'+(110+i*40)+' 560l10 14 16-8','#cdb482',2,.35);});
 g+=dots(18,'#a8894c',.3,353,20,370,100,640,1,2.2,'fl');return S(g);};
A.ash=function(){var g='';
 g+=p('M-20 780V640q120-50 230-10t200-20v170z','#17171a',.92)+p('M120 700q80-40 160-6t100-8v94H120z','#26262a',.9);
 g+=rep(16,function(i){var r=R(355),x=R2(60+r()*270),y=R2(600+r()*100);return ci(x,y,R2(1.6+r()*2.4),'#fb923c',R2(.5+r()*.4),{c:'fk',s:st(R2(1.4+r()*2),-R2(r()*4))});});
 g+=k('M120 420q40-50 10-96t60-70M230 380q40-40 20-90','#a1a1aa',12,.16,{c:'fl',s:st(11)})+k('M180 460q30-40 10-80','#d4d4d8',6,.12,{c:'dr',s:st(14,-3)});
 g+=ci(195,640,70,'#fb923c',.1,{c:'br',s:st(6)})+dots(18,'#d4d4d8',.35,357,20,370,80,560,1,2.2,'fl');return S(g);};
A.salt=function(){var g='';
 g+=p('M-20 620q120-50 230-6t200-16v182H-20z','#f7f7f5',.9)+p('M0 660q110-40 210 0t180-10v130H0z','#fff',.7);
 g+=rep(14,function(i){var x=R2(30+(i*47)%330),y=R2(300+((i*83)%280)),w=R2(8+i%3*3);return rc(x,y,w,w,1,'#fff',.8,{t:'rotate('+((i*29)%40-20)+' '+x+' '+y+')',c:i%3?'tw':'fl',s:st(R2(4+i%4),-i*.4)});});
 g+=k('M60 240h300','#cbd5e1',2,.3)+k('M90 250q40 20 80 0t80 0','#a1a1aa',2,.35,{c:'wv',s:st(12)})+ci(300,150,40,'#fff',.5,{c:'br',s:st(9)});
 g+=dots(20,'#52525b',.3,359,20,370,80,620,1,2.2,'tw');return S(g);};
/* ========== 霓虹夜色 ========== */
A.neonpink=function(){var g='';
 g+='<g class="fk" style="--d:3.6s"><path d="M195 500q-90-70-64-132 24-56 88-4 28-46 78-6 46 38-24 108-30 26-78 34z" fill="none" stroke="#ff2ea6" stroke-width="10" stroke-opacity=".6"/><path d="M195 500q-90-70-64-132 24-56 88-4 28-46 78-6 46 38-24 108-30 26-78 34z" fill="none" stroke="#ffd1ef" stroke-width="3"/></g>';
 g+=ci(195,370,110,'#ff2ea6',.14,{c:'br',s:st(5)})+k('M-20 660h430M-20 700h430','#ff2ea6',1.6,.22)+dots(26,'#ff7ad1',.6,361,20,370,80,620,1,2.6,'tw');return S(g);};
A.neoncyan=function(){var g='';
 g+=k('M-20 360q60-70 130 0t130 0 130 0 130 0','#00e5ff',9,.55,{c:'dr',s:st(10)})+k('M-20 360q60-70 130 0t130 0 130 0 130 0','#cffcff',2.6,.85,{c:'dr',s:st(10)});
 g+=k('M300 560q-40-80 0-140M300 560q-6-70-14-100M300 450q-40-26-56-48M302 450q36-20 52-44','#00e5ff',5,.5,{c:'sw',s:st(8)});
 g+=ci(110,560,60,'#00e5ff',.12,{c:'br',s:st(7)})+dots(26,'#7df9ff',.6,363,20,370,80,620,1,2.6,'tw');return S(g);};
A.neonlime=function(){var g='';
 g+=k('M230 200L140 400h90L160 580','#a3e635',11,.55,{c:'fk',s:st(3)})+k('M230 200L140 400h90L160 580','#efffc0',3,.85,{c:'fk',s:st(3)});
 g+=k('M70 620l80-60 80 60 90-70','#a3e635',6,.4,{c:'dr',s:st(11)})+ci(195,380,100,'#a3e635',.12,{c:'br',s:st(6)});
 g+=dots(26,'#d9f99d',.6,365,20,370,80,620,1,2.6,'tw');return S(g);};
A.neonamber=function(){var g='';
 g+=k('M120 280l150 0-80 140h90','#fbbf24',10,.55,{c:'fk',s:st(4)})+k('M120 280l150 0-80 140h90','#fff3c4',3,.85,{c:'fk',s:st(4)});
 g+=k('M140 280l-34 120 64 0','#fbbf24',6,.5,{c:'fk',s:st(4)});
 g+=k('M-20 640q120-40 230 0t200-10','#fbbf24',4,.35,{c:'wv',s:st(14)})+ci(195,380,100,'#fbbf24',.12,{c:'br',s:st(6)})+dots(24,'#fde68a',.55,367,20,370,80,620,1,2.6,'tw');return S(g);};
A.neonviolet=function(){var g='';
 g+=ci(195,360,74,'#a855f7',.24,{c:'br',s:st(7)})+'<circle cx="195" cy="360" r="74" fill="none" stroke="#a855f7" stroke-opacity=".6" stroke-width="8" class="br" style="--d:7s"/>';
 g+='<ellipse cx="195" cy="360" rx="132" ry="38" fill="none" stroke="#d8b4fe" stroke-opacity=".6" stroke-width="5" transform="rotate(-18 195 360)" class="fl" style="--d:9s"/>';
 g+=k('M-20 660q120-40 230 0t200-10','#a855f7',3,.35,{c:'wv',s:st(14)})+dots(26,'#d8b4fe',.6,369,20,370,80,620,1,2.6,'tw');return S(g);};
A.neonred=function(){var g='';
 g+=star(195,350,84,'none',null,{c:'fk',s:st(3.4)}).replace('fill="none"','fill="none" stroke="#ff3b5c" stroke-width="8" stroke-opacity=".6"');
 g+=star(195,350,84,'none',null,{c:'fk',s:st(3.4)}).replace('fill="none"','fill="none" stroke="#ffd0d8" stroke-width="2.6"');
 g+=ci(195,350,120,'#ff3b5c',.12,{c:'br',s:st(6)})+k('M-20 680h430','#ff3b5c',2,.2)+dots(24,'#ff8a9c',.55,371,20,370,80,620,1,2.6,'tw');return S(g);};
A.neonblue=function(){var g='';
 g+=k('M90 380q-40-40 0-60-4-50 50-50 40-30 80 6 46 0 46 44 30 14 4 60z','#3b82f6',7,.55,{c:'fl',s:st(9)})+k('M90 380q-40-40 0-60-4-50 50-50 40-30 80 6 46 0 46 44 30 14 4 60z','#bfdbfe',2.4,.85,{c:'fl',s:st(9)});
 g+=rep(6,function(i){return k('M'+(110+i*28)+' '+(420+(i%3)*22)+'l-8 30','#93c5fd',5,.5,{c:'fa',s:st(R2(5+i%3*.6),-i)});});
 g+=ci(195,330,110,'#3b82f6',.1,{c:'br',s:st(7)})+dots(24,'#93c5fd',.55,373,20,370,80,620,1,2.6,'tw');return S(g);};
A.neonwhite=function(){var g='';
 g+=k('M195 220l110 62v124l-110 62-110-62V282z','#f8fafc',7,.5,{c:'fk',s:st(4)})+k('M195 220l110 62v124l-110 62-110-62V282z','#fff',2.2,.9,{c:'fk',s:st(4)});
 g+=k('M195 220v124m0 0l110-62m-110 62l-110-62M195 344l0 124','#cbd5e1',4,.6)+ci(195,344,10,'#fff',.9,{c:'tw',s:st(3)});
 g+=ci(195,340,120,'#f8fafc',.08,{c:'br',s:st(7)})+dots(22,'#cbd5e1',.5,375,20,370,80,620,1,2.6,'tw');return S(g);};
/* ========== 卡通乐园 ========== */
A.panda=function(){var g='';
 g+=rep(4,function(i){var x=40+i*52;return k('M'+x+' 660q-8-120 '+(i%2?10:-6)+'-200','#3f6f52',7,.75,{c:'sw',s:st(R2(7+i),-i)})+k('M'+(x+4)+' 560q22-14 40-6M'+(x+2)+' 600q20 8 38-4','#3f6f52',4,.7,{c:'sw',s:st(R2(7+i),-i)});});
 g+=ci(280,600,80,'#f7f7f7',.95,{c:'br',s:st(8)})+ci(214,536,26,'#1f2937',.95)+ci(346,536,26,'#1f2937',.95);
 g+=ci(248,588,20,'#1f2937',.9)+ci(312,588,20,'#1f2937',.9)+ci(252,584,6,'#fff',.9)+ci(316,584,6,'#fff',.9)+el(280,632,16,11,'#1f2937',.9);
 g+=ci(150,200,44,'#f7f7f7',.4,{c:'br',s:st(9)})+dots(14,'#1f2937',.25,377,20,370,80,480,1,2.2,'tw');return S(g);};
A.bear=function(){var g='';
 g+=p('M60 560h120l-14 100q-6 24-46 24t-46-24z','#c98a2e',.6,{c:'br',s:st(8)})+k('M60 560h120','#8b5a2b',5,.6)+k('M70 600q46 16 96-4','#fde68a',4,.6);
 g+=ci(286,600,78,'#c9a06a',.95,{c:'br',s:st(9)})+ci(226,540,24,'#c9a06a',.95)+ci(346,540,24,'#c9a06a',.95)+ci(226,540,12,'#8b5a2b',.5)+ci(346,540,12,'#8b5a2b',.5);
 g+=ci(258,586,7,'#3f2a1a',.9)+ci(314,586,7,'#3f2a1a',.9)+el(286,620,24,17,'#f3e3cf',.85)+ci(286,612,9,'#3f2a1a',.9);
 g+=ci(120,220,30,'#fde68a',.35,{c:'tw',s:st(4)})+dots(14,'#8b5a2b',.25,379,20,370,80,500,1,2.2,'tw');return S(g);};
A.bunny=function(){var g='';
 g+=rep(2,function(i){var x=90+i*70;return k('M'+x+' 700q-6-70 6-110','#f97316',12,.6,{c:'sw',s:st(R2(6+i),-i)})+k('M'+(x-14)+' 620q14 14 30 0','#3f7d52',4,.7,{c:'sw',s:st(R2(6+i),-i)});});
 g+=ci(286,600,74,'#fff',.95)+el(252,500,18,52,'#fff',.95,{t:'rotate(-10 252 500)'})+el(320,500,18,52,'#fff',.95,{t:'rotate(10 320 500)'});
 g+=el(252,500,9,34,'#f9a8d4',.6,{t:'rotate(-10 252 500)'})+el(320,500,9,34,'#f9a8d4',.6,{t:'rotate(10 320 500)'});
 g+=ci(262,586,7,'#4a1f30',.85)+ci(310,586,7,'#4a1f30',.85)+ci(286,616,8,'#e8608f',.85)+k('M270 630q16 12 32 0','#c08497',2.4,.6);
 g+=ci(120,220,30,'#f9a8d4',.3,{c:'br',s:st(8)})+dots(14,'#f9a8d4',.4,381,20,370,80,480,1,2.2,'tw');return S(g);};
A.kitty=function(){var g='';
 g+=ci(70,640,40,'#f59e0b',.5,{c:'dr',s:st(11)})+rep(4,function(i){return k('M'+(70+i*14-20)+' 620q14 14 20 40','#b45309',2,.5,{t:'rotate('+(i*40)+' 70 640)'});});
 g+=ci(286,600,76,'#fff3e0',.95,{c:'br',s:st(9)})+p('M228 560l6-70 54 40zM344 560l-6-70-54 40z','#fff3e0',.95);
 g+=p('M240 552l4-40 30 24zM332 552l-4-40-30 24z','#f9a8d4',.6);
 g+=ci(262,588,8,'#43290a',.85)+ci(310,588,8,'#43290a',.85)+ci(286,616,7,'#e0a24a',.9)+k('M276 628q10 8 20 0','#8a6a3a',2.2,.6);
 g+=k('M220 600h40M222 616l38 6M352 600h-40M350 616l-38 6','#8a6a3a',1.8,.5);
 g+=dots(14,'#e0a24a',.35,383,20,370,80,480,1,2.2,'tw');return S(g);};
A.penguin=function(){var g='';
 g+=p('M-20 700q90-40 200-10t230-20v110H-20z','#e0f2fe',.8)+k('M-20 700q90-40 200-10t230-20','#93c5fd',2,.5);
 g+=el(195,470,86,110,'#1e293b',.92,{c:'br',s:st(9)})+el(195,480,58,84,'#f8fafc',.92);
 g+=ci(172,432,9,'#111827',.9)+ci(218,432,9,'#111827',.9)+p('M182 452l26 0-13 16z','#f97316',.9)+k('M195 468v34','#f97316',3,.5);
 g+=k('M109 470q-30 30-20 70M281 470q30 30 20 70','#1e293b',10,.85)+p('M160 580l-16 30h32zM230 580l16 30h-32z','#f97316',.8);
 g+=fall(24,'#fff',.9,385,'dot')+dots(16,'#93c5fd',.5,387,20,370,80,600,1,2.4,'tw');return S(g);};
A.fox=function(){var g='';
 g+=rep(4,function(i){var r=R(389),x=R2(40+r()*310),y=R2(180+r()*180);return p('M'+x+' '+y+'q18-14 32 2-16 16-32-2z',['#d97706','#b45309','#f0a35e'][i%3],.6,{c:'tw',s:st(R2(4+i%3),-i)});});
 g+=p('M212 560l-14-74 62 40zM360 560l14-74-62 40z','#d97706',.95)+p('M222 548l-8-40 34 22zM350 548l8-40-34 22z','#fff3e0',.6);
 g+=p('M286 520q74 0 78 78-4 64-78 84-74-20-78-84 4-78 78-78z','#f0a35e',.95,{c:'br',s:st(9)});
 g+=p('M286 560q46 22 54 64-30 34-54 38-24-4-54-38 8-42 54-64z','#fff3e0',.8)+ci(258,586,8,'#43210f',.88)+ci(314,586,8,'#43210f',.88)+ci(286,616,9,'#43210f',.9);
 g+=dots(16,'#d97706',.4,391,20,370,80,500,1,2.2,'tw');return S(g);};
/* ========== 纹样织造 ========== */
A.waves=function(){var g='';
 g+=k('M120 420q0-70 70-70v140h-70z','#f8fafc',0,0)+p('M170 400q0-50 50-50v100h-50z','#fff',.85)+k('M170 350v100','#0b5aa8',3,.6);
 g+=p('M150 460h100l-14 24h-72z','#0b5aa8',.8)+k('M200 460v-60','#0b5aa8',3,.6);
 g+=wave(480,'#38bdf8',.35,6,20,{c:'wv',s:st(14)})+wave(560,'#0b5aa8',.3,7,16,{c:'wv',s:st(18,-4)})+wave(650,'#075985',.3,8,14,{c:'wv',s:st(22,-8)});
 g+=wave(720,'#0b5aa8',.28,7,12,{c:'wv',s:st(26,-12)})+dots(18,'#38bdf8',.5,393,20,370,80,440,1,2.4,'tw');return S(g);};
A.stars=function(){var g='';
 g+=dots(52,'#fff',.85,395,0,390,10,600,.6,1.8,'tw');
 g+=star(120,240,26,'#f6c445',.9,{c:'tw',s:st(4)})+star(300,340,16,'#f6c445',.85,{c:'tw',s:st(5,-2)})+star(200,460,12,'#60a5fa',.8,{c:'tw',s:st(6,-1)});
 g+=p('M310 130a34 34 0 10-26 54 26 26 0 0026-54z','#f6c445',.6,{c:'fl',s:st(10)});
 g+=k('M40 160L150 120','#e0f2fe',2.4,.4,{c:'bl',s:st(8)})+ci(150,120,3.4,'#fff',.9)+k('M230 250l70-26','#e0f2fe',2,.35,{c:'bl',s:st(11,-3)});
 g+=p('M-20 700q110-40 210 0t200-10v90H-20z','#060a16',.9);return S(g);};
A.hearts=function(){var g='';
 g+=rep(5,function(i){var x=[80,190,300,140,250][i],y=[300,220,340,470,500][i],s=1-(i%3)*.16;return '<g class="fl" style="--d:'+(6+i)+'s;--dl:-'+i+'s"><path d="M'+x+' '+(y+30*s)+'q'+(-30*s)+' '+(-22*s)+' '+(-20*s)+' '+(-42*s)+'q'+(12*s)+' '+(-20*s)+' '+(20*s)+' '+(-4*s)+'q'+(8*s)+' '+(-16*s)+' '+(20*s)+' '+(4*s)+'q'+(10*s)+' '+(20*s)+' '+(-20*s)+' '+(42*s)+'z" fill="'+['#ff5c8a','#ffa3c0','#e0476e'][i%3]+'" fill-opacity=".65"/><path d="M'+x+' '+(y+34*s)+'q0 40 '+((i%2)?8:-8)+' 76" stroke="#c73e63" stroke-width="2" stroke-opacity=".4" fill="none"/></g>';});
 g+=dots(24,'#ffa3c0',.55,397,20,370,80,620,1,2.6,'tw');return S(g);};
A.argyle=function(){var g='';
 g+=rep(3,function(r){return rep(4,function(c){var x=60+c*96+((r%2)*48),y=240+r*130;return p('M'+x+' '+(y-60)+'l48 60-48 60-48-60z','none',null,{})+'<path d="M'+x+' '+(y-60)+'l48 60-48 60-48-60z" fill="#0f766e" fill-opacity=".26" stroke="#0f766e" stroke-opacity=".4" stroke-width="2" class="dr" style="--d:'+(9+r+c)+'s;--dl:-'+c+'s"/>';});});
 g+=k('M-20 660h430M-20 700h430','#0f766e',2,.25)+rep(9,function(i){return k('M'+(20+i*42)+' 700v34','#0f766e',2.4,.45,{c:'sw',s:st(R2(9+i%3),-i*.3)});});
 g+=dots(16,'#34d399',.5,399,20,370,80,600,1,2.4,'tw');return S(g);};
A.hex=function(){var g='';
 g+=rep(4,function(r){return rep(5,function(c){var x=40+c*82+((r%2)*41),y=230+r*70;return '<path d="M'+(x-34)+' '+y+'l17-30h34l17 30-17 30h-34z" fill="none" stroke="#f59e0b" stroke-opacity=".35" stroke-width="2.4" class="br" style="--d:'+(6+r+c)+'s;--dl:-'+((r+c)%4)+'s"/>';});});
 g+=k('M60 560q60-50 130-10t150-20','#fbbf24',2,.35,{c:'dr',s:st(12)});
 g+='<g class="fl" style="--d:7s"><ellipse cx="200" cy="540" rx="26" ry="18" fill="#fbbf24" fill-opacity=".85"/><path d="M186 528v24M200 524v32M214 528v24" stroke="#15110b" stroke-width="5" stroke-opacity=".8"/><ellipse cx="200" cy="512" rx="18" ry="11" fill="#fde68a" fill-opacity=".55"/></g>';
 g+=dots(18,'#fbbf24',.55,401,20,370,80,660,1,2.4,'tw');return S(g);};
A.leaves=function(){var g='';
 g+=k('M-20 240q120 26 190 90t200 50','#2f855a',5,.7,{c:'sw',s:st(11)})+k('M110 280q30-40 60-44M210 350q40 4 66 30','#2f855a',3,.6,{c:'sw',s:st(11,-2)});
 g+=rep(7,function(i){var q=[[60,254],[130,300],[176,336],[226,374],[306,404],[280,300],[90,300]][i];return p('M'+q[0]+' '+q[1]+'q20-18 36 2-18 20-36-2z',i%2?'#2f855a':'#86c98f',.7,{c:'tw',s:st(R2(4+i%3),-i)});});
 g+=fall(9,'#2f855a',.6,403)+tufts(6,660,710,'#2f855a',.4,405)+dots(16,'#86c98f',.45,407,20,370,80,620,1,2.4,'tw');return S(g);};
A.confetti=function(){var g='';
 g+=p('M150 560l130 70-64 46z','#e11d48',.75,{c:'sw',s:st(8)})+k('M150 560l130 70','#dc2626',4,.6)+p('M170 590l84 46-40 30z','#fde68a',.5);
 g+=rep(5,function(i){var a=-Math.PI/2-i*.34;var x1=R2(195+Math.cos(a)*70),y1=R2(590+Math.sin(a)*70);return k('M195 590L'+x1+' '+y1+'q'+R2(Math.cos(a+1.2)*40)+' '+R2(Math.sin(a+1.2)*40)+' '+R2(Math.cos(a+1.8)*80)+' '+R2(Math.sin(a+1.8)*80),['#e11d48','#0ea5e9','#f59e0b','#16a34a','#8b5cf6'][i],4,.7,{c:'bl',s:st(R2(8+i*2),-i)});});
 g+=rep(9,function(i){var r=R(409),x=R2(40+r()*310),y=R2(120+r()*300);return rc(x,y,10,6,2,['#e11d48','#0ea5e9','#f59e0b','#16a34a'][i%4],.7,{t:'rotate('+((i*47)%90)+' '+x+' '+y+')',c:'tw',s:st(R2(3+i%4),-i*.5)});});
 g+=fall(10,'#0ea5e9',.6,411,'sq')+dots(16,'#e11d48',.5,413,20,370,80,560,1,2.4,'tw');return S(g);};
A.clouds=function(){var g='';
 g+=cloud(40,180,100,'#fff',.85,{c:'dr',s:st(18)})+cloud(230,230,80,'#fff',.75,{c:'dr',s:st(22,-4)})+cloud(120,300,70,'#fff',.7,{c:'dr',s:st(26,-8)})+cloud(280,140,60,'#fff',.65,{c:'dr',s:st(15,-2)});
 g+=cloud(20,560,90,'#fff',.65,{c:'dr',s:st(24)})+cloud(240,600,80,'#fff',.6,{c:'dr',s:st(28,-6)});
 g+=k('M200 470l90-26-40 30 50 22-70-10','#3b82f6',4,.6,{c:'fl',s:st(9)})+k('M40 440q60-20 90 10','#3b82f6',2,.3,{c:'dr',s:st(13)});
 g+=ci(320,420,34,'#93c5fd',.4,{c:'br',s:st(9)})+dots(18,'#93c5fd',.5,415,20,370,80,620,1,2.4,'tw');return S(g);};
/* ===== 新版特色皮肤：梦幻流体（v41） ===== */
function ringC(x,y,r,c,o,x0){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="1.8"'+(o!=null?' stroke-opacity="'+o+'"':'')+opt(x0)+'/>';}
A.cloudpeach=function(){var g='';
 g+=ci(306,126,66,'#ffd9c2',.7,{c:'br',s:st(12)})+ci(258,156,46,'#ffe6d6',.7)+ci(326,92,30,'#fff1e6',.85);
 g+=cloud(24,196,120,'#ffffff',.82,{c:'dr',s:st(20)})+cloud(214,262,96,'#ffe9df',.72,{c:'dr',s:st(26,-6)})+cloud(58,424,112,'#ffffff',.66,{c:'dr',s:st(24,-3)});
 g+=fall(8,'#ff9db4',.7,201,'petal')+dots(14,'#ffc7a8',.6,203,20,370,60,420,1,2.4,'tw');
 return S(g);};
A.nebula=function(){var g='';
 g+=ci(120,190,150,'#8b5cf6',.32,{c:'dr',s:st(26)})+ci(304,330,132,'#22d3ee',.22,{c:'dr',s:st(22,-6)})+ci(238,120,92,'#f472b6',.22,{c:'br',s:st(14)});
 g+=k('M36 268q126-92 310-30','#c4b5fd',2,.35,{c:'wv',s:st(18)})+k('M56 348q142-74 288-22','#67e8f9',1.6,.3,{c:'wv',s:st(22,-5)});
 g+=dots(58,'#ffffff',.9,211,10,380,20,420,.6,2.2,'tw')+dots(22,'#a78bfa',.8,213,20,370,40,380,1,3,'tw');
 return S(g);};
A.candyglow=function(){var g='';
 var cols=['#ff5ea8','#7c5cff','#ffb86b','#38bdf8'];
 g+=rep(14,function(i){var r=R(221+i),x=R2(30+r()*330),y=R2(60+r()*380),rr=R2(14+r()*36);return ci(x,y,rr,cols[i%4],R2(.2+r()*.16),{c:i%2?'br':'fl',s:st(R2(7+r()*8),-R2(r()*6))});});
 g+=ci(196,392,72,'#ff5ea8',.15,{c:'br',s:st(10)})+dots(18,'#ffffff',.8,227,20,370,40,420,1,2.4,'tw');
 return S(g);};
A.mintsky=function(){var g='';
 g+=rep(12,function(i){var r=R(231+i),x=R2(24+r()*340),y=R2(120+r()*460),rr=R2(5+r()*13);return ringC(x,y,rr,'#22c55e',R2(.3+r()*.3),{c:i%2?'fl':'br',s:st(R2(6+r()*7),-R2(r()*5))});});
 g+=ci(120,150,58,'#5eead4',.3,{c:'br',s:st(12)})+ci(292,420,70,'#22d3ee',.22,{c:'dr',s:st(16,-4)});
 g+=dots(16,'#22c55e',.55,233,20,370,60,520,1,2.6,'tw')+fall(5,'#a7f3d0',.7,235,'dot');
 return S(g);};
A.sunsetwave=function(){var g='';
 g+=ci(302,182,72,'#fbbf24',.85,{c:'br',s:st(12)})+ci(302,182,112,'#fb7185',.26);
 g+=wave(430,'#7c3aed',.55,10,26)+wave(472,'#a78bfa',.5,9,22,{c:'wv',s:st(14)})+wave(524,'#fb7185',.42,8,20,{c:'wv',s:st(18,-4)})+wave(584,'#fbbf24',.25,7,16,{c:'wv',s:st(22,-6)});
 g+=dots(26,'#ffffff',.7,241,20,370,20,260,1,2.4,'tw');
 return S(g);};
A.lavenderhalo=function(){var g='';
 g+=ringC(200,252,150,'#c4b5fd',.5,{c:'br',s:st(16)})+ringC(200,252,112,'#8b5cf6',.45,{c:'br',s:st(13)})+ringC(200,252,74,'#f472b6',.42,{c:'br',s:st(10)})+ci(200,252,30,'#c4b5fd',.6,{c:'br',s:st(9)});
 g+=dots(22,'#a78bfa',.65,251,20,370,40,420,1,2.6,'tw')+fall(8,'#e9d5ff',.7,253,'dot');
 return S(g);};
/* ===== 新版特色皮肤：果冻液态（v41） ===== */
A.jellypink=function(){var g='';
 g+=ci(138,224,84,'#ff9ec4',.55,{c:'fl',s:st(9)})+ci(300,304,64,'#ffc2d8',.5,{c:'fl',s:st(11,-3)})+ci(208,432,74,'#ff5c9a',.28,{c:'fl',s:st(10,-5)});
 g+=ci(116,196,20,'#ffffff',.75)+ci(284,284,16,'#ffffff',.7)+ci(194,412,14,'#ffffff',.65);
 g+=dots(16,'#ffffff',.8,261,20,370,40,460,1,2.6,'tw');
 return S(g);};
A.jellymint=function(){var g='';
 g+=ci(146,206,80,'#5eead4',.5,{c:'fl',s:st(10)})+ci(292,326,66,'#6ee7b7',.45,{c:'fl',s:st(12,-3)})+ci(196,452,70,'#10b981',.26,{c:'fl',s:st(11,-6)});
 g+=ci(126,180,19,'#ffffff',.75)+ci(278,308,15,'#ffffff',.7)+ci(184,432,13,'#ffffff',.62);
 g+=ringC(70,360,18,'#10b981',.35,{c:'fl',s:st(8)})+ringC(330,180,14,'#34d399',.4,{c:'fl',s:st(9,-3)})+dots(14,'#ffffff',.8,263,20,370,40,480,1,2.4,'tw');
 return S(g);};
A.jellygrape=function(){var g='';
 g+=ci(150,212,82,'#a78bfa',.5,{c:'fl',s:st(10)})+ci(300,308,62,'#c4b5fd',.45,{c:'fl',s:st(12,-3)})+ci(200,448,72,'#7c3aed',.26,{c:'fl',s:st(11,-6)});
 g+=ci(130,186,19,'#ffffff',.75)+ci(286,290,15,'#ffffff',.7)+ci(188,428,13,'#ffffff',.62);
 g+=dots(16,'#ffffff',.8,265,20,370,40,470,1,2.6,'tw');
 return S(g);};
A.jellysoda=function(){var g='';
 g+=ci(148,214,80,'#7cb2ff',.5,{c:'fl',s:st(10)})+ci(296,306,64,'#93c5fd',.45,{c:'fl',s:st(12,-3)})+ci(198,448,70,'#2563eb',.26,{c:'fl',s:st(11,-6)});
 g+=ci(128,188,19,'#ffffff',.75)+ci(282,288,15,'#ffffff',.7)+ci(186,428,13,'#ffffff',.62);
 g+=rep(8,function(i){var r=R(267+i),x=R2(30+r()*330),y=R2(120+r()*420),rr=R2(5+r()*9);return ringC(x,y,rr,'#38bdf8',R2(.3+r()*.3),{c:'fl',s:st(R2(6+r()*6),-R2(r()*5))});});
 g+=dots(14,'#ffffff',.8,269,20,370,40,470,1,2.4,'tw');
 return S(g);};
A.chrome=function(){var g='';
 g+=p('M-20 220C80 140 180 300 410 200V320C220 400 120 260 -20 340Z','#c7ced9',.85)+p('M-20 252C90 172 190 322 410 232V270C200 360 110 220 -20 300Z','#ffffff',.6)+p('M-20 380C120 320 220 440 410 360V470C230 520 120 420 -20 470Z','#9aa3b2',.75);
 g+=k('M-10 246C90 171 190 316 400 226','#6b7280',2,.4,{c:'wv',s:st(16)})+k('M-10 392C120 330 220 446 404 368','#ffffff',2,.5,{c:'wv',s:st(20,-4)});
 g+=dots(18,'#ffffff',.8,271,20,370,40,460,1,2.2,'tw');
 return S(g);};
A.plasma=function(){var g='';
 g+=ci(120,182,90,'#a855f7',.4,{c:'br',s:st(12)})+ci(292,322,100,'#f472b6',.3,{c:'br',s:st(15,-3)})+ci(180,472,80,'#22d3ee',.24,{c:'br',s:st(11,-6)});
 g+=k('M74 152l40 60-50 20 60 70-30 70','#f0abfc',2.2,.55,{c:'fk',s:st(5)})+k('M302 262l-36 56 46 22-40 64','#67e8f9',2,.5,{c:'fk',s:st(6,-2)});
 g+=dots(30,'#ffffff',.85,273,20,370,30,520,1,2.4,'tw');
 return S(g);};
/* ===== 咖啡甜点（v42） ===== */
A.latte=function(){var g='';
 g+=ci(195,372,112,'#e9d3ba',.55)+ci(195,372,98,'#fdf8f2',1)+ci(195,372,90,'#e7d0b4',.5);
 var lv='';
 for(var i=0;i<5;i++){var yy=344+i*20; lv+=k('M195 '+yy+'c-38 -6 -60 -13 -74 -24c24 -4 52 2 74 13','#a9713f',4,.5)+k('M195 '+yy+'c38 -6 60 -13 74 -24c-24 4 -52 2 -74 13','#8f5b31',4,.5);}
 g+='<g class="br" style="--d:15s">'+lv+'</g>';
 g+=k('M195 326c-8 46 -8 90 0 134','#8f5b31',4,.55);
 g+=k('M150 246c-14 -26 16 -40 2 -66','#c9a98a',4,.5,{c:'fl',s:st(6)})+k('M214 238c-12 -24 14 -36 4 -60','#c9a98a',4,.45,{c:'fl',s:st(7,-2)})+k('M248 254c-10 -20 10 -30 2 -50','#c9a98a',3.4,.4,{c:'fl',s:st(8,-4)});
 g+=el(84,548,14,10,'#8a5a33',.55,{t:'rotate(-24 84 548)',c:'fl',s:st(9)})+el(320,570,13,9,'#8a5a33',.5,{t:'rotate(18 320 570)',c:'fl',s:st(11,-3)});
 g+=dots(12,'#c9a98a',.5,301,20,370,80,620,1,3,'tw');
 return S(g);};
A.bubbletea=function(){var g='';
 g+=p('M150 220h92l-12 300h-68z','#f0dcbf',.9)+rc(146,206,100,20,10,'#d8b98f',1);
 g+=k('M214 170l26 60','#c96f3d',9,.9)+k('M216 170l26 60','#f0a35e',4,.7);
 for(var i=0;i<9;i++){var x=160+(i%3)*26,y=470+Math.floor(i/3)*18; g+=ci(x,y,10,'#4a2f1c',.85,{c:'fl',s:st(6+i%3,-i)})+ci(x-3,y-3,3,'#8a6a4a',.5);}
 g+=el(195,380,44,10,'#e8cfab',.5);
 g+=dots(14,'#c9a27e',.5,311,20,370,80,620,1,3,'tw');
 return S(g);};
A.lemonade=function(){var g='';
 g+=p('M148 240h96l-10 280h-76z','#fbfdf2',.85)+rc(144,224,104,20,10,'#f2e6c6',1);
 g+=ci(176,300,26,'#f7d54a',.9)+k('M176 276v48M152 300h48M160 284l32 32M192 284l-32 32','#f0bf2f',2,.6);
 g+=ci(224,340,18,'#cfe86b',.85,{c:'fl',s:st(7)})+k('M224 324v32M208 340h32','#a8c94a',1.6,.55);
 g+=rep(9,function(i){var r=R(315+i),x=160+r()*70,y=380+r()*120,rr=2+r()*4;return ci(x,y,rr,'#ffffff',.7,{c:'fl',s:st(4+i%3,-i)});});
 g+=k('M228 270l10 -18','#e08a1e',3,.6);
 g+=dots(12,'#f2b705',.55,317,20,370,80,620,1,3,'tw');
 return S(g);};
A.strawcake=function(){var g='';
 g+=p('M110 430l86 -120 86 120z','#fbe1e7',.9);
 g+=p('M110 430h172l-14 70h-144z','#fff1f4',.95)+p('M124 380h144l10 50h-164z','#ffd6e0',.9);
 g+=k('M110 430h172','#e85d86',3,.5);
 g+=ci(196,268,18,'#e85d86',.95)+ci(176,290,12,'#f06e93',.9)+ci(218,292,11,'#c93a62',.9);
 g+=k('M196 250l0 -14','#4c8a4c',3,.8);
 g+=rep(10,function(i){var r=R(321+i),x=60+r()*280,y=120+r()*160;return rc(x,y,7,3,2,['#e85d86','#ffb3c6','#ffd166','#7dd3fc'][i%4],.8,{t:'rotate('+((i*47)%90)+' '+x+' '+y+')',c:'fa',s:st(9+i%5,-i)});});
 g+=dots(12,'#ffb3c6',.6,323,20,370,60,620,1,3,'tw');
 return S(g);};
A.icecream=function(){var g='';
 g+=p('M150 400h96l-48 200z','#e0a96d',.95)+k('M160 430h76M168 470h60M178 510h40','#b8863f',2,.4);
 g+=ci(168,370,40,'#f7b2c4',.95)+ci(226,368,42,'#ffd6a5',.95)+ci(196,318,46,'#a7e0c4',.95);
 g+=ci(180,306,10,'#ffffff',.6)+ci(210,300,8,'#ffffff',.55);
 g+=ci(198,258,12,'#e05a6a',.95)+k('M198 246l0 -16','#4c8a4c',3,.8);
 g+=fall(8,'#e85d86',.7,331,'dot');
 g+=dots(14,'#ffd6a5',.6,333,20,370,60,620,1,3,'tw');
 return S(g);};
A.mintchoco=function(){var g='';
 g+=k('M150 320c0 -70 60 -110 96 -60c30 42 8 90 -30 96c-34 6 -60 -16 -66 -36z','#2f8f6b',.85);
 g+=k('M178 328c14 -22 42 -34 60 -24','#1f6b4f',3,.6);
 g+=fall(16,'#6b4a35',.85,341,'sq');
 g+=rep(8,function(i){var r=R(343+i),x=60+r()*260,y=140+r()*220;return ci(x,y,4+r()*4,'#6b4a35',.85,{c:'fa',s:st(10+i%5,-i)});});
 g+=k('M258 250c20 -12 40 -6 50 10','#8fd3b6',4,.6,{c:'fl',s:st(6)})+k('M270 300c18 8 30 24 30 44','#6ec3a0',3.4,.5,{c:'fl',s:st(8,-2)});
 g+=dots(10,'#ffffff',.7,345,20,370,80,620,1,3,'tw');
 return S(g);};
/* ===== 城市灯火（v42） ===== */
A.tokyo=function(){var g='';
 var bs=[[20,420,58,360,'#151a33'],[86,340,44,440,'#1b2142'],[138,400,50,380,'#141830'],[196,280,46,500,'#1d2447'],[250,380,52,400,'#171c38'],[310,440,60,340,'#151a33']];
 bs.forEach(function(b){g+=rc(b[0],b[1],b[2],b[3],6,b[4],.95);});
 for(var i=0;i<26;i++){var r=R(351+i),x=26+r()*330,y=300+r()*360; g+=rc(x,y,6,8,1,i%3?'#ffd166':'#ff5d8f',R2(.35+r()*.5),{c:'tw',s:st(R2(2+r()*4),-R2(r()*6))});}
 g+=ci(320,110,30,'#f7e6b0',.9)+ci(320,110,46,'#ffd166',.15);
 g+=k('M60 470h60M150 430h54M236 330h40','#5ad1ff',3,.7,{c:'tw',s:st(4)});
 g+=dots(24,'#ffffff',.75,353,10,380,40,260,.8,1.8,'tw');
 return S(g);};
A.paris=function(){var g='';
 g+=ci(300,180,70,'#f0a35e',.85)+ci(300,180,124,'#f0a35e',.16);
 g+=p('M120 620C150 470 172 380 186 250C196 330 214 450 244 620H210C200 520 194 470 186 420C176 480 168 540 156 620Z','#140d1c',.85);
 g+=k('M186 300v120M150 470h72M186 250v-26','#2a1b34',3,.5);
 g+=k('M30 660q160 -46 330 0','#2a1b34',3,.35);
 g+=dots(26,'#ffd9a0',.7,355,10,380,40,400,.8,2,'tw');
 g+=fall(6,'#ffd9a0',.6,357,'dot');
 return S(g);};
A.shanghai=function(){var g='';
 var bs=[[30,380,52,400,'#170d24'],[92,300,40,480,'#1e1130'],[142,420,54,360,'#150c20'],[206,240,36,540,'#221437'],[252,340,48,440,'#180f26'],[310,420,56,360,'#150c20']];
 bs.forEach(function(b){g+=rc(b[0],b[1],b[2],b[3],6,b[4],.95);});
 g+=p('M206 240l18 -40 18 40z','#ff4fa8',.5);
 g+=k('M224 200v-40','#38e8ff',3,.6,{c:'tw',s:st(3)});
 for(var i=0;i<22;i++){var r=R(361+i),x=36+r()*326,y=260+r()*380; g+=rc(x,y,5,7,1,i%2?'#38e8ff':'#ff4fa8',R2(.35+r()*.5),{c:'tw',s:st(R2(2+r()*4),-R2(r()*6))});}
 g+=rc(20,660,350,16,8,'#ff4fa8',.18,{c:'fl',s:st(10)})+rc(20,690,350,14,7,'#38e8ff',.16,{c:'fl',s:st(12,-3)});
 g+=dots(20,'#ffffff',.7,363,10,380,30,240,.8,1.8,'tw');
 return S(g);};
A.kyoto=function(){var g='';
 g+=ci(88,120,34,'#f7e6b0',.85)+ci(88,120,54,'#f0c060',.14);
 var tiers=[[150,480,120],[162,420,96],[174,360,72],[186,306,48]];
 tiers.forEach(function(t){ g+=p('M'+(t[0]-t[2]/2)+' '+(t[1]-14)+'h'+t[2]+'v14h-'+t[2]+'z','#2a1b1c',.9)+k('M'+(t[0]-t[2]/2-8)+' '+t[1]+'h'+(t[2]+16),'#3a2424',4,.8); });
 g+=rc(190,270,10,46,3,'#2a1b1c',.9)+ci(195,262,6,'#f0c060',.9);
 g+=ci(60,420,12,'#c9453d',.85,{c:'fl',s:st(8)})+ci(60,420,5,'#f0c060',.85)+k('M60 400v-20','#3a2424',2.4,.6);
 g+=ci(330,400,11,'#c9453d',.8,{c:'fl',s:st(9,-3)})+ci(330,400,5,'#f0c060',.8)+k('M330 380v-18','#3a2424',2.4,.6);
 var rn=''; for(var i=0;i<16;i++){var x=10+i*24; rn+=k('M'+x+' 40l-12 90','#f0c060',1.4,.22);}
 g+='<g class="fa" style="--d:4s">'+rn+'</g>';
 g+=dots(14,'#f0c060',.6,365,20,370,60,300,1,2.6,'tw');
 return S(g);};
A.harbor=function(){var g='';
 g+=ci(300,110,26,'#f7e6b0',.9)+ci(300,110,44,'#fbbf24',.15);
 g+=p('M120 560l18 -220h34l18 220z','#dfe9f2',.95)+p('M132 420h44l6 60h-56z','#c93a44',.9)+p('M138 372h32l4 48h-40z','#dfe9f2',.95);
 g+=p('M136 340l14 -22 14 22z','#c93a44',.95)+ci(150,336,8,'#fbbf24',.9,{c:'tw',s:st(3)});
 g+='<g style="transform-origin:150px 336px" class="sw">'+p('M150 336L390 280V392Z','#fbbf24',.2)+'</g>';
 g+=p('M-20 580h430V800H-20Z','#0b2233',.9);
 g+=wave(600,'#38bdf8',.2,8,18,{c:'wv',s:st(14)})+wave(650,'#60a5fa',.16,7,14,{c:'wv',s:st(18,-4)});
 g+=k('M110 610q40 -10 80 0t80 0','#fbbf24',2,.35,{c:'fl',s:st(7)});
 g+=ci(52,600,5,'#fbbf24',.8,{c:'fl',s:st(6)})+ci(246,616,4,'#fbbf24',.7,{c:'fl',s:st(8,-3)});
 g+=dots(18,'#ffffff',.8,367,10,380,30,260,.8,1.8,'tw');
 return S(g);};
A.metro=function(){var g='';
 for(var i=0;i<10;i++){var r=R(371+i),y=120+r()*420,len=50+r()*120;
   g+=k('M-20 '+y+'h'+len,'#22d3ee',2.4,R2(.16+r()*.28),{c:'fa',s:st(R2(4+r()*4),-R2(r()*6))});
   g+=k('M-20 '+(y+14)+'h'+(len*.6),'#818cf8',2,.22,{c:'fa',s:st(R2(5+r()*4),-R2(r()*5))});}
 g+=rc(150,300,200,150,16,'#111a2e',.95)+rc(170,326,60,40,8,'#22d3ee',.35,{c:'tw',s:st(5)})+rc(250,326,60,40,8,'#f472b6',.35,{c:'fl',s:st(6)})+k('M170 420h160','#f472b6',3,.5);
 g+=ci(196,452,10,'#fde68a',.9)+ci(304,452,10,'#fde68a',.9);
 g+=k('M-20 640h430','#22d3ee',3,.35)+k('M-20 664h430','#818cf8',3,.3);
 g+=dots(18,'#ffffff',.7,373,10,380,40,300,.8,1.8,'tw');
 return S(g);};
/* ===== 山野露营（v42） ===== */
A.pinecamp=function(){var g='';
 g+=pineRow(7,540,560,'#2f5b45',.75,381);
 g+=tufts(16,600,640,'#3f7a5a',.5,383);
 g+=p('M60 640l60 -96 60 96z','#e0e8d8',.95)+p('M96 640l24 -40 24 40z','#c26a3a',.8)+k('M120 544v-14','#3f7a5a',3,.7);
 g+=k('M250 660h120','#3f7a5a',3,.4)+ci(310,620,10,'#c26a3a',.6,{c:'fl',s:st(8)});
 g+=k('M80 180q10 -10 20 0q10 -10 20 0','#3f7a5a',2,.5,{c:'dr',s:st(12)})+k('M130 220q8 -8 16 0q8 -8 16 0','#3f7a5a',1.8,.4,{c:'dr',s:st(15,-3)});
 g+=dots(12,'#9cc4a4',.6,385,20,370,60,420,1,2.6,'tw');
 return S(g);};
A.campfire=function(){var g='';
 g+=k('M120 640l110 -22','#6b4a2e',10,.9)+k('M230 640l-110 -22','#5a3d25',10,.9);
 g+='<g class="fl" style="--d:1.6s">'+p('M175 630C160 590 190 570 178 540C202 560 210 586 200 614C214 600 222 578 218 556C242 590 236 630 175 630Z','#ff8a3d',.9)+'</g>';
 g+='<g class="fl" style="--d:2.2s">'+p('M182 628C174 604 194 590 186 570C202 584 206 600 200 618C210 610 214 596 212 584C228 604 222 628 182 628Z','#ffd166',.85)+'</g>';
 g+=ci(196,470,4,'#ffb347',.9,{c:'fl',s:st(4)})+ci(168,420,3,'#ff8a3d',.8,{c:'fl',s:st(5,-2)})+ci(224,400,3,'#ffd166',.85,{c:'fl',s:st(6,-4)});
 g+=ci(196,610,90,'#ff8a3d',.16,{c:'br',s:st(5)});
 g+=dots(34,'#ffe6b0',.8,391,10,380,30,300,.8,1.8,'tw');
 g+=p('M280 660l70 -110 70 110z','#2a1a10',.9)+p('M322 660l28 -46 28 46z','#ff8a3d',.35);
 return S(g);};
A.laketent=function(){var g='';
 g+=ci(300,120,40,'#fff6e0',.9)+ci(300,120,60,'#e07a5f',.16);
 g+=p('M-20 560C70 520 150 548 220 520C290 494 340 530 410 514V800H-20Z','#4a88a8',.25);
 g+=p('M-20 640H410V800H-20Z','#a7cbd9',.4);
 g+=wave(660,'#4a88a8',.22,8,16,{c:'wv',s:st(14)})+wave(700,'#e07a5f',.14,6,12,{c:'wv',s:st(18,-4)});
 g+=p('M120 640l70 -100 70 100z','#f4f8fa',.95)+p('M160 640l30 -44 30 44z','#e07a5f',.55);
 g+=k('M120 640h140','#4a88a8',3,.5);
 g+=k('M190 700h120','#ffffff',2,.5,{c:'fl',s:st(7)});
 g+=dots(14,'#ffffff',.8,393,20,370,60,420,1,2.6,'tw');
 return S(g);};
A.autumncamp=function(){var g='';
 g+=pineRow(5,520,560,'#8a4a2a',.7,395);
 g+=fall(14,'#c2662f',.85,397,'leaf')+fall(8,'#e8b06a',.8,399,'leaf');
 g+=p('M140 640l64 -98 64 98z','#f3e2c6',.95)+p('M180 640l24 -38 24 38z','#8a4a2a',.6);
 g+=ci(300,560,10,'#c2662f',.75,{c:'fl',s:st(8)})+ci(320,590,7,'#e8b06a',.7,{c:'fl',s:st(9,-3)});
 g+=k('M60 700q140 -24 280 0','#c2662f',3,.35);
 g+=dots(12,'#e8b06a',.6,401,20,370,80,420,1,2.6,'tw');
 return S(g);};
A.starcamp=function(){var g='';
 g+=dots(70,'#ffffff',.9,403,0,390,0,520,.6,1.8,'tw');
 g+='<ellipse cx="200" cy="240" rx="220" ry="60" fill="#8b9cff" fill-opacity=".12" transform="rotate(-18 200 240)"/>';
 g+=ci(300,140,18,'#c4b5fd',.5,{c:'br',s:st(9)});
 g+=p('M90 640l84 -120 84 120z','#1a2240',.95)+p('M144 640l30 -44 30 44z','#c4b5fd',.25);
 g+=k('M90 640h168','#c4b5fd',3,.4);
 g+=ci(310,600,26,'#fb7185',.5,{c:'br',s:st(6)})+ci(310,600,10,'#ffd166',.85,{c:'fl',s:st(4)})+k('M296 620l28 -8','#5a3d25',6,.9);
 g+=fall(8,'#c4b5fd',.6,405,'dot');
 return S(g);};
A.mistvalley=function(){var g='';
 g+=ci(280,130,44,'#fff3d6',.95)+ci(280,130,72,'#c98a5a',.18);
 g+=p('M-20 460C60 400 130 440 200 396C262 358 320 420 410 386V800H-20Z','#8fb3ae',.28);
 g+=p('M-20 560C70 506 150 546 226 508C294 476 348 524 410 508V800H-20Z','#5f8f8a',.3);
 g+=el(150,450,190,16,'#ffffff',.62,{c:'dr',s:st(22)})+el(250,540,210,14,'#ffffff',.5,{c:'dr',s:st(26,-6)});
 g+=k('M80 220q10 -10 20 0q10 -10 20 0','#5f8f8a',2,.5,{c:'dr',s:st(12)})+k('M140 260q8 -8 16 0q8 -8 16 0','#5f8f8a',1.8,.4,{c:'dr',s:st(15,-3)});
 g+=dots(14,'#b8d3d0',.6,411,20,370,60,420,1,2.6,'tw');
 return S(g);};
/* ===== 音乐现场（v42） ===== */
A.vinyl=function(){var g='';
 g+='<g class="sp" style="--d:24s;transform-origin:195px 360px">'
  +ci(195,360,120,'#0c0b0a',.95)
  +'<circle cx="195" cy="360" r="108" fill="none" stroke="#d4a373" stroke-opacity=".3" stroke-width="1.6"/>'
  +'<circle cx="195" cy="360" r="92" fill="none" stroke="#d4a373" stroke-opacity=".24" stroke-width="1.4"/>'
  +'<circle cx="195" cy="360" r="76" fill="none" stroke="#d4a373" stroke-opacity=".2" stroke-width="1.4"/>'
  +'<circle cx="195" cy="360" r="60" fill="none" stroke="#d4a373" stroke-opacity=".18" stroke-width="1.2"/>'
  +'</g>';
 g+=ci(195,360,34,'#d4a373',.92)+ci(195,360,6,'#141210',1);
 g+=k('M60 180q10 -22 24 0','#d4a373',3,.7,{c:'fl',s:st(6)})+ci(84,176,4,'#d4a373',.8);
 g+=dots(14,'#f0e0c8',.6,421,20,370,60,620,1,3,'tw');
 return S(g);};
A.eqwave=function(){var g='';
 var hs=[54,96,140,84,170,120,64,110,150,80,130,60];
 for(var i=0;i<hs.length;i++){var x=26+i*30,h=hs[i]; g+=rc(x,560-h,20,h,6,i%3?'#22d3ee':'#a78bfa',.55,{c:i%2?'fl':'br',s:st(R2(1.6+i%3*.5),-i*.2)});}
 g+=k('M10 400q50 -60 110 0t110 0 110 0','#f472b6',3,.5,{c:'wv',s:st(9)});
 g+=k('M10 300q60 -46 120 0t120 0','#22d3ee',2,.4,{c:'wv',s:st(12,-3)});
 g+=ci(195,170,66,'#22d3ee',.12,{c:'br',s:st(6)})+dots(26,'#ffffff',.8,431,10,380,40,300,.8,1.8,'tw');
 return S(g);};
A.stage=function(){var g='';
 g+='<g class="sw" style="--d:9s">'+p('M110 60L300 700H60Z','#f472b6',.16)+'</g>';
 g+='<g class="sw" style="--d:11s">'+p('M290 60L360 700H200Z','#a855f7',.16)+'</g>';
 g+='<g class="sw" style="--d:13s">'+p('M200 40L140 700H260Z','#fde68a',.1)+'</g>';
 g+=ci(110,90,10,'#fde68a',.9,{c:'br',s:st(5)})+ci(290,90,10,'#f472b6',.9,{c:'br',s:st(6)})+ci(200,70,9,'#a855f7',.9,{c:'br',s:st(7)});
 g+=p('M-20 700H410V800H-20Z','#1a1026',.9);
 g+=fall(16,'#f472b6',.75,441,'sq');
 g+=dots(26,'#fde68a',.75,443,10,380,40,520,.8,2,'tw');
 return S(g);};
A.piano=function(){var g='';
 for(var i=0;i<14;i++){ g+=rc(10+i*27,430,25,180,4,'#ffffff',.95)+k('M'+(10+i*27)+' 430v180','#c9ccd4',1.4,.8); }
 for(var j=0;j<10;j++){ if(j%7===2||j%7===6) continue; g+=rc(24+j*27,430,16,104,3,'#1f2937',.95); }
 g+=k('M180 380q22 -20 44 0q22 20 44 0','#e11d48',4,.8,{c:'fl',s:st(6)});
 g+=ci(300,320,9,'#1f2937',.85)+k('M300 320v-46','#1f2937',3,.8)+k('M300 274q14 2 18 -10','#1f2937',3,.7);
 g+=ci(90,300,7,'#9aa3b2',.8)+k('M90 300v-36','#9aa3b2',2.6,.7);
 g+=dots(12,'#9aa3b2',.5,451,20,370,60,400,1,2.6,'tw');
 return S(g);};
A.guitar=function(){var g='';
 g+=el(195,420,120,96,'#c9834a',.95,{t:'rotate(-18 195 420)'});
 g+=el(195,420,52,46,'#5b3418',.95,{t:'rotate(-18 195 420)'});
 g+=rc(288,196,26,240,8,'#8b4513',.95,{t:'rotate(32 301 316)'})+rc(340,120,46,72,10,'#b5651d',.95,{t:'rotate(32 363 156)'});
 g+=k('M150 560l220 -300M170 580l220 -300M190 600l220 -300','#f0e0c8',1.6,.7);
 g+=dots(10,'#e0a96d',.6,461,20,370,80,620,1,2.6,'tw');
 g+=k('M60 240q10 -10 20 0q10 -10 20 0','#b5651d',2.4,.6,{c:'fl',s:st(8)})+ci(96,232,5,'#b5651d',.8,{c:'fl',s:st(9,-2)});
 return S(g);};
A.synth=function(){var g='';
 for(var i=0;i<6;i++){ g+=k('M-20 '+(470+i*i*5.4)+'h430','#ff2ea6',1.6,.3-i*.03); }
 for(var j=-4;j<=4;j++){ g+=k('M195 470L'+(195+j*90)+' 800','#00e5ff',1.4,.2); }
 g+=ci(195,250,80,'#ff2ea6',.85);
 for(var s2=0;s2<4;s2++){ g+=rc(120,290+s2*16,150,7,3,'#0c0a1a',.9); }
 g+=k('M60 240q10 -10 20 0q10 -10 20 0','#ffd166',2.4,.7,{c:'fl',s:st(7)});
 g+=dots(24,'#ffffff',.8,471,10,380,40,300,.8,1.8,'tw');
 return S(g);};
/* ===== 特殊图标系列场景（v43）：星穹圣殿 / 机甲核心 / 棱镜幻界 ===== */
function sanctumScene(q){var g='';
 g+='<g class="sp" style="--d:70s;transform-origin:195px 300px">';
 for(var i=0;i<12;i++){var a=i*Math.PI/6;
   g+=k('M'+R2(195+Math.cos(a)*58)+' '+R2(300+Math.sin(a)*58)+'L'+R2(195+Math.cos(a)*152)+' '+R2(300+Math.sin(a)*152),q.main,2,.32);}
 g+=ringC(195,300,152,q.main,.6)+ringC(195,300,106,q.main,.45)+ringC(195,300,64,q.alt,.55);
 g+='</g>';
 g+=ci(195,300,40,q.main,.92)+ci(195,300,25,'#ffffff',.92)+ci(195,300,62,q.main,.2,{c:'br',s:st(6)});
 g+=k('M60 780V330a135 135 0 01270 0V780','#ffffff',3,.14);
 g+=rc(16,300,28,420,12,q.p1,.9)+rc(346,300,28,420,12,q.p1,.9);
 g+=k('M30 330v350',q.alt,2,.4,{c:'br',s:st(7)})+k('M360 330v350',q.alt,2,.4,{c:'br',s:st(8,-2)});
 g+=p('M-20 620C60 552 140 590 204 552C268 514 330 568 410 540V800H-20Z',q.p1,.78);
 g+=p('M-20 690C70 650 160 682 240 656C310 634 360 662 410 650V800H-20Z',q.p2,.9);
 g+=dots(44,q.main,.9,501,10,380,40,600,.8,2.4,'tw')+dots(16,'#ffffff',.85,503,20,370,60,520,1,3,'fl');
 g+=fall(10,q.main,.6,505,'dot')+fall(6,q.alt,.55,507,'dot');
 g+=star(52,86,12,q.main,.8,{c:'br',s:st(4)})+star(340,130,9,q.main,.7,{c:'br',s:st(5,-2)});
 return S(g);}
A.sanctumgold=function(){return sanctumScene({main:'#f6c453',alt:'#a78bfa',p1:'#241a4d',p2:'#120e2e'});};
A.sanctumrose=function(){return sanctumScene({main:'#ff7ab8',alt:'#f6c453',p1:'#3a1640',p2:'#1c0a22'});};
A.sanctumjade=function(){return sanctumScene({main:'#34d399',alt:'#f6c453',p1:'#0f3a30',p2:'#07211b'});};

function coreScene(p){var g='';
 g+='<g class="sp" style="--d:38s;transform-origin:195px 320px">'
  +'<circle cx="195" cy="320" r="132" fill="none" stroke="'+p.main+'" stroke-opacity=".65" stroke-width="2.4" stroke-dasharray="26 14 6 14"/>'
  +'<circle cx="195" cy="320" r="112" fill="none" stroke="'+p.main+'" stroke-opacity=".4" stroke-width="1.6" stroke-dasharray="4 10"/>'
  +'</g>';
 g+='<g class="spr" style="--d:52s;transform-origin:195px 320px">'
  +'<circle cx="195" cy="320" r="92" fill="none" stroke="'+p.alt+'" stroke-opacity=".55" stroke-width="2" stroke-dasharray="10 18"/>'
  +'</g>';
 g+=k('M195 176v34M195 430v34M51 320h34M305 320h34',p.main,2.4,.7);
 g+=ci(195,320,52,p.main,.35,{c:'br',s:st(3.5)})+ci(195,320,30,p.main,.9)+ci(195,320,14,'#ffffff',.95);
 g+='<polygon points="195,286 224,304 224,340 195,358 166,340 166,304" fill="none" stroke="'+p.alt+'" stroke-opacity=".7" stroke-width="2"/>';
 for(var i=0;i<10;i++){var r=R(511+i),x=R2(r()*380),y=R2(80+r()*480);
   g+='<polygon points="'+(x-12)+','+y+' '+x+','+(y-14)+' '+(x+12)+','+y+' '+x+','+(y+14)+'" fill="none" stroke="'+p.main+'" stroke-opacity=".16" stroke-width="1.4"/>';}
 g+=rc(-20,180,430,3,2,p.main,.45,{c:'fa',s:st(5)});
 g+=k('M30 70h44M30 70v44M360 70h-44M360 70v44M30 720h44M30 720v-44M360 720h-44M360 720v-44',p.main,3,.55);
 g+=k('M52 660h30M52 672h18M52 684h24',p.alt,2,.5,{c:'br',s:st(4)});
 g+=k('M330 120h24M330 132h14',p.main,2,.5,{c:'tw',s:st(4)});
 g+=dots(26,p.main,.8,513,10,380,60,700,.8,1.8,'tw');
 return S(g);}
A.corecyan=function(){return coreScene({main:'#22d3ee',alt:'#f472b6'});};
A.corered=function(){return coreScene({main:'#ff3b5c',alt:'#fbbf24'});};
A.corelime=function(){return coreScene({main:'#a3e635',alt:'#22d3ee'});};

function prismScene(q){var g='';
 g+='<g class="fl" style="--d:9s">'
  +'<path d="M195 150L300 300L195 500L90 300Z" fill="'+q.c1+'" fill-opacity=".22"/>'
  +'<path d="M195 150L300 300L195 500Z" fill="'+q.c2+'" fill-opacity=".26"/>'
  +'<path d="M195 150L90 300L195 500Z" fill="'+q.c3+'" fill-opacity=".2"/>'
  +'<path d="M195 150L300 300L195 500L90 300Z" fill="none" stroke="#ffffff" stroke-opacity=".55" stroke-width="1.8"/>'
  +'<path d="M90 300H300M195 150V500" stroke="#ffffff" stroke-opacity=".35" stroke-width="1.4"/>'
  +'</g>';
 g+=k('M40 520q80 -190 155 -190t155 190','#ff5ea8',4,.4,{c:'wv',s:st(11)});
 g+=k('M56 540q72 -164 139 -164t139 164','#f6c453',3.4,.36,{c:'wv',s:st(13,-3)});
 g+=k('M72 560q62 -138 123 -138t123 138','#38bdf8',3,.32,{c:'wv',s:st(15,-5)});
 g+=k('M88 580q54 -112 107 -112t107 112','#a855f7',2.6,.3,{c:'wv',s:st(17,-7)});
 var sh=[[70,180,26,q.c1],[320,220,20,q.c2],[100,420,16,q.c3],[300,470,22,q.c1],[250,100,12,q.c2]];
 for(var i=0;i<sh.length;i++){var s=sh[i];
  g+='<g class="'+(i%2?'br':'fl')+'" style="--d:'+(6+i*1.5)+'s;--dl:'+(-i)+'s">'
   +'<path d="M'+s[0]+' '+s[1]+'l'+s[2]+' '+(s[2]*.5)+'l-'+s[2]+' '+(s[2]*.7)+'l-'+s[2]+' -'+(s[2]*.7)+'z" fill="'+s[3]+'" fill-opacity=".4" stroke="#ffffff" stroke-opacity=".5" stroke-width="1.2"/>'
   +'</g>';}
 g+=dots(20,q.c1,.55,521,10,380,40,620,2,5,'br')+dots(16,q.c2,.5,523,10,380,60,600,2,5,'fl');
 g+=dots(30,'#ffffff',.85,525,10,380,30,640,.8,2,'tw');
 g+=p('M-20 690C70 650 160 676 240 654C310 636 360 660 410 650V800H-20Z',q.c3,.28);
 return S(g);}
A.prismrose=function(){return prismScene({c1:'#ff5ea8',c2:'#a855f7',c3:'#38bdf8'});};
A.prismsea=function(){return prismScene({c1:'#38bdf8',c2:'#8b5cf6',c3:'#fb7185'});};
A.prismnight=function(){return prismScene({c1:'#c084fc',c2:'#22d3ee',c3:'#fde68a'});};

/* ===== 液态玻璃系列升级（v44）：极光绸带 / 玻璃气泡 / 磨砂弧线 ===== */
function glassBubbles(sd){var g='';
 for(var i=0;i<11;i++){var r=R(sd+i),x=R2(20+r()*350),y=R2(90+r()*520),rr=R2(8+r()*28);
  g+='<circle cx="'+x+'" cy="'+y+'" r="'+rr+'" fill="#ffffff" fill-opacity=".14" stroke="#ffffff" stroke-opacity=".5" stroke-width="1.2" class="fl" style="--d:'+R2(7+r()*7)+'s;--dl:'+(-R2(r()*5))+'s"/>'
   +'<circle cx="'+R2(x-rr*.3)+'" cy="'+R2(y-rr*.35)+'" r="'+R2(rr*.24)+'" fill="#ffffff" fill-opacity=".78"/>';
 }
 return g;}
A.liquid=function(){var g='';
 g+=k('M-30 250C80 150 150 330 250 240C320 178 370 236 430 200','#4f7cff',26,.18,{c:'wv',s:st(16)});
 g+=k('M-30 330C90 240 170 400 280 310C350 250 380 300 430 270','#9b6bff',22,.16,{c:'wv',s:st(20,-5)});
 g+=k('M-30 420C100 350 180 480 300 400C360 360 390 396 430 370','#38bdf8',18,.14,{c:'wv',s:st(24,-9)});
 g+=glassBubbles(601);
 g+=dots(26,'#ffffff',.8,603,10,380,40,640,.8,2,'tw');
 return S(g);};
A.light=function(){var g='';
 g+=ci(300,140,56,'#ffffff',.85)+ci(300,140,96,'#bfdbfe',.2,{c:'br',s:st(10)});
 g+=k('M-30 300C90 210 180 360 300 270C350 236 390 260 430 240','#93c5fd',30,.16,{c:'wv',s:st(18)});
 g+=k('M-30 400C100 330 190 460 320 380C370 350 400 366 430 350','#60a5fa',22,.12,{c:'wv',s:st(22,-6)});
 g+=glassBubbles(611);
 g+=dots(20,'#ffffff',.85,613,10,380,40,640,.8,2,'tw');
 return S(g);};
A.titanium=function(){var g='';
 for(var i=0;i<4;i++){var y=170+i*92; g+=p('M-30 '+y+'L430 '+(y-46)+'V'+(y-14)+'L-30 '+(y+32)+'Z','#94a3b8',.16,{c:'dr',s:st(12+i*3,-i)});}
 g+=k('M-30 210L430 164M-30 302L430 256M-30 394L430 348','#ffffff',2,.35,{c:'dr',s:st(14)});
 g+=glassBubbles(621);
 g+=dots(18,'#e5e7eb',.7,623,10,380,40,640,.8,2,'tw');
 return S(g);};
A.summit=function(){var g='';
 g+=ci(310,120,40,'#ffffff',.9)+ci(310,120,68,'#a7c4dd',.22);
 g+=p('M-20 470C70 400 130 448 200 396C262 352 320 420 410 380V800H-20Z','#a7c4dd',.3);
 g+=p('M-20 570C80 512 150 556 230 514C296 480 350 530 410 516V800H-20Z','#5b87b8',.32);
 g+=p('M-20 660C80 630 170 654 250 630C320 610 366 634 410 626V800H-20Z','#3c679a',.26);
 g+=el(160,470,180,16,'#ffffff',.6,{c:'dr',s:st(20)})+el(250,560,200,14,'#ffffff',.45,{c:'dr',s:st(24,-6)});
 g+=fall(18,'#ffffff',.8,631,'dot')+dots(20,'#ffffff',.85,633,10,380,40,620,.8,2,'tw');
 return S(g);};
A.frost=function(){var g='';
 for(var i=0;i<8;i++){var r=R(641+i),x=R2(30+r()*330),y=R2(80+r()*520),rr=R2(10+r()*18);
  g+=flake(x,y,rr,'#7ec8e3',.5,{c:i%2?'br':'fl',s:st(R2(6+r()*8),-R2(r()*5))});}
 g+=k('M-30 330C90 260 180 400 300 320C356 282 396 300 430 286','#7ec8e3',22,.14,{c:'wv',s:st(20)});
 g+=k('M-30 430C100 366 190 480 310 410C360 380 400 392 430 380','#bae6fd',18,.16,{c:'wv',s:st(24,-6)});
 g+=dots(26,'#ffffff',.9,643,10,380,40,640,.8,2.2,'tw')+fall(10,'#ffffff',.75,645,'dot');
 return S(g);};
A.hologram=function(){var g='';
 g+=ci(195,330,100,'#a855f7',.14,{c:'br',s:st(8)})+ci(195,330,70,'#22d3ee',.16,{c:'br',s:st(6,-2)});
 for(var i=0;i<4;i++){ g+=k('M'+(60+i*16)+' 560q'+(48+i*6)+' -'+(150+i*18)+' '+(136+i*16)+' 0','#'+['a855f7','22d3ee','f472b6','fde68a'][i],4-i*.6,.42,{c:'wv',s:st(12+i*3,-i*2)}); }
 g+=k('M-20 640q100 -40 200 0t250 -20','#22d3ee',2,.3,{c:'wv',s:st(14)});
 g+=glassBubbles(651);
 g+=dots(40,'#ffffff',.9,653,10,380,20,640,.7,2,'tw')+fall(8,'#f0abfc',.6,655,'dot');
 return S(g);};
/* ===== 高级质感系列升级（v44）：绸缎 / 丝绒 / 珐琅 / 宝石 ===== */
function silkScene(c){var g='';
 g+=p('M-30 300C90 180 200 360 430 200V310C230 440 90 300 -30 400Z',c.a,.3,{c:'wv',s:st(18)});
 g+=p('M-30 430C100 330 220 490 430 340V430C240 540 100 430 -30 510Z',c.b,.26,{c:'wv',s:st(22,-5)});
 g+=p('M-30 560C90 500 220 620 430 500V620C240 700 110 620 -30 660Z',c.a,.2,{c:'wv',s:st(26,-10)});
 g+=k('M-30 330C90 200 200 370 430 220','#ffffff',2,.4,{c:'wv',s:st(16)});
 g+=k('M-30 470C100 360 220 510 430 360','#ffffff',1.6,.28,{c:'wv',s:st(20,-6)});
 g+=dots(30,'#ffffff',.75,701,10,380,40,620,.8,2.2,'tw')+dots(12,c.g,.7,703,20,370,80,640,1.6,4,'br');
 return S(g);}
function velvetScene(c){var g='';
 g+=el(90,260,220,150,c.a,.18,{c:'dr',s:st(24)})+el(320,430,240,170,c.b,.14,{c:'dr',s:st(28,-8)});
 g+=el(200,640,300,150,c.a,.2,{c:'dr',s:st(30,-14)});
 g+=k('M-30 200C90 250 180 150 430 240','#ffffff',2,.12,{c:'wv',s:st(26)});
 g+=k('M-30 320C110 360 200 270 430 350','#ffffff',1.6,.1,{c:'wv',s:st(30,-6)});
 g+=dots(36,c.g,.85,711,10,380,40,640,.8,2.2,'tw')+dots(14,'#ffffff',.7,713,10,380,40,640,1,3,'fl');
 return S(g);}
function enamelScene(c){var g='';
 g+=ci(195,330,120,'#ffffff',.9)+ci(195,330,104,'#f1f5fb',.9)+ringC(195,330,104,c.a,.35);
 g+=k('M120 330q75 -70 150 0t-150 0','#ffffff',3,.9);
 g+=k('M100 380q95 50 190 0','#ffffff',3,.7);
 g+=k('M-30 560C90 500 200 600 430 480V800H-30Z',c.a,.22,{c:'wv',s:st(24)});
 g+=dots(24,'#ffffff',.85,721,10,380,40,620,.8,2.2,'tw')+dots(10,c.b,.6,723,20,370,80,640,1.6,4,'br');
 return S(g);}
function gemScene(c){var g='';
 g+='<g class="fl" style="--d:9s">'
  +'<path d="M195 170L330 320L195 540L60 320Z" fill="'+c.a+'" fill-opacity=".32"/>'
  +'<path d="M195 170L330 320L195 540Z" fill="'+c.b+'" fill-opacity=".3"/>'
  +'<path d="M195 170L60 320L195 540Z" fill="#ffffff" fill-opacity=".16"/>'
  +'<path d="M195 170L330 320L195 540L60 320Z" fill="none" stroke="#ffffff" stroke-opacity=".6" stroke-width="1.8"/>'
  +'<path d="M60 320H330M195 170V540" stroke="#ffffff" stroke-opacity=".35" stroke-width="1.4"/>'
  +'</g>';
 g+=ci(195,320,120,c.a,.16,{c:'br',s:st(8)});
 g+=star(70,150,16,c.b,.85,{c:'br',s:st(4)})+star(322,210,12,'#ffffff',.8,{c:'br',s:st(5,-2)})+star(110,500,10,c.a,.8,{c:'fl',s:st(6)});
 g+=k('M40 620q80 -40 160 0t190 -20','#ffffff',2.4,.3,{c:'wv',s:st(18)});
 g+=dots(30,'#ffffff',.85,731,10,380,40,640,.8,2.2,'tw')+dots(12,c.a,.6,733,10,380,60,640,1.6,4,'fl');
 return S(g);}
A.silk=function(){return silkScene({a:'#c9a227',b:'#e8d7a8',g:'#f6e7b0'});};
A.velvet=function(){return velvetScene({a:'#7c8cff',b:'#a78bfa',g:'#c7d2fe'});};
A.enamel=function(){return enamelScene({a:'#2f6fed',b:'#7cb2ff'});};
A.onyx=function(){return gemScene({a:'#9ca3af',b:'#e5e7eb'});};
A.rosegold=function(){return gemScene({a:'#c0785f',b:'#e8b19a'});};
A.graphite=function(){return gemScene({a:'#4b5563',b:'#9aa3b2'});};
A.emerald=function(){return gemScene({a:'#10b981',b:'#34d399'});};
A.sapphire=function(){return gemScene({a:'#3b82f6',b:'#60a5fa'});};
A.opal=function(){return gemScene({a:'#8b5cf6',b:'#22d3ee'});};
A.bronze=function(){return gemScene({a:'#c98f52',b:'#e7c08a'});};
A.cloudjade=function(){return gemScene({a:'#5f9183',b:'#a7c9bb'});};
A.noirgold=function(){return gemScene({a:'#d4af37',b:'#f0d78c'});};
/* ===== 花漾神域 / 山海神兽 / 齿轮工坊（v44 超级系列） ===== */
function flowerScene(c){var g='';
 g+='<g class="sp" style="--d:90s;transform-origin:195px 300px">';
 for(var i=0;i<8;i++){var a=i*Math.PI/4, x=R2(195+Math.cos(a)*92), y=R2(300+Math.sin(a)*92);
  g+='<ellipse cx="'+x+'" cy="'+y+'" rx="46" ry="24" fill="'+c.p+'" fill-opacity=".28" transform="rotate('+Math.round(i*45)+' '+x+' '+y+')"/>';}
 g+='</g>';
 g+=ci(195,300,42,c.p,.92)+ci(195,300,26,'#ffffff',.9)+ci(195,300,12,c.s,.9);
 g+=k('M40 780C90 620 120 540 80 430','#2f855a',5,.45,{c:'sw',s:st(11)})+k('M340 780C300 640 280 560 330 450','#2f855a',4.4,.4,{c:'sw',s:st(13,-4)});
 for(var j=0;j<6;j++){var r=R(741+j),x=R2(30+r()*330),y=R2(90+r()*520),s=R2(8+r()*10);
  g+=ci(x,y,s,c.p,R2(.5+r()*.4),{c:j%2?'fl':'br',s:st(R2(6+r()*5),-R2(r()*4))})+ci(x,y,s*.4,c.s,.85);}
 g+=fall(22,c.p,.8,743,'petal')+fall(10,'#ffffff',.7,745,'petal');
 g+=dots(30,'#ffffff',.85,747,10,380,30,640,.8,2,'tw');
 return S(g);}
A.blossom=function(){return flowerScene({p:'#ff7eb3',s:'#ffc2d6'});};
A.rosegarden=function(){return flowerScene({p:'#e0355e',s:'#ff8fa3'});};
A.tulip=function(){return flowerScene({p:'#f26d5b',s:'#ffb375'});};
A.sunflower=function(){return flowerScene({p:'#f5a300',s:'#ffd85c'});};
A.wisteria=function(){return flowerScene({p:'#8b5cf6',s:'#c4b5fd'});};
A.bluelily=function(){return flowerScene({p:'#3b82f6',s:'#93c5fd'});};
function mythScene(c){var g='';
 g+=ci(312,140,54,c.g,.9)+ci(312,140,86,c.g,.16,{c:'br',s:st(9)});
 var body='';
 for(var i=0;i<26;i++){var t=i/25,x=R2(30+t*330),y=R2(420+Math.sin(t*Math.PI*2.2)*80); body+=ci(x,y,R2(13-i*.25),c.a,.26);}
 g+=body;
 g+=k('M20 470C100 380 150 520 230 440C300 374 350 480 420 410',c.a,10,.5,{c:'wv',s:st(16)});
 g+=k('M20 470C100 380 150 520 230 440C300 374 350 480 420 410','#ffffff',2,.35,{c:'wv',s:st(16)});
 for(var j=0;j<14;j++){var t2=j/13,x2=R2(40+t2*320),y2=R2(455+Math.sin(t2*Math.PI*2.2)*78);
  g+=ci(x2,y2,4.6,c.g,.65,{c:'tw',s:st(R2(3+j%3),-j*.3)});}
 g+=cloud(30,200,110,c.a,.3,{c:'dr',s:st(20)})+cloud(230,260,90,'#ffffff',.2,{c:'dr',s:st(24,-6)});
 g+=fall(14,c.g,.65,751,'dot')+dots(40,'#ffffff',.85,753,10,380,30,640,.8,2,'tw');
 return S(g);}
A.qinglong=function(){return mythScene({a:'#3ddc97',g:'#f6c453'});};
A.zhuque=function(){return mythScene({a:'#ff4d4d',g:'#f6c453'});};
A.baihu=function(){return mythScene({a:'#cbd5e1',g:'#f6c453'});};
A.xuanwu=function(){return mythScene({a:'#37c7d4',g:'#f6c453'});};
A.qilin=function(){return mythScene({a:'#f6c453',g:'#ff8a3d'});};
A.jiuwei=function(){return mythScene({a:'#f472b6',g:'#f6c453'});};
function cog(x,y,r,n,col,op,extra){var pts=[];
 for(var i=0;i<n*2;i++){var a=Math.PI*i/n, rr=i%2?r:r*1.16; pts.push(R2(x+Math.cos(a)*rr)+','+R2(y+Math.sin(a)*rr));}
 return '<polygon points="'+pts.join(' ')+'" fill="none" stroke="'+col+'" stroke-width="'+(r*.26).toFixed(1)+'" stroke-opacity="'+op+'"'+(extra||'')+'/>'
  +'<circle cx="'+x+'" cy="'+y+'" r="'+(r*.42).toFixed(1)+'" fill="none" stroke="'+col+'" stroke-width="'+(r*.16).toFixed(1)+'" stroke-opacity="'+op+'"'+(extra||'')+'/>';}
function gearScene(c){var g='';
 g+='<g class="sp" style="--d:46s;transform-origin:195px 330px">'+cog(195,330,96,12,c.a,.7)+'</g>';
 g+='<g class="spr" style="--d:34s;transform-origin:195px 330px">'+cog(195,330,44,8,c.g,.85)+'</g>';
 g+='<g class="sp" style="--d:28s;transform-origin:86px 200px">'+cog(86,200,34,8,c.a,.55)+'</g>';
 g+='<g class="spr" style="--d:38s;transform-origin:306px 214px">'+cog(306,214,28,7,c.g,.5)+'</g>';
 g+=ci(195,330,14,c.g,.9)+ci(195,330,86,c.a,.12,{c:'br',s:st(7)});
 g+=cloud(30,620,120,'#ffffff',.16,{c:'dr',s:st(22)})+cloud(230,660,100,c.b,.18,{c:'dr',s:st(26,-6)});
 g+=k('M40 700h60M40 712h34M318 700h32','#ffffff',2,.4,{c:'tw',s:st(4)});
 g+=dots(26,'#ffffff',.75,761,10,380,40,640,.8,2,'tw')+fall(8,c.g,.6,763,'dot');
 return S(g);}
A.brassgear=function(){return gearScene({a:'#d9a441',g:'#f6d78a',b:'#8a5a2b'});};
A.clocktower=function(){return gearScene({a:'#c9a227',g:'#e2c97e',b:'#7c8cff'});};
A.airship=function(){return gearScene({a:'#b87333',g:'#e8c39e',b:'#38bdf8'});};
A.mechheart=function(){return gearScene({a:'#ff5a5f',g:'#f6c453',b:'#22d3ee'});};
A.pocketwatch=function(){return gearScene({a:'#7aa2f7',g:'#c0caf5',b:'#f6c453'});};
/* 渲染入口：仅渲染当前皮肤一层 SVG */
window.ZD_FX=function(theme){
  var el=document.getElementById('zdFx');
  if(!el){el=document.createElement('div');el.id='zdFx';document.body.appendChild(el);}
  if(el._t===theme)return;
  el._t=theme;
  var fn=A[theme];
  el.innerHTML=fn?fn():'';
};
window.ZD_FX_LIST=Object.keys(A);
})();
