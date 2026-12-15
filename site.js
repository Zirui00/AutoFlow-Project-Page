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
const prompts = {
  "cheesecake": "A slice of chocolate and cherry cheesecake with whipped cream and chocolate shavings on a white plate, served with a spoon.",
  "yarn": "Two swatches of yarn, one gray and one beige, side by side, showcasing different textures and stitch definitions.",
  "great_wave": "A traditional japanese woodblock print titled \"the great wave off kanagawa.\" it features a large wave with a white crest, blue-green water, and a few boats. the background shows a pale sky with a hint of a mountain and a crescent moon. the print is framed by a white border with japanese text at the top."
};
let sample='great_wave', steps=1;
function draw() {
  el('prompt').textContent = '“' + prompts[sample] + '”';
  el('examples').innerHTML=[['Transfusion','tf_s'+steps],['Flow Head','fm_s'+steps],['AutoFlow','auto']].map(([name,key])=>{
    const budget=key==='auto'?1:steps;
    return `<figure><img src="assets/${sample}-${key}.jpg" alt="${name} output for ${sample.replace('_',' ')}"><figcaption>${name} <small>${budget} step${budget===1?'':'s'}</small></figcaption></figure>`;
  }).join('');
}
choices('prompts',['Great Wave','Cheesecake','Yarn'],i=>{sample=['great_wave','cheesecake','yarn'][i];draw()});
choices('steps',['1 step','5','10','20'],i=>{steps=[1,5,10,20][i];draw()});
const models = ['AutoFlow', 'Flow Head', 'Transfusion'];
const asset = id => 'assets/showcase/' + id + '.webp';

function box([x, y, right, bottom], type) {
  return `<rect class="${type}" x="${x}" y="${y}" width="${right-x}" height="${bottom-y}"/>`;
}
choices('scenes', ['Elephants', 'Sheep', 'Chair', 'Vases'], i => {
  const item = showcase.ground[i];
  el('expression').textContent = '“' + item.prompt + '”';
  el('split').textContent = item.dataset;
  el('predictions').innerHTML = models.map((model, j) => `
    <figure>
      <div class="overlay">
        <img src="${asset(item.id)}" alt="${item.alt}">
        <svg viewBox="0 0 256 256" aria-hidden="true">
          ${box(item.boxes[j], 'prediction')}
          ${box(item.target, 'target')}
        </svg>
      </div>
      <figcaption>${model}<span class="iou">IoU ${item.iou[j].toFixed(2)}</span></figcaption>
    </figure>`).join('');
});
el('reference').onchange = () => el('results').classList.toggle('hide-target', !el('reference').checked);

choices('tasks', ['Question answering', 'Counting', 'Captioning'], i => {
  const group = [showcase.questions, showcase.counting, showcase.captions][i];
  el('answers').innerHTML = group.map(item => `
    <article>
      <a href="${asset(item.id)}" aria-label="Open full image of ${item.alt}"><img src="${asset(item.id)}" alt="${item.alt}" loading="lazy"></a>
      <small>${item.dataset}</small>
      ${item.prompt ? `<h4>${item.prompt}</h4>` : ''}
      <dl>${models.map((model, j) => `
        <div><dt>${model}</dt><dd>${item.answers[j]}</dd></div>`).join('')}
      </dl>
    </article>`).join('');
  el('answerNote').textContent = i === 2
    ? 'These are the model captions as generated. More than one caption can accurately describe a scene.'
    : 'Each selected AutoFlow answer matches the dataset reference. Open a photo to inspect it at full size.';
});
el('compare').onchange = () => el('answers').classList.toggle('comparing', el('compare').checked);

const arrows = {U:'↑', R:'→', D:'↓', L:'←'};
for (const task of ['navigation', 'puzzles']) {
  const examples = showcase[task];
  const nav = task === 'navigation';
  const group = el(task).querySelector('[role="group"]');
  group.id = task + '-choices';
  choices(group.id, examples.map(item => item.label), i => {
    const {id, label, answer, note} = examples[i];
    const square = !nav && answer.length === 4;
    const cells = nav ? answer.split(',') : [...answer];
    const order = nav ? 'Moves to the gift' : square ? 'Piece order by row' : 'Piece order from top to bottom';
    const steps = cells.map(n => `<li>${nav ? arrows[n] : n}</li>`).join('');
    const desc = nav ? label + ' frozen lake' : label + ' puzzle';
    el(task).querySelector('.sequence').innerHTML = `
      <figure><figcaption>01 &nbsp; Input</figcaption>
        <img loading="lazy" src="${asset(id)}" alt="${desc}"></figure>
      <figure><figcaption>02 &nbsp; Generated image</figcaption>
        <img loading="lazy" src="${asset(id+'-output')}" alt="${nav ? 'Route on the ' : 'Reassembled '}${desc}"></figure>
      <div class="solution">
        <h4>03 &nbsp; AutoFlow answer</h4><small>${order}</small>
        <ol class="${square ? 'square' : nav ? 'moves' : 'strips'}" aria-label="${order} ${cells.join(', ')}">${steps}</ol>
        <p>${note}</p>
      </div>`;
  });
}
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
