import { useEffect, useRef } from 'react';
import { oklchToRgb } from '../lib/color.js';

// The Atelier air: drifting domain-warped veils, parted by the pointer and tinted by the chosen scent.
const FRAG = `precision mediump float;
uniform vec2 res, mouse; uniform float t; uniform vec3 paper, veil, tint;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/res.y;vec2 d=uv-mouse;uv+=d*.22*exp(-dot(d,d)*14.);
vec2 q=vec2(fbm(uv*1.6+vec2(t*.09,-t*.22)),fbm(uv*1.6+vec2(5.2-t*.12,-t*.16)));float f=fbm(uv*1.3+q*2.+vec2(t*.07,-t*.2));
vec3 c=mix(paper,veil,smoothstep(.35,.65,f));c=mix(c,tint,smoothstep(.35,.7,fbm(uv+q*1.5+vec2(-t*.1,0)))*.55);gl_FragColor=vec4(c,1);}`;

const rgb = (token) => oklchToRgb(getComputedStyle(document.documentElement).getPropertyValue(token));

export default function Air({ scent, paused = false }) {
  const ref = useRef(null);
  const target = useRef(scent);
  target.current = scent;
  const hold = useRef(paused);
  const resume = useRef(null);
  hold.current = paused;
  useEffect(() => { if (!paused) resume.current?.(); }, [paused]);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext('webgl');
    const [paper, veil] = ['--color-paper', '--color-paper-3'].map(rgb);
    const colour = (slug) => rgb(`--scent-${slug}`);
    if (!gl || [paper, veil, colour(target.current)].includes(null)) return; // the paper behind is the fallback
    const prog = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'], [gl.FRAGMENT_SHADER, FRAG]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const u = (name) => gl.getUniformLocation(prog, name);
    gl.uniform3fv(u('paper'), paper);
    gl.uniform3fv(u('veil'), veil);
    const tint = [...colour(target.current)];
    let from, goal;
    const mouse = [-9, -9];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0, seen = true;

    const draw = (ms) => {
      if (from !== target.current) { from = target.current; goal = colour(from); }
      goal.forEach((v, i) => { tint[i] += (v - tint[i]) * 0.04; });
      gl.uniform1f(u('t'), ms / 1000);
      gl.uniform2fv(u('mouse'), mouse);
      gl.uniform3fv(u('tint'), tint);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame = seen && !still && !hold.current ? requestAnimationFrame(draw) : 0;
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(draw); };
    resume.current = wake;
    const size = () => {
      canvas.width = canvas.clientWidth / 2; canvas.height = canvas.clientHeight / 2;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u('res'), canvas.width, canvas.height);
      wake();
    };
    const move = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse[0] = (e.clientX - r.left) / r.height; mouse[1] = (r.bottom - e.clientY) / r.height;
    };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); });
    const ro = new ResizeObserver(size);
    io.observe(canvas); ro.observe(canvas);
    window.addEventListener('pointermove', move);
    return () => { cancelAnimationFrame(frame); io.disconnect(); ro.disconnect(); window.removeEventListener('pointermove', move); };
  }, []);

  return <canvas ref={ref} className="air" aria-hidden="true" />;
}
