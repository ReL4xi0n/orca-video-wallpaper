(() => {
  const ID = 'video-wallpaper-css';
  const PANELS = '__PANELS__'; // side panels opacity %: higher = darker
  const CENTER = '__CENTER__'; // center area opacity %: lower = more video
  const R = ':root[data-theme-background]';
  const panel = (v) => `background-color:color-mix(in srgb,var(${v}) ${PANELS}%,transparent)!important`;
  const center = `background-color:color-mix(in srgb,var(--background) ${CENTER}%,transparent)!important`;
  const clear = 'background-color:transparent!important';
  // A full-size view painted with Orca's page colour (landing, settings, automations, tasks,
  // viewers...). Cards and chips (rounded, shadowed) are not views. Raised layers (z-*) cover
  // other content, such as a page over a live terminal, and stay opaque so it never shows through.
  const VIEW = ':is(.bg-background,.bg-editor-surface):is(.h-full,.flex-1,.inset-0,.size-full)' +
    ':not([class*="rounded"],[class*="shadow"],[class*=" z-"],[class^="z-"])';
  // Everything in the center that gets the CENTER veil: views, terminals and the chat canvas.
  // Terminal: the tab container carries data-terminal-tab-id, as does its pane title bar (excluded).
  // data-terminal-layout-leaf-ids is not used: React leaves it out when it has no value.
  const AREA = `:is(${VIEW},[data-terminal-tab-id]:not(.pane-title-bar),[data-native-chat-root].bg-chat-canvas)`;
  // The right side bar paints a column (header and panel) and an icon strip of its own.
  const RIGHT = ':is([data-right-sidebar-panel-column],.side-activity-bar-windows-inset)';
  const SIDE = ':is(.bg-sidebar,.bg-worktree-sidebar,[data-right-sidebar-panel-column],.side-activity-bar-windows-inset)';
  // One veil per area: anything nested inside an area or a side panel draws no background of
  // its own, so every panel has a single, even tone (two 80% layers would read as ~96%).
  // --shell-frame is Orca's own colour for the window frame: status bar, right edge, tab strips.
  const css = `
${R}{--shell-frame:color-mix(in srgb,var(--worktree-sidebar) ${PANELS}%,transparent)!important}
${R} .bg-worktree-sidebar{${panel('--worktree-sidebar')}}
${R} .bg-sidebar{${panel('--sidebar')}}
${R} ${RIGHT}{${panel('--worktree-sidebar')}}
${R} :is([data-tab-group-strip-id],[data-creation-tab-strip],[data-teammate-viewing-row]){background-color:var(--shell-frame)!important}
${R} .bg-tab-bar{background-color:color-mix(in srgb,var(--tab-bar,var(--card)) ${PANELS}%,transparent)!important}
${R} .titlebar,${R} .titlebar-left{background:color-mix(in srgb,var(--worktree-sidebar) ${PANELS}%,transparent)!important}
${R} .workspace-sidebar-seam{background:transparent!important}
${R} webview.bg-background[src^="orca-plugin-frame:"],${R} iframe.bg-background[sandbox]{${clear}}
${R} ${AREA}{${center}}
${R} ${AREA} ${AREA}{${clear}}
${R} ${SIDE} :is(.bg-sidebar,.bg-worktree-sidebar,.bg-background,.bg-card,.bg-editor-surface,.bg-chat-canvas,[data-terminal-tab-id]):not(.sticky){${clear}}
`;
  const apply = () => {
    let el = document.getElementById(ID);
    if (!el) { el = document.createElement('style'); el.id = ID; (document.head || document.documentElement).appendChild(el); }
    if (el.textContent !== css) el.textContent = css;
  };
  if (document.documentElement) apply();
  else document.addEventListener('DOMContentLoaded', apply, { once: true });
  return 'ok';
})()
