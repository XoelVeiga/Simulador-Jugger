/* Suite del motor v3. Ejecutar con: node --test */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const HTML = path.join(__dirname, '..', 'jugger_simulador_v3.html');

function loadEngine(){
  const html = fs.readFileSync(HTML, 'utf8');
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  assert.ok(scripts.length >= 1, 'El HTML debe contener al menos un bloque <script>');
  const ctx = { console, Math, JSON, performance:{ now:()=>Date.now() } };
  vm.createContext(ctx);
  vm.runInContext(scripts[0], ctx);
  vm.runInContext('globalThis.Match=Match; globalThis.simulateMatch=simulateMatch; globalThis.EXP_LEVELS=EXP_LEVELS;' +
    'globalThis.wilson=wilson; globalThis.wilsonDiffCI=wilsonDiffCI; globalThis.validateTeamConfig=validateTeamConfig;', ctx);
  return ctx;
}

const ctx = loadEngine();

const cfg = () => ([
  { loadout:'corredor', style:'balanced', lane:0, role:'correr' },
  { loadout:'kette',    style:'balanced', lane:1, role:'zonear' },
  { loadout:'mandoble', style:'balanced', lane:2, role:'libero' },
  { loadout:'qtrip',    style:'balanced', lane:3, role:'libero' },
  { loadout:'escudo',   style:'balanced', lane:4, role:'antiquete' }
]);
const opts = (duration=180) => ({ duration, winType:'diff', winValue:10, tiebreak:'none' });

function duel(kind, opp, N, o={}){
  let wins=[0,0,0];
  for(let seed=1; seed<=N; seed++){
    const A={ loadout:kind, style:o.styleA||'balanced', lane:1 };
    if(o.roleA) A.role=o.roleA;
    const B={ loadout:opp, style:o.styleB||'balanced', lane:1 };
    if(o.roleB) B.role=o.roleB;
    const m=new ctx.Match([A],[B],{duration:60,winType:'diff',winValue:999,tiebreak:'none'},seed*131+7);
    m.players[0].x=18; m.players[0].y=10;
    m.players[1].x=22; m.players[1].y=10;
    m.pause=0;
    m.updateRowers=()=>{}; m.updateChasers=()=>{};
    const down=[0,0];
    const orig=m.downPlayer.bind(m);
    m.downPlayer=(p)=>{ down[p.team]++; orig(p); };
    let t=0;
    while(!m.finished && t<60){ m.step(0.05); t+=0.05; }
    if(down[0]<down[1]) wins[0]++; else if(down[1]<down[0]) wins[1]++; else wins[2]++;
  }
  const decisive=wins[0]+wins[1];
  return { pct: decisive ? wins[0]/decisive : 0, wins };
}

test('el motor es determinista para la misma semilla', () => {
  const a=ctx.simulateMatch(cfg(),cfg(),opts(120),12345);
  const b=ctx.simulateMatch(cfg(),cfg(),opts(120),12345);
  assert.deepEqual(a.score,b.score);
  assert.equal(a.time,b.time);
  assert.deepEqual(a.stats.duels,b.stats.duels);
});

test('todos los partidos terminan y las métricas son coherentes', () => {
  for(let i=0;i<20;i++){
    const r=ctx.simulateMatch(cfg(),cfg(),opts(120),500+i);
    assert.ok(r, 'resultado');
    assert.ok(r.time>0, 'tiempo positivo');
    assert.ok(r.score[0]>=0 && r.score[1]>=0, 'marcador no negativo');
    const s=r.stats;
    assert.ok(s.possession[0]>=0 && s.possession[1]>=0, 'posesión no negativa');
    assert.ok(s.possession[0]+s.possession[1] <= r.time*2+1, 'posesión acotada');
    assert.ok(s.avgPoint>=0, 'duración media no negativa');
    assert.ok(s.weaponFouls>=0 && s.weaponGraves>=0, 'faltas no negativas');
  }
});

test('equipos idénticos: sin sesgo sistemático de lado', () => {
  let w0=0,w1=0,t=0;
  for(let i=0;i<60;i++){
    const r=ctx.simulateMatch(cfg(),cfg(),opts(120),9000+i);
    if(r.winner===0)w0++; else if(r.winner===1)w1++; else t++;
  }
  const rate=w0/Math.max(1,w0+w1);
  assert.ok(rate>=0.35 && rate<=0.65, 'Eq1 gana '+(rate*100).toFixed(1)+'% ('+w0+'-'+w1+', '+t+' empates)');
});

test('kette calibrado en 1v1 (~76 % normal, ~64 % vs antiquete)', () => {
  const opps=['mandoble','qtrip','stab','escudo','duales'];
  const mean=(role)=>{
    let total=0;
    for(const opp of opps) total += duel('kette',opp,30,{roleA:'zonear',roleB:role}).pct;
    return total/opps.length*100;
  };
  const normal=mean('libero');
  const anti=mean('antiquete');
  assert.ok(normal>=65 && normal<=86, 'kette vs normal '+normal.toFixed(1)+' %');
  assert.ok(anti>=52 && anti<=80, 'kette vs antiquete '+anti.toFixed(1)+' %');
  assert.ok(normal>anti, 'el antiquete debe reducir al kette');
});

test('el corredor no se queda parado cuando está activo', () => {
  const m=new ctx.Match(cfg(),cfg(),opts(180),4242);
  m.pause=0;
  const runner=m.players.find(p=>p.team===0&&p.runner);
  let still=0, worst=0, last={x:runner.x,y:runner.y};
  for(let t=0;t<180 && !m.finished;t+=0.1){
    m.step(0.1);
    if(m.pause>0 || runner.state!=='active' || runner.fighting || runner.stunT>0){ last={x:runner.x,y:runner.y}; still=0; continue; }
    const moved=Math.hypot(runner.x-last.x,runner.y-last.y);
    if(moved<0.02) still+=0.1; else still=0;
    worst=Math.max(worst,still);
    last={x:runner.x,y:runner.y};
  }
  assert.ok(worst<6, 'el corredor estuvo '+worst.toFixed(1)+' s sin moverse');
});

test('Jugg de Oro: el primer punto decide y termina el partido', () => {
  const m=new ctx.Match(cfg(),cfg(),{duration:60,winType:'diff',winValue:99,tiebreak:'golden'},77);
  m.pause=0; m.score=[5,5]; m.t=60; m.golden=false;
  m.step(0.05);
  assert.equal(m.golden,true,'debe entrar en Jugg de Oro');
  m.scorePoint(0);
  assert.equal(m.finished,true,'el punto de oro termina el partido');
  assert.equal(m.result().winner,0,'gana quien marca');
  assert.ok(m.result().time>=60,'el tiempo reglamentario se ha cumplido');
});

test('la reserva entra por un titular sancionado y respeta su carril', () => {
  const team=cfg().concat([{ loadout:'mandoble', style:'balanced', lane:0, role:'libero', exp:3, reserve:true }]);
  const m=new ctx.Match(team,cfg(),opts(60),7);
  m.pause=0;
  const starter=m.players.find(p=>p.team===0&&p.loadout==='mandoble'&&!p.reserve);
  const reserve=m.players.find(p=>p.team===0&&p.reserve);
  assert.equal(reserve.state,'bench');
  starter.lane=3; starter.sitOutNext=true;
  m.resetPoint();
  assert.equal(starter.state,'bench','el titular sancionado descansa');
  assert.equal(reserve.state,'active','la reserva entra');
  assert.equal(reserve.lane,3,'la reserva ocupa el carril del titular');
  m.resetPoint();
  assert.equal(reserve.state,'bench','la reserva vuelve al banquillo');
  assert.equal(starter.state,'active','el titular vuelve');
});

test('el motor registra eventos para la timeline', () => {
  const m=new ctx.Match(cfg(),cfg(),opts(120),321);
  m.pause=0;
  let g=0; while(!m.finished && g<3000){ m.step(0.1); g++; }
  assert.ok(Array.isArray(m.events));
  assert.ok(m.events.length>0,'debe haber eventos');
  const types=new Set(m.events.map(e=>e.type));
  assert.ok(types.has('point'),'eventos de punto');
  assert.ok(types.has('row')||types.has('pin'),'eventos de remada o pineo');
  for(const e of m.events){ assert.ok(isFinite(e.t)&&e.t>=0,'tiempo de evento válido'); }
});

test('intervalos de confianza: Wilson y diferencia de proporciones', () => {
  const c=ctx.wilson(10,10);
  assert.ok(c[0]>0.7 && c[0]<0.8 && c[1]===1,'Wilson 10/10 acotado');
  const z=ctx.wilson(0,10);
  assert.ok(z[0]===0 && z[1]>0.2 && z[1]<0.3,'Wilson 0/10');
  const same=ctx.wilsonDiffCI(5,10,5,10);
  assert.ok(same[0]<0 && same[1]>0,'proporciones iguales: el IC contiene 0');
  const apart=ctx.wilsonDiffCI(10,10,0,10);
  assert.ok(apart[0]>0.5,'10/10 vs 0/10: diferencia clara');
  assert.deepEqual(Array.from(ctx.wilsonDiffCI(0,0,0,0)),[-1,1]);
});

test('valida configuraciones jugables e ilegales', () => {
  assert.equal(ctx.validateTeamConfig(cfg(),'Eq').length,0,'la configuración por defecto es válida');
  const withReserve=cfg().concat([{ loadout:'mandoble', style:'balanced', lane:0, role:'libero', exp:3, reserve:true }]);
  assert.equal(ctx.validateTeamConfig(withReserve,'Eq').length,0,'una reserva válida se acepta');
  const twoRunners=cfg().map((p,i)=> i===0?p:{ ...p, loadout:'corredor', role:'correr' });
  assert.ok(ctx.validateTeamConfig(twoRunners,'Eq').length>0,'dos corredores');
  const twoKette=cfg().map((p,i)=> i===2?{ ...p, loadout:'kette', role:'zonear' }:p);
  assert.ok(ctx.validateTeamConfig(twoKette,'Eq').length>0,'dos kettes');
  const dupLane=cfg().map((p,i)=> i===3?{ ...p, lane:2 }:p);
  assert.ok(ctx.validateTeamConfig(dupLane,'Eq').length>0,'carril duplicado');
  const badStock=cfg().map((p,i)=> i===2?{ ...p, loadout:'nunchaku' }:p);
  assert.ok(ctx.validateTeamConfig(badStock,'Eq').length>0,'arma desconocida');
});

test('el kette con rol matar prioriza al rival de su línea y luego la prioridad de pineo', () => {
  const kette={ loadout:'kette', style:'balanced', lane:1, role:'matar' };
  const front={ loadout:'mandoble', style:'balanced', lane:4, role:'libero' };  // espejo de L1
  const near ={ loadout:'escudo',   style:'balanced', lane:2, role:'libero' };
  const lethal={ loadout:'duales',  style:'balanced', lane:3, role:'libero' };  // más peligroso
  const m=new ctx.Match([kette],[front,near,lethal],opts(60),99);
  m.pause=0;
  const k=m.players.find(p=>p.team===0&&p.loadout==='kette');
  const [f,n,l]=m.players.filter(p=>p.team===1);
  k.x=20; k.y=10; f.x=25; f.y=2.5; n.x=22; n.y=7.5; l.x=27; l.y=12.5;
  assert.equal(m.chooseTarget(k), f, 'primero el de su misma línea');
  f.state='down';
  assert.equal(m.chooseTarget(k), l, 'después manda la prioridad de pineo (peligro), no la cercanía');
  assert.equal(ctx.validateTeamConfig(cfg().map((p,i)=> i===1?{ ...p, role:'matar' }:p),'Eq').length,0,'el rol matar es válido');
});

test('el zonear del kette amenaza 3 rivales en carril interior y 1 en exterior', () => {
  const mk=lane=>new ctx.Match(
    [{ loadout:'kette', style:'balanced', lane, role:'zonear' }],
    [{ loadout:'mandoble', style:'balanced', lane:1, role:'libero' },
     { loadout:'escudo',   style:'balanced', lane:2, role:'libero' },
     { loadout:'duales',   style:'balanced', lane:3, role:'libero' }],
    opts(60), 11);
  const interior=mk(2), exterior=mk(1);
  const kIn=interior.players.find(p=>p.team===0&&p.loadout==='kette');
  const kEx=exterior.players.find(p=>p.team===0&&p.loadout==='kette');
  assert.equal(interior.zoneEnemies(kIn).length,3,'un carril interior cubre 3 rivales');
  assert.equal(exterior.zoneEnemies(kEx).length,1,'un carril exterior solo amenaza 1');
});

test('el perseguidor asignado no pierde al corredor rival con el jugg', () => {
  const m=new ctx.Match(cfg(),cfg(),opts(60),5);
  m.pause=0;
  const carrier=m.players.find(p=>p.team===1&&p.runner);
  const chaser=m.players.find(p=>p.team===0&&!p.runner);
  m.jugg.state='carried'; m.jugg.carrier=carrier; carrier.carrying=true;
  m.chasers=[chaser,null];
  chaser.role='zonear'; chaser.lane=2;                 // rol que antes se imponía
  carrier.x=35; carrier.y=10; chaser.x=5; chaser.y=10; // a más de 17 m
  const o=m.objective(chaser);
  assert.equal(o.target,carrier,'persigue al portador');
  assert.ok(o.engage,'va a por él aunque esté lejos');
});

test('el remador sin corredor propio empuja el jugg hacia un pineo', () => {
  const m=new ctx.Match(cfg(),cfg(),opts(60),9);
  m.pause=0;
  const ownRunner=m.players.find(p=>p.team===0&&p.runner);
  ownRunner.state='down';
  const rower=m.players.find(p=>p.team===0&&p.loadout==='mandoble');
  const target=m.players.find(p=>p.team===1&&p.loadout==='mandoble');
  target.state='down'; target.needsRise=true;
  m.jugg.x=20; m.jugg.y=10; target.x=25; target.y=10; rower.x=18; rower.y=10;
  const o=m.rowObjective(rower);
  assert.ok(o.rowToPin,'detecta el pineo');
  assert.ok(o.x < 20,'se coloca detrás para empujar hacia el caído');
  target.state='active';
  const o2=m.rowObjective(rower);
  assert.ok(!o2.rowToPin,'sin pineo no marca la intención');
  assert.ok(o2.x > 20,'sin pineo asegura el jugg hacia su propia base');
});

/* ---- repliegue en inferioridad (spec 037) ---- */
// Corredor y tres armados por equipo. p y foe están cara a cara; el resto, lejos.
function fallbackScene(){
  const team=()=>[
    { loadout:'corredor', style:'balanced', lane:0, role:'correr' },
    { loadout:'escudo',   style:'balanced', lane:1, role:'libero' },
    { loadout:'mandoble', style:'balanced', lane:2, role:'libero' },
    { loadout:'qtrip',    style:'balanced', lane:3, role:'libero' }
  ];
  const m=new ctx.Match(team(),team(),opts(60),3);
  m.pause=0;
  const [runner,p,mate,mate2,foeRunner,foe,foe2,foe3]=m.players;
  runner.x=5; runner.y=18; foeRunner.x=35; foeRunner.y=2;
  mate.x=5; mate.y=1; mate2.x=5; mate2.y=4; foe2.x=35; foe2.y=16; foe3.x=35; foe3.y=19;
  p.x=20; p.y=10; foe.x=21.5; foe.y=10;
  m.jugg.x=38; m.jugg.y=1;
  return {m,p,mate,mate2,foe,foe2,foe3,foeRunner};
}
const knock=q=>{ q.state='down'; q.penalty=5; };

test('en inferioridad de equipo se repliega, golpea y vuelve a la normalidad', () => {
  const {m,p,mate,foe}=fallbackScene();
  assert.ok(!m.objective(p).fallback,'en igualdad no se repliega');
  knock(mate);
  assert.ok(m.objective(p).fallback,'con un compañero caído se repliega');
  let swings=0; m.swingAt=a=>{ if(a===p) swings++; };
  foe.x=20.9;
  m.step(0.05);
  assert.ok(p.x<20,'retrocede hacia su base');
  assert.ok(swings>0,'golpea si el rival entra en su alcance');
  m.revive(mate);
  assert.ok(!m.objective(p).fallback,'igualados de nuevo, deja de replegarse');
});

test('en inferioridad local se repliega aunque los equipos estén igualados', () => {
  const {m,p,foe2}=fallbackScene();
  foe2.x=21.5; foe2.y=11;
  assert.ok(m.objective(p).fallback);
});

test('el repliegue no retrocede de más y en la base planta cara', () => {
  const {m,p,mate,foe}=fallbackScene();
  knock(mate);
  foe.x=25;                                // cerca (5 m) pero sin amenazar
  m.fallbackMove(p,m.objective(p),0.1);
  assert.equal(p.x,20,'espera sin moverse');
  p.x=2.5; foe.x=3.8;
  assert.ok(!m.objective(p).fallback,'en la base disputa el duelo');
});

test('en inferioridad pinea si es seguro y suelta el pineo si le amenazan', () => {
  const {m,p,mate,mate2,foe,foe2,foe3}=fallbackScene();
  knock(mate); knock(mate2);               // 1 contra 2 armados
  foe3.x=20; foe3.y=10.8; knock(foe3); foe3.penalty=2;  // caído a mi alcance
  foe.x=26;                                // rival en pie a 6 m: no amenaza
  assert.ok(m.objective(p).pin,'sin amenaza aprovecha para pinear');
  foe.x=20.9;                              // rival encima
  assert.ok(m.objective(p).fallback,'amenazado, prioriza su vida');
  m.step(0.05);
  assert.ok(p.x<20,'se mueve aunque pudiera pinear');
});

test('en inferioridad el perseguidor no suelta al portador del jugg', () => {
  const {m,p,mate,foeRunner}=fallbackScene();
  knock(mate);
  m.jugg.state='carried'; m.jugg.carrier=foeRunner; foeRunner.carrying=true;
  m.chasers=[p,null];
  const o=m.objective(p);
  assert.ok(!o.fallback);
  assert.equal(o.target,foeRunner);
});

test('en inferioridad, quien está fuera del campo vuelve sin saltos ni penalización', () => {
  const {m,p,mate,foe}=fallbackScene();
  knock(mate);
  p.y=-0.8; foe.y=4.2; foe.x=20;
  assert.ok(!m.fallbackObjective(p),'fuera del campo manda volver a entrar');
  let worst=0;
  for(let i=0;i<30;i++){
    const x=p.x, y=p.y;
    m.step(0.05);
    worst=Math.max(worst, Math.hypot(p.x-x,p.y-y));
  }
  assert.equal(p.state,'active','no le penalizan por quedarse fuera');
  assert.ok(worst<=p.speed*0.05+0.001,'sin teletransporte: '+worst.toFixed(2)+' m en un paso');
});

test('replegarse junto a la banda no empuja de golpe hacia dentro', () => {
  const {m,p,mate,foe}=fallbackScene();
  knock(mate);
  p.y=0.1; foe.x=21; foe.y=0.6;
  m.fallbackMove(p,m.objective(p),0.05);
  assert.ok(Math.abs(p.y-0.1)<=p.speed*0.05);
});

test('la distancia de seguridad queda 0,1 m fuera del golpe rival', () => {
  const {m,p,mate,foe}=fallbackScene();          // foe lleva escudo: 0,85 m
  knock(mate);
  foe.x=21.6;                                    // 1,6 m: el golpe llega a 1,4; fuera de la distancia
  m.fallbackMove(p,m.objective(p),0.05);
  assert.equal(p.x,20,'no retrocede');
  foe.x=21.4;                                    // 1,4 m: justo donde alcanza su golpe
  m.fallbackMove(p,m.objective(p),0.05);
  assert.ok(p.x<20,'retrocede');
  assert.ok(20-p.x > p.speed*p.kite*0.05*0.9,'al llegar el golpe ya va a velocidad plena');
});

test('en duelo un armado se mueve más despacio', () => {
  const {m,p,mate,foe}=fallbackScene();
  foe.x=21; assert.ok(m.inDuel(p),'rival a 1 m: en duelo');
  foe.x=25; assert.ok(!m.inDuel(p),'rival a 5 m: libre');
  knock(mate); foe.x=20.7; m.swingAt=()=>{};
  const x=p.x, y=p.y;
  m.step(0.05);
  const paso=Math.hypot(p.x-x,p.y-y);
  assert.ok(paso>0 && paso<=p.speed*p.kite*0.05*0.8+1e-9,'paso de '+paso.toFixed(3)+' m');
});

/* ---- sin temblores ---- */
test('de frente al rival, la órbita no cambia de sentido en cada fotograma', () => {
  const {m,p,foe}=fallbackScene();
  p.x=20; p.y=10; foe.x=21; foe.y=10;
  const sentidos=[];
  for(let i=0;i<10;i++){
    foe.facing=Math.atan2(p.y-foe.y,p.x-foe.x)+(i%2?0.05:-0.05);   // el ángulo ronda el cero
    m.combatMove(p,{target:foe,ideal:1},0.05);
    sentidos.push(p.strafeDir);
  }
  assert.equal(new Set(sentidos).size,1,'sentidos: '+sentidos.join(','));
});

test('el corredor que llega a su destino patrulla sin ir y volver', () => {
  const m=new ctx.Match(cfg(),cfg(),opts(60),3);
  m.pause=0;
  const r=m.players.find(q=>q.team===0&&q.runner);
  m.players.filter(q=>q!==r).forEach((q,i)=>{ q.x=38; q.y=1+i; q.state='down'; q.penalty=99; });
  m.jugg.state='carried'; m.jugg.carrier=null;
  m.objective=()=>({x:20,y:10,engage:false});
  r.x=19; r.y=10;
  let vaivenes=0, v=null;
  for(let i=0;i<100;i++){
    const x=r.x, y=r.y; m.step(0.05);
    const n={x:r.x-x,y:r.y-y}, a=Math.hypot(n.x,n.y);
    if(v && a>0.02 && (n.x*v.x+n.y*v.y)/(a*Math.hypot(v.x,v.y))<-0.5) vaivenes++;
    if(a>0.02) v=n;
  }
  assert.ok(vaivenes<=2,'vaivenes: '+vaivenes);
});

/* ---- límite de velocidad y remador fuera del campo ---- */
test('ningún movimiento supera la velocidad máxima del jugador', () => {
  let peor=0;
  for(let seed=1; seed<=5; seed++){
    const m=new ctx.Match(cfg(),cfg(),opts(120),seed*977);
    for(const name of ['combatMove','moveTowards','fallbackMove']){
      const f=m[name].bind(m);
      m[name]=(...a)=>{ const p=a[0], x=p.x, y=p.y, dt=a[a.length-1]; f(...a);
        peor=Math.max(peor, Math.hypot(p.x-x,p.y-y)/(p.speed*dt)); };
    }
    let g=0; while(!m.finished && g++<3000) m.step(0.05);
  }
  assert.ok(peor<=1.001,'llegó a '+peor.toFixed(2)+' veces su máximo');
});

test('quien está fuera del campo no hace de remador: vuelve a entrar', () => {
  const m=new ctx.Match(cfg(),cfg(),opts(60),9);
  m.pause=0;
  m.players.find(p=>p.team===0&&p.runner).state='down';
  const fuera=m.players.find(p=>p.team===0&&p.loadout==='mandoble');
  fuera.x=20; fuera.y=-0.8; m.jugg.x=20; m.jugg.y=1;   // es el más cercano al jugg
  m.updateRowers();
  assert.notEqual(m.rowers[0],fuera,'el remo se lo queda otro');
  for(let i=0;i<10;i++) m.step(0.05);
  assert.equal(fuera.state,'active');
  assert.ok(fuera.y>-0.01,'ha vuelto dentro: y='+fuera.y.toFixed(2));
});

