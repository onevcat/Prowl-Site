import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EyesRenderer, type EyeState } from "./eyes-gl";
import { stableViewportHeight } from "./viewport";

gsap.registerPlugin(ScrollTrigger);

type AgentState = "working" | "blocked" | "done" | "idle";

interface Lantern {
  id: number;
  agent: string;
  branch: string;
  state: AgentState;
  since: number;
  prompt: string;
  task: string;
  el: HTMLLIElement;
  button: HTMLButtonElement;
  text: HTMLElement;
  act: HTMLElement;
  x: number; // percent of the stage
  y: number;
  z: number; // 0 far … 1 near
  drop?: HTMLButtonElement;
}

// Demo data. The agent names are the CLIs Prowl detects; the work is made up.
const AGENTS: Array<[string, string]> = [
  ["Claude Code", "feat/checkout"],
  ["Codex", "fix/cache-expiry"],
  ["Gemini CLI", "docs/manual"],
  ["Pi", "refactor/auth"],
  ["OpenCode", "perf/scroll"],
  ["Amp", "feat/dark-mode"],
  ["Cursor Agent", "test/retry"],
  ["Droid", "chore/deps"],
  ["Kimi", "fix/ci-flake"],
  ["GitHub Copilot", "feat/search"],
  ["Qwen Code", "i18n/zh-hans"],
  ["Grok Build", "feat/export"],
];
// The words come from the page (src/i18n/home.ts), so every language shares this script.
interface SimCopy {
  tasks: string[];
  prompts: string[];
  done: string[];
  idle: string;
  allow: string;
  review: string;
  verbs: { blocked: string; done: string };
  label: Record<AgentState, string>;
  drop: { blocked: string; done: string };
}
const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");

// Slots in percent of the stage, with depth. The middle column is left for the words.
const SLOTS_WIDE: Array<[number, number, number]> = [
  [10, 23, 0.85],
  [22, 11, 0.35],
  [86, 17, 0.75],
  [93, 39, 0.3],
  [7, 47, 0.5],
  [14, 71, 0.95],
  [6, 90, 0.35],
  [88, 60, 0.9],
  [81, 84, 0.55],
  [96, 79, 0.25],
];
const SLOTS_NARROW: Array<[number, number, number]> = [
  [18, 15, 0.7],
  [83, 16, 0.6],
  [27, 89, 0.75],
  [74, 90, 0.6],
];

const SPINNER = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(list: T[]): T => list[Math.floor(Math.random() * list.length)];
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export function startWatch() {
  const root = document.querySelector<HTMLElement>("[data-watch]");
  if (!root) return;
  const stage = root.querySelector<HTMLElement>("[data-stage]")!;
  const canvas = root.querySelector<HTMLCanvasElement>("[data-night]")!;
  const list = root.querySelector<HTMLUListElement>("[data-lanterns]")!;
  const pitch = root.querySelector<HTMLElement>("[data-pitch]")!;
  const islandCounts = document.querySelectorAll<HTMLElement>("[data-count]");
  const drops = document.querySelector<HTMLElement>("[data-island-drops]");

  const sim = JSON.parse(root.dataset.sim ?? "{}") as SimCopy;
  const TASKS = sim.tasks;
  const PROMPTS = sim.prompts;
  const DONE = sim.done;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = EyesRenderer.create(canvas);
  if (renderer) root.classList.add("has-gl");

  // ---- Layout -------------------------------------------------------------
  let vw = 0;
  let vh = 0;
  let narrow = false;
  const eye: EyeState = {
    centerX: 0, centerY: 0, size: 80,
    gazeX: 0, gazeY: 0, pupil: 0.3, blink: 0, zoom: 0,
    fog: 1, glow: 1, focus: 0, mouseX: -9999, mouseY: -9999,
  };

  function layout() {
    const rect = canvas.getBoundingClientRect();
    vw = rect.width;
    vh = rect.height;
    narrow = vw < 760;
    eye.size = narrow ? clamp(vw * 0.105, 32, 62) : clamp(Math.min(vw * 0.07, vh * 0.105), 54, 124);
    eye.centerX = vw / 2;
    eye.centerY = narrow ? Math.max(vh * 0.185, 124) : clamp(vh * 0.235, 150, 260);
    root!.style.setProperty("--eye-y", `${eye.centerY}px`);
    root!.style.setProperty("--eye-size", `${eye.size}px`);
    renderer?.resize(vw, vh);
    fitPhone();
  }

  // On a phone the pitch fills most of the screen. The low lanterns go in the room
  // left under it, the hint only when that room holds both, and the low lanterns
  // stay in the dark when it holds neither.
  const HINT_ROOM = 52;
  const LANTERN_ROOM = 40;
  let floorY: number | null = null;
  let cramped = false;
  function fitPhone() {
    floorY = null;
    cramped = false;
    let tight = false;
    if (narrow && root!.classList.contains("is-cinematic")) {
      const bottom = pitch.offsetTop + pitch.offsetHeight;
      const room = vh - bottom;
      tight = room < HINT_ROOM + LANTERN_ROOM;
      cramped = room < LANTERN_ROOM;
      const free = tight ? room : room - HINT_ROOM;
      if (!cramped) floorY = ((bottom + free / 2) / vh) * 100;
    }
    root!.classList.toggle("is-tight", tight);
    placeLanterns();
  }

  // ---- Lanterns -----------------------------------------------------------
  const lanterns: Lantern[] = [];

  function buildLanterns() {
    list.replaceChildren();
    lanterns.length = 0;
    const slots = narrow ? SLOTS_NARROW : SLOTS_WIDE;
    slots.forEach(([x, y, z], i) => {
      const [agent, branch] = AGENTS[i % AGENTS.length];
      const el = document.createElement("li");
      el.className = "lantern";
      el.innerHTML = `
        <button type="button">
          <span class="l-head"><i class="l-dot"></i><span class="l-name"></span><span class="l-branch"></span></span>
          <span class="l-line"><span class="l-text"></span><span class="l-act"></span></span>
        </button>`;
      el.querySelector(".l-name")!.textContent = agent;
      el.querySelector(".l-branch")!.textContent = branch;
      const lantern: Lantern = {
        id: i, agent, branch, state: "working", since: performance.now(),
        prompt: pick(PROMPTS), task: pick(TASKS),
        el, button: el.querySelector("button")!,
        text: el.querySelector(".l-text")!, act: el.querySelector(".l-act")!,
        x, y, z,
      };
      lantern.button.addEventListener("click", () => answer(lantern));
      lantern.button.addEventListener("focus", () => lookAt(lantern, 1.2, 0.35));
      lanterns.push(lantern);
      list.appendChild(el);
    });
    // A believable opening hand: mostly working, one done, a couple idle.
    lanterns.forEach((l, i) => setState(l, i === 3 ? "done" : i % 4 === 2 ? "idle" : "working", true));
    placeLanterns();
  }

  function placeLanterns() {
    for (const l of lanterns) {
      l.el.style.setProperty("--x", `${l.x}%`);
      const low = narrow && l.y > 50;
      l.el.hidden = low && cramped;
      l.el.style.setProperty("--y", `${low && floorY !== null ? floorY + (l.y - 89.5) : l.y}%`);
      l.el.style.setProperty("--s", (0.55 + l.z * 0.5).toFixed(3));
      l.el.style.setProperty("--blur", `${((1 - l.z) * 2.6).toFixed(2)}px`);
      l.el.style.setProperty("--o", (0.45 + l.z * 0.55).toFixed(3));
    }
  }

  function setState(l: Lantern, state: AgentState, silent = false) {
    l.state = state;
    l.since = performance.now();
    l.el.dataset.state = state;
    l.act.textContent = "";
    if (state === "working") {
      l.task = pick(TASKS);
      l.text.textContent = l.task;
    } else if (state === "blocked") {
      l.prompt = pick(PROMPTS);
      l.text.textContent = l.prompt;
      l.act.textContent = sim.allow;
    } else if (state === "done") {
      l.text.textContent = pick(DONE);
      l.act.textContent = sim.review;
    } else {
      l.text.textContent = sim.idle;
    }
    const label = fill(sim.label[state], { agent: l.agent, branch: l.branch, prompt: l.prompt });
    l.button.setAttribute("aria-label", label);
    updateIsland();
    if (!silent) {
      if (state === "blocked") {
        showDrop(l);
        lookAt(l, 2.6, 0.04);
      } else if (state === "done") {
        showDrop(l, 3200);
        lookAt(l, 1.5, 0.25);
      } else {
        hideDrop(l);
      }
    }
  }

  function answer(l: Lantern) {
    if (l.state === "blocked") {
      setState(l, "working");
      flash(l);
      slowBlink();
    } else if (l.state === "done") {
      setState(l, "idle");
      flash(l);
    } else {
      lookAt(l, 1.2, 0.3);
    }
  }

  function flash(l: Lantern) {
    l.el.classList.remove("flash");
    void l.el.offsetWidth;
    l.el.classList.add("flash");
  }

  function updateIsland() {
    const counts: Record<AgentState, number> = { blocked: 0, done: 0, working: 0, idle: 0 };
    for (const l of lanterns) counts[l.state]++;
    islandCounts.forEach((el) => {
      const key = el.dataset.count as AgentState;
      el.textContent = String(counts[key]);
      el.parentElement?.toggleAttribute("data-zero", counts[key] === 0);
    });
  }

  function showDrop(l: Lantern, autoHide = 0) {
    if (!drops) return;
    hideDrop(l);
    // The island shows at most two drops; the oldest leaves first.
    const existing = drops.querySelectorAll(".island-drop:not(.leaving)");
    if (existing.length >= 2) existing[0].dispatchEvent(new Event("retire"));
    const drop = document.createElement("button");
    drop.type = "button";
    drop.className = "island-drop";
    drop.dataset.state = l.state;
    const kind = l.state === "blocked" ? "blocked" : "done";
    const verb = sim.verbs[kind];
    drop.innerHTML = `<i></i><strong></strong><span class="verb">${verb}</span><em></em>`;
    drop.querySelector("strong")!.textContent = l.agent;
    drop.querySelector("em")!.textContent = l.branch;
    drop.setAttribute("aria-label", fill(sim.drop[kind], { agent: l.agent }));
    drop.addEventListener("click", () => answer(l));
    drop.addEventListener("retire", () => hideDrop(l));
    drops.appendChild(drop);
    l.drop = drop;
    if (autoHide) setTimeout(() => l.drop === drop && hideDrop(l), autoHide);
  }

  function hideDrop(l: Lantern) {
    const drop = l.drop;
    if (!drop) return;
    l.drop = undefined;
    drop.classList.add("leaving");
    setTimeout(() => drop.remove(), 450);
  }

  // ---- Simulation ---------------------------------------------------------
  let simTimer = 0;
  function tick() {
    const now = performance.now();
    const blocked = lanterns.filter((l) => l.state === "blocked");
    for (const l of lanterns) {
      const age = (now - l.since) / 1000;
      // Nobody answered: in the demo, your phone did (Prowl Mirror).
      if (l.state === "blocked" && age > 9) setState(l, "working");
      else if (l.state === "done" && age > 8) setState(l, "idle");
      else if (l.state === "idle" && age > rand(3, 7)) setState(l, "working");
      else if (l.state === "working" && Math.random() < 0.18) {
        l.task = pick(TASKS);
        l.text.textContent = l.task;
      }
    }
    const working = lanterns.filter((l) => l.state === "working" && (now - l.since) / 1000 > 3);
    if (working.length) {
      const l = pick(working);
      const r = Math.random();
      if (r < 0.34 && blocked.length < 2) setState(l, "blocked");
      else if (r < 0.62) setState(l, "done");
    }
    simTimer = window.setTimeout(tick, rand(1700, 2900));
  }

  let spinIndex = 0;
  function spin() {
    spinIndex = (spinIndex + 1) % SPINNER.length;
    for (const l of lanterns) {
      if (l.state !== "working") continue;
      l.text.textContent = `${SPINNER[spinIndex]} ${l.task}`;
    }
  }

  // ---- Gaze ---------------------------------------------------------------
  let attention: { lantern: Lantern; until: number; pupil: number } | null = null;
  let mouseX = -1;
  let mouseY = -1;
  let lastMouse = 0;
  let parallaxDirty = false;
  const gaze = { x: 0, y: 0, vx: 0, vy: 0 };
  let pupilTarget = 0.3;
  let wander = { x: 0, y: 0, next: 0 };

  function lookAt(l: Lantern, seconds: number, pupil: number) {
    if (l.el.hidden) return;
    attention = { lantern: l, until: performance.now() + seconds * 1000, pupil };
  }

  function targetPoint(): [number, number, number] {
    const now = performance.now();
    if (attention && now < attention.until) {
      const rect = attention.lantern.el.getBoundingClientRect();
      const stageRect = canvas.getBoundingClientRect();
      return [rect.left + rect.width / 2 - stageRect.left, rect.top + rect.height / 2 - stageRect.top, attention.pupil];
    }
    attention = null;
    // A blocked agent nobody has answered keeps pulling the gaze back.
    const blocked = lanterns.find((l) => l.state === "blocked");
    if (blocked && now - lastMouse > 2500 && Math.random() < 0.02) lookAt(blocked, 1.8, 0.06);
    if (now - lastMouse < 2200 && mouseX >= 0) return [mouseX, mouseY, 0.2];
    if (now > wander.next) {
      wander = { x: rand(0.15, 0.85) * vw, y: rand(0.15, 0.9) * vh, next: now + rand(1400, 3200) };
    }
    return [wander.x, wander.y, 0.32];
  }

  // ---- Blinks -------------------------------------------------------------
  let blink: { start: number; close: number; hold: number; open: number } | null = null;
  let nextBlink = performance.now() + rand(1800, 4000);
  function scheduleBlink(now: number) {
    if (!blink && now > nextBlink) {
      blink = { start: now, close: 90, hold: 40, open: 150 };
      // Sometimes twice.
      nextBlink = now + (Math.random() < 0.2 ? 420 : rand(2600, 6200));
    }
  }
  function slowBlink() {
    // The cat's slow blink: trust, in cat.
    blink = { start: performance.now() + 350, close: 380, hold: 260, open: 520 };
    nextBlink = performance.now() + 5000;
  }
  function blinkAmount(now: number) {
    if (!blink) return 0;
    const t = now - blink.start;
    if (t < 0) return 0;
    const { close, hold, open } = blink;
    if (t < close) return gsap.parseEase("power2.in")(t / close);
    if (t < close + hold) return 1;
    if (t < close + hold + open) return 1 - gsap.parseEase("power2.out")((t - close - hold) / open);
    blink = null;
    return 0;
  }

  // ---- Frame loop ---------------------------------------------------------
  let running = false;
  let last = performance.now();
  const start = last;
  let spinAcc = 0;

  function frame(now: number) {
    if (!running) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;

    const [tx, ty, pupil] = targetPoint();
    const reach = Math.max(vw, vh) * 0.42;
    let gx = (tx - eye.centerX) / reach;
    let gy = -(ty - eye.centerY) / reach;
    const len = Math.hypot(gx, gy);
    if (len > 1) {
      gx /= len;
      gy /= len;
    }
    // Critically damped spring: quick saccades, no wobble.
    const k = 220;
    const c = 2 * Math.sqrt(k);
    gaze.vx += ((gx - gaze.x) * k - gaze.vx * c) * dt;
    gaze.vy += ((gy - gaze.y) * k - gaze.vy * c) * dt;
    gaze.x += gaze.vx * dt;
    gaze.y += gaze.vy * dt;
    eye.gazeX = gaze.x;
    eye.gazeY = gaze.y;

    pupilTarget = pupil;
    const rate = pupilTarget < eye.pupil ? 7 : 1.6;
    eye.pupil += (pupilTarget - eye.pupil) * Math.min(1, rate * dt);
    eye.focus += ((pupil < 0.1 ? 1 : 0) - eye.focus) * Math.min(1, 4 * dt);

    scheduleBlink(now);
    eye.blink = blinkAmount(now);

    // Parallax: near lanterns drift more with the pointer. Only after the pointer moved.
    if (parallaxDirty && mouseX >= 0 && !narrow) {
      parallaxDirty = false;
      const mx = (mouseX / vw - 0.5) * 2;
      const my = (mouseY / vh - 0.5) * 2;
      for (const l of lanterns) {
        l.el.style.setProperty("--px", `${(-mx * l.z * 16).toFixed(1)}px`);
        l.el.style.setProperty("--py", `${(-my * l.z * 10).toFixed(1)}px`);
      }
    }

    spinAcc += dt;
    if (spinAcc > 0.09) {
      spinAcc = 0;
      spin();
    }

    renderer?.render((now - start) / 1000, eye);
    requestAnimationFrame(frame);
  }

  function setRunning(on: boolean) {
    if (on === running) return;
    running = on;
    if (on) {
      last = performance.now();
      requestAnimationFrame(frame);
      if (!simTimer) simTimer = window.setTimeout(tick, 1400);
    } else {
      clearTimeout(simTimer);
      simTimer = 0;
    }
  }

  // ---- Wiring -------------------------------------------------------------
  stage.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
    eye.mouseX = mouseX;
    eye.mouseY = mouseY;
    lastMouse = performance.now();
    parallaxDirty = true;
  });
  stage.addEventListener("pointerleave", () => {
    eye.mouseX = -9999;
    eye.mouseY = -9999;
  });

  if (!reduced) root.classList.add("is-cinematic");
  layout();
  buildLanterns();
  // Follow the canvas, not the window: a toolbar that slides in or out changes the
  // window height but not this 100svh stage. ScrollTrigger refreshes itself on width changes.
  // The pitch is watched too: it grows when its web fonts arrive.
  let wasNarrow = narrow;
  let sized = `${vw}x${vh}`;
  let resizeTimer = 0;
  const observer = new ResizeObserver(() => {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      const rect = canvas.getBoundingClientRect();
      if (`${rect.width}x${rect.height}` === sized) return fitPhone();
      sized = `${rect.width}x${rect.height}`;
      layout();
      if (narrow !== wasNarrow) {
        wasNarrow = narrow;
        buildLanterns();
      }
    }, 120);
  });
  observer.observe(canvas);
  observer.observe(pitch);

  if (reduced) {
    // One still frame: open eyes looking at the visitor, no simulation.
    eye.pupil = 0.45;
    renderer?.render(1, eye);
    return;
  }

  new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting), { threshold: 0 }).observe(stage);
  setRunning(true);
  buildDive(root, eye, () => renderer?.render((performance.now() - start) / 1000, eye));
  // Web fonts (the CJK headings most of all) can change heights after the pins measured.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

// ---- The dive -------------------------------------------------------------
function buildDive(root: HTMLElement, eye: EyeState, redraw: () => void) {
  const stage = root.querySelector<HTMLElement>("[data-stage]")!;
  const copy = root.querySelector<HTMLElement>("[data-pitch]")!;
  const hint = root.querySelector<HTMLElement>("[data-hint]")!;
  const list = root.querySelector<HTMLElement>("[data-lanterns]")!;
  const sight = root.querySelector<HTMLElement>("[data-sight]")!;
  const title = root.querySelector<HTMLElement>("[data-sight-title]")!;
  const frame = root.querySelector<HTMLElement>("[data-frame]")!;
  const reticle = root.querySelector<HTMLElement>("[data-reticle]")!;
  const menu = root.querySelector<HTMLElement>("[data-menu-pop]");
  const captions = Array.from(root.querySelectorAll<HTMLElement>(".caption"));
  const island = document.querySelector<HTMLElement>(".island-wrap");

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: stage,
      start: "top top",
      end: () => `+=${stableViewportHeight() * 4.2}`,
      pin: true,
      scrub: 0.6,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  // 0 → 1: the words step back, the lanterns scatter into the dark.
  tl.to(copy, { y: -60, opacity: 0, filter: "blur(10px)", duration: 1, ease: "power1.in" }, 0);
  tl.to(hint, { opacity: 0, duration: 0.4 }, 0);
  tl.to(list, { scale: 1.6, opacity: 0, filter: "blur(6px)", duration: 1.3, ease: "power2.in" }, 0.1);
  if (island) tl.to(island, { opacity: 0, y: -12, duration: 0.6 }, 0.2);

  // 0.5 → 2.6: into the pupil.
  tl.to(eye, { zoom: 1, duration: 2.1, ease: "power2.in", onUpdate: redraw }, 0.5);
  tl.to(eye, { pupil: 0.95, duration: 1.2, ease: "power1.inOut" }, 0.9);

  // 2.4 → 3.2: the slit opens on the app.
  tl.set(sight, { visibility: "visible" }, 2.35);
  tl.fromTo(
    sight,
    { clipPath: "ellipse(0.6% 42% at 50% 50%)" },
    { clipPath: "ellipse(80% 90% at 50% 50%)", duration: 0.9, ease: "power2.out" },
    2.35,
  );
  tl.fromTo(frame, { scale: 1.25, rotateX: 14, transformPerspective: 1400 }, { scale: 1, rotateX: 0, duration: 1.1, ease: "power2.out" }, 2.35);
  tl.fromTo(title, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, 2.7);

  // 3.2 → 7.2: the night-vision light walks across what matters.
  const stepLength = 1;
  const radius = (percent: number) => () => `${Math.round((frame.offsetWidth * percent) / 100)}px`;
  gsap.set(frame, { "--lr": "0px" });
  captions.forEach((caption, index) => {
    const at = 3.2 + index * stepLength;
    const x = Number(caption.dataset.x);
    const y = Number(caption.dataset.y);
    const r = Number(caption.dataset.r);
    tl.to(frame, { "--lx": `${x}%`, "--ly": `${y}%`, "--lr": radius(r), duration: 0.45, ease: "power2.inOut" }, at);
    tl.to(reticle, { opacity: r > 40 ? 0 : 1, duration: 0.3 }, at);
    if (index > 0) tl.to(captions[index - 1], { opacity: 0, y: -14, duration: 0.18 }, at);
    tl.fromTo(caption, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.25 }, at + 0.22);
    // The profiles step opens the Agents menu under its toolbar button, like a click would.
    if (menu && caption.dataset.key === "profiles") {
      tl.fromTo(menu, { opacity: 0, scale: 0.92, y: -8 }, { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(1.6)" }, at + 0.3);
      tl.to(menu, { opacity: 0, scale: 0.96, duration: 0.2 }, at + stepLength);
    }
  });
  tl.to(frame, { "--lr": radius(160), duration: 0.5 }, 3.2 + captions.length * stepLength - 0.5);
  tl.to({}, { duration: 0.4 });
}
