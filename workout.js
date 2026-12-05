const move = (name, pose, cue) => ({name, pose, cue});
const march = move('March in place','march','Stand tall and swing the opposite arm as you lift each knee.');
const stepTouch = move('Side step touch','step','Step to the side and tap your trailing foot in. Alternate directions.');
const recovery = move('Rest','stand','Relax your shoulders and let your breathing settle.');
const cool = move('Easy walk','march','Slow your steps gradually and relax your shoulders.');
const fitness = [
  move('Calf raises','calf','Lift both heels slowly. Lower with control. Use a wall for balance if needed.'),
  move('Squat to reach','reach','Sit your hips back, then stand and reach overhead.'),
  move('Standing knee raises','march','Lift one knee slowly. Lower your foot with control and alternate sides.'),
  move('Standing side leg raises','balance','Stand tall and lift one leg to the side. Keep your hips level and alternate sides.'),
  move('Glute bridge','bridge','Press through both heels and lift your hips. Lower slowly.'),
  move('Bird dog','bird','Reach opposite arm and leg without twisting your hips. Switch sides.'),
  move('Forearm plank','plank','Set elbows under shoulders and keep hips level as you breathe.')
];
const strength = [
  move('Bodyweight squat','squat','Sit your hips back and keep your feet planted. Stand tall to finish.'),
  move('Wall push-up','wall','Keep your body straight as you bend your elbows toward the wall.'),
  move('Bodyweight hip hinge','hinge','Soften your knees and send your hips back with a long spine. Stand tall.'),
  move('Knee push-up','kneePush','Keep a straight line from shoulders to knees as your chest lowers.'),
  move('Reverse lunge','lunge','Step back, bend both knees, then push through your front foot to stand. Alternate legs.'),
  move('Push-up','push','Brace your trunk and lower your chest and hips together.'),
  move('High plank','highPlank','Place your hands under your shoulders and keep a straight line from head to heels.'),
  move('Tempo squat','squat','Lower for three seconds, pause briefly, then stand with control.')
];
function generate(minutes, level, mix, previous) {
  function choose(pool, count) {
    const sample = [...pool];
    const chosen = [];
    while (chosen.length < count) {
      if (!sample.length) sample.push(...pool);
      chosen.push(sample.splice(Math.floor(Math.random()*sample.length),1)[0]);
    }
    return chosen;
  }
  const count = Math.floor(mix / 20);
  const alternating = mix % 20 !== 0;
  const scope = [3,4,5,7,8][level-1];
  const fitnessPool = fitness.slice(0, Math.min(7,scope+1));
  const strengthPool = strength.slice(0,scope);
  let circuit;
  do {
    const mixed = [...choose(fitnessPool, 5-count), ...choose(strengthPool,count)];
    circuit = choose(mixed, mixed.length);
  } while (previous && circuit.every((item,i)=>item===previous[i]));
  const swapIndex = alternating ? circuit.findIndex(item => fitnessPool.includes(item)) : -1;
  const swap = alternating ? choose(strengthPool.filter(item=>!circuit.includes(item)).length
    ? strengthPool.filter(item=>!circuit.includes(item)) : strengthPool, 1)[0] : null;
  const stages = [
    {...march, type:'Warm-up', seconds:175},
    {...stepTouch,type:'Warm-up',seconds:115,ready:5}
  ];
  const work = [20,25,30,35,40][level-1];
  const rounds = (minutes-10)/5;
  for (let round=0; round<rounds; round++) {
    circuit.forEach((item,i)=>{
      const exercise = round%2===1 && i===swapIndex ? swap : item;
      const rest = 55-work;
      stages.push({...exercise,type:'Circuit',seconds:work,ready:5,rest,round:round+1,slot:i+1});
    });
  }
  stages.push({...cool,type:'Cool-down',seconds:295,ready:5});
  stages[0].ready=5;
  return {circuit,stages,work,rounds,swap,swapIndex,minutes,level,mix};
}

function drawExercise(canvas, pose, seconds, reduced) {
  const ctx=canvas.getContext('2d');
  const cycle=(1-Math.cos(seconds*Math.PI*(pose==='squat'?0.55:0.85)))/2;
  const a=reduced ? Math.round(cycle) : cycle;
  const side=Math.sin(seconds*2.7)>=0?1:-1;
  let head=[159,52], shoulder=[159,75], hip=[160,119];
  let elbows=[[143,98],[177,98]], hands=[[145,116],[175,116]];
  let knees=[[151,148],[170,148]], feet=[[149,174],[172,174]];
  let wall=false;
  switch(pose) {
    case 'march':
    {
      const lifted=23;
      const i=side===1?0:1, j=1-i;
      knees[i][1]-=lifted*a; feet[i][1]-=18*a;
      elbows[j][0]+=side*9*a; hands[j][1]-=30*a;
      break;
    }
    case 'step':
      feet[side===1?1:0][0]+=side*26*a;
      break;
    case 'balance': {
      const i=side===1?1:0;
      feet[i][0]+=side*35*a;feet[i][1]-=19*a;knees[i][0]+=side*21*a;knees[i][1]-=9*a;
      break;
    }
    case 'hinge':
      hip=[159-22*a,119+9*a];shoulder=[159+29*a,75+39*a];head=[159+50*a,52+56*a];
      knees=[[151-9*a,148],[170-4*a,148]];
      elbows=[[143+40*a,98+23*a],[177+24*a,98+21*a]];
      hands=[[145+42*a,116+20*a],[175+25*a,116+16*a]];
      break;
    case 'lunge':
      hip=[160,119+24*a];shoulder=[159,75+24*a];head=[159,52+24*a];
      knees=[[151-24*a,148+19*a],[170+14*a,148]];
      feet=[[149-36*a,174],[172+4*a,174]];
      elbows.forEach(p=>p[1]+=24*a);hands.forEach(p=>p[1]+=24*a);
      if(side<0) [0,1].forEach(i=>{knees[i][0]=320-knees[i][0];feet[i][0]=320-feet[i][0];});
      break;
    case 'calf':
      head[1]-=11*a; shoulder[1]-=11*a; hip[1]-=11*a;
      knees.forEach(p=>p[1]-=8*a);
      feet=[[145,174-7*a],[170,174-7*a]];
      break;
    case 'squat':
    case 'reach':
      hip=[157-29*a,119+25*a]; shoulder=[163+4*a,75+28*a];head=[168+5*a,52+28*a];
      knees=[[162+12*a,146+2*a],[170+14*a,147+3*a]];
      feet=[[155,174],[166,174]];
      elbows=[[185,98-6*a],[188,97-6*a]]; hands=[[198,104-22*a],[202,98-20*a]];
      if(pose==='reach'){elbows=[[180,44+55*a],[185,42+52*a]];hands=[[184,21+73*a],[191,19+72*a]];}
      break;
    case 'wall':
      wall=true;
      head=[157+25*a,64]; shoulder=[147+25*a,87]; hip=[136+16*a,127];
      elbows=[[179+10*a,93+16*a],[180+10*a,84+17*a]]; hands=[[212,89],[212,80]];
      knees=[[129+8*a,151],[137+7*a,151]];feet=[[123,175],[134,175]];
      break;
    case 'bridge':
      hip=[148,157-34*a];shoulder=[192,159];head=[213,157];
      knees=[[123,136-9*a],[118,135-9*a]];feet=[[103,173],[110,174]];
      elbows=[[177,170],[180,164]];hands=[[153,173],[156,170]];
      break;
    case 'bird':
      hip=[134,117]; shoulder=[183,118];head=[205,114];
      elbows=[[188,144],[192+11*a,139-20*a]];hands=[[190,174],[193+44*a,172-51*a]];
      knees=[[130,166],[135-28*a,161-43*a]];feet=[[107,173],[109-27*a,170-53*a]];
      break;
    case 'plank':
    case 'push':
    case 'highPlank':
    case 'kneePush': {
      const plank=pose==='plank', kneesDown=pose==='kneePush', down=plank || pose==='highPlank' ? 0 : a*26;
      head=[210,plank?115:104+down]; shoulder=[189,plank?128:116+down]; hip=[143,plank?143:134+down*.55];
      elbows=plank?[[190,167],[195,163]]:[[188-25*down/26,145],[194-25*down/26,143]];
      hands=plank?[[217,171],[220,167]]:[[190,174],[197,171]];
      knees=kneesDown?[[115,171],[121,168]]:[[113,154+down*.2],[120,151+down*.2]];
      feet=kneesDown?[[92,151],[99,149]]:[[87,174],[95,171]];
      break;
    }
  }
  ctx.clearRect(0,0,320,200);
  ctx.strokeStyle='#accbb5';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(160,177,106,9,0,0,Math.PI*2);ctx.stroke();
  if(wall){ctx.beginPath();ctx.moveTo(217,43);ctx.lineTo(217,177);ctx.stroke();}
  function line(points,color,width) {
    ctx.beginPath();ctx.moveTo(...points[0]);points.slice(1).forEach(p=>ctx.lineTo(...p));
    ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
  }
  line([hip,knees[1],feet[1]],'#709b83',9);line([shoulder,elbows[1],hands[1]],'#709b83',7);
  line([hip,knees[0],feet[0]],'#254f3d',10);line([shoulder,hip],'#36745a',15);
  line([shoulder,elbows[0],hands[0]],'#254f3d',8);
  ctx.fillStyle='#bd914e';ctx.beginPath();ctx.arc(...head,11,0,Math.PI*2);ctx.fill();
}
