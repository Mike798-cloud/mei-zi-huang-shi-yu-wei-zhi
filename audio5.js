'use strict';
// Original procedural foley and arcade effects. Each event has its own transient and body.
const arcAudio=(()=>{
 let ctx,master,limiter;const bank=new Map(),active=new Set(),last=new Map();let variant=0;
 const cfg={dash_warn:[.75,.24,2,.25],dash_fire:[.66,.29,2,.2],laser_fire:[.85,.24,2,.2],sweep_warn:[.65,.25,2,.25],sweep_fire:[.8,.25,2,.2],ink_warn:[.6,.23,2,.25],ink_fire:[.72,.29,2,.2],ring_warn:[.53,.22,2,.25],ring_fire:[.52,.25,2,.2],shot:[.10,.16,4,.09],enemy_hit:[.13,.26,5,.06],armor_hit:[.17,.24,4,.08],shield_hit:[.16,.16,3,.17],critical:[.30,.35,4,.09],combo:[.22,.20,1,.4],player_hit:[.34,.35,3,.2],enemy_destroy:[.32,.30,4,.08],boss_destroy:[1.15,.42,2,.4],pickup_health:[.42,.24,2,.1],pickup_power:[.55,.26,2,.1],boss_warning:[.60,.23,2,.3],laser_warn:[.46,.22,2,.3],phase_change:[.55,.26,2,.3],wave_clear:[.72,.26,2,.1],perfect_wave:[.84,.31,2,.1],stage_clear:[1.15,.28,2,.1],record:[.64,.23,1,.15],failed:[.55,.24,1,.1],step:[.12,.12,4,.11],crate_slide:[.24,.25,4,.12],crate_settle:[.23,.30,4,.12],blocked:[.13,.19,3,.2],undo:[.16,.13,2,.1],circuit_step:[.12,.14,2,.1],circuit_step2:[.12,.14,2,.1],circuit_step3:[.12,.14,2,.1],switch:[.21,.24,3,.1],circuit_power:[1.05,.31,2,.1],door_open:[.85,.27,2,.1]};
 const high=new Set(['dash_warn','dash_fire','laser_fire','sweep_warn','sweep_fire','ink_warn','ink_fire','ring_warn','ring_fire','critical','player_hit','boss_destroy','boss_warning','laser_warn','phase_change','perfect_wave','stage_clear','record','failed','circuit_power','door_open']);
 function render(name,k){const key=name+':'+k;if(bank.has(key))return bank.get(key);const dur=cfg[name][0],rate=ctx.sampleRate,b=ctx.createBuffer(1,Math.ceil(dur*rate),rate),d=b.getChannelData(0);let seed=(123457+name.split('').reduce((a,x)=>a+x.charCodeAt(0)*71,0)+k*7321)>>>0,low=0,slow=0;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1;};const pitch=1+(k-(cfg[name][2]-1)/2)*.045;
 const osc=(t,f,g=0)=>Math.sin(2*Math.PI*(f*t+g*t*t/2));const env=(t,a,dec)=>t<0?0:Math.min(1,t/a)*Math.exp(-t/dec);const bell=(t,f,dec=.16)=>env(t,.004,dec)*(osc(t,f)+.24*osc(t,f*2.01)+.11*osc(t,f*3.87));const hit=(t,f,dec=.05)=>env(t,.002,dec)*(osc(t,f,-f*3)+.28*osc(t,f*2.6));const note=(t,at,f,dec=.12)=>bell(t-at,f,dec);const chord=(t,seq)=>seq.reduce((a,[at,f,v,dec])=>a+v*note(t,at,f,dec),0);
 for(let i=0;i<d.length;i++){let t=i/rate,u=t/dur,w=rand();low+=.12*(w-low);slow+=.022*(w-slow);let hi=w-low,mid=low-slow,x=0;
 switch(name){
 case 'shot':x=.57*env(t,.002,.028)*osc(t,1320*pitch,-9200)+.23*env(t,.001,.014)*hi+.3*hit(t,240*pitch,.021);break;
 case 'enemy_hit':x=.55*hit(t,330*pitch,.043)+.5*env(t,.001,.035)*(mid*2+hi*.25)+.15*bell(t,880*pitch,.035);break;
 case 'armor_hit':x=.45*hit(t,175*pitch,.045)+.46*bell(t,1130*pitch,.065)+.23*bell(t,1770*pitch,.05)+.22*env(t,.001,.012)*hi;break;
 case 'shield_hit':x=.55*env(t,.004,.063)*osc(t,1450*pitch,-3300)+.2*bell(t,2110*pitch,.043);break;
 case 'critical':x=.7*hit(t,94*pitch,.075)+.43*env(t,.001,.04)*(hi*.8+mid)+.38*bell(t-.018,1046*pitch,.095)+.27*bell(t-.04,1568*pitch,.10)+.2*bell(t-.065,2093*pitch,.08);break;
 case 'combo':x=chord(t,[[0,659,.55,.06],[.055,988,.5,.07],[.11,1318,.32,.07]]);break;
 case 'player_hit':x=.65*hit(t,140,.085)+.55*env(t,.003,.11)*mid*2+.22*env(t,.004,.15)*osc(t,330,-540);break;
 case 'enemy_destroy':x=.65*hit(t,106*pitch,.07)+.67*env(t,.002,.095)*mid*2+.29*env(t,.004,.06)*hi+.12*bell(t-.065,750*pitch,.06);break;
 case 'boss_destroy':x=.58*hit(t,85,.21)+.8*env(t,.002,.32)*slow*3+.4*env(t,.006,.22)*mid*2;for(let j=1;j<5;j++)x+=.24*env(t-j*.13,.003,.15)*(mid+osc(t-j*.13,110+j*31,-80));break;
 case 'pickup_health':x=chord(t,[[0,523,.48,.13],[.07,659,.48,.14],[.15,784,.42,.18]]);break;
 case 'pickup_power':x=.32*env(t,.04,.19)*osc(t,220,1700)+chord(t,[[.08,440,.42,.09],[.15,880,.37,.11],[.23,1320,.3,.15]]);break;
 case 'boss_warning':x=.37*env(t,.012,.28)*osc(t,106,45)+.35*env(t,.01,.19)*osc(t,196,70)+.28*env(t-.26,.015,.18)*osc(t-.26,155,85);break;
 case 'laser_warn':x=.45*env(t,.02,.16)*osc(t,420,2500)+.33*env(t-.18,.003,.08)*osc(t-.18,1500,-1100);break;
 case 'dash_warn':x=.45*env(t,.015,.35)*osc(t,130,100)+.4*env(t,.02,.25)*mid*2*(.6+.4*osc(t,18));break;
 case 'dash_fire':x=.7*hit(t,84,.15)+.52*env(t,.015,.19)*mid*2+.32*env(t,.04,.23)*osc(t,280,-280);break;
 case 'laser_fire':x=.46*env(t,.002,.30)*osc(t,630,-280)+.34*env(t,.005,.32)*osc(t,1260,340)+.23*env(t,.012,.28)*hi;break;
 case 'sweep_warn':x=.38*env(t,.025,.27)*osc(t,430,780)+.38*bell(t-.14,780,.18);break;
 case 'sweep_fire':x=.45*env(t,.02,.25)*osc(t,620,-450)+.4*env(t,.05,.27)*mid*2+.2*bell(t-.22,1050,.18);break;
 case 'ink_warn':x=.5*env(t,.015,.27)*osc(t,180,200)+.24*bell(t-.12,370,.12)+.2*bell(t-.25,290,.11);break;
 case 'ink_fire':x=.6*env(t,.003,.19)*mid*2+.36*env(t,.008,.22)*osc(t,120,100)+.26*env(t-.18,.008,.16)*osc(t-.18,240,-170);break;
 case 'ring_warn':x=.45*bell(t,450,.14)+.32*bell(t-.12,680,.13);break;
 case 'ring_fire':x=.64*hit(t,95,.15)+.38*env(t,.01,.19)*osc(t,230,-190);break;
 case 'phase_change':x=.52*hit(t,92,.13)+.36*env(t,.02,.15)*osc(t,280,900)+.28*bell(t-.16,740,.13);break;
 case 'wave_clear':x=chord(t,[[0,392,.48,.12],[.085,523,.48,.13],[.17,659,.45,.15],[.26,784,.45,.17]]);break;
 case 'perfect_wave':x=.28*hit(t,122,.06)+chord(t,[[0,523,.48,.13],[.08,659,.44,.13],[.16,784,.44,.15],[.24,1046,.4,.2],[.24,659,.22,.2]]);break;
 case 'stage_clear':x=chord(t,[[0,262,.45,.23],[.12,392,.42,.2],[.23,523,.48,.25],[.38,659,.4,.25],[.38,784,.4,.25],[.52,1046,.35,.25],[.52,523,.24,.27]]);break;
 case 'record':x=chord(t,[[0,784,.35,.14],[.09,988,.39,.15],[.18,1175,.39,.18],[.27,1568,.35,.2]]);break;
 case 'failed':x=chord(t,[[0,330,.5,.13],[.13,262,.47,.14],[.25,196,.45,.15]]);break;
 case 'step':x=.66*env(t,.002,.031)*mid*2+.28*hit(t,96*pitch,.037);break;
 case 'crate_slide':x=.68*env(t,.012,.115)*mid*2*(.7+.3*osc(t,26*pitch))+.31*hit(t,100*pitch,.05);break;
 case 'crate_settle':x=.76*hit(t,91*pitch,.078)+.45*env(t,.002,.045)*mid*2+.28*hit(t-.04,176,.035);break;
 case 'blocked':x=.64*hit(t,105*pitch,.035)+.18*env(t,.002,.025)*hi;break;
 case 'undo':x=.5*env(t,.003,.059)*osc(t,660,-2600)+.18*bell(t-.04,330,.045);break;
 case 'circuit_step':case 'circuit_step2':case 'circuit_step3':{let f=name.endsWith('2')?659:name.endsWith('3')?784:523;x=.6*bell(t,f,.045)+.13*env(t,.001,.009)*hi;break;}
 case 'switch':x=.51*env(t,.001,.018)*hi+.38*hit(t,380,.035)+.4*bell(t-.04,880,.07);break;
 case 'circuit_power':x=chord(t,[[0,262,.35,.25],[.1,392,.35,.26],[.2,523,.35,.25],[.3,659,.34,.25],[.4,784,.34,.3],[.4,1046,.23,.3]])+.17*env(t,.03,.27)*osc(t,130,250);break;
 case 'door_open':x=.55*hit(t,105,.085)+.55*env(t-.08,.035,.25)*mid*2+.28*hit(t-.45,96,.10)+.2*bell(t-.47,392,.16)+.2*bell(t-.54,523,.18);break;
 }
 d[i]=Math.tanh(x*.7)*Math.min(1,t/.0015,(dur-t)/.018);
 }bank.set(key,b);return b;}
 function unlock(){if(state.settings.gameSound===false)return;try{if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ctx=new C();master=ctx.createGain();master.gain.value=.72;limiter=ctx.createDynamicsCompressor();limiter.threshold.value=-15;limiter.knee.value=12;limiter.ratio.value=5;limiter.attack.value=.003;limiter.release.value=.12;master.connect(limiter).connect(ctx.destination);}if(ctx.state==='suspended')ctx.resume().catch(()=>{});}catch(e){}}
 function play(name){if(!ctx||ctx.state!=='running'||document.hidden||state.settings.gameSound===false||!cfg[name])return;let now=ctx.currentTime;if(now-(last.get(name)??-99)<cfg[name][3])return;if(active.size>=16){if(!high.has(name))return;let old=[...active].find(x=>!high.has(x.name));if(!old)return;try{old.src.stop();}catch(e){}active.delete(old);}last.set(name,now);try{let src=ctx.createBufferSource(),gain=ctx.createGain();src.buffer=render(name,variant++%cfg[name][2]);gain.gain.value=cfg[name][1];src.connect(gain).connect(master);let item={src,name};active.add(item);src.onended=()=>{active.delete(item);src.disconnect();gain.disconnect();};src.start();}catch(e){}}
 function stop(){for(let x of active)try{x.src.stop();}catch(e){}active.clear();last.clear();}
 return {unlock,play,stop};
})();
