// A closed stream of points. Project the strands once so the page stays still.
(() => {
  const canvas = document.querySelector('#flow');
  const ctx = canvas.getContext('2d');
  const tau = 2*Math.PI;
  const {cos, sin} = Math;
  let seed = 1492;
  function random() {
    seed = (1664525*seed + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const palette = [
    [238,87,71], [255,140,65], [255,85,83], [202,64,166],
    [112,63,233], [56,64,216], [73,145,255], [89,71,245],
    [106,39,184], [198,65,192], [238,87,71]
  ];
  const points = [];
  for (let j=0; j<155; j++) {
    const scattered = j>113;
    const angle = j*2.39996;
    const radius = scattered ? .52+random()*.54 : .4+random()*.12;
    const step = tau / (scattered ? 250 : 1100);
    for (let t=random()*step; t<tau; t+=step) {
      const a = t*4+angle;
      const fuzz = scattered ? .13 : .009;
      const r = radius*(1+.36*sin(3*t+.3)) + fuzz*(random()-.5);
      const u = r*cos(a), v = r*sin(a);
      const dx = cos(t)+4*cos(2*t), dy = -sin(t)+4*sin(2*t);
      const speed = Math.hypot(dx,dy);
      const x = sin(t)+2*sin(2*t) - dy/speed*u;
      const y = cos(t)-2*cos(2*t) + dx/speed*u;
      const z = sin(3*t) + v;
      const theta = -.33;
      const xx = x*cos(theta)-y*sin(theta);
      const yy = (y*cos(theta)+x*sin(theta))*.91 + z*.24;
      const hue = (t/tau*10 + 10.2 + v*.65)%10;
      const index = Math.floor(hue);
      const rgb = palette[index].map((c,i)=>Math.round(c+(palette[index+1][i]-c)*(hue-index)));
      points.push({x:281+xx*79,y:297+yy*79,z,
        color:'rgb('+rgb.join(',')+')',
        size:scattered ? .3+random()*1.25 : .55+random()*.45+v*.35,
        alpha:scattered ? .15+random()*.45 : .42+.36*(v+.5)});
    }
  }
  ctx.scale(canvas.width/620,canvas.height/570);
  points.sort((a,b)=>a.z-b.z);
  for (const dot of points) {
    ctx.fillStyle = dot.color;
    ctx.globalAlpha = dot.alpha;
    ctx.beginPath();
    ctx.arc(dot.x,dot.y,dot.size,0,tau);
    ctx.fill();
  }
})();
