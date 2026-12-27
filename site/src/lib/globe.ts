// The round picture in the hero, turning like a globe from day to night.
// Both landscapes have the same hills and join up at their edges, so together they wrap around a ball.
// At rest the picture is flat and identical to the SVG underneath; it only becomes a ball while it turns.
// The van is a separate layer on top and stays on the road.

const HALF_DAY = 4; // one theme change: a full turn of the landscape, half a day of light
const VERT = 'attribute vec2 a;varying vec2 p;void main(){p=vec2(a.x,-a.y);gl_Position=vec4(a,0.,1.);}';
const FRAG = `precision highp float;
varying vec2 p; uniform sampler2D day, night; uniform float s, k;
void main(){
  float c = sqrt(max(1e-4, 1. - p.y * p.y));
  float ball = asin(clamp(p.x / c, -1., 1.)) / 1.5707963;
  float w = mix(p.x, ball, k) + s;
  vec2 t = vec2(fract((w + 1.) * .5), (p.y + 1.) * .5);
  float n = smoothstep(-.45, .45, -cos(w * .78539816));
  vec3 col = mix(texture2D(day, t).rgb, texture2D(night, t).rgb, n);
  float dusk = 4. * n * (1. - n);
  col = mix(col, col * vec3(1.2, .8, .62) + vec3(.14, .03, 0.), dusk * .6);
  col *= 1. - k * .42 * pow(min(length(p), 1.), 5.);
  gl_FragColor = vec4(col, 1.);
}`;

export interface Globe { spin(fromDark: boolean): void; stop(): void }

async function paint(svg: SVGSVGElement, size: number) {
  const copy = svg.cloneNode(true) as SVGSVGElement;
  copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  copy.setAttribute('width', String(size));
  copy.setAttribute('height', String(size));
  const img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(copy));
  await img.decode();
  const c = document.createElement('canvas');
  c.width = c.height = size;
  c.getContext('2d')!.drawImage(img, 0, 0, size, size);
  return c;
}

export async function createGlobe(big: HTMLElement): Promise<Globe | null> {
  const canvas = big.querySelector('canvas')!;
  const [day, night] = [...big.querySelectorAll<SVGSVGElement>('.land')];
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, preserveDrawingBuffer: true });
  if (!gl) return null;

  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, source); gl.compileShader(sh); gl.attachShader(program, sh);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const at = (n: string) => gl.getUniformLocation(program, n);
  const uS = at('s'), uK = at('k');
  gl.uniform1i(at('night'), 1);
  const textures = [gl.createTexture(), gl.createTexture()];

  let size = 0;
  async function load() {
    const want = Math.round(big.clientWidth * Math.min(devicePixelRatio, 2));
    if (want === size) return;
    const pictures = await Promise.all([paint(day, want), paint(night, want)]);
    size = canvas.width = canvas.height = want;
    gl!.viewport(0, 0, want, want);
    pictures.forEach((c, i) => {
      gl!.activeTexture(gl!.TEXTURE0 + i);
      gl!.bindTexture(gl!.TEXTURE_2D, textures[i]);
      gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, gl!.RGBA, gl!.UNSIGNED_BYTE, c);
      for (const [k, v] of [[gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE], [gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE], [gl!.TEXTURE_MIN_FILTER, gl!.LINEAR], [gl!.TEXTURE_MAG_FILTER, gl!.LINEAR]]) gl!.texParameteri(gl!.TEXTURE_2D, k, v);
    });
  }
  await load();
  addEventListener('resize', () => { if (!running) load().catch(() => {}); });

  // s: how far it has turned. goal eases towards end, and s follows goal on a spring, so it starts
  // slowly, coasts to a stop, and a second press simply sends it on for another half day.
  let ride: Animation | undefined;
  let s = 0, v = 0, goal = 0, end = 0, last = 0, running = false;

  function draw() {
    const off = Math.abs(s - HALF_DAY * Math.round(s / HALF_DAY));
    const x = Math.min(off / 1.1, 1);
    gl!.uniform1f(uS, s);
    gl!.uniform1f(uK, x * x * (3 - 2 * x));
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }
  function rest() { running = false; canvas.style.visibility = ''; }
  function frame(now: number) {
    if (!running) return;
    let dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    for (; dt > 0; dt -= 0.004) {
      const h = Math.min(dt, 0.004);
      goal += (end - goal) * (1 - Math.exp(-5.5 * h));
      v += (36 * (goal - s) - 12 * v) * h;
      s += v * h;
    }
    if (end - s < 0.004 && Math.abs(v) < 0.02) { rest(); return; }
    draw();
    requestAnimationFrame(frame);
  }

  return {
    spin(fromDark) {
      if (running) { end += HALF_DAY; return; }
      s = goal = fromDark ? HALF_DAY : 0;
      end = s + HALF_DAY; v = 0; running = true; last = performance.now();
      draw();
      canvas.style.visibility = 'visible';
      requestAnimationFrame(frame);
      ride = big.querySelector('.ride')?.animate(
        [0, 5, 13, 18, 16, 9, 3, 0].map((x, i) => ({ transform: `translate(${x}px, ${i % 2 ? -2.2 : 0}px)` })),
        { duration: 1900, easing: 'ease-in-out' },
      );
    },
    stop() { rest(); ride?.cancel(); },
  };
}
