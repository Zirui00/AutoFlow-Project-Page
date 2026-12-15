// Replace null with the public URL at release.
const resources = {Code: null, '🤗 Model': null};
const el = id => document.getElementById(id);
for (const [name,url] of Object.entries(resources)) {
  const item = document.createElement(url ? 'a' : 'span');
  if (url) item.href = url;
  item.textContent = name + (url ? ' ↗' : ' · Coming soon');
  el('links').append(item);
}

for (let i=0; i<42; i++) {
  const path = document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d',`M-10 ${100+i*6} C170 ${-120+i*14} 170 ${540-i*9} 475 230 M1510 ${340-i*6} C1330 ${560-i*14} 1330 ${-100+i*9} 1025 210`);
  el('flow').append(path);
}

function choices(id, names, select) {
  const group=el(id);
  names.forEach((name,i)=>{
    const btn=document.createElement('button');
    btn.textContent=name;
    btn.onclick=()=>{
      for(const b of group.children) b.setAttribute('aria-pressed',String(btn===b));
      select(i);
    };
    group.append(btn);
  });
  group.firstChild.click();
}
let sample='great_wave', steps=1;
function draw() {
  el('examples').innerHTML=[['Transfusion','tf_s'+steps],['Flow Head','fm_s'+steps],['AutoFlow','auto']].map(([name,key])=>{
    const budget=key==='auto'?1:steps;
    return `<figure><img src="assets/${sample}-${key}.jpg" alt="${name} output for ${sample.replace('_',' ')}"><figcaption>${name} <small>${budget} step${budget===1?'':'s'}</small></figcaption></figure>`;
  }).join('');
}
choices('prompts',['Great Wave','Cheesecake','Yarn'],i=>{sample=['great_wave','cheesecake','yarn'][i];draw()});
choices('steps',['1 step','5','10','20'],i=>{steps=[1,5,10,20][i];draw()});
const results=[
 ['transfer','44.0','average score across eight tasks','After generation-only pretraining and downstream fine-tuning, AutoFlow scores 44.0 on average, compared with 39.6 for Flow Head and 32.0 for Transfusion. The largest gains are in visual grounding.','Examples of grounding, counting, question answering and captioning'],
 ['reasoning','38.8%','spatial navigation accuracy','AutoFlow interleaves images and text as it solves a task. With one image-sampling step, it reaches 38.8% accuracy on navigation and 46.8% on Jigsaw. Flow Head reaches 30.8% and 45.5% with 20 steps.','Image and text reasoning traces for navigation and Jigsaw'],
 ['robot','60 / 90','successful robot trials','The robot placed the cup in 26 trials, stacked the cubes in 23 and placed the phone in 11. Each task had 30 trials. Flow Matching succeeded in 36 of 90 trials and Diffusion Head in 33.','Robot trials for cup placement, cube stacking and phone placement']
];
choices('tasks',['Visual transfer','Interleaved reasoning','Robot control'],i=>{
  const [file,value,label,body,alt]=results[i];
  el('result').innerHTML=`<div class="summary"><div><b>${value}</b><small>${label}</small></div><p>${body}</p></div><a href="assets/${file}.webp"><img loading="lazy" src="assets/${file}.webp" alt="${alt}. Open full size"></a>`;
});
el('copy').onclick=async()=>{
  const pre=document.querySelector('pre');
  try {await navigator.clipboard.writeText(pre.textContent); el('copy').textContent='Copied ✓'}
  catch {window.getSelection().selectAllChildren(pre);el('copy').textContent='Select & copy'}
  setTimeout(()=>el('copy').textContent='Copy BibTeX',2200);
};

const demos = [
  ['cup', 'Cup placement', 'Cup on coaster', 'Missed grasp'],
  ['stack', 'Cube stacking', 'Blue cube on top', 'Cube fell beside stack'],
  ['phone', 'Phone placement', 'Phone upright on stand', 'Phone off stand']
];
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
function playback(on) {
  playing = on;
  el('play').textContent = on ? 'Pause all' : 'Play all';
  for (const v of document.querySelectorAll('#rollouts video')) {
    if (on) v.play().catch(e => { if (e.name === 'NotAllowedError') playback(false); });
    else v.pause();
  }
}
el('play').onclick = () => playback(!playing);
choices('heads', ['AutoFlow · 1 step', 'Diffusion Head · 16 steps'], i => {
  const head = i ? 'diff' : 'auto';
  el('rollouts').innerHTML = demos.map(([id, name, success, failure]) =>
    `<figure><video loop playsinline muted preload="auto" aria-label="${name}, ${i ? failure : success}" src="assets/${id}-${head}.mp4"></video>
    <figcaption>${name}<small>${i ? failure : success}</small></figcaption></figure>`
  ).join('');
  el('context').textContent = 'Selected ' + (i ? 'failed Diffusion Head' : 'successful AutoFlow') +
    ' trials from the paper, shown at 2× speed. Each clip loops independently.';
  playback(playing);
});
choices('cameras', ['Overhead', 'Wrist'], i => el('rollouts').classList.toggle('wrist', i === 1));
