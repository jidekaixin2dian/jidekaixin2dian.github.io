// Generate a long-exposure light field from analytic curves and encode as WebP.
// node scripts/trails.mjs images/trails.webp
import { spawnSync } from 'node:child_process';
const file = process.argv[2] || 'images/trails.webp';
const w=2500, h=1180, pixels=Buffer.alloc(w*h*3);
const {sin,cos,exp,pow,PI}=Math;
const gaussian = x => exp(-x*x);
let seed = 724;
function random() {
  seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
  return seed / 4294967296;
}
// All streaks share the same bend. Their spread varies with distance.
const strands = Array.from({length:178},(_,i) => ({
  distance: (random()-.51)*.94,
  depth: random()*.3,
  phase: random()*PI*2,
  width: .00039 + pow(random(),4)*.005,
  magnitude: .03 + pow(random(),4)*1.32,
  center: .15 + random(), length: .04 + random()*.24,
  group: i%3
}));
const toByte = (value,noise) => Math.min(255,Math.max(0,Math.round(pow(1-exp(-value),.52)*255+noise)));
for(let j=0;j<w;j++) {
  const x = j/w;
  const horizon = 1.03 - .82*x + .122*sin(4.72*x-.52);
  const spread = .19 + 1.32*pow(x-.55,2);
  const energy = (.08 + .92*gaussian((x-.72)/.36));
  const rays = Array.from({length:h},()=>[0,0,0]);
  function brush(mid,scale,power,r,g,b) {
    const low=Math.max(0, Math.floor(h*(mid-3*scale)));
    const high=Math.min(h, Math.ceil(h*(mid+3*scale)));
    for(let k=low;k<high;k++){
      const s=gaussian((k/h-mid)/scale)*power;
      rays[k][0]+=s*r;
      rays[k][1]+=s*g;
      rays[k][2]+=s*b;
    }
  }
  const paths = [horizon, horizon-.155+.095*sin(5*x-.92), horizon+.16+.089*cos(6*x+.42)];
  brush(horizon,.39,energy,.001,.016,.134);
  brush(paths[0],.096,energy,.008,.16,1.33);
  brush(paths[1],.047,energy,.018,.066,.45);
  brush(paths[2],.054,energy,.067,.018,.33);
  for (const s of strands) {
    const y=paths[s.group] + spread*s.distance + .03*sin(6*x+s.phase);
    const mag=s.magnitude*(.06+gaussian((x-s.center)/s.length))*energy;
    const color=[[.17,.59,1],[.051,.27,1],[.29,.139,1]][s.group];
    brush(y,s.width,mag,...color);
  }
  for (const [index,s] of [0,.038,-.075,.148,-.16,.108].entries()) {
    const slope=1.5*(x-.5);
    const y=horizon+s*(.68+2.9*slope*slope)+.019*sin(x*6+index);
    const power=energy*(.08+2.6*gaussian((x-[.49,.89,.67,.46,.91,.6][index])/.17));
    const color=index<3?[.075,.58,1]:[.27,.18,1];
    brush(y,.025,power*.38,...color);
    brush(y,.008,power*.55,...color);
    brush(y,.00145,power,...color);
    brush(y,.00081,power,.42,.84,1);
  }
  for(let k=0;k<h;k++) {
    const y = k/h;
    const focus=gaussian((x-.74)/.31)*gaussian((y-.57)/.5);
    const exposure=.08+.92/(1+exp(-13*(x+.41*y-.647)));
    const p = (w*k+j)*3, noise = random()-.5;
    for(let i=0;i<3;i++) {
      const val=[.00063,.0018,.0078][i] + focus*[.003,.012,.06][i]+rays[k][i]*exposure;
      pixels[p+i]=toByte(val,noise);
    }
  }
}
const out=spawnSync('ffmpeg',['-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',w+'x'+h,'-i','-','-frames:v','1','-quality','94','-y',file],{input:pixels});
if(out.status!==0) throw out.error || Error(out.stderr.toString());
