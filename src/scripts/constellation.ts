/**
 * Takımyıldız sahnesi.
 *
 * Yerleşim build anında hesaplandığı için burada hiçbir fizik simülasyonu
 * yok — sahne yalnızca hazır koordinatları çizer ve kameraya bakar.
 *
 * Kodlama:
 *   konum  → konu kümesi (sarmal kol) + eskilik (merkezden uzaklık)
 *   boyut  → bölüm süresi
 *   renk   → yayın (ES turuncu, KDS yeşil)
 *   çizgi  → ortak kavram / seri / konuk
 */

import {
  Scene, PerspectiveCamera, WebGLRenderer, BufferGeometry, BufferAttribute,
  Points, ShaderMaterial, AdditiveBlending, Color, Vector2, Vector3,
  LineSegments, LineBasicMaterial, Raycaster, Group, MathUtils,
} from 'three';

interface RawNode { s: string; t: string; w: 'es' | 'kds'; k: string; p: [number, number, number]; r: number; d: number; y: string }
interface Payload {
  bounds: { rMin: number; rMax: number };
  topics: { id: string; name: string; count: number; center: [number, number, number] }[];
  nodes: RawNode[];
  links: [string, string, string][];
}

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');
const FINE_POINTER = window.matchMedia('(pointer: fine)');

const COLORS = {
  es: new Color('#e8853a'),
  kds: new Color('#7fb187'),
  esDim: new Color('#7a4a24'),
  kdsDim: new Color('#456049'),
};

// Kamera uzaklığına göre detay kademesi.
const LOD = { cluster: 215, node: 115 };

class Constellation {
  private root!: HTMLElement;
  private canvas!: HTMLCanvasElement;
  private renderer!: WebGLRenderer;
  private scene = new Scene();
  private camera!: PerspectiveCamera;
  private group = new Group();

  private nodes: RawNode[] = [];
  private topics: Payload['topics'] = [];
  private points!: Points;
  private lines!: LineSegments;
  private positions!: Float32Array;
  private colors!: Float32Array;
  private sizes!: Float32Array;
  private baseSizes!: Float32Array;

  private raycaster = new Raycaster();
  private pointer = new Vector2(-10, -10);
  private hovered = -1;
  private filter: 'all' | 'es' | 'kds' = 'all';

  // Kamera yörüngesi — hedef değerlere yumuşak yaklaşır.
  private orbit = { theta: 0.62, phi: 0.82, dist: 288 };
  private target = { theta: 0.62, phi: 0.82, dist: 288 };
  private lookAt = new Vector3(0, 0, 0);
  private lookTarget = new Vector3(0, 0, 0);

  private dragging = false;
  private lastPointer = { x: 0, y: 0 };
  private idleSince = performance.now();
  private raf = 0;
  private preview: HTMLAudioElement | null = null;
  private previewTimer = 0;
  private labelEls = new Map<string, HTMLElement>();
  private disposed = false;

  mount(root: HTMLElement, data: Payload) {
    this.root = root;
    this.nodes = data.nodes;
    this.topics = data.topics;

    this.canvas = root.querySelector('#cstCanvas') as HTMLCanvasElement;
    if (!this.canvas) return;

    try {
      this.renderer = new WebGLRenderer({
        canvas: this.canvas,
        antialias: false,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      // WebGL yoksa sahne sessizce devre dışı kalır; erişilebilir liste zaten var.
      this.showFallback();
      return;
    }

    this.renderer.setClearColor(0x000000, 0);
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

    this.camera = new PerspectiveCamera(52, 1, 1, 2000);
    this.scene.add(this.group);

    this.buildPoints();
    this.buildLines(data.links);
    this.buildLabels();
    this.resize();

    this.bindPointer();
    this.bindControls();
    this.applyDeepLink();

    root.dataset.ready = '';
    this.loop();
  }

  private showFallback() {
    this.root.querySelector('.cst-hint')?.classList.add('gone');
    const list = document.getElementById('cstList');
    list?.classList.remove('sr-only');
  }

  // ── Geometri ────────────────────────────────────────────
  private buildPoints() {
    const n = this.nodes.length;
    this.positions = new Float32Array(n * 3);
    this.colors = new Float32Array(n * 3);
    this.sizes = new Float32Array(n);
    this.baseSizes = new Float32Array(n);

    this.nodes.forEach((node, i) => {
      this.positions[i * 3] = node.p[0];
      this.positions[i * 3 + 1] = node.p[1];
      this.positions[i * 3 + 2] = node.p[2];

      const c = node.w === 'es' ? COLORS.es : COLORS.kds;
      this.colors[i * 3] = c.r;
      this.colors[i * 3 + 1] = c.g;
      this.colors[i * 3 + 2] = c.b;

      this.baseSizes[i] = node.r * 7.5;
      this.sizes[i] = this.baseSizes[i];
    });

    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(this.positions, 3));
    geo.setAttribute('color', new BufferAttribute(this.colors, 3));
    geo.setAttribute('size', new BufferAttribute(this.sizes, 1));

    // Yumuşak, dairesel yıldız: doku dosyası yerine parça gölgelendiricide çizilir.
    const mat = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: { uPixelRatio: { value: Math.min(devicePixelRatio, 2) } },
      vertexShader: `
        attribute float size;
        varying vec3 vColor;
        varying float vSize;
        uniform float uPixelRatio;
        void main() {
          vColor = color;
          vSize = size;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * uPixelRatio * (300.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vSize;
        void main() {
          vec2 uv = gl_PointCoord - 0.5;
          float d = length(uv);
          if (d > 0.5) discard;
          // Çekirdek + hale: iki kademeli düşüş yıldız hissi verir.
          float core = smoothstep(0.30, 0.02, d);
          float halo = smoothstep(0.50, 0.12, d) * 0.42;
          float a = clamp(core + halo, 0.0, 1.0);
          gl_FragColor = vec4(vColor * (0.75 + core * 0.85), a);
        }
      `,
    });
    (mat as any).vertexColors = true;

    this.points = new Points(geo, mat);
    this.points.frustumCulled = false;
    this.group.add(this.points);
  }

  private buildLines(links: [string, string, string][]) {
    const index = new Map(this.nodes.map((n, i) => [n.s, i]));
    const verts: number[] = [];
    const cols: number[] = [];

    for (const [a, b, kind] of links) {
      const ia = index.get(a), ib = index.get(b);
      if (ia === undefined || ib === undefined) continue;

      verts.push(
        this.positions[ia * 3], this.positions[ia * 3 + 1], this.positions[ia * 3 + 2],
        this.positions[ib * 3], this.positions[ib * 3 + 1], this.positions[ib * 3 + 2],
      );
      // Seri ve konuk bağları biraz daha görünür.
      const strength = kind === 'kavram' ? 0.16 : 0.3;
      for (let k = 0; k < 2; k++) cols.push(strength, strength * 1.05, strength * 1.15);
    }

    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(new Float32Array(verts), 3));
    geo.setAttribute('color', new BufferAttribute(new Float32Array(cols), 3));

    this.lines = new LineSegments(geo, new LineBasicMaterial({
      vertexColors: true, transparent: true, opacity: 0, depthWrite: false,
    }));
    this.lines.frustumCulled = false;
    this.group.add(this.lines);
  }

  private buildLabels() {
    const host = document.getElementById('cstLabels');
    if (!host) return;
    host.textContent = '';
    for (const t of this.topics) {
      const el = document.createElement('span');
      el.className = 'cl';
      el.innerHTML = `${t.name}<span class="cl-n">${t.count}</span>`;
      host.append(el);
      this.labelEls.set(t.id, el);
    }
  }

  // ── Etkileşim ───────────────────────────────────────────
  private bindPointer() {
    const c = this.canvas;

    c.addEventListener('pointerdown', (e) => {
      this.dragging = true;
      this.lastPointer = { x: e.clientX, y: e.clientY };
      c.setPointerCapture(e.pointerId);
      this.markActive();
    });

    c.addEventListener('pointermove', (e) => {
      const rect = c.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (this.dragging) {
        const dx = e.clientX - this.lastPointer.x;
        const dy = e.clientY - this.lastPointer.y;
        this.lastPointer = { x: e.clientX, y: e.clientY };
        this.target.theta -= dx * 0.0042;
        this.target.phi = MathUtils.clamp(this.target.phi - dy * 0.0042, 0.22, Math.PI - 0.22);
        this.markActive();
      }
    });

    const end = (e: PointerEvent) => {
      this.dragging = false;
      try { c.releasePointerCapture(e.pointerId); } catch { /* zaten bırakılmış */ }
    };
    c.addEventListener('pointerup', end);
    c.addEventListener('pointercancel', end);
    c.addEventListener('pointerleave', () => { this.pointer.set(-10, -10); this.dragging = false; });

    c.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.target.dist = MathUtils.clamp(this.target.dist * (1 + Math.sign(e.deltaY) * 0.11), 34, 460);
      this.markActive();
    }, { passive: false });

    // Çift parmak yakınlaştırma
    let pinch = 0;
    c.addEventListener('touchmove', (e) => {
      if (e.touches.length !== 2) return;
      e.preventDefault();
      const d = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY,
      );
      if (pinch) this.target.dist = MathUtils.clamp(this.target.dist * (pinch / d), 34, 460);
      pinch = d;
      this.markActive();
    }, { passive: false });
    c.addEventListener('touchend', () => { pinch = 0; });

    c.addEventListener('click', () => {
      if (this.hovered < 0) return;
      const node = this.nodes[this.hovered];
      this.stopPreview();
      location.href = `/bolum/${node.s}`;
    });

    window.addEventListener('resize', () => this.resize());
  }

  private bindControls() {
    this.root.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.filter = btn.dataset.filter as 'all' | 'es' | 'kds';
        this.root.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach((b) => {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        this.applyFilter();
      });
    });

    document.getElementById('cstReset')?.addEventListener('click', () => {
      this.target = { theta: 0.62, phi: 0.82, dist: 288 };
      this.lookTarget.set(0, 0, 0);
      this.markActive();
    });
  }

  /** /uzay?ep=slug veya ?konu=id ile gelen derin bağlantı. */
  private applyDeepLink() {
    const params = new URLSearchParams(location.search);

    const ep = params.get('ep');
    if (ep) {
      const i = this.nodes.findIndex((n) => n.s === ep);
      if (i >= 0) { this.focusNode(i); return; }
    }

    const konu = params.get('konu');
    if (konu) {
      const t = this.topics.find((x) => x.id === konu);
      if (t) {
        this.lookTarget.set(...t.center);
        this.target.dist = 95;
        this.markActive();
      }
    }
  }

  private focusNode(i: number) {
    const n = this.nodes[i];
    this.lookTarget.set(n.p[0], n.p[1], n.p[2]);
    this.target.dist = 52;
    this.hovered = i;
    this.markActive();
  }

  private applyFilter() {
    const sizeAttr = this.points.geometry.getAttribute('size') as BufferAttribute;
    const colorAttr = this.points.geometry.getAttribute('color') as BufferAttribute;

    this.nodes.forEach((node, i) => {
      const on = this.filter === 'all' || node.w === this.filter;
      this.sizes[i] = on ? this.baseSizes[i] : this.baseSizes[i] * 0.42;
      const c = on
        ? (node.w === 'es' ? COLORS.es : COLORS.kds)
        : (node.w === 'es' ? COLORS.esDim : COLORS.kdsDim);
      colorAttr.setXYZ(i, c.r, c.g, c.b);
    });
    sizeAttr.needsUpdate = true;
    colorAttr.needsUpdate = true;
  }

  private markActive() {
    this.idleSince = performance.now();
    document.getElementById('cstHint')?.classList.add('gone');
  }

  // ── Ses önizleme ────────────────────────────────────────
  private startPreview(node: RawNode) {
    if (!FINE_POINTER.matches || REDUCED.matches) return;
    // Ana oynatıcı çalıyorsa araya girme.
    const main = document.getElementById('audio') as HTMLAudioElement | null;
    if (main && !main.paused) return;

    this.stopPreview();
    this.previewTimer = window.setTimeout(async () => {
      const url = await this.audioUrlFor(node.s);
      if (!url) return;
      const a = new Audio(url);
      a.volume = 0;
      a.preload = 'metadata';
      a.addEventListener('loadedmetadata', () => {
        a.currentTime = Math.min(a.duration * 0.32, a.duration - 8);
        a.play().then(() => {
          // 500 ms içinde yumuşak açılış, 6 sn sonra kapanış.
          const fade = setInterval(() => { a.volume = Math.min(0.35, a.volume + 0.05); }, 60);
          setTimeout(() => { clearInterval(fade); this.stopPreview(); }, 6000);
        }).catch(() => {});
      });
      this.preview = a;
    }, 420);
  }

  private stopPreview() {
    clearTimeout(this.previewTimer);
    if (!this.preview) return;
    const a = this.preview;
    this.preview = null;
    const fade = setInterval(() => {
      a.volume = Math.max(0, a.volume - 0.07);
      if (a.volume <= 0.01) { clearInterval(fade); a.pause(); a.src = ''; }
    }, 40);
  }

  /** Ses adresleri sahne verisinde taşınmaz; gerektiğinde bölüm sayfasından okunur. */
  private audioCache = new Map<string, string>();
  private async audioUrlFor(slug: string): Promise<string | null> {
    if (this.audioCache.has(slug)) return this.audioCache.get(slug)!;
    try {
      const res = await fetch(`/bolum/${slug}`, { headers: { accept: 'text/html' } });
      if (!res.ok) return null;
      const html = await res.text();
      const m = html.match(/data-audio="([^"]+)"/);
      if (!m) return null;
      const url = m[1].replace(/&amp;/g, '&');
      this.audioCache.set(slug, url);
      return url;
    } catch {
      return null;
    }
  }

  // ── Döngü ───────────────────────────────────────────────
  private resize() {
    const r = this.root.getBoundingClientRect();
    if (!r.width || !r.height) return;
    this.renderer.setSize(r.width, r.height, false);
    this.camera.aspect = r.width / r.height;
    this.camera.updateProjectionMatrix();
  }

  private loop = () => {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);

    const now = performance.now();
    const idle = now - this.idleSince > 3200;

    // Boştayken çok yavaş kendi ekseninde döner; bu tek sürekli hareket katmanı.
    if (idle && !REDUCED.matches) this.target.theta += 0.00055;

    // Yumuşak yaklaşma — sürüklemenin ağırlık hissi buradan gelir.
    this.orbit.theta += (this.target.theta - this.orbit.theta) * 0.085;
    this.orbit.phi += (this.target.phi - this.orbit.phi) * 0.085;
    this.orbit.dist += (this.target.dist - this.orbit.dist) * 0.075;
    this.lookAt.lerp(this.lookTarget, 0.06);

    const { theta, phi, dist } = this.orbit;
    this.camera.position.set(
      this.lookAt.x + dist * Math.sin(phi) * Math.cos(theta),
      this.lookAt.y + dist * Math.cos(phi),
      this.lookAt.z + dist * Math.sin(phi) * Math.sin(theta),
    );
    this.camera.lookAt(this.lookAt);

    this.updateLod(dist);
    this.updateHover();
    this.updateLabels();

    this.renderer.render(this.scene, this.camera);
  };

  private updateLod(dist: number) {
    // Bağ çizgileri ancak küme kademesinde belirir; galakside gürültü olurdu.
    const wantLines = dist < LOD.cluster ? 0.85 : 0;
    const mat = this.lines.material as LineBasicMaterial;
    mat.opacity += (wantLines - mat.opacity) * 0.06;

    const step = dist > LOD.cluster ? 0 : dist > LOD.node ? 1 : 2;
    document.querySelectorAll<HTMLElement>('.cz-step').forEach((el) => {
      el.classList.toggle('on', Number(el.dataset.step) === step);
    });
  }

  private updateHover() {
    if (this.dragging || this.pointer.x < -1) { this.setHover(-1); return; }

    this.raycaster.setFromCamera(this.pointer, this.camera);
    // Eşik ekran boyutuna göre değil dünya birimine göre; uzakta seçim kolaylaşsın.
    this.raycaster.params.Points!.threshold = Math.max(1.6, this.orbit.dist * 0.016);

    const hit = this.raycaster.intersectObject(this.points, false)[0];
    let idx = hit?.index ?? -1;

    // Süzgeç dışındaki düğümler seçilemez.
    if (idx >= 0 && this.filter !== 'all' && this.nodes[idx].w !== this.filter) idx = -1;

    this.setHover(idx);
  }

  private setHover(idx: number) {
    if (idx === this.hovered) { if (idx >= 0) this.positionTip(); return; }

    const sizeAttr = this.points.geometry.getAttribute('size') as BufferAttribute;
    if (this.hovered >= 0) {
      const on = this.filter === 'all' || this.nodes[this.hovered].w === this.filter;
      this.sizes[this.hovered] = this.baseSizes[this.hovered] * (on ? 1 : 0.42);
      sizeAttr.needsUpdate = true;
      this.stopPreview();
    }

    this.hovered = idx;
    const tip = document.getElementById('cstTip');

    if (idx < 0) {
      if (tip) tip.hidden = true;
      this.canvas.style.cursor = '';
      return;
    }

    this.sizes[idx] = this.baseSizes[idx] * 2.1;
    sizeAttr.needsUpdate = true;
    this.canvas.style.cursor = 'pointer';

    const node = this.nodes[idx];
    if (tip) {
      tip.hidden = false;
      tip.dataset.show = node.w;
      document.getElementById('tipShow')!.textContent = node.w === 'es' ? 'Entelektüel Sözlük' : 'Kafamda Deli Sorular';
      document.getElementById('tipTitle')!.textContent = node.t;
      document.getElementById('tipYear')!.textContent = node.y;
      document.getElementById('tipDur')!.textContent = fmtDur(node.d);
      this.positionTip();
    }
    this.startPreview(node);
  }

  private positionTip() {
    const tip = document.getElementById('cstTip');
    if (!tip || this.hovered < 0) return;
    const r = this.root.getBoundingClientRect();
    const x = ((this.pointer.x + 1) / 2) * r.width;
    const y = ((-this.pointer.y + 1) / 2) * r.height;
    // İpucu kenardan taşmasın.
    tip.style.left = `${MathUtils.clamp(x, 150, r.width - 150)}px`;
    tip.style.top = `${Math.max(96, y)}px`;
  }

  private updateLabels() {
    const rect = this.root.getBoundingClientRect();
    // Etiketler en uzak kademede de görünür: kullanıcının yönelimi bunlara bağlı.
    const show = this.orbit.dist < 400;
    const v = new Vector3();

    // Önce ekran konumlarını ve kameraya uzaklıklarını topla.
    const placed: { x: number; y: number; w: number }[] = [];
    const candidates: { el: HTMLElement; x: number; y: number; w: number; depth: number }[] = [];

    for (const t of this.topics) {
      const el = this.labelEls.get(t.id);
      if (!el) continue;

      v.set(...t.center);
      const depth = this.camera.position.distanceTo(v);
      v.project(this.camera);

      const x = ((v.x + 1) / 2) * rect.width;
      const y = ((-v.y + 1) / 2) * rect.height;
      const w = el.offsetWidth || 90;

      // Kadraj dışına düşen etiket gösterilmez: yarısı kesik bir ad,
      // hiç ad olmamasından kötüdür.
      const outside = x < w / 2 + 12 || x > rect.width - w / 2 - 12
        || y < 72 || y > rect.height - 64;

      if (v.z > 1 || !show || outside) { el.classList.remove('on'); continue; }

      candidates.push({ el, x, y, w, depth });
    }

    // Öne yakın küme etiketi önceliklidir; üstüne binen uzaktakiler gizlenir.
    candidates.sort((a, b) => a.depth - b.depth);

    for (const c of candidates) {
      const collides = placed.some(
        (p) => Math.abs(p.x - c.x) < (p.w + c.w) / 2 + 10 && Math.abs(p.y - c.y) < 22
      );
      c.el.classList.toggle('on', !collides);
      if (collides) continue;

      c.el.style.left = `${c.x}px`;
      c.el.style.top = `${c.y}px`;
      placed.push({ x: c.x, y: c.y, w: c.w });
    }
  }

  destroy() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    this.stopPreview();
    this.points?.geometry.dispose();
    (this.points?.material as ShaderMaterial)?.dispose();
    this.lines?.geometry.dispose();
    (this.lines?.material as LineBasicMaterial)?.dispose();
    this.renderer?.dispose();
  }
}

function fmtDur(sec: number) {
  const m = Math.floor(sec / 60);
  return m >= 60 ? `${Math.floor(m / 60)} sa ${m % 60} dk` : `${m} dk`;
}

// ── Bağlama ────────────────────────────────────────────────
let instance: Constellation | null = null;

/** Yerleşim verisi iki rota arasında paylaşıldığı için bir kez indirilir. */
let payload: Promise<Payload> | null = null;
function loadPayload(): Promise<Payload> {
  payload ??= fetch('/uzay-verisi.json')
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null);
  return payload;
}

async function boot() {
  const root = document.getElementById('cst');

  // Sahne yoksa (başka bir sayfaya geçildi) örneği kapat.
  if (!root) {
    instance?.destroy();
    instance = null;
    return;
  }
  if (instance) return;

  const data = await loadPayload();
  if (!data?.nodes?.length) return;

  // Veri gelene kadar başka bir sayfaya geçilmiş olabilir.
  if (!document.getElementById('cst') || instance) return;

  instance = new Constellation();
  instance.mount(root, data);
}

document.addEventListener('astro:page-load', boot);
document.addEventListener('astro:before-swap', () => { instance?.destroy(); instance = null; });
