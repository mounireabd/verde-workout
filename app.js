const app = document.querySelector('#app');
const step = document.querySelector('#step');
const preferences = {minutes:30,level:2,mix:50};
const levels = ['Easy','Light','Moderate','Challenging','Hard','Very hard','Advanced'];
const selected = new Set();
let skillChoice='';
let dumbbells=false;
let machines=false;
let installPrompt;
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event;});
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let plan, session, frame, onHide;
document.addEventListener('visibilitychange',()=>{if(document.hidden) onHide?.();});
const time = seconds => `${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;
const focusName = mix => mix === 0 ? 'Fitness' : mix === 100 ? 'Calisthenics' : mix === 50 ? 'Balanced' : mix < 50 ? `${100-mix}% Fitness` : `${mix}% Calisthenics`;
const duration = minutes => minutes < 60 ? `${minutes} min` : `${Math.floor(minutes/60)} hr${minutes%60 ? ` ${minutes%60} min` : ''}`;

function view(name, html, focus=true) {
  cancelAnimationFrame(frame);
  onHide=undefined;
  step.textContent = name;
  app.innerHTML = html;
  if(focus){
    window.scrollTo(0,0);
    app.querySelector('h2')?.focus({preventScroll:true});
  }
}
function slider(key,label,icon,min,max,increment,left,right,middle='') {
  return `<div class="control"><div class="control-head">
    <label for="${key}"><i aria-hidden="true">${icon}</i>${label}</label><output for="${key}" id="${key}Value"></output></div>
    <input id="${key}" type="range" min="${min}" max="${max}" step="${increment}" value="${preferences[key]}">
    <div class="scale"><span>${left}</span><span>${middle}</span><span>${right}</span></div></div>`;
}
function setup(focus=true) {
  view('01 / Setup',`<div class="grid"><section class="hero"><div class="hero-copy"><div class="eyebrow">Guided workouts</div><h1>Move at your<br> own pace.</h1><p>Build a session around your time, energy and training style.</p></div></section>
  <section class="panel"><h2 tabindex="-1">Build your workout</h2><p class="sub">Set your preferences to get a workout you can start today.</p>
  ${slider('minutes','Workout time','◷',20,120,10,'20 min','2 hours','70 min')}
  ${slider('level','Difficulty','↗',1,7,1,'1 · Easy','7 · Advanced','4')}
  ${slider('mix','Training focus','◇',0,100,10,'Fitness','Calisthenics','Balanced')}
  <label id="skillField" class="equipment" hidden>Planche progression
    <select id="skill"><option value="">No planche</option>${plancheSkills.map(([name],i)=>`<option value="${i}">${name}</option>`).join('')}</select>
  </label>
  <div class="control"><div class="focus-label" id="focus-label">Workout areas</div>
  <div class="chips" role="group" aria-labelledby="focus-label">${groups.map(group=>`<button type="button" class="chip" data-group="${group}" aria-pressed="${selected.has(group)}">${group}</button>`).join('')}</div>
  <p class="scale">Choose any combination. Leave blank for full-body strength.</p></div>
  <label class="equipment"><input type="checkbox" id="equipment" ${dumbbells?'checked':''}> I have dumbbells</label>
  <label class="equipment"><input type="checkbox" id="machines" ${machines?'checked':''}> I have access to gym machines</label>
  <button class="primary wide" id="next">Next <span aria-hidden="true">→</span></button>
  <button id="download" class="download">↓ Download app</button></section></div>`,focus);
  function updateSkillField(){
    const upperBody=!selected.size || selected.has('Chest') || selected.has('Shoulders');
    document.getElementById('skillField').style.display=preferences.level>=5 && preferences.mix>0 && upperBody ? 'flex' : 'none';
    document.getElementById('skillField').hidden=false;
  }
  const labels={minutes:duration,level:i=>`${i} · ${levels[i-1]}`,mix:focusName};
  Object.keys(preferences).forEach(key=>{
    const input=document.getElementById(key);
    function update(){
      const value=Number(input.value);
      preferences[key]=value;
      updateSkillField();
      const display=labels[key](value);
      document.getElementById(key+'Value').textContent=display;
      input.setAttribute('aria-valuetext',display);
      input.style.setProperty('--fill',`${100*(value-Number(input.min))/(Number(input.max)-Number(input.min))}%`);
    }
    input.oninput=update;
    update();
  });
  document.getElementById('skill').value=skillChoice;
  document.getElementById('skill').onchange=event=>{skillChoice=event.target.value;};
  app.querySelectorAll('[data-group]').forEach(button=>{
    button.onclick=()=>{
      const group=button.dataset.group;
      if(selected.has(group)) selected.delete(group);
      else selected.add(group);
      updateSkillField();
      button.setAttribute('aria-pressed',String(selected.has(group)));
    };
  });
  document.getElementById('equipment').onchange=event=>{dumbbells=event.target.checked;};
  document.getElementById('machines').onchange=event=>{machines=event.target.checked;};
  document.getElementById('download').onclick=async()=>{
    if(installPrompt){
      const prompt=installPrompt;
      installPrompt=undefined;
      try{await prompt.prompt();return;}catch(error){console.warn('Install prompt unavailable',error);}
    }
    const guide=document.querySelector('footer .install');
    guide.open=true;
    guide.querySelector('summary').focus();
    guide.scrollIntoView({block:'end'});
  };
  document.getElementById('next').onclick=()=>review();
}
function review(previous) {
  plan=generate(preferences.minutes,preferences.level,preferences.mix,previous,[...selected],dumbbells,machines,skillChoice);
  const {minutes,level,mix,circuits,exercises,work,rest,stages,targets}=plan;
  const block=name=>stages.filter(stage=>stage.type===name).map(item=>
    `<li class="row"><span>${item.name}</span><small>${time(item.seconds)} + ${item.ready}s to get ready</small></li>`).join('');
  const gear=[...new Set(circuits.flat().map(item=>item.equipment).filter(Boolean))];
  view('02 / Review',`<section class="panel solo"><h2 tabindex="-1">Your workout</h2>
  <p class="sub">Review your exercises or shuffle for a new one with the same settings.</p>
  <div class="meta"><span class="pill">${duration(minutes)}</span><span class="pill">Level ${level} · ${levels[level-1]}</span><span class="pill">${focusName(mix)}</span></div>
  <p class="sub">${targets.join(' · ')}${gear.length ? ' · Equipment needed: '+gear.join(', ') : ''}</p>
  <ul class="list"><li class="row"><strong>Warm-up</strong><small>5 min total</small></li>
  ${block('Warm-up')}</ul>
  <div class="row"><strong>Exercises</strong><small>${work}s work / ${rest}s rest per standard set</small></div>
  <ol class="list">${exercises.map((item,i)=>`<li class="row"><span>${i+1}. ${item.name}</span><small>${item.sets} ${item.sets===1?'set':'sets'}${item.hold?` · up to ${item.hold}s hold / ${55-item.hold}s rest`:''}${item.equipment?' · '+item.equipment:''}</small></li>`).join('')}</ol>
  <ul class="list"><li class="row"><strong>Cool-down</strong><small>5 min total</small></li>${block('Cool-down')}</ul>
  <p class="sub">Total time includes 5-second countdowns and recovery. You can pause or end anytime.</p>
  <div class="actions"><button id="back">← Return</button><button id="shuffle">↻ Shuffle</button><button class="primary" id="accept">Accept &amp; start →</button></div></section>`);
  document.getElementById('back').onclick=()=>setup();
  document.getElementById('shuffle').onclick=()=>review(plan);
  document.getElementById('accept').onclick=start;
}
function start() {
  const segments=plan.stages.flatMap(stage=>{
    const parts=[];
    if(stage.ready) parts.push({...stage,phase:'Get ready',seconds:stage.ready});
    parts.push({...stage,phase:stage.type});
    if(stage.rest) parts.push({...recovery,cue:stage.hold?'Recover fully before continuing. Pause the timer if you need more rest.':recovery.cue,phase:'Rest',seconds:stage.rest,number:stage.number,set:stage.set,sets:stage.sets});
    return parts;
  });
  let elapsed=0;
  segments.forEach(part=>{elapsed+=part.seconds*1000;part.end=elapsed;});
  const firstCircuit=segments.findIndex(part=>part.type==='Exercise');
  session={segments,total:elapsed,index:0,offset:0,started:performance.now(),paused:false,skipped:0,skippedRest:0};
  view('03 / Workout',`<section class="panel solo"><div class="meta"><span class="pill" id="phase" aria-live="polite"></span><span class="pill" id="timeLeft"></span></div>
  <h2 tabindex="-1" id="exercise">March in place</h2><div class="stage"><canvas id="figure" width="640" height="400" aria-hidden="true"></canvas></div>
  <p class="cue" id="cue"></p><p class="sub" id="upcoming"></p><div class="timer"><strong id="clock">0:05</strong><span id="status">Get ready</span></div>
  <div class="progress" aria-hidden="true"><div id="fill"></div></div>
  <button class="wide" id="skipWarmup" hidden>Skip warm-up →</button><div class="actions"><button id="end">End workout</button><button id="skip">Skip exercise →</button><button class="primary" id="pause">Pause</button></div></section>`);
  const el=id=>document.getElementById(id);
  const canvas=el('figure');
  canvas.getContext('2d').scale(2,2);
  let partShown;
  function tick(now) {
    const elapsed=session.offset+(session.paused?0:now-session.started);
    if(elapsed>=session.total){finish();return;}
    while(elapsed>=segments[session.index].end) session.index++;
    const part=segments[session.index];
    if(part!==partShown){
      const next=segments.slice(session.index+1).find(item=>item.phase==='Get ready');
      el('phase').textContent=part.number ? `${part.phase} · ${part.number}/${plan.exercises.length} · Set ${part.set}/${part.sets}` : part.phase;
      el('skip').textContent=part.phase==='Rest' ? 'Skip rest →' : 'Skip exercise →';
      el('skipWarmup').hidden=part.type!=='Warm-up';
      el('upcoming').textContent=part.phase==='Rest' && next ? `Up next · ${next.name}` : '';
      el('exercise').textContent=part.name;
      el('cue').textContent=part.equipment ? `${part.equipment} · ${part.cue}` : part.cue;
      partShown=part;
    }
    el('status').textContent=session.paused?'Paused':part.phase;
    el('clock').textContent=time(Math.ceil((part.end-elapsed)/1000));
    el('timeLeft').textContent=`${time(Math.ceil((session.total-elapsed)/1000))} left`;
    el('fill').style.width=`${100*elapsed/session.total}%`;
    drawExercise(canvas,part,Math.max(0,part.seconds-(part.end-elapsed)/1000),motion.matches);
    if(!session.paused) frame=requestAnimationFrame(tick);
  }
  function pause(){
    if(session.paused) return;
    session.offset+=performance.now()-session.started;
    session.paused=true;
    cancelAnimationFrame(frame);
    el('pause').textContent='Resume';
    tick(performance.now());
  }
  onHide=pause;
  el('pause').onclick=()=>{
    if(!session.paused){pause();return;}
    session.started=performance.now();
    session.paused=false;
    el('pause').textContent='Pause';
    frame=requestAnimationFrame(tick);
  };
  function jumpTo(end) {
    session.offset=end;
    session.started=performance.now();
    cancelAnimationFrame(frame);
    tick(session.started);
  }
  el('skip').onclick=()=>{
    const active=segments[session.index];
    if(active.phase==='Rest'){
      session.skippedRest++;
      jumpTo(active.end);
      return;
    }
    const exercise=active.phase==='Get ready' ? segments[session.index+1] : active;
    session.skipped++;
    const last=exercise.number ? segments.find(part=>part.number===exercise.number && part.set===part.sets && part.phase==='Exercise') : exercise;
    jumpTo(last.end);
  };
  el('skipWarmup').onclick=()=>{
    if(segments[session.index].type!=='Warm-up') return;
    session.skipped+=segments.slice(session.index,firstCircuit).filter(part=>part.phase==='Warm-up').length;
    jumpTo(segments[firstCircuit-1].end);
  };
  el('end').onclick=()=>{if(confirm('End this workout and return to setup?')) setup();};
  tick(session.started);
}
function finish(){
  view('Workout complete',`<section class="panel solo"><div class="end"><div class="eyebrow">✓ Session finished</div><h2 tabindex="-1">Workout complete</h2><p class="sub">${session.skipped ? `You reached the end of your workout and skipped ${session.skipped} ${session.skipped===1?'exercise':'exercises'}.` : session.skippedRest ? 'You reached the end of your workout.' : `You finished your ${duration(plan.minutes)} workout.`}</p><button id="again" class="primary wide">Build another workout</button></div></section>`);
  document.getElementById('again').onclick=()=>setup();
}
setup(false);
