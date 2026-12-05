const move = (name, pose, cue) => ({name, pose, cue});
const march = move('March in place','march','Stand tall and swing the opposite arm as you lift each knee.');
const stepTouch = move('Side step touch','step','Step to the side and tap your trailing foot in. Alternate directions.');
const recovery = move('Rest','coffee','Relax your shoulders and let your breathing settle.');
const cool = move('Easy walk','march','Slow your steps gradually and relax your shoulders.');
const groups = ['Chest','Back','Legs','Shoulders','Cardio'];
const exercise = (group, style, min, name, pose, cue, equipment='') =>
  ({...move(name,pose,cue),group,style,min,equipment});
const library = [
  exercise('Chest','fitness',1,'Standing chest squeeze','squeeze','Press your palms together in front of your chest, then ease off.'),
  exercise('Chest','fitness',2,'Dumbbell floor press','floorPress','Lie with knees bent. Press the weights above your chest, then lower your upper arms gently.','Dumbbells'),
  exercise('Chest','calisthenics',1,'Wall push-up','wall','Keep your body straight as you bend your elbows toward the wall.'),
  exercise('Chest','calisthenics',3,'Knee push-up','kneePush','Keep a straight line from shoulders to knees as your chest lowers.'),
  exercise('Chest','calisthenics',5,'Push-up','push','Brace your trunk and lower your chest and hips together.'),
  exercise('Chest','calisthenics',7,'Paused push-up','push','Pause briefly just above the floor, then press up with control.'),
  exercise('Back','fitness',1,'Bird dog','bird','Reach opposite arm and leg without twisting your hips. Switch sides.'),
  exercise('Back','fitness',2,'Dumbbell bent-over row','row','Hinge forward with a long spine. Pull the weights toward your ribs and lower slowly.','Dumbbells'),
  exercise('Back','calisthenics',1,'Prone W raise','prone','Lie face down and lift your elbows gently in a W shape. Keep your neck long.'),
  exercise('Back','calisthenics',3,'Bodyweight hip hinge','hinge','Soften your knees. Send your hips back with a long spine, then stand tall.'),
  exercise('Back','calisthenics',6,'Paused bird dog','bird','Pause with opposite arm and leg extended. Keep hips level, then switch.'),
  exercise('Legs','fitness',1,'Calf raises','calf','Lift both heels slowly. Lower with control. Use a wall for balance if needed.'),
  exercise('Legs','fitness',1,'Glute bridge','bridge','Press through both heels and lift your hips. Lower slowly.'),
  exercise('Legs','fitness',2,'Dumbbell goblet squat','goblet','Hold a dumbbell at your chest. Bend your knees and hips, then stand tall.','Dumbbells'),
  exercise('Legs','calisthenics',1,'Bodyweight squat','squat','Sit your hips back and keep your feet planted. Stand tall to finish.'),
  exercise('Legs','calisthenics',3,'Reverse lunge','lunge','Step back and lower with control. Push through the front foot and switch legs.'),
  exercise('Legs','calisthenics',6,'Tempo squat','squat','Lower for three seconds, pause briefly, then stand with control.'),
  exercise('Shoulders','fitness',1,'Standing arm reaches','raise','Lift both arms forward to shoulder height, then lower slowly.'),
  exercise('Shoulders','fitness',2,'Dumbbell overhead press','press','Start with weights at shoulder height. Press up without arching your lower back.','Dumbbells'),
  exercise('Shoulders','calisthenics',1,'Wall slides','press','Stand against a wall and slide your arms upward as far as comfortable.'),
  exercise('Shoulders','calisthenics',4,'High plank','highPlank','Place hands beneath your shoulders and keep hips level as you breathe.'),
  exercise('Shoulders','calisthenics',6,'Plank shoulder taps','tap','From a high plank, tap one shoulder at a time without rocking your hips.'),
  exercise('Cardio','fitness',1,'Side step touch','step',stepTouch.cue),
  exercise('Cardio','fitness',3,'Brisk march','march','March briskly with a tall posture and swing the opposite arm.'),
  exercise('Cardio','fitness',5,'Low-impact step jacks','jack','Step one foot out as your arms rise, then return and switch sides.'),
  exercise('Cardio','calisthenics',1,'March in place','march',march.cue),
  exercise('Cardio','calisthenics',3,'Squat to reach','reach','Sit your hips back, then stand and reach overhead.'),
  exercise('Cardio','calisthenics',6,'Jumping jacks','jump','Jump feet apart while raising your arms. Land softly and return.'),
  exercise('Chest','fitness',1,'Machine chest press','chestMachine','Set the handles near mid-chest. Keep your back supported as you press forward and return slowly.','Chest press machine'),
  exercise('Back','fitness',2,'Seated cable row','cableRow','Brace your feet and keep your torso still. Draw the handle toward your ribs with elbows close. Let your arms extend slowly without rounding your back.','Cable row machine'),
  exercise('Legs','fitness',2,'Leg press','legMachine','Keep your back and hips supported. Keep both feet flat on the platform. Press without locking your knees and return slowly with your hips supported.','Leg press machine'),
  exercise('Shoulders','fitness',2,'Machine shoulder press','shoulderMachine','Set the handles around shoulder height. Press upward smoothly while keeping your back supported.','Shoulder press machine'),
  exercise('Cardio','fitness',1,'Stationary bike','bike','Set the seat so your knee stays slightly bent at the bottom of the pedal stroke. Pedal smoothly.','Stationary bike'),
  exercise('Chest','calisthenics',2,'Slow wall push-up','wall','Lower toward a wall slowly, pause briefly, then press away while keeping your body straight.'),
  exercise('Back','fitness',3,'Dumbbell Romanian deadlift','hinge','Keep the weights close to your legs. Move your hips back with softly bent knees and stand tall.','Dumbbells'),
  exercise('Legs','calisthenics',3,'Lateral lunge','sideLunge','Step to the side and sit into the stepping hip. Push back to center, then alternate sides.'),
  exercise('Shoulders','calisthenics',6,'Pike push-up','pike','Lift your hips into an inverted V. Bend your elbows to lower your head between your hands, then press up.'),
  exercise('Cardio','fitness',3,'Lateral shuffle','step','Stay low with soft knees. Take quick side steps in both directions without crossing your feet.'),
  exercise('Legs','calisthenics',5,'Skater squat','skater','Stand on one leg. Reach your other knee behind you, lower with control, and drive up. Alternate sides.'),
  exercise('Legs','calisthenics',7,'Pistol squat','pistol','Extend one leg forward. Lower on the standing leg through a controlled range, then rise. Alternate sides.'),
  exercise('Chest','calisthenics',6,'Pseudo planche push-up','pseudoPush','Keep feet planted and shoulders slightly ahead of hands. Maintain the lean as you lower and press up.'),
  exercise('Back','calisthenics',5,'Prone W to Y reach','wy','Lie face down. Lift your arms into a W, reach forward into a Y, then draw your elbows back.'),
  exercise('Cardio','calisthenics',6,'Cross-body mountain climber','climber','From a high plank, bring one knee toward the opposite elbow. Step back and switch sides.')

];
const warmups = [
  [march,stepTouch],
  [stepTouch,move('Easy arm reaches','raise','Reach smoothly through a comfortable range while breathing evenly.')],
  [march,move('Gentle hip hinges','hinge','Bend softly at the hips and stand tall. Keep the range comfortable.')]
];
const cooldowns = [
  [cool,move('Slow shoulder rolls','roll','Roll your shoulders slowly and let your arms relax.')],
  [move('Gentle side steps','step','Take small relaxed steps and gradually slow down.'),move('Relaxed breathing','breathe','Stand comfortably. Let your shoulders relax as you breathe slowly.')],
  [cool,move('Gentle chest opener','open','Let your arms open gently at your sides. Hold a comfortable stretch and breathe.')]
];
const plancheSkills=[
  ['Planche lean','Keep your toes down and elbows straight. Push the floor away as your shoulders move ahead of your wrists.',10],
  ['Tuck planche','Use a tuck you can already control. Push tall on straight arms, draw both knees toward your chest and briefly float your feet.',6],
  ['Open tuck planche','From a stable tuck, keep your arms straight and slowly move your knees away from your chest. Keep your hips level with your shoulders.',5],
  ['Straddle planche','From a controlled tuck, extend your legs apart with level hips. Return to tuck before lowering your feet.',5],
  ['Full planche','Use this hold only if you already control a straddle planche. Push tall on straight arms, lean forward and extend both legs straight together until your body is horizontal. Lower as soon as the body line breaks.',5]
];
function generate(minutes, level, mix, previous, selected=[], dumbbells=false, machines=false, skillChoice='') {
  const targets=selected.length ? selected : groups.slice(0,4);
  const rotate=(list,index)=>list.slice(index).concat(list.slice(0,index));
  const pick=list=>list[Math.floor(Math.random()*list.length)];
  const rounds=(minutes-10)/5;
  const work=[20,25,30,35,40,43,45][level-1];
  const rest=55-work;
  const block=(pool,old)=>pick(pool.filter(pair=>pair!==old));
  const warmup=block(warmups,previous?.warmup);
  const cooldown=block(cooldowns,previous?.cooldown);
  const stages=[];
  function appendBlock(items,type){
    items.forEach((item,i)=>stages.push({...item,type,ready:5,seconds:i===0?175:115}));
  }
  appendBlock(warmup,'Warm-up');
  const circuits=[];
  let fitnessUsed=0;
  let previousMove;
  const skillGroup=targets.find(group=>group==='Chest' || group==='Shoulders');
  const rank=plancheSkills.findIndex((_,index)=>String(index)===String(skillChoice));
  let skillAdded=false;
  for(let round=0;round<rounds;round++){
    const circuit=[];
    const order=rotate(targets,round%targets.length);
    const strengthSlots=Math.floor((round+1)*mix/20)-Math.floor(round*mix/20);
    const strengthOffset=round%5;
    for(let i=0;i<5;i++){
      const group=order[i%order.length];
      const style=(i+strengthOffset)%5<strengthSlots?'calisthenics':'fitness';
      const allowed=library.filter(item=>item.group===group && item.min<=level &&
        (!item.equipment || (item.equipment==='Dumbbells' ? dumbbells : machines)));
      let pool=allowed.filter(item=>item.style===style);
      if(level>=5 && style==='calisthenics'){
        const hardest=Math.max(...pool.map(item=>item.min));
        pool=pool.filter(item=>item.min>=hardest-1);
      }
      const alternative=pool.filter(item=>item!==previousMove && !circuit.includes(item));
      if(alternative.length) pool=alternative;
      if(style==='fitness'){
        const machinePool=pool.filter(item=>item.equipment && item.equipment!=='Dumbbells');
        const weights=pool.filter(item=>item.equipment==='Dumbbells');
        if(machinePool.length && (!weights.length || fitnessUsed%2===0)) pool=machinePool;
        else if(weights.length && (machinePool.length || fitnessUsed%2===0)) pool=weights;
        fitnessUsed++;
      }
      const advanced=pool.filter(item=>item.min>=level-1);
      const varied=advanced.length ? advanced : pool;
      const shuffled=varied.filter(item=>item!==previous?.circuits[round]?.[i]);
      let item=pick(shuffled.length ? shuffled : varied);
      if(!skillAdded && level>=5 && style==='calisthenics' && skillGroup && rank>=0){
        const [name,cue,hold]=plancheSkills[rank];
        item={...exercise(skillGroup,style,5,name,'planche',cue),hold,rank};
        skillAdded=true;
      }
      circuit.push(item);
      previousMove=item;

    }
    circuits.push(circuit);
  }
  const counts=new Map();
  for(const item of circuits.flat()) counts.set(item,(counts.get(item)||0)+1);
  const exercises=Array.from(counts,([item,sets])=>({...item,sets}));
  exercises.sort((left,right)=>Number(Boolean(right.hold))-Number(Boolean(left.hold)));
  exercises.forEach((item,index)=>{
    for(let set=1;set<=item.sets;set++){
      stages.push({...item,type:'Exercise',number:index+1,set,ready:5,seconds:item.hold || work,rest:55-(item.hold || work)});
    }
  });
  appendBlock(cooldown,'Cool-down');
  return {exercises,circuits,stages,work,rest,rounds,minutes,level,mix,targets,warmup,cooldown};
}

// Rep timing in seconds: move into the pose, hold, return, reset.
const repTiming={
  'Tempo squat':[3,.5,1,.3], 'Paused push-up':[1.4,.9,1,.2],
  'Slow wall push-up':[2.6,.6,1.3,.2], 'Paused bird dog':[1,1.8,1,.3],
  'Brisk march':[.28,0,.28,0], 'Lateral shuffle':[.35,0,.35,0],
  'Easy walk':[.65,0,.65,0], 'Relaxed breathing':[2,.2,3,.2],
  'Gentle chest opener':[1.5,3,1.5,.4]
};
function jointBetween(root,end,upper,lower,bend){
  const dx=end[0]-root[0],dy=end[1]-root[1];
  const distance=Math.max(.001,Math.hypot(dx,dy));
  const along=Math.min(upper,(upper*upper-lower*lower+distance*distance)/(2*distance));
  const height=bend*Math.sqrt(Math.max(0,upper*upper-along*along));
  return [root[0]+(along*dx-height*dy)/distance,root[1]+(along*dy+height*dx)/distance];
}
function drawExercise(canvas, exercise, seconds, reduced) {
  const {name,pose,equipment}=exercise;
  const ctx=canvas.getContext('2d');
  const [out,hold,back,reset]=repTiming[name] || [1.15,.12,1.35,.15];
  const duration=out+hold+back+reset;
  if(reduced) seconds=out;
  const t=seconds%duration;
  const fraction=t<out ? t/out : 1-Math.min(1,Math.max(0,(t-out-hold)/back));
  const a=(1-Math.cos(Math.PI*fraction))/2;
  const side=Math.floor(seconds/duration)%2===0 ? 1 : -1;
  let head=[159,52], shoulder=[159,75], hip=[160,119];
  let elbows=[[143,98],[177,98]], hands=[[145,116],[175,116]];
  let knees=[[151,148],[170,148]], feet=[[149,174],[172,174]];
  let wall=false;
  const props=[];
  const prop=(...points)=>props.push(points);
  switch(pose) {
    case 'march':
    {
      const lifted=name==='Easy walk'?8:23;
      const i=side===1?0:1, j=1-i;
      knees[i][1]-=lifted*a; feet[i][1]-=18*a;
      elbows[j][0]+=side*9*a; hands[j][1]-=30*a;
      break;
    }
    case 'planche':{
      const rank=exercise.rank;
      head=[221,106];shoulder=[199,110];hip=[150,rank===0?132:109];
      hands=[[181,174],[174,171]];elbows=[[190,142],[186,140]];
      if(rank===1){knees=[[174,130],[170,128]];feet=[[143,143],[139,140]];}
      else if(rank===2){knees=[[147,136],[143,134]];feet=[[119,134],[115,132]];}
      else if(rank===3){knees=[[117,99],[117,119]];feet=[[87,89],[87,129]];}
      else {knees=[[117,rank===0?151:108],[121,rank===0?150:111]];feet=[[87,rank===0?174:108],[91,rank===0?172:111]];}
      break;
    }
    case 'skater':
    case 'pistol':
      hip=[157-18*a,119+25*a];shoulder=[161+6*a,75+28*a];head=[166+9*a,52+28*a];
      knees=[[163+13*a,148],[pose==='pistol'?180:149,143+8*a]];
      feet=[[154,174],[pose==='pistol'?206:129,pose==='pistol'?148-6*a:153+6*a]];
      hands=[[190,96],[196,94]];elbows=[[177,102],[182,100]];
      if(side<0){knees.reverse();feet.reverse();}break;
    case 'wy':
      head=[207,153];shoulder=[186,157];hip=[144,163];knees=[[115,167],[117,162]];feet=[[89,173],[92,168]];
      elbows=[[178+27*a,166],[180+25*a,138]];hands=[[197+28*a,171],[199+26*a,128]];break;
    case 'pseudoPush':
    case 'climber':
      shoulder=[196,112+(pose==='pseudoPush'?26*a:0)];head=[218,shoulder[1]-10];hip=[146,133+(pose==='pseudoPush'?14*a:0)];
      hands=[[181,174],[185,172]];elbows=hands.map(h=>jointBetween(shoulder,h,34,32,1));
      knees=[[115,153],[120,150]];feet=[[87,174],[93,172]];
      if(pose==='climber'){const i=side===1?0:1;knees[i]=[118+64*a,151-18*a];feet[i]=[89+51*a,173-10*a];}break;
    case 'coffee': {
      const sip=reduced ? 0 : (1-Math.cos(seconds*2))/2;
      head=[122,65];shoulder=[115,86];hip=[113,130];
      knees=[[147,135],[140,138]];feet=[[151,174],[143,174]];
      elbows=[[143,116-12*sip],[137,112]];hands=[[169-30*sip,108-32*sip],[169,117]];
      prop([99,92],[99,137],[134,137],[134,175]);
      prop([100,137],[100,175]);prop([162,125],[232,125]);prop([199,125],[199,175]);prop([182,175],[216,175]);
      break;
    }
    case 'chestMachine':
    case 'cableRow':
    case 'shoulderMachine': {
      head=[121,62];shoulder=[116,82];hip=[113,127];
      knees=[[146,129],[140,133]];feet=[[151,173],[145,173]];
      prop([97,80],[97,132],[132,132]);prop([112,132],[112,175],[204,175],[204,75]);
      if(pose==='cableRow'){
        hands=[[177-43*a,102+6*a],[178-43*a,100+6*a]];
      }else{
        const overhead=pose==='shoulderMachine';
        const pivot=overhead?[91,58]:[137,45];
        const radius=overhead?53:49;
        const angle=overhead?.4-.92*a:1.55-.98*a;
        hands=[0,1].map(i=>[pivot[0]+radius*Math.cos(angle)+i*3,pivot[1]+radius*Math.sin(angle)-i*3]);
        prop(pivot,hands[0]);
        prop([97,132],pivot);
      }
      elbows=hands.map(hand=>jointBetween(shoulder,hand,30,31,1));
      break;
    }
    case 'legMachine':
      head=[92,89];shoulder=[106,110];hip=[132,143];
      feet=[[175+28*a,125-21*a],[179+28*a,127-21*a]];
      knees=feet.map(foot=>jointBetween(hip,foot,41,43,-1));
      elbows=[[119,130],[125,127]];hands=[[136,133],[143,129]];
      prop([83,107],[126,151],[149,153]);prop([126,151],[126,175],[232,175]);
      break;
    case 'bike': {
      const angle=seconds*3.4;
      head=[143,57];shoulder=[132,76];hip=[109,118];elbows=[[147,96],[152,99]];hands=[[170,94],[174,98]];
      feet=[angle,angle+Math.PI].map(q=>[139+12*Math.cos(q),148+12*Math.sin(q)]);
      knees=feet.map(foot=>jointBetween(hip,foot,31,32,-1));
      prop([99,123],[119,123]);prop([109,123],[139,148],[178,150],[171,97]);prop([111,174],[196,174]);prop([139,148],[129,174]);break;
    }
    case 'sideLunge':
      hip=[159+side*22*a,119+19*a];shoulder=[159+side*14*a,75+15*a];head=[159+side*14*a,52+15*a];
      knees=[[138+side*9*a,150],[182+side*9*a,150]];feet=[[126,174],[194,174]];
      elbows=[[148,103],[171,104]];hands=[[156,98],[163,98]];break;
    case 'pike':
      hip=[136,91];shoulder=[178,126+15*a];head=[190,135+19*a];
      knees=[[113,133],[118,131]];feet=[[91,174],[98,173]];
      elbows=[[180-14*a,151],[187-14*a,149]];hands=[[180,174],[187,172]];break;
    case 'raise':
      elbows=[[143-12*a,98-16*a],[177+12*a,98-16*a]];
      hands=[[145-21*a,116-42*a],[175+21*a,116-42*a]];
      break;
    case 'press':
      elbows=[[133,90-34*a],[187,90-34*a]];
      hands=[[130,72-43*a],[190,72-43*a]];
      break;
    case 'roll':
      elbows.forEach(p=>p[1]-=10*a);hands.forEach(p=>p[1]-=10*a);
      shoulder[1]-=7*a;
      shoulder[0]+=3*Math.sin(2*Math.PI*t/duration);
      break;
    case 'breathe':
      shoulder[1]-=4*a;head[1]-=3*a;
      break;
    case 'squeeze':
      elbows=[[138+5*a,102],[181-5*a,102]];hands=[[156+3*a,88],[164-3*a,88]];break;
    case 'open':
      elbows=[[142-17*a,94],[177+17*a,94]];
      hands=[[157-38*a,92],[163+38*a,92]];
      break;
    case 'prone':
      head=[207,153];shoulder=[186,157];hip=[144,163];
      elbows=[[178,171-13*a],[180,148-13*a]];hands=[[197,174-13*a],[203,141-13*a]];
      knees=[[115,167],[117,162]];feet=[[89,173],[92,168]];
      break;
    case 'floorPress':
      head=[216,158];shoulder=[192,164];hip=[147,163];knees=[[122,130],[117,128]];feet=[[101,174],[95,170]];
      elbows=[[173+12*a,171-35*a],[179+12*a,164-33*a]];
      hands=[[179+14*a,148-44*a],[185+14*a,141-42*a]];
      break;
    case 'row':
      hip=[139,117];shoulder=[180,98];head=[202,92];knees=[[149,147],[159,148]];feet=[[145,174],[158,174]];
      elbows=[[176-29*a,125-27*a],[185-23*a,119-25*a]];
      hands=[[172-4*a,150-35*a],[184-3*a,144-35*a]];
      break;
    case 'jack':
    case 'jump':
      feet[side===1?1:0][0]+=side*26*a;
      if(pose==='jump'){feet[side===1?0:1][0]-=side*26*a;head[1]-=9*a;shoulder[1]-=9*a;hip[1]-=9*a;}
      elbows=[[143-20*a,98-34*a],[177+20*a,98-34*a]];
      hands=[[145-21*a,116-84*a],[175+21*a,116-84*a]];
      break;
    case 'step': {
      const travel=name==='Lateral shuffle'?23:13;
      const shift=side*travel*a;
      for(const point of [head,shoulder,hip,...hands,...elbows]) point[0]+=shift;
      feet[side===1?1:0][0]+=side*26*a;
      knees.forEach(point=>point[0]+=shift);
      if(name==='Lateral shuffle') for(const point of [head,shoulder,hip,...hands,...elbows]) point[1]+=9;
    }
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
      if(equipment){hands=[[157,117+36*a],[168,117+36*a]];elbows=hands.map(hand=>jointBetween(shoulder,hand,30,30,1));}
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
    case 'goblet':
    case 'reach':
      hip=[157-29*a,119+25*a]; shoulder=[163+4*a,75+28*a];head=[168+5*a,52+28*a];
      knees=[[162+12*a,146+2*a],[170+14*a,147+3*a]];
      feet=[[155,174],[166,174]];
      elbows=[[185,98-6*a],[188,97-6*a]]; hands=[[198,104-22*a],[202,98-20*a]];
      if(pose==='goblet'){hands=[[174,84+27*a],[180,84+27*a]];elbows=[[159,100+27*a],[172,103+27*a]];}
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
      if(side<0){elbows.reverse();hands.reverse();}
      else {knees.reverse();feet.reverse();}
      break;
    case 'plank':
    case 'push':
    case 'tap':
    case 'highPlank':
    case 'kneePush': {
      const plank=pose==='plank', kneesDown=pose==='kneePush', down=plank || ['highPlank','tap'].includes(pose) ? 0 : a*26;
      head=[210,plank?115:104+down]; shoulder=[189,plank?128:116+down]; hip=[143,plank?143:134+down*.55];
      elbows=plank?[[190,167],[195,163]]:[[188-25*down/26,145],[194-25*down/26,143]];
      hands=plank?[[217,171],[220,167]]:[[190,174],[197,171]];
      if(pose==='tap') {const arm=side===1?0:1;hands[arm]=[190-15*a,174-53*a];elbows[arm][0]-=23*a;}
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
  function wheel(x,y,r){
    ctx.fillStyle='#54796a';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#d5dfd4';ctx.beginPath();ctx.arc(x,y,r*.54,0,Math.PI*2);ctx.fill();
  }
  if(['chestMachine','shoulderMachine','cableRow'].includes(pose)){
    line([[211,170],[211,59],[243,59],[243,170]],'#728a7c',4);
    for(let i=0;i<8;i++){
      const y=159-i*6-(i>=4?17*a:0);
      line([[216,y],[237,y]],i>=4?'#355a49':'#7b9485',5);
    }
    const pulley=pose==='cableRow'?[204,101]:[204,62];
    line([[226,117-17*a],[226,61],pulley,hands[0]],'#40534a',1.8);
    wheel(...pulley,4);
    line([[101,131],[132,131]],'#284e40',7);
  }
  if(pose==='legMachine'){
    line([[157,157],[235,98]],'#6c8276',5);
    const [x,y]=feet[0];
    line([[x-5,y-11],[x+13,y+13]],'#355a49',7);
    wheel(x+12,y+7,5);
  }
  if(pose==='bike'){
    wheel(180,150,18);
    const spin=seconds*3.4;
    line([[180,150],[180+14*Math.cos(spin),150+14*Math.sin(spin)]],'#c9ac71',2);
    line([feet[0],[139,148],feet[1]],'#9c7848',4);
    for(const [x,y] of feet) line([[x-5,y+3],[x+8,y+3]],'#35483c',3);
  }
  props.forEach(points=>line(points,'#a88a54',5));
  // Draw tapered limbs so the silhouette follows the moving joints.
  function limb(start,end,radius,tip,color){
    const angle=Math.atan2(end[1]-start[1],end[0]-start[0]);
    ctx.save();ctx.translate(...start);ctx.rotate(angle);
    const length=Math.hypot(end[0]-start[0],end[1]-start[1]);
    ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,-radius);
    ctx.quadraticCurveTo(length*.5,-radius*1.1,length,-tip);
    ctx.arc(length,0,tip,-Math.PI/2,Math.PI/2);
    ctx.quadraticCurveTo(length*.5,radius*.95,0,radius);
    ctx.arc(0,0,radius,Math.PI/2,Math.PI*1.5);ctx.fill();ctx.restore();
  }
  for(const i of [1,0]){
    const skin=i?'#ac7556':'#cb906b';
    limb(hip,knees[i],8,5,i?'#324d45':'#243b34');
    limb(knees[i],feet[i],5,3,skin);
    line([feet[i],[feet[i][0]+8,feet[i][1]+1]],'#254038',6);
    if(i===0){limb(hip,shoulder,9,12,'#458367');limb(shoulder,head,4,4,skin);}
    limb(shoulder,elbows[i],5,3.8,skin);limb(elbows[i],hands[i],4,2.7,skin);
    limb(shoulder,[shoulder[0]*.63+elbows[i][0]*.37,shoulder[1]*.63+elbows[i][1]*.37],6,5,'#458367');
  }
  if(pose==='coffee'){
    const [x,y]=hands[0];
    ctx.fillStyle='#be9150';ctx.fillRect(x-2,y-9,11,10);
    ctx.strokeStyle='#be9150';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x+9,y-4,3,0,Math.PI*2);ctx.stroke();
    line([[x+2,y-13],[x+5,y-17],[x+4,y-21]],'#8fac99',1.5);
  }
  if(equipment==='Dumbbells'){
    const grips=pose==='goblet' ? [[(hands[0][0]+hands[1][0])/2,hands[0][1]]] : hands;
    for(const [x,y] of grips){
      ctx.save();ctx.translate(x,y);
      if(pose==='goblet') ctx.rotate(Math.PI/2);
      line([[-7,0],[7,0]],'#b99859',3);
      for(const offset of [-8,8]) line([[offset,-4],[offset,4]],'#374b43',5);
      ctx.restore();
    }
  }
  ctx.fillStyle='#c48c69';ctx.beginPath();ctx.ellipse(...head,8.5,11,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#42342e';ctx.beginPath();ctx.ellipse(head[0]-1,head[1]-5,8.8,6,-.14,0,Math.PI*2);ctx.fill();
}
