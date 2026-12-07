# Design: Eyes in the Dark

The visual system of prowl.cat, as built. The direction contract lives at the top of `<body>` in
`src/layouts/Layout.astro`; this file records the rules that follow from it.

## World

A moonless night. The page is the dark a cat hunts in, agents are lights in it, and Prowl is the
pair of eyes that looks at the one that needs you. Light is never decoration: it comes from the
eyes, from the agent states, and from the visitor's own cursor.

## Colour

Tokens are defined in `src/layouts/Layout.astro`.

| Role | Token | Value | Use |
| --- | --- | --- | --- |
| Ground | `--night-0` … `--night-3` | `#030607` → `#13272a` | Page, sections, raised surfaces, code chips |
| Text | `--fg`, `--fg-2`, `--fg-3` | `#e8f2ee`, `#a6bbb5`, `#7b918b` | Headings and body, secondary copy, fine print |
| Eyeshine | `--shine` | `#7ef2cf` | The one accent: second headline lines, primary button, links, focus |
| Iris | `--gold` | `#e9df6c` | Inside the eyes only |
| States | `--blocked`, `--done`, `--working`, `--idle` | `#ff6a5c`, `#73b7ff`, `#ffb44a`, `#8f9c99` | Agent state, always paired with a word |
| Hairlines | `--hair`, `--hair-strong` | mint at 12 % / 22 % | Borders and rules |

Only blocked dots and the eyes may glow. Buttons and cards use neutral offset shadows.

## Type

- **Gloock** (`--font-display`): every heading, the clock, star designations in italic. One
  weight. Display size stops at 6 rem; tracking −0.02 to −0.03 em.
- **Schibsted Grotesk** (`--font-sans`): body, UI, buttons. No tabular figures by default: the
  face makes punctuation tabular too.
- **JetBrains Mono** (`--font-mono`): real terminal text, commands and keys only.

## Components

- **Lantern**: a small lit pane (agent, branch, one status line, an action pill when there is
  something to do). Depth sets scale, blur and opacity.
- **Island**: the menu-bar notch as a live Agent Island, with drop cells for Blocked and Done.
- **Buttons**: `.btn-lit` (the lit window, mint) for the one primary action per view, `.btn-dark`
  for secondary actions, `.brew` for the copyable Homebrew command.
- **Plate** and **tag**: raised night surfaces with an inner hairline; screenshots sit in a
  vignetted lens.

## Motion

One authored moment per section, driven by scroll where the section is a scene:

- The watch: saccades on a critically damped spring, slit pupils that narrow on a blocked agent,
  random blinks, a slow blink after the visitor answers.
- The dive: zoom into the pupil, then a slit `clip-path` opens on the app; a night-vision light
  (`mask-image`) walks across what matters.
- Constellation: stars pop, edges draw, the figure fades in; selection crossfades with blur.
- Night shift: sky, moon and clock follow scroll; the phone buzzes on the blocked event.
- Finale: the eyes close as the footer arrives.

Ease out with `cubic-bezier(0.16, 1, 0.3, 1)`. Under `prefers-reduced-motion` every scene has a
still, fully readable layout, and the WebGL eyes render one frame.

## Imagery

Product screenshots from `public/images/shots/`, never shown flat on their own: dimmed and lit by
the night-vision light, in a lens with a vignette, or inside a phone. The cat silhouette is traced
from the app icon and shared by the logo, the constellation figure, the favicon and the footer.
