// The Felis prowlus asterism. Coordinates are in the 1024 px space of the app
// icon, the same space as the traced silhouette in Cat.astro.

// Words live in src/i18n/home.ts, keyed by id.
export interface Star {
  id: string;
  greek: string;
  latin: string;
  x: number;
  y: number;
  keys?: string[];
  shot?: { src: string; full?: string; width: number; height: number; focus?: string };
  manual: string;
}

export const MAJOR: Star[] = [
  {
    id: "eye",
    greek: "α",
    latin: "Oculus",
    x: 812,
    y: 506,
    keys: ["1…9", "↩"],
    shot: {
      src: "/images/shots/agent-island-roster.webp",
      width: 850,
      height: 592,
    },
    manual: "/manual/components/agent-island/",
  },
  {
    id: "ear",
    greek: "β",
    latin: "Auris",
    x: 816,
    y: 408,
    keys: ["⌥⌃↓", "⌘⌥U"],
    shot: {
      src: "/images/shots/active-agents.webp",
      width: 545,
      height: 420,
    },
    manual: "/manual/components/active-agents/",
  },
  {
    id: "whiskers",
    greek: "γ",
    latin: "Vibrissa",
    x: 864,
    y: 541,
    shot: {
      src: "/images/shots/remote-ssh.webp",
      width: 2000,
      height: 1278,
      focus: "60% 40%",
    },
    manual: "/manual/components/agent-detection/",
  },
  {
    id: "spine",
    greek: "δ",
    latin: "Spina",
    x: 492,
    y: 346,
    keys: ["⌘⌃←", "⌘⌃→", "⌘⇧↩"],
    shot: {
      src: "/images/shots/shelf-1200.webp",
      full: "/images/shots/shelf.webp",
      width: 1200,
      height: 778,
    },
    manual: "/manual/components/shelf/",
  },
  {
    id: "heart",
    greek: "ε",
    latin: "Cor",
    x: 676,
    y: 512,
    keys: ["⌘⌥↩", "⌘⌥A"],
    shot: {
      src: "/images/shots/canvas-1200.webp",
      full: "/images/shots/canvas.webp",
      width: 1200,
      height: 778,
    },
    manual: "/manual/components/canvas/",
  },
  {
    id: "paw",
    greek: "ζ",
    latin: "Pes",
    x: 800,
    y: 632,
    manual: "/manual/components/cli/",
  },
  {
    id: "leg",
    greek: "η",
    latin: "Crus",
    x: 272,
    y: 632,
    keys: ["⌘N", "⌘⇧Y"],
    shot: {
      src: "/images/shots/new-worktree-1200.webp",
      full: "/images/shots/new-worktree.webp",
      width: 1200,
      height: 857,
    },
    manual: "/manual/components/repositories-and-worktrees/",
  },
  {
    id: "tail",
    greek: "θ",
    latin: "Cauda",
    x: 138,
    y: 538,
    shot: {
      src: "/images/shots/workflow-history-1200.webp",
      full: "/images/shots/workflow-history.webp",
      width: 1200,
      height: 718,
    },
    manual: "/manual/components/workflows/",
  },
  {
    id: "claws",
    greek: "ι",
    latin: "Unguis",
    x: 656,
    y: 634,
    keys: ["⌘P", "⌘B"],
    shot: {
      src: "/images/shots/agents-popover-1200.webp",
      full: "/images/shots/agents-popover.webp",
      width: 1200,
      height: 778,
      focus: "50% 30%",
    },
    manual: "/manual/components/agent-profiles/",
  },
];

export const MINOR: Record<string, [number, number]> = {
  neck: [744, 428],
  shoulder: [628, 386],
  hip: [352, 390],
  tailBase: [268, 470],
  tailMid: [200, 516],
  belly: [540, 548],
  elbow: [744, 586],
  farElbow: [624, 574],
  knee: [252, 590],
  farKnee: [404, 590],
  farPaw: [450, 632],
};

export const EDGES: Array<[string, string]> = [
  ["whiskers", "eye"],
  ["eye", "ear"],
  ["ear", "neck"],
  ["eye", "neck"],
  ["neck", "shoulder"],
  ["shoulder", "spine"],
  ["spine", "hip"],
  ["hip", "tailBase"],
  ["tailBase", "tailMid"],
  ["tailMid", "tail"],
  ["shoulder", "heart"],
  ["neck", "heart"],
  ["heart", "belly"],
  ["belly", "hip"],
  ["heart", "elbow"],
  ["elbow", "paw"],
  ["heart", "farElbow"],
  ["farElbow", "claws"],
  ["hip", "knee"],
  ["knee", "leg"],
  ["belly", "farKnee"],
  ["farKnee", "farPaw"],
];
