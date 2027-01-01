// Cadran d'accordeur de la page d'accueil : une aiguille à ressort cherche la note et se pose sur zéro.
// Le cadran imprimé (rouge : encre, vert : zone juste) est une image ; tout le reste est calculé par le GPU.

type Vec = [number, number, number];
export type Reading = { cents: number; hertz: number; inTune: boolean };

// Partie du cadran couverte par l'image, en rayons d'aiguille.
const PRINT = { x0: -1.12, y0: 0.56, x1: 1.12, y1: 1.34 };
const COLORS: Record<string, Vec> = {
  A: [0.02, 0.6, 0.34], // fond
  B: [0.2, 0.98, 0.6], // lumière
  K: [0.002, 0.055, 0.04], // encre
  Z: [0.92, 1, 0.86], // zone juste
  N: [0.8, 0.02, 0.02] // aiguille
};
// [instant, cible en cents, corde frappée]
const SCORE: [number, number, boolean][] = [
  [0, -13.5, true], [1.9, -6.5, true], [3.3, -2.2, true], [4.5, 1.3, true], [5.7, 0, true], [10.7, -23, false]
];
const LOOP = 12.2;
const SETTLED = 7.8; // l'aiguille est posée, la zone juste allumée
const LISTENING = 0.65; // plus lent avec le son, pour entendre les battements
const LIMIT = 22;

const VERTEX = `#version 300 es
void main(){vec2 v=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(v,0,1);}`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 R;uniform vec3 P,F,U,V;uniform float fl,foc,ap,an,warm,tm,lift,den;
uniform vec3 A,B,K,Z,N;uniform sampler2D T;uniform vec4 box;out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.55);}
// aiguille effilée, du pivot vers la graduation
float seg(vec2 p,vec2 d,float w,float s){float y=dot(p,d),x=abs(p.x*d.y-p.y*d.x);w*=mix(1.9,.55,clamp(y/1.1,0.,1.));return smoothstep(w+s,w-s,x)*smoothstep(1.03+s,1.03-s,y);}
float window_(vec2 p){vec2 e=min(p-vec2(-.98,.66),vec2(.98,1.30)-p);return min(e.x,e.y);}
void main(){
  float unit=min(R.y,R.x*1.25);
  vec2 q=(gl_FragCoord.xy-.5*R)/unit;q.y-=lift;
  vec3 d=normalize(F*fl+U*q.x+V*q.y);
  float t=-P.z/d.z;vec2 p=P.xy+d.xy*t;
  float coc=abs(t-foc)/t*ap*.5+.0006,px=t/(fl*unit);
  // encre, avec la faible profondeur de champ d'un objectif macro
  float a0=h(gl_FragCoord.xy)*6.283,lod=max(0.,log2(max(coc*.55,px)*den));vec2 ink=vec2(0);
  for(int i=0;i<14;i++){float r=sqrt((float(i)+.5)/14.)*coc,a=float(i)*2.39996+a0;
    ink+=textureLod(T,(p+r*vec2(cos(a),sin(a))-box.xy)/(box.zw-box.xy),lod).rg;}
  ink/=14.;
  float in_=window_(p);vec2 l=(p-vec2(.03,.99))*vec2(1.5,2.1);float lamp=exp(-dot(l,l)*1.35);
  vec3 face=mix(A*.42,B,lamp*(.72+.28*warm))*(1.+.16*warm);face*=smoothstep(-.01,.10,in_)*.35+.65;
  vec3 c=mix(face,Z*(1.+.5*warm),ink.g*(.25+.75*warm)*.85);
  c+=Z*warm*.16*exp(-pow(abs(atan(p.x,p.y))*16.,2.))*smoothstep(.25,0.,abs(length(p)-.975));
  c=mix(c,K,clamp(ink.r,0.,1.)*.96);
  vec2 dir=vec2(sin(an),cos(an));
  c*=1.-.42*seg(p+vec2(-.020,.016),dir,.0062,.010+coc*.7);
  float ed=smoothstep(-px-coc,px+coc,in_),out_=max(-in_,0.),spill=exp(-out_*16.)*.10+exp(-out_*120.)*.35;
  c=mix(mix(vec3(.006,.008,.007),B,spill*(.5+.3*warm)*smoothstep(1.3,.2,length(p-vec2(0.,.8)))),c,ed);
  // l'aiguille flotte au-dessus du papier ; sa projection tombe juste sur la graduation zéro
  float t2=(.034-P.z)/d.z;vec2 p2=P.xy+d.xy*t2,pn=p2-(P.xy-vec2(0,.975))*(.034/P.z);
  float c2=abs(t2-foc)/t2*ap*.5+px,nd=seg(pn,dir,.0060,c2)*smoothstep(-c2,c2,window_(p2));
  c=mix(c,N*(.95+.28*clamp(dot(pn,vec2(dir.y,-dir.x))/.005,-1.,1.)),nd);
  // reflet du verre, vignette, grain
  c+=smoothstep(.16,.0,abs(q.x*.8+q.y*.55-.62-.04*sin(tm*.13)))*.045*ed*mix(vec3(1),B,.5);
  c*=1.-.30*dot(q,q);c+=(h(gl_FragCoord.xy+fract(tm)*61.)-.5)*.006;
  c/=1.+max(max(c.r,max(c.g,c.b))-1.,0.);o=vec4(pow(max(c,0.),vec3(1./1.6)),1);
}`;

const sub = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: Vec, b: Vec): Vec =>
  [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: Vec): Vec => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l, a[2] / l]; };
const mix = (a: Vec, x: number, b: Vec, y: number): Vec =>
  [a[0] * x + b[0] * y, a[1] * x + b[1] * y, a[2] * x + b[2] * y];
const clamp = (x: number, max: number) => Math.max(-max, Math.min(max, x));

/** Deux cordes voisines : leurs battements ralentissent jusqu'à disparaître sur la note juste. */
class Strings {
  private context = new AudioContext();
  private gain = this.context.createGain();
  private moving: [OscillatorNode, number][] = [];

  constructor() {
    const filter = this.context.createBiquadFilter();
    filter.frequency.value = 3200;
    this.gain.gain.value = 0;
    this.gain.connect(filter).connect(this.context.destination);
    for (const fixed of [true, false]) for (let n = 1; n < 7; n++) {
      const oscillator = this.context.createOscillator();
      const level = this.context.createGain();
      level.gain.value = 0.16 / n ** 1.5;
      oscillator.frequency.value = 440 * n;
      oscillator.connect(level).connect(this.gain);
      oscillator.start();
      if (!fixed) this.moving.push([oscillator, n]);
    }
  }
  tune(cents: number) {
    for (const [oscillator, n] of this.moving)
      oscillator.frequency.setTargetAtTime(440 * n * 2 ** (cents / 1200), this.context.currentTime, 0.02);
  }
  strike() {
    void this.context.resume();
    const now = this.context.currentTime, gain = this.gain.gain;
    gain.cancelScheduledValues(now);
    gain.setValueAtTime(gain.value, now);
    gain.linearRampToValueAtTime(0.55, now + 0.008);
    gain.setTargetAtTime(0.2, now + 0.01, 0.35);
    gain.setTargetAtTime(0, now + 1.2, 1.5);
  }
  mute() {
    const now = this.context.currentTime;
    this.gain.gain.cancelScheduledValues(now);
    this.gain.gain.setTargetAtTime(0, now, 0.05);
  }
  close() { void this.context.close(); }
}

export class Dial {
  private gl: WebGL2RenderingContext | null = null;
  private at: Record<string, WebGLUniformLocation | null> = {};
  private strings: Strings | null = null;
  private sound = false;
  private position = 0;
  private speed = 0;
  private target = 0;
  private glow = 1;
  // La page s'ouvre sur la note juste, comme l'image d'attente, puis la séance recommence.
  private clock = 10;
  private runs = 0;
  private step = SCORE.length - 2;
  private held: number | null = null;
  private pause = 0;
  private last = 0;
  private ticks = 0;
  private frame = 0;
  private visible = true;
  private stopped = false;
  private watcher: IntersectionObserver;

  constructor(
    private canvas: HTMLCanvasElement,
    private text: HTMLElement,
    private still: boolean,
    private read: (reading: Reading) => void,
    private shown: (ready: boolean) => void,
    private finished: () => void
  ) {
    this.watcher = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      if (!this.visible) this.strings?.mute();
    });
    this.watcher.observe(canvas);
    document.addEventListener('visibilitychange', this.hidden);
    canvas.addEventListener('webglcontextlost', this.lost);
  }

  async start() {
    const gl = this.canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return;
    const small = innerWidth < 760 || gl.getParameter(gl.MAX_TEXTURE_SIZE) < 6144;
    const print = new Image();
    print.src = `/assets/dial/cadran-${small ? 3072 : 6144}.webp`;
    await print.decode();
    if (this.stopped || gl.isContextLost()) return;

    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    for (const name of ['R', 'P', 'F', 'U', 'V', 'fl', 'foc', 'ap', 'an', 'warm', 'tm', 'lift', 'den', 'box', ...Object.keys(COLORS)])
      this.at[name] = gl.getUniformLocation(program, name);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, gl.RG, gl.UNSIGNED_BYTE, print);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform4f(this.at.box, PRINT.x0, PRINT.y0, PRINT.x1, PRINT.y1);
    gl.uniform1f(this.at.den, print.naturalWidth / (PRINT.x1 - PRINT.x0));
    for (const [name, color] of Object.entries(COLORS)) gl.uniform3fv(this.at[name], color);
    this.gl = gl;
    this.last = performance.now() / 1000;
    this.draw(this.last);
    this.shown(true);
    this.frame = requestAnimationFrame(this.loop);
  }

  stop() {
    this.stopped = true;
    cancelAnimationFrame(this.frame);
    this.watcher.disconnect();
    document.removeEventListener('visibilitychange', this.hidden);
    this.canvas.removeEventListener('webglcontextlost', this.lost);
    this.strings?.close();
    this.gl?.getExtension('WEBGL_lose_context')?.loseContext();
    this.gl = null;
  }

  listen(on: boolean) {
    this.sound = on;
    if (!on) return this.strings?.mute();
    this.strings ??= new Strings();
    this.strings.tune(this.position);
    if (this.still) this.strings.strike();
    else this.replay();
  }

  /** Tourner la clé : `cents` vient du geste, `null` quand on lâche. */
  turn(cents: number | null) {
    if (!this.gl) return;
    if (cents !== null) {
      if (this.held === null) this.strike();
      this.held = clamp(cents, LIMIT);
    } else if (this.held !== null) {
      this.target = Math.abs(this.held) < 1.5 ? 0 : this.held;
      this.held = null;
      this.pause = 4;
      this.strike();
    }
  }
  get cents() { return this.position; }

  private replay() { this.clock = 0; this.step = -1; this.pause = 0; this.runs++; }
  private strike() { if (this.sound) this.strings?.strike(); }
  private hidden = () => { if (document.hidden) this.strings?.mute(); };
  private lost = (event: Event) => {
    event.preventDefault();
    cancelAnimationFrame(this.frame);
    this.gl = null;
    this.shown(false);
  };

  private loop = (ms: number) => {
    const now = ms / 1000, elapsed = Math.max(0, Math.min(0.05, now - this.last));
    this.last = now;
    if (this.visible) {
      this.move(elapsed);
      this.draw(now);
      if (++this.ticks % 5 === 0) {
        const cents = Math.abs(this.position) < 0.05 ? 0 : this.position;
        this.read({ cents, hertz: 440 * 2 ** (cents / 1200), inTune: this.glow > 0.5 });
      }
    }
    this.frame = requestAnimationFrame(this.loop);
  };

  private move(elapsed: number) {
    if (this.held !== null) this.target = this.held;
    else if (this.pause > 0) { if ((this.pause -= elapsed) <= 0 && !this.still) this.replay(); }
    else if (!this.still) {
      const before = this.clock;
      this.clock += elapsed * (this.sound ? LISTENING : 1);
      if (this.runs === 1 && before < SETTLED && this.clock >= SETTLED) this.finished();
      if (this.clock >= LOOP) this.replay();
      while (this.step + 1 < SCORE.length && this.clock >= SCORE[this.step + 1][0]) {
        const [, target, struck] = SCORE[++this.step];
        this.target = target;
        if (struck) this.strike();
      }
    }
    // ressort amorti : l'aiguille a une masse, elle dépasse un peu puis revient
    const falling = this.target < -LIMIT, w = falling ? 3.2 : 6.4, z = falling ? 0.9 : 0.42, h = elapsed / 4;
    for (let i = 0; i < 4; i++) {
      this.speed += (w * w * (this.target - this.position) - 2 * z * w * this.speed) * h;
      this.position += this.speed * h;
    }
    const good = Math.abs(this.position) < 0.5 && Math.abs(this.speed) < 3;
    this.glow += ((good ? 1 : 0) - this.glow) * (1 - Math.exp(-elapsed * (good ? 2.2 : 5)));
    if (this.sound) this.strings?.tune(this.position);
  }

  private draw(now: number) {
    const gl = this.gl;
    if (!gl) return;
    const { canvas, at } = this, { clientWidth, clientHeight } = canvas;
    const ratio = Math.min(devicePixelRatio || 1, innerWidth < 760 ? 2 : 1.5);
    const width = Math.round(clientWidth * ratio), height = Math.round(clientHeight * ratio);
    if (!width || !height) return;
    if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }
    gl.viewport(0, 0, width, height);

    // L'objectif respire très lentement, sauf si la personne a demandé moins de mouvement.
    const tall = clientWidth / clientHeight < 0.95, drift = this.still ? 0 : 1;
    const sx = Math.sin(now * 0.21) * drift, sy = Math.sin(now * 0.16 + 1) * drift;
    const look: Vec = tall ? [0.01, 0.765, 0] : [-0.035, 0.795, 0];
    const eye: Vec = tall ? [-0.1 + 0.02 * sx, 0.48 + 0.015 * sy, 1] : [-0.36 + 0.03 * sx, 0.34 + 0.02 * sy, 0.62];
    const front = unit(sub(look, eye)), side = unit(cross(front, [0, 1, 0])), above = cross(side, front);
    const roll = tall ? -0.1 : -0.13, c = Math.cos(roll), s = Math.sin(roll);
    // En hauteur, le bas du cadran s'arrête juste au-dessus du titre.
    const edge = (clientHeight / 2 - (this.text.offsetTop - 10)) / Math.min(clientHeight, clientWidth * 1.25);
    const shake = this.still ? 0 : Math.sin(now * 31) * 0.05 * Math.min(1, Math.abs(this.position) / 4);

    gl.uniform2f(at.R, width, height);
    gl.uniform3fv(at.P, eye);
    gl.uniform3fv(at.F, front);
    gl.uniform3fv(at.U, mix(side, c, above, s));
    gl.uniform3fv(at.V, mix(above, c, side, -s));
    gl.uniform1f(at.fl, tall ? 1.5 : 1.2);
    gl.uniform1f(at.foc, Math.hypot(...sub([0, 1, 0], eye)));
    gl.uniform1f(at.ap, tall ? 0.05 : 0.062);
    gl.uniform1f(at.lift, tall ? edge + 0.18 : 0);
    gl.uniform1f(at.an, (clamp(this.position + shake, 24) * 2.05 * Math.PI) / 180);
    gl.uniform1f(at.warm, this.glow);
    gl.uniform1f(at.tm, this.still ? 0 : now % 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}
