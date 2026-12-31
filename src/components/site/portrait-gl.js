// src/components/site/portrait-gl.js
// The portrait, written in code. Lines of real source code run across him; the photo decides how bright every
// letter is, so the letters add up to his face. He has no hard outline: towards the edge letters drop out one by one
// and a few lines run on past him into the dark. Where the pointer moves, the code lights up in editor colours.
// The text is drawn once into a sheet at exactly the size it is shown, which keeps the letters sharp.
const SOURCE = `
export async function bookSlot({ pitchId, date, slot, user }) { return withLockedTx([pitchId, user.id], async (tx) => {
const taken = await tx.select().from(bookings).where(and(eq(bookings.slot, slot), eq(bookings.date, date))); if (taken.length)
throw new Error("slotTaken"); const [row] = await tx.insert(bookings).values({ pitchId, date, slot, userId: user.id, status:
"held" }).returning(); return row; }); } const app = new Hono(); app.use("*", requireUser); app.get("/health", (c) => c.json({ ok:
true, db: true })); export const users = pgTable("users", { id: uuid("id").primaryKey().defaultRandom(), email: text("email")
.notNull().unique(), createdAt: timestamp("created_at").defaultNow() }); for (const team of splits(players)) { const cost =
Math.abs(sum(team.a) - sum(team.b)) + spread(team) * 1.2; if (cost < best.cost) best = { team, cost }; } def answer(question):
docs = store.search(embed(question), k=5); return llm.invoke(prompt.format(context=docs, question=question)) func main() { mux
:= http.NewServeMux(); mux.HandleFunc("/", home); log.Fatal(http.ListenAndServe(":8080", mux)) } const [open, setOpen] =
useState(false); useEffect(() => { const io = new IntersectionObserver(([e]) => setOpen(e.isIntersecting)); io.observe(ref
.current); return () => io.disconnect(); }, []); SELECT p.title, count(*) FROM projects p JOIN project_skills s ON s.project_id =
p.id WHERE p.published GROUP BY p.id ORDER BY p.sort_order; await stripe.checkout.sessions.create({ mode: "payment", line_items,
success_url, metadata: { orderId } }); if (event.type === "checkout.session.completed") await markPaid(event.data.object); `
  .replace(/\s+/g, " ");
const COLS = 220, ROWS = 48;

// one colour per letter, like in a code editor
const COLOURS = (() => {
  const out = Array(SOURCE.length).fill("#cfd8e6");
  const paint = (re, colour) => { for (const m of SOURCE.matchAll(re)) out.fill(colour, m.index, m.index + m[0].length); };
  paint(/[{}()[\];,.<>=:+*\-/&]+/g, "#7f93b2");
  paint(/\b[A-Za-z_]\w*(?=\()/g, "#6fb7ff");
  paint(/\b\d+(\.\d+)?\b/g, "#ffd27a");
  paint(/\b(export|async|function|return|const|await|new|if|throw|for|of|def|func|true|false|SELECT|FROM|JOIN|ON|WHERE|GROUP|ORDER|BY)\b/g, "#ff7d4f");
  paint(/"[^"]*"/g, "#8fe0a8");
  return out;
})();

const VS = `attribute vec2 aPos; void main(){ gl_Position = vec4(aPos * 2. - 1., 0., 1.); }`;
const FS = `
precision highp float;
uniform sampler2D uPhoto, uLight, uSheet, uTone, uEdge;
uniform vec2 uRes, uCell, uSheetSize, uKey;
uniform vec3 uTrail[10];              // where the pointer has just been: x, y on the picture, strength
uniform vec4 uBox;                    // where the picture sits, in pixels: x, y, width, height
uniform float uIn, uOut, uTime, uFloor;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }

// distance to his outline, in picture widths: above 0 inside him, below 0 outside
// and how near an ear is (0 to 1)
vec2 edge(vec2 uv){ vec2 e = texture2D(uEdge, clamp((uv + .25) / 1.5, 0., 1.)).rg; return vec2((e.r - .5) * .4, e.g); }

void main(){
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float row = floor(px.y / uCell.y);
  float r1 = hash(vec2(row, 3.7)), r2 = hash(vec2(row, 9.1));

  // leaving: every line of code slides out sideways at its own speed
  float go = uOut * uOut * (.35 + r1 * 1.15) * uRes.x * .9 * (r2 < .5 ? -1. : 1.);
  vec2 at = vec2(px.x - go, px.y);
  vec2 uv = (at - uBox.xy) / uBox.zw;
  if (uv.x < -.24 || uv.x > 1.24 || uv.y < -.1 || uv.y > 1.05) discard;

  // the text flows slowly along each line, in whole pixels so it stays sharp; the picture stands still
  float flow = floor(uTime * (5. + 9. * r1) * (r2 < .5 ? -1. : 1.));
  // the wake of the pointer
  float wake = 0.; vec2 push = vec2(0.);
  for (int i = 0; i < 10; i++) {
    vec2 to = uv - uTrail[i].xy;
    float d = length(to), near = uTrail[i].z * exp(-d * d * 85.);
    wake = max(wake, near);
    push += to / (d + .004) * near;
  }
  vec2 tp = vec2(at.x + flow - floor(push.x * uCell.x * 1.3), px.y);           // letters are shoved aside, the face stays put
  vec2 cell = vec2(floor(tp.x / uCell.x), row);
  vec2 inside = vec2(mod(tp.x, uCell.x), mod(px.y, uCell.y));
  vec2 mid = ((cell + .5) * uCell - vec2(tp.x - at.x, 0.) - uBox.xy) / uBox.zw;   // middle of this letter, on the picture

  // which letter: the source code, or a random one while it is being typed or a change passes over it
  float when = floor(uTime * 14.);
  float typed = clamp((uIn * 1.5 - mid.y * .75 - hash(cell + 5.) * .45) / .3, 0., 1.);
  float ripple = smoothstep(.70, .80, noise(vec2(mid.x * 5. - uTime * .22, mid.y * 6. + uTime * .13)));
  float restless = step(hash(cell + when), max((1. - typed) * .9, max(max(ripple * .16, wake * wake * .28), uOut * .6)));
  vec2 pick = mix(vec2(mod(cell.x + floor(r1 * 97.), ${COLS}.), mod(cell.y, ${ROWS}.)), floor(vec2(hash(cell + when * .7), hash(cell.yx + when * .3)) * vec2(${COLS}., ${ROWS}.)), restless);
  vec3 sheet = texture2D(uSheet, (pick * uCell + floor(inside) + .5) / uSheetSize).rgb;
  float ink = max(sheet.r, max(sheet.g, sheet.b));
  vec3 syntax = sheet / max(ink, .01);

  vec4 here = texture2D(uPhoto, clamp(uv, 0., 1.)) * step(0., uv.x) * step(uv.x, 1.) * step(0., uv.y) * step(uv.y, 1.);

  // the soft edge: narrow around the head, wide on the shoulders, and never the same width twice
  // his ears are only a few letters wide, so there the edge stays crisp, or it would swallow them
  vec2 e = edge(uv), em = edge(mid);
  float low = smoothstep(.52, .80, uv.y), soft = mix(mix(.016, .085, low), .0035, e.y);
  float rough = ((noise(uv * 13.) - .5) * .034 + (noise(uv * 41.) - .5) * .014) * mix(.32, 1., low) * (1. - e.y);
  float sd = e.x + rough, sm = em.x + rough;
  float skin = smoothstep(mix(.004, -.001, e.y), soft, sd) * here.a;                            // the shading fades in from the edge
  float inside1 = smoothstep(mix(-.012, -.003, e.y), soft * .8, sm);
  float kept = step(hash(cell + 8.3), inside1) * (.45 + .55 * inside1);        // letters drop out one by one
  float reach = .025 + .19 * r1 * hash(vec2(row, step(.5, uv.x) + 4.));         // some lines run on past him
  float stray = sm < 0. ? pow(clamp(1. + sm / reach, 0., 1.), 2.) * step(hash(cell + 1.9), .62) : 0.;
  vec2 c = clamp(uv, 0., 1.);
  vec3 n = normalize(vec3(texture2D(uLight, c).xy * 2. - 1., .62));
  float light = .74 + .40 * max(dot(n, normalize(vec3((uKey.x - uv.x) * 1.3, uv.y - uKey.y, .62))), 0.);
  // tone: how bright this spot of him is, mostly from the exact spot, a little from the whole letter
  float level = clamp(mix(texture2D(uTone, c).r, texture2D(uTone, clamp(mid, 0., 1.)).r, .08) * light, 0., 1.);

  // colour: his own, cooled towards blue in the shadows
  level *= mix(mix(.62, .45, low), 1., smoothstep(0., soft * 1.5, sd));
  vec3 own = here.rgb / max(dot(here.rgb, vec3(.30, .59, .11)), .03);
  own = mix(vec3(1.), clamp(own, 0., 2.), .72);
  vec3 tone = mix(vec3(.34, .58, 1.05), own, smoothstep(.10, .46, level) * here.a);
  float glow = pow(level, 1.3);
  vec3 letters = tone * (glow * .98 + .07) * ink * kept;
  letters += tone * ripple * ink * kept * (.08 + level * .25);
  letters += vec3(.30, .46, .74) * ink * stray * .42;
  vec3 under = tone * glow * .60 * skin;                                      // fills the gaps, so the face reads from afar

  // the pointer: letters switch to editor colours and the shading behind them steps back, so the code can be read
  vec3 lit = syntax * ink * (.42 + level * 1.7) * max(kept, stray * .8) + under * mix(vec3(1.), syntax, .25) * .62;
  vec3 col = mix(letters + under, lit, smoothstep(.05, .45, wake));

  float show = smoothstep(0., .5, typed) * (1. - smoothstep(.25, .95, uOut + (hash(cell + 2.) - .5) * .35));
  show *= 1. - smoothstep(uFloor - .30, uFloor, px.y / uRes.y);
  col += vec3(.75, .88, 1.) * ink * kept * (1. - typed) * step(.01, typed) * .9;   // the line being typed glows

  gl_FragColor = vec4(col * show, skin * show * .94);
}`;

function program(gl) {
  const p = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  gl.useProgram(p);
  const cache = {};
  return { p, u: (n) => (cache[n] ??= gl.getUniformLocation(p, n)) };
}
const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

/** state: { in, out, trail, kx, ky }. box(): where the picture sits on the canvas (0..1) and where it fades out. */
export async function createPortrait(canvas, state, box) {
  const [photo, light, tone, outline] = await Promise.all([load("/portrait.webp"), load("/portrait-light.webp"), load("/portrait-tone.webp"), load("/portrait-edge.webp")]);
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true });
  if (!gl) throw new Error("No WebGL");
  const { p, u } = program(gl);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const pos = gl.getAttribLocation(p, "aPos");
  gl.enableVertexAttribArray(pos);
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

  const texture = (unit, source, filter) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, filter], [gl.TEXTURE_MAG_FILTER, filter]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  };
  texture(0, photo, gl.LINEAR);
  texture(1, light, gl.LINEAR);
  texture(3, tone, gl.LINEAR);
  texture(4, outline, gl.LINEAR);
  ["uPhoto", "uLight", "uSheet", "uTone", "uEdge"].forEach((n, i) => gl.uniform1i(u(n), i));

  let b, sheetFor = "";
  const writeSheet = (cw, ch) => {
    if (sheetFor === `${cw}x${ch}`) return;
    sheetFor = `${cw}x${ch}`;
    const c = Object.assign(document.createElement("canvas"), { width: cw * COLS, height: ch * ROWS }), g = c.getContext("2d");
    g.fillStyle = "#000"; g.fillRect(0, 0, c.width, c.height);
    g.textAlign = "center"; g.textBaseline = "middle";
    g.font = `600 ${Math.round(ch * 0.98)}px "Cascadia Mono", Consolas, "SF Mono", Menlo, "DejaVu Sans Mono", monospace`;
    const fit = Math.min(1, (cw * 1.04) / g.measureText("M").width);
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const i = (y * COLS + x) % SOURCE.length, l = SOURCE[i];
      if (l === " ") continue;
      g.setTransform(fit, 0, 0, 1, (x + 0.5) * cw, (y + 0.54) * ch);
      g.fillStyle = COLOURS[i];
      g.fillText(l, 0, 0);
    }
    texture(2, c, gl.NEAREST);
    gl.uniform2f(u("uCell"), cw, ch);
    gl.uniform2f(u("uSheetSize"), c.width, c.height);
  };
  const resize = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * d);
    canvas.height = Math.round(canvas.clientHeight * d);
    gl.viewport(0, 0, canvas.width, canvas.height);
    b = box();
    // letters grow with the picture, so he is written in about as many letters on every screen
    const cw = Math.max(4, Math.round((b.w * canvas.width) / 250));
    writeSheet(cw, Math.round(cw * 1.6));
  };
  const draw = (t) => {
    const W = canvas.width, H = canvas.height;
    gl.uniform2f(u("uRes"), W, H);
    gl.uniform4f(u("uBox"), b.x * W, b.y * H, b.w * W, b.h * H);
    for (const [n, v] of [["uIn", state.in], ["uOut", state.out], ["uTime", t % 3600], ["uFloor", b.floor]]) gl.uniform1f(u(n), v);
    gl.uniform3fv(u("uTrail"), state.trail);
    gl.uniform2f(u("uKey"), state.kx, state.ky);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
  resize();
  return { draw, resize, destroy: () => gl.getExtension("WEBGL_lose_context")?.loseContext() };
}
