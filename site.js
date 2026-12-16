// Replace null with the public URL at release.
const resources = {Code: null, 'Model': null};
const el = id => document.getElementById(id);
for (const [name,url] of Object.entries(resources)) {
  const item = document.createElement(url ? 'a' : 'span');
  if (url) item.href = url;
  if (name === 'Model') item.title = 'Hugging Face model';
  if (name === 'Code') item.title = 'GitHub repository';
  item.textContent = name + (url ? ' ↗' : ' · Soon');
  el('links').append(item);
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

choices('tasks', ['Captioning', 'Question answering', 'Counting'], i => {
  const group = [showcase.captions, showcase.questions, showcase.counting][i];
  el('taskLabel').textContent = ['Image captioning','Visual question answering','Counting'][i];
  el('taskTitle').textContent = [
    'Which details make it into the caption?',
    'Can the model read the scene?',
    'How many objects are there?'
  ][i];
  el('taskInsight').textContent = [
    'After fine-tuning, AutoFlow scored 34.2 CIDEr on Flickr30k and 36.9 on NoCaps, gaining 0.5 and 0.8 points over the Flow Head. Compare the captions below to see how each model describes the same photo.',
    'AutoFlow matched the Flow Head at 56.0% on VQAv2 and improved from 46.4% to 47.0% on GQA. Try comparing the answers to the same question.',
    'AutoFlow reached 53.4% accuracy on TallyQA and 19.7% on CountBench, gaining 1.8 and 1.2 percentage points over the Flow Head.'
  ][i];
  el('answers').innerHTML = group.map(item => `
    <article>
      <a href="${asset(item.id)}" aria-label="Open full image of ${item.alt}"><img src="${asset(item.id)}" alt="${item.alt}" loading="lazy"></a>
      <small>${item.dataset}</small>
      ${item.prompt ? `<h4>${item.prompt}</h4>` : ''}
      <dl>${models.map((model, j) => `
        <div><dt>${model}</dt><dd>${item.answers[j]}</dd></div>`).join('')}
      </dl>
    </article>`).join('');
  el('answerNote').textContent = i === 0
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

// Scores follow the method order shown in each chart.
function chart(id, heading, methods, series) {
  const root = el(id);
  const head = document.createElement('div');
  head.className = 'chart-head';
  const title = document.createElement('h3');
  title.textContent = heading;
  const select = document.createElement('select');
  select.setAttribute('aria-label', heading);
  for (const key of Object.keys(series)) select.add(new Option(key, key));
  head.append(title, select);
  const plot = document.createElement('div');
  plot.className = 'plot';
  plot.setAttribute('aria-live','polite');
  root.append(head, plot);
  const drawBars = () => {
    const [unit, values, scale, counts] = series[select.value];
    plot.innerHTML = methods.map((name,i) => {
      const value = values[i];
      const detail = counts ? ' · '+counts[i] : '';
      return `<div class="bar-row">
        <div>${name}</div>
        <div class="track"><div style="width:${100*value/scale}%"></div></div>
        <div class="score">${value.toFixed(1)}${unit}<small>${detail}</small></div>
      </div>`;
    }).join('');
  };
  select.onchange = drawBars;
  drawBars();
}

const trials = {
  'All three tasks': [60,36,33],
  'Cup placement': [26,16,17],
  'Cube stacking': [23,13,11],
  'Phone placement': [11,7,5]
};
const success = {};
for (const [label, counts] of Object.entries(trials)) {
  const total = label === 'All three tasks' ? 90 : 30;
  success[label] = ['%', counts.map(n => 100*n/total), 100, counts.map(n => n+'/'+total)];
}
chart('robotChart','Robot success rate', ['AutoFlow · 1 step','Flow Head · 5 steps','Diffusion Head · 16 steps'],success);

chart('transferChart','Visual transfer',models,{
  'Overall · 8 tasks':['',[44.0,39.6,32.0],50],
  'RefCOCO':['%',[61.0,46.9,32.4],100],
  'RefCOCO+':['%',[43.8,27.6,17.8],100],
  'Flickr30k · CIDEr':['',[34.2,33.7,23.9],50],
  'NoCaps · CIDEr':['',[36.9,36.1,25.5],50],
  'VQAv2':['%',[56.0,56.0,53.2],100],
  'GQA':['%',[47.0,46.4,44.7],100],
  'TallyQA':['%',[53.4,51.6,48.3],100],
  'CountBench':['%',[19.7,18.5,9.8],100]
});
