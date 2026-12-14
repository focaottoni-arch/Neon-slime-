export const audioChannels=[
  ['music','🎵','Música de fundo',50],
  ['general','🔊','Efeitos sonoros gerais',45],
  ['hero','⚡','Sons do personagem',80],
  ['monsters','👾','Sons dos monstros',40]
];
const storageKey='neon-slime-audio-v1';
const tracks={
  golbFury:[184,[30,27,31,34],[0,12,15,7,6,18,3,10],'triangle'],
  zeusFury:[180,[33,36,41,38],[12,24,19,27,15,22,24,10],'triangle'],
  golb:[150,[30,31,27,34],[0,12,7,15,6,13,3,10],'triangle'],
  celestial:[76,[48,55,53,60],[12,16,19,24,19,16,12,-1],'sine'],
  zeus:[142,[33,36,41,38],[12,19,24,15,22,19,12,10],'triangle'],
  menu:[92,[45,48,41,43],[12,19,15,22,19,-1,7,10],'sine'],
  combat:[124,[38,41,36,43],[12,-1,7,12,15,19,-1,10],'triangle'],
  intense:[148,[40,38,36,35],[12,15,19,22,-1,19,15,7],'triangle'],
  boss:[130,[33,34,38,31],[12,-1,13,18,15,-1,10,6],'sawtooth'],
  final:[155,[30,33,28,35],[12,18,19,25,24,19,15,10],'triangle'],
  victory:[106,[48,53,55,60],[12,16,19,24,21,19,16,24],'triangle',32],
  dragon:[100,[38,41,45,36],[12,19,24,22,17,19,15,-1],'sine'],
  defeat:[72,[45,41,38,33],[19,-1,15,-1,10,7,-1,3],'sine',32]
};
const general={
  mahoTension:['triangle',[92,108,124,148],.75],
  mahoRupture:['triangle',[175,112,68,35],.55],
  celestialOpen:['sine',[130,260,392,520,780],.9],celestialTravel:['triangle',[180,360,720,900],.7],celestialThunder:['triangle',[185,85,42],.48],celestialVictory:['triangle',[262,392,523,659,784],.85],celestialReward:['sine',[523,659,784,1046],.6],
  orbDrop:['triangle',[440,665,1110,1420],.32],orbCollect:['sine',[690,910,1360],.3],
  orbComplete:['triangle',[262,392,524,785,1048],.62],orbOrbit:['sine',[170,292,460,210],.55],
  dragonCharge:['triangle',[71,114,195,364],.91],dragonLightning:['sawtooth',[143,775,108,440],.27],
  dragonRise:['triangle',[110,165,220,330,550],.76],dragonRoar:['sawtooth',[54,79,51,33],.94],
  dragonWave:['triangle',[168,285,115,56],.68],wishOpen:['sine',[520,660,780,1050],.46],
  wishPick:['triangle',[390,522,661],.3],wishGrant:['triangle',[262,393,525,660,786,1050],.77],
  dragonLeave:['sine',[784,659,525,392],.62],revive:['triangle',[196,392,588,784],.45],
  zone:['sine',[210,324,400],.37],
  button:['square',[450,620],.07], xp:['sine',[680,970],.1],
  level:['triangle',[420,560,705,920],.28], wave:['triangle',[200,320,490],.24],
  clear:['sine',[380,520,700],.27], boss:['sawtooth',[100,141,77],.43],
  win:['triangle',[392,523,659,784,1046],.5], lose:['sine',[440,330,247,165],.55],
  pick:['triangle',[420,690],.14], step:['triangle',[110,71],.065], impact:['triangle',[132,55],.095]
};
const heroes={
 viImpact:['triangle',[180,120,65],.22],viFragment:['triangle',[420,240,150],.19],viRepulse:['sine',[260,120,55],.27],
 sunset:['triangle',[220,440,150],.16],elementalBow:['sine',[630,1050,480],.18],elementalOrb:['triangle',[220,120,65],.25],otSun:['sine',[700,1050,1400],.18],otAdapt:['sine',[300,450,600],.25],otArmor:['triangle',[180,360,540,720],.45],otConverge:['sine',[262,392,523,784],.5],otEnd:['triangle',[500,330,160],.3],otIce:['sine',[1200,1550,850],.2],otElectric:['square',[300,920,450],.14],otLava:['sawtooth',[160,110,60],.24],
  punch:['triangle',[185,540,115],.14], gatling:['square',[140,540,270,580,130],.15], bazooka:['triangle',[105,260,60],.22],
  hammer:['triangle',[205,95,46],.22], sugar:['sine',[390,850,510],.16], gum:['sine',[305,180,710],.17],
  yoyo:['sine',[680,330,730],.19], palm:['square',[160,640,280],.12], lightning:['sawtooth',[190,860,360],.15],
  shadowDaggers:['triangle',[860,280,95],.18], shadowSummon:['sine',[69,115,220],.29], shadowAuthority:['sine',[240,100,55],.24],
  fireFist:['sawtooth',[125,350,75],.17], iceLance:['sine',[1100,830,1550],.15], thermalBurst:['triangle',[530,112,780],.22],
  chidori:['square',[240,1000,460,730],.15], katon:['sawtooth',[230,150,58],.21], amaterasu:['triangle',[190,82,112],.24],
  saiyanCombo:['triangle',[165,430,155,510,86],.16], kamehameha:['triangle',[190,430,645,710],.24], kiBurst:['sine',[252,600,89],.25],
  elastic:['triangle',[95,600,280],.16], shockwave:['sine',[315,130,55],.25],
  gear5:['triangle',[220,441,659,880],.43], royal:['triangle',[440,659,880,1100],.44], titan:['square',[83,118,191],.32],
  godspeed:['square',[146,477,938,665],.38], monarch:['sine',[70,105,170,92],.48],
  phosphor:['triangle',[300,149,990,408],.41], sharingan:['sine',[310,490,325,650],.28],
  susanoo1:['triangle',[110,165,262],.3], susanoo2:['triangle',[125,222,333,440],.39],
  susanoo3:['sawtooth',[78,156,214,347],.4], susanoo4:['triangle',[132,264,528,792],.47],
  kirin:['sawtooth',[119,835,450,112],.4], indra:['square',[210,424,890,230],.37],
  kiCharge:['sine',[140,258,480],.31], kiBeam:['triangle',[640,500,380],.24],
  saiyan1:['triangle',[261,392,524,784],.42], saiyan2:['square',[165,332,498,755],.44],
  saiyan3:['sine',[330,493,659,990],.48], kaioken:['sawtooth',[126,190,375,224],.37],
  instinct:['sine',[245,490,740,1109,1480],.55], genki:['sine',[147,294,587,880,1174],.62]
};
const enemyFamilies=[
  ['sine',132],['triangle',175],['square',158],['triangle',92],['sawtooth',119],
  ['sawtooth',84],['sine',415],['square',238],['triangle',108],['sine',325]
];
const attacks={beam:1.72,sweep:1.5,dash:1.3,ring:.82,shield:1.44,summon:.75,portals:.62,blink:1.93,well:.55,field:.69,fan:1.19,cross:1.1,homing:1.42,elements:1.59,cleave:.92,slam:.66};
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
const hz=midi=>440*2**((midi-69)/12);

export function createAudio() {
  let stored;
  try { stored=JSON.parse(localStorage.getItem(storageKey)); } catch {}
  const settings=Object.fromEntries(audioChannels.map(([id,,,volume])=>[id,{
    volume:Number.isFinite(stored?.[id]?.volume)?clamp(stored[id].volume,0,100):volume,
    muted:stored?.[id]?.muted===true
  }]));
  let ctx,master,buses,paused=false,scene='menu',current=null,starting=false,timer=null;
  const voices=new Set(), recent=new Map();
  const gain=id=>settings[id].muted?0:(settings[id].volume/100)**1.45;
  function mix() {
    if(!ctx) return;
    for(const [id,bus] of Object.entries(buses)) {
      const duck=paused?(id==='music'?.32:id==='general'?1:0):1;
      bus.gain.setTargetAtTime(gain(id)*duck,ctx.currentTime,.042);
    }
  }
  function change(id,patch) {
    Object.assign(settings[id],patch);
    mix();
    try {localStorage.setItem(storageKey,JSON.stringify(settings));} catch {}
  }
  function tone(notes,time,length,type,peak,destination,group) {
    if(!ctx || ctx.state!=='running' || voices.size>=27) return;
    const osc=ctx.createOscillator(), envelope=ctx.createGain();
    const voice={osc,envelope,group};
    voices.add(voice);
    osc.type=type;
    osc.frequency.setValueAtTime(notes[0],time);
    for(let i=1;i<notes.length;i++) osc.frequency.exponentialRampToValueAtTime(notes[i],time+length*i/notes.length);
    envelope.gain.setValueAtTime(.0001,time);
    envelope.gain.exponentialRampToValueAtTime(peak,time+Math.min(.024,length*.25));
    envelope.gain.exponentialRampToValueAtTime(.0001,time+length);
    osc.connect(envelope).connect(destination);
    osc.onended=()=>{voices.delete(voice);osc.disconnect();envelope.disconnect();};
    osc.start(time);osc.stop(time+length+.01);
  }
  function setScene(id) {
    if(!tracks[id]) return;
    scene=id;
    if(!ctx || ctx.state!=='running' || current?.id===id) return;
    const now=ctx.currentTime;
    if(current) {
      const old=current;
      old.bus.gain.setTargetAtTime(.0001,now,.18);
      setTimeout(()=>old.bus.disconnect(),900);
    }
    const bus=ctx.createGain();
    bus.gain.value=.0001;
    bus.gain.setTargetAtTime(1,now,.16);
    bus.connect(buses.music);
    current={id,bus,at:now+.02,step:0};
  }
  function dragonTrack(t,i,root,notes,now,step) {
    if(i<10) {
      if(i===0 || i===6) {
        tone([73,41],now,1.8,'triangle',.16,t.bus,'music');
        tone([123,49],now+.13,2,'sine',.11,t.bus,'music');
      }
      tone([92+i*2,99+i*4],now,step*2.2,'sine',.035,t.bus,'music');
    } else if(i<20) {
      if(i%2===0) tone([93,43],now,.24,'sine',.145,t.bus,'music');
      tone([hz(root+12+i-10)],now,step*2.4,'triangle',.066,t.bus,'music');
    } else {
      const grand=i<40;
      const note=notes[i%notes.length];
      if(note>=0) {
        tone([hz(root+note)],now,step*1.75,'sine',grand?.11:.073,t.bus,'music');
        if(i%2===0) tone([hz(root+note+12)],now+.035,.52,'sine',.036,t.bus,'music');
      }
      if(i%4===0) {
        tone([hz(root),hz(root)*1.008],now,step*5,'triangle',.072,t.bus,'music');
        tone([hz(root+7),hz(root+7)*1.006],now,step*4,'sine',.062,t.bus,'music');
        if(grand) tone([100,44],now,.2,'sine',.14,t.bus,'music');
      }
    }
  }
  function pump() {
    if(ctx?.state!=='running') return;
    setScene(scene);
    const t=current;
    const [bpm,chords,melody,type,length]=tracks[t.id];
    const stepTime=30/bpm;
    if(t.at<ctx.currentTime-.25) t.at=ctx.currentTime+.02;
    while(t.at<ctx.currentTime+.14) {
      const i=t.step++, root=chords[Math.floor(i/8)%chords.length];
      const note=melody[i%melody.length], now=t.at;
      t.at+=stepTime;
      if((length && i>=length) || !gain('music')) continue;
      if(t.id==='dragon') {dragonTrack(t,i,root,melody,now,stepTime);continue;}
      if(note>=0) tone([hz(root+note)],now,stepTime*(i%2?.68:1.15),type,.075,t.bus,'music');
      if(i%2===0) tone([hz(root-(i%8===6?5:0))],now,stepTime*1.6,'sine',.105,t.bus,'music');
      if(i%4===0) {
        tone([hz(root+7)],now,stepTime*3.3,'triangle',.042,t.bus,'music');
        if(i%8===0) tone([hz(root+3)],now,stepTime*5,'sine',.032,t.bus,'music');
      }
      if(['combat','intense','boss','final'].includes(t.id)) {
        if(i%4===0 || t.id==='final' && i%4===3) tone([105,47],now,.15,'sine',.15,t.bus,'music');
        else if(i%2===1) tone([780,460,970],now,.041,'triangle',.032,t.bus,'music');
      }
    }
  }
  async function unlock() {
    if(starting || ctx?.state==='running') return;
    const Context=globalThis.AudioContext??globalThis.webkitAudioContext;
    if(!Context) return;
    starting=true;
    try {
      if(!ctx) {
        ctx=new Context();
        master=ctx.createDynamicsCompressor();
        master.threshold.value=-16;master.ratio.value=4;
        master.connect(ctx.destination);
        buses=Object.fromEntries(audioChannels.map(([id])=>{
          const node=ctx.createGain();node.gain.value=0;node.connect(master);return [id,node];
        }));
        mix();
      }
      await ctx.resume();
      pump();
      timer??=setInterval(pump,60);
    } catch {} finally {starting=false;}
  }
  function play(group,key,pattern,spacing=.075,volume=.15) {
    if(ctx?.state!=='running' || !gain(group) || paused && group!=='general') return;
    const now=ctx.currentTime;
    if((recent.get(group+key)??-100)+spacing>now) return;
    // A group clock prevents several different monsters or multihits from masking each other.
    if((recent.get(group)??-100)+(group==='monsters'?.06:.028)>now && !key.startsWith('card') && !['level','win','lose','boss'].includes(key)) return;
    recent.set(group+key,now);recent.set(group,now);
    const [type,notes,duration]=pattern;
    tone(notes,now+.004,duration,type,type==='sawtooth' || type==='square'?volume*.6:volume,buses[group],group);
  }
  function signal(key) {
    if(!general[key]) return;
    play('general',key,general[key],key==='xp'?.085:.1);
    if(key==='dragonRoar' && ctx?.state==='running' && gain('general')) {
      const now=ctx.currentTime;
      for(const [delay,volume] of [[.13,.065],[.28,.038],[.46,.02]]) {
        tone([61,47,28],now+delay,1.15,'triangle',volume,buses.general,'general');
      }
    }
  }
  function card(rank,received=false) {
    const root=260+rank*54;
    const notes=[root,root*1.25,root*1.5,root*1.9,root*2.48].slice(0,rank>=4?5:rank>=2?4:3);
    play('general','card'+rank+(received?'new':'pick'),[rank<2?'sine':'triangle',notes,(received?.19:.27)+rank*.044],.18,received?.085:.14);
  }
  const ashTones={sup_shiny:[440,740,980],sup_call:[201,264,335],sup_attack:[203,184,245],dio_time:[520,440,334,174,70],dio_return:[156,328,563,755],dio_high:[147,291,425,281],dio_knife:[455,760,550],dio_roller:[76,115,191,79],dio_impact:[99,59,49],dio_guard:[335,510,445],dio_final:[254,156,104],dio_counter:[181,321,117],ash_pikachu:[643,904,771],ash_krookodile:[106,156,84],ash_snorlax:[81,110,76],
    ash_gengar:[278,208,146],ash_charizard:[124,244,315],ash_dragonite:[194,291,396],
    ash_mega_lucario:[328,476,642],ash_ash_greninja:[477,373,551],ash_movimento_z:[390,490,585,690,800,920,1170]};
  function hero(key) {const tone=ashTones[key];play('hero',key,tone?['triangle',tone,key==='ash_movimento_z'?.54:.25]:heroes[key]??general[key]??heroes.shockwave,key==='impact'?.1:.07,.16);}
  function monster(enemy,key,distance=0) {
    if(!enemy || distance>320) return;
    const group=clamp(Math.floor(((enemy.spawnWave??1)-1)/5),0,9);
    const [type,root]=enemyFamilies[group];
    const identity=enemy.regional?enemy.region:group;
    const accent=enemy.boss?1+identity*.044:1;
    const base=root*accent*(attacks[key]??1);
    const signature=key==='ultimate'?[base*.56,base,base*1.75,base*.8]:
      key==='phase'?[base*.7,base*1.3,base*1.75]:key==='step'?[base*.62,base*.4]:
      [base,base*(key==='beam'?2.2:1.44),base*.7];
    play('monsters',key+group,[type,signature,key==='ultimate'?.62:key==='phase'?.37:key==='step'?.067:.18],
      key==='step'?.39:.16,(enemy.boss?.19:.115)*Math.max(.2,1-distance/420));
  }
  function pause(value) {
    paused=value;mix();
    if(!value || !ctx) return;
    for(const {osc,group} of voices) if(group==='hero' || group==='monsters') {
      try {osc.stop(ctx.currentTime+.035);} catch {}
    }
  }
  return {tracks:Object.keys(tracks),sounds:Object.keys(general),settings,change,unlock,setScene,signal,card,hero,monster,pause};
}
