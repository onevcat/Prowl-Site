// The Felis prowlus asterism. Coordinates are in the 1024 px space of the app
// icon, the same space as the traced silhouette in Cat.astro.

export interface Star {
  id: string;
  greek: string;
  latin: string;
  part: string;
  x: number;
  y: number;
  title: string;
  body: string;
  keys?: string[];
  shot?: { src: string; alt: string; width: number; height: number; focus?: string };
  code?: string[];
  manual: string;
}

export const MAJOR: Star[] = [
  {
    id: "eye",
    greek: "α",
    latin: "Oculus",
    part: "the eye",
    x: 812,
    y: 506,
    title: "Agent Island",
    body: "Your agent roster wraps around the notch and stays above every app. Blocked and Done cells drop below the bar the moment they happen. Click one, and Prowl opens that exact pane.",
    keys: ["1…9", "↩"],
    shot: {
      src: "/images/shots/agent-island-roster.webp",
      alt: "Agent Island expanded below the notch: four agents with their state and number shortcuts",
      width: 850,
      height: 592,
    },
    manual: "/manual/components/agent-island/",
  },
  {
    id: "ear",
    greek: "β",
    latin: "Auris",
    part: "the ear",
    x: 816,
    y: 408,
    title: "Active Agents",
    body: "Every agent in every worktree, tab and split, in one list, in the order to look at them: blocked, done, working, idle. Walk away, and a notification tells you when one finishes or asks.",
    keys: ["⌥⌃↓", "⌘⌥U"],
    shot: {
      src: "/images/shots/active-agents.webp",
      alt: "Active Agents panel: Claude Code blocked, Codex done, Pi and Claude Code idle",
      width: 545,
      height: 420,
    },
    manual: "/manual/components/active-agents/",
  },
  {
    id: "whiskers",
    greek: "γ",
    latin: "Vibrissa",
    part: "the whiskers",
    x: 864,
    y: 541,
    title: "Agent detection",
    body: "Whiskers feel what eyes cannot. Prowl reads fifteen agent CLIs and knows when each is working, blocked or done, even through ssh and inside tmux on another machine.",
    shot: {
      src: "/images/shots/remote-ssh.webp",
      alt: "A pane running ssh and tmux with Codex on a remote host; the toolbar shows that agent detection is on",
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
    part: "the spine",
    x: 492,
    y: 346,
    title: "Shelf",
    body: "Worktrees stand like books on a shelf, each spine in its repository’s colour with its agents’ states underneath. Flip through the stack without leaving the keyboard.",
    keys: ["⌘⌃←", "⌘⌃→", "⌘⇧↩"],
    shot: {
      src: "/images/shots/shelf-1200.webp",
      alt: "Shelf view: worktree spines on both sides of one open terminal",
      width: 1200,
      height: 778,
    },
    manual: "/manual/components/shelf/",
  },
  {
    id: "heart",
    greek: "ε",
    latin: "Cor",
    part: "the heart",
    x: 676,
    y: 512,
    title: "Canvas",
    body: "Every open tab becomes a live terminal card on one board. Select several cards, type once, and every selected agent gets the same words.",
    keys: ["⌘⌥↩", "⌘⌥A"],
    shot: {
      src: "/images/shots/canvas-1200.webp",
      alt: "Canvas with five live terminal cards and the Active Agents panel",
      width: 1200,
      height: 778,
    },
    manual: "/manual/components/canvas/",
  },
  {
    id: "paw",
    greek: "ζ",
    latin: "Pes",
    part: "the forepaw",
    x: 800,
    y: 632,
    title: "The prowl CLI",
    body: "Your agents get paws of their own. They list panes, send commands and capture the output, read a screen, and start a reviewer beside themselves. Bundled skills teach them how.",
    code: [
      "prowl list",
      'prowl send p6 "npm test" --capture',
      "prowl read p4 --last 40 --wait-stable",
    ],
    manual: "/manual/components/cli/",
  },
  {
    id: "leg",
    greek: "η",
    latin: "Crus",
    part: "the hind leg",
    x: 272,
    y: 632,
    title: "Worktrees",
    body: "One branch per agent, so they never step on each other. ⌘N makes a worktree and Apple Intelligence suggests its name. Pull request, review and CI state sit on every row.",
    keys: ["⌘N", "⌘⇧Y"],
    shot: {
      src: "/images/shots/new-worktree-1200.webp",
      alt: "New Worktree sheet with a branch name suggested by Apple Intelligence",
      width: 1200,
      height: 857,
    },
    manual: "/manual/components/repositories-and-worktrees/",
  },
  {
    id: "tail",
    greek: "θ",
    latin: "Cauda",
    part: "the tail",
    x: 138,
    y: 538,
    title: "Agent Workflows",
    body: "The tail curls back on itself. Review Loop puts a reviewer next to the author and loops until the review is clean. Handoff passes the briefing to a different agent.",
    shot: {
      src: "/images/shots/workflow-history-1200.webp",
      alt: "Workflow History panel over a Handoff run that needs attention",
      width: 1200,
      height: 718,
    },
    manual: "/manual/components/workflows/",
  },
  {
    id: "claws",
    greek: "ι",
    latin: "Unguis",
    part: "the claws",
    x: 656,
    y: 634,
    title: "Profiles and Custom Actions",
    body: "Sharp claws, one key each. Profiles launch any agent with its model, effort and mode. Pin swift build, npm test or claude -p to a toolbar button with a hotkey.",
    keys: ["⌘P", "⌘B"],
    shot: {
      src: "/images/shots/agents-popover-1200.webp",
      alt: "The toolbar Agents menu with a workflow section and a launch row for each agent profile",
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
