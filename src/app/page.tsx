import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "CORTEX — design handoff",
  description: "Implementation spec for the CORTEX prototype: onboarding, learning, mentoring, and content screens.",
}

const STYLE = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Hanken+Grotesk:ital,wght@0,400;0,500;0,600;0,700;1,400&family=IBM+Plex+Mono:wght@400;500;600&display=swap');

:root{
  --bg:#FFFFFF; --surface:#FDFDFF; --surface-2:#F7F9FE; --surface-3:#F3F5FA;
  --ink:#0B0B0C; --sub:#4A4F5C; --faint:#8A8F9A;
  --line:rgba(16,24,40,.10); --line-strong:rgba(16,24,40,.18);
  --accent:#E0AFFF; --accent-ink:#000000; --accent-deep:#8A4FC4;
  --ok-bg:#A5FFDD; --ok-ink:#0F5C43; --err-bg:#FFE2E2; --err-ink:#8E1F1F; --ter-bg:#B4E0FF; --ter-ink:#14506B; --sec-bg:#EDE3FF;
  --code-bg:#0B0B0C; --code-ink:#EAEAF0;
  --shadow: 0 1px 2px rgba(16,24,40,.04), 0 10px 26px rgba(16,24,40,.08);
  --font-display:'Syne', 'Hanken Grotesk', sans-serif;
  --font-body:'Hanken Grotesk', -apple-system, sans-serif;
  --font-mono:'IBM Plex Mono', ui-monospace, monospace;
}
@media (prefers-color-scheme: dark){
  :root:not([data-theme="light"]){
    --bg:#0B0B10; --surface:#15151C; --surface-2:#1B1B24; --surface-3:#1E202B;
    --ink:#F3F3F6; --sub:#A7ABBA; --faint:#6B7080;
    --line:rgba(255,255,255,.11); --line-strong:rgba(255,255,255,.22);
    --accent:#C98CFF; --accent-ink:#17111F; --accent-deep:#E0AFFF;
    --ok-bg:#14342A; --ok-ink:#8FE9C6; --err-bg:#3A1616; --err-ink:#F2B3B3; --ter-bg:#1B3A52; --ter-ink:#9CD4EC; --sec-bg:#2A2450;
    --code-bg:#0B0B0C; --code-ink:#EAEAF0;
    --shadow: 0 1px 2px rgba(0,0,0,.4), 0 12px 30px rgba(0,0,0,.34);
  }
}
:root[data-theme="dark"]{
  --bg:#0B0B10; --surface:#15151C; --surface-2:#1B1B24; --surface-3:#1E202B;
  --ink:#F3F3F6; --sub:#A7ABBA; --faint:#6B7080;
  --line:rgba(255,255,255,.11); --line-strong:rgba(255,255,255,.22);
  --accent:#C98CFF; --accent-ink:#17111F; --accent-deep:#E0AFFF;
  --ok-bg:#14342A; --ok-ink:#8FE9C6; --err-bg:#3A1616; --err-ink:#F2B3B3; --ter-bg:#1B3A52; --ter-ink:#9CD4EC; --sec-bg:#2A2450;
  --code-bg:#0B0B0C; --code-ink:#EAEAF0;
  --shadow: 0 1px 2px rgba(0,0,0,.4), 0 12px 30px rgba(0,0,0,.34);
}

*{box-sizing:border-box;}
html{scroll-behavior:smooth;}
body{
  margin:0; background:var(--bg); color:var(--ink); font-family:var(--font-body);
  font-size:16px; line-height:1.55; -webkit-font-smoothing:antialiased;
}
::selection{ background:var(--accent); color:var(--accent-ink); }

a{ color:inherit; }
h1,h2,h3,h4{ font-family:var(--font-display); font-weight:800; letter-spacing:-.01em; text-wrap:balance; margin:0; }
code, .mono{ font-family:var(--font-mono); }
p{ margin:0 0 12px; color:var(--sub); max-width:65ch; }
p:last-child{ margin-bottom:0; }

/* ---------- shell ---------- */
.shell{ display:flex; min-height:100vh; }

.sidebar{
  width:280px; flex-shrink:0; border-right:1px solid var(--line);
  position:sticky; top:0; height:100vh; overflow-y:auto;
  padding:28px 20px 40px; background:var(--surface);
}
.sidebar-brand{ display:flex; align-items:center; gap:10px; margin-bottom:4px; }
.brand-mark{ width:30px; height:30px; flex-shrink:0; }
.brand-mark svg{ width:100%; height:100%; }
.sidebar-brand .word{ font-family:var(--font-display); font-weight:800; font-size:20px; letter-spacing:-.02em; }
.sidebar-sub{ font-size:12.5px; color:var(--faint); margin:0 0 26px; font-family:var(--font-mono); text-transform:uppercase; letter-spacing:.06em; }

.nav-group{ margin-bottom:22px; }
.nav-group-label{
  font-family:var(--font-mono); font-size:11px; text-transform:uppercase; letter-spacing:.09em;
  color:var(--faint); margin:0 0 8px; padding:0 10px;
}
.nav-link{
  display:block; padding:6px 10px; border-radius:8px; font-size:14px; color:var(--sub);
  text-decoration:none; margin:1px 0; transition:background .12s, color .12s;
}
.nav-link:hover{ background:var(--surface-3); color:var(--ink); }
.nav-link.active{ background:var(--surface-3); color:var(--ink); font-weight:600; }
.nav-link .n{ font-family:var(--font-mono); font-size:11.5px; color:var(--faint); margin-right:7px; }

.content{ flex:1; min-width:0; padding:56px 64px 120px; max-width:980px; }
@media (max-width:900px){
  .sidebar{ display:none; }
  .content{ padding:32px 20px 90px; }
}

/* ---------- title block ---------- */
.doc-title{ margin-bottom:8px; font-size:40px; }
.doc-meta{
  display:flex; gap:16px; flex-wrap:wrap; font-family:var(--font-mono); font-size:12.5px;
  color:var(--faint); margin:14px 0 10px; text-transform:uppercase; letter-spacing:.04em;
}
.doc-lede{ font-size:17px; line-height:1.65; max-width:70ch; margin-top:18px; }
.hairline{ height:1px; background:var(--line); border:0; margin:48px 0; }

/* ---------- sections ---------- */
section.block{ margin-bottom:56px; scroll-margin-top:28px; }
section.screen{ scroll-margin-top:28px; }
.eyebrow{
  font-family:var(--font-mono); font-size:12px; text-transform:uppercase; letter-spacing:.1em;
  color:var(--accent-deep); margin:0 0 8px;
}
h2.title{ font-size:27px; margin-bottom:6px; }
h3.title{ font-size:19px; margin:28px 0 10px; }
.section-intro{ margin:10px 0 22px; }

/* ---------- tables ---------- */
.table-wrap{ overflow-x:auto; border:1px solid var(--line); border-radius:12px; margin:16px 0; }
table{ width:100%; border-collapse:collapse; font-size:14px; min-width:520px; }
th, td{ text-align:left; padding:10px 14px; border-bottom:1px solid var(--line); vertical-align:top; }
thead th{
  font-family:var(--font-mono); font-size:11px; text-transform:uppercase; letter-spacing:.06em;
  color:var(--faint); background:var(--surface-2); font-weight:600;
}
tbody tr:last-child td{ border-bottom:0; }
tbody tr:hover{ background:var(--surface-2); }
td code, td .mono{ font-size:13px; }
.num{ font-variant-numeric:tabular-nums; }

/* swatch */
.swatch-row{ display:flex; align-items:center; gap:8px; }
.swatch{ width:16px; height:16px; border-radius:4px; border:1px solid var(--line-strong); flex-shrink:0; }

/* ---------- token grid ---------- */
.token-grid{ display:grid; grid-template-columns:repeat(auto-fill,minmax(210px,1fr)); gap:10px; margin:16px 0; }
.token-card{
  border:1px solid var(--line); border-radius:10px; padding:10px 12px; display:flex; align-items:center; gap:10px;
  background:var(--surface);
}
.token-card .swatch{ width:28px; height:28px; border-radius:8px; }
.token-card .tname{ font-family:var(--font-mono); font-size:12.5px; color:var(--ink); }
.token-card .tval{ font-family:var(--font-mono); font-size:11px; color:var(--faint); }

/* ---------- pills / chips ---------- */
.pill{
  display:inline-flex; align-items:center; gap:6px; font-family:var(--font-mono); font-size:11.5px;
  padding:3px 9px; border-radius:100px; border:1px solid var(--line-strong); color:var(--sub);
  background:var(--surface-2); text-transform:uppercase; letter-spacing:.04em;
}
.pill.mobile{ color:var(--ter-ink); background:var(--ter-bg); border-color:transparent; }
.pill.web{ color:var(--ok-ink); background:var(--ok-bg); border-color:transparent; }
.pill.both{ color:var(--accent-ink); background:var(--accent); border-color:transparent; }
.pill.gap{ background:var(--err-bg); color:var(--err-ink); border-color:transparent; }

/* ---------- spec block per screen ---------- */
.screen-card{
  border:1px solid var(--line); border-radius:16px; padding:26px 28px 28px; margin:18px 0 40px; background:var(--surface); box-shadow:var(--shadow);
}
.screen-head{ display:flex; align-items:baseline; justify-content:space-between; gap:16px; flex-wrap:wrap; margin-bottom:4px; }
.screen-head h3{ margin:0; font-size:21px; }
.screen-key{ font-family:var(--font-mono); font-size:12.5px; color:var(--faint); }
.screen-purpose{ margin:10px 0 18px; font-size:15px; }
.spec-grid{ display:grid; grid-template-columns:1fr 1fr; gap:20px 28px; }
@media (max-width:640px){ .spec-grid{ grid-template-columns:1fr; } }
.spec-field h4{
  font-family:var(--font-mono); font-size:11px; text-transform:uppercase; letter-spacing:.08em;
  color:var(--faint); margin:0 0 6px; font-weight:600;
}
.spec-field ul{ margin:0; padding-left:18px; }
.spec-field li{ margin-bottom:5px; font-size:14px; color:var(--sub); }
.spec-field li b, .spec-field li strong{ color:var(--ink); font-weight:600; }
.spec-field.full{ grid-column:1 / -1; }
.gap-note{ color:var(--err-ink); font-style:italic; }

/* ---------- callouts ---------- */
.callout{
  border-radius:12px; padding:16px 18px; margin:18px 0; border:1px solid var(--line);
  background:var(--surface-2); font-size:14.5px;
}
.callout.warn{ background:var(--err-bg); border-color:transparent; color:var(--err-ink); }
.callout.warn p{ color:var(--err-ink); }
.callout strong{ color:var(--ink); }
.callout p{ margin:0; }

/* ---------- back to top ---------- */
.top-link{
  position:fixed; right:28px; bottom:28px; font-family:var(--font-mono); font-size:12px;
  padding:9px 14px; border-radius:100px; background:var(--ink); color:var(--bg); text-decoration:none;
  box-shadow:var(--shadow); opacity:0; pointer-events:none; transition:opacity .2s;
}
.top-link.show{ opacity:1; pointer-events:auto; }
`

const BODY_HTML = `
<div class="shell">
  <nav class="sidebar" id="sidebar">
    <div class="sidebar-brand">
      <span class="brand-mark">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4a3 3 0 0 0-3 3v.3A3 3 0 0 0 3 10v1a3 3 0 0 0 1.5 2.6A3 3 0 0 0 7 18h1v2M8 4a3 3 0 0 1 4 2.8M8 4v14M16 4a3 3 0 0 1 3 3v.3a3 3 0 0 1 2 2.7v1a3 3 0 0 1-1.5 2.6A3 3 0 0 1 17 18h-1v2M16 4a3 3 0 0 0-4 2.8v9.2"/></svg>
      </span>
      <span class="word">cortex</span>
    </div>
    <p class="sidebar-sub">Developer handoff</p>

    <div class="nav-group">
      <p class="nav-group-label">Design system</p>
      <a class="nav-link" href="#overview">Overview</a>
      <a class="nav-link" href="#tokens">Colour tokens</a>
      <a class="nav-link" href="#families">Colour families</a>
      <a class="nav-link" href="#type">Typography</a>
      <a class="nav-link" href="#space">Spacing &amp; radii</a>
      <a class="nav-link" href="#brand">Brand mark</a>
      <a class="nav-link" href="#interactions">Interaction &amp; timing</a>
      <a class="nav-link" href="#state">State model</a>
      <a class="nav-link" href="#assets">Assets</a>
    </div>

    <div class="nav-group">
      <p class="nav-group-label">Onboarding · 7</p>
      <a class="nav-link" href="#splash"><span class="n">01</span>Splash</a>
      <a class="nav-link" href="#login"><span class="n">02</span>Login</a>
      <a class="nav-link" href="#forgot"><span class="n">03</span>Reset password</a>
      <a class="nav-link" href="#quizIntro"><span class="n">04</span>Career quiz — intro</a>
      <a class="nav-link" href="#quizQ"><span class="n">05</span>Career quiz — question</a>
      <a class="nav-link" href="#analyzing"><span class="n">06</span>Analysing</a>
      <a class="nav-link" href="#results"><span class="n">07</span>Results</a>
    </div>

    <div class="nav-group">
      <p class="nav-group-label">Core · 14</p>
      <a class="nav-link" href="#home"><span class="n">08</span>Dashboard</a>
      <a class="nav-link" href="#learn"><span class="n">09</span>Learning topics</a>
      <a class="nav-link" href="#topic"><span class="n">10</span>Topic detail</a>
      <a class="nav-link" href="#lesson"><span class="n">11</span>Lesson</a>
      <a class="nav-link" href="#quizzes"><span class="n">12</span>Quizzes</a>
      <a class="nav-link" href="#quizPlay"><span class="n">13</span>Quiz in play</a>
      <a class="nav-link" href="#quizDone"><span class="n">14</span>Quiz results</a>
      <a class="nav-link" href="#mentors"><span class="n">15</span>Mentoring</a>
      <a class="nav-link" href="#mentor"><span class="n">16</span>Mentor profile</a>
      <a class="nav-link" href="#sched"><span class="n">17</span>Scheduler</a>
      <a class="nav-link" href="#pay"><span class="n">18</span>Review &amp; pay</a>
      <a class="nav-link" href="#booked"><span class="n">19</span>Booking confirmed</a>
      <a class="nav-link" href="#wallet"><span class="n">20</span>Credits</a>
      <a class="nav-link" href="#profile"><span class="n">21</span>More</a>
    </div>

    <div class="nav-group">
      <p class="nav-group-label">Content · 5</p>
      <a class="nav-link" href="#blog"><span class="n">22</span>Blog</a>
      <a class="nav-link" href="#article"><span class="n">23</span>Article</a>
      <a class="nav-link" href="#events"><span class="n">24</span>Events</a>
      <a class="nav-link" href="#event"><span class="n">25</span>Event detail</a>
      <a class="nav-link" href="#eventDone"><span class="n">26</span>Event registered</a>
    </div>

    <div class="nav-group">
      <p class="nav-group-label">Overlays</p>
      <a class="nav-link" href="#overlays">Toasts, sheets, modal, confetti</a>
    </div>
  </nav>

  <main class="content">

    <h1 class="doc-title">CORTEX — design handoff</h1>
    <div class="doc-meta">
      <span>Career learning app</span><span>·</span>
      <span>Mobile 390×844 + Web 1440×900</span><span>·</span>
      <span>Light + dark</span><span>·</span>
      <span>High fidelity — build pixel-for-pixel</span>
    </div>
    <p class="doc-lede">This is the implementation spec for the CORTEX prototype: a career-path quiz that routes a user into topics, lessons, credit-earning quizzes, paid mentoring, and a blog/events surface. Every measurement, colour and timing value below is read directly from the design source (<code>CORTEX Prototype.dc.html</code>, <code>tok()</code> and <code>renderVals()</code>) — nothing here is estimated from a screenshot. Where the source doesn't specify a value, it's called out explicitly rather than invented.</p>

    <hr class="hairline" id="overview">

    <section class="block">
      <p class="eyebrow">Design system / 01</p>
      <h2 class="title">Overview</h2>
      <p class="section-intro">A new user takes a five-question career-path quiz, gets a recommended direction, then works through learning topics and lessons, plays credit-earning quizzes, books paid mentoring sessions, manages a credit wallet, and reads the blog / attends events. Two device targets — a 390×844 mobile app and a 1440×900 web app — each in light and dark themes, with a persistent accessibility layer (high contrast, reduced motion, three-step type scale, captions, read-aloud, language).</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th></th><th>Mobile</th><th>Web</th></tr></thead>
          <tbody>
            <tr><td>Frame</td><td class="mono">390 × 844, radius 36px</td><td class="mono">1440 × 900, radius 20px</td></tr>
            <tr><td>Chrome</td><td>64px top bar + bottom tab bar, 5 tabs</td><td>260px left sidebar + content area</td></tr>
            <tr><td>Navigation</td><td>Push/pop stack with hardware-style back</td><td>Sidebar routes, no back stack</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout">
        <p><strong>Fidelity note.</strong> Colour, type, spacing, radii, shadows, copy and interaction states in this spec are final — recreate them exactly using your codebase's own component primitives. The only intentionally provisional content is photography/illustration (avatars, blog art, event art); those are Figma-source placeholders to be swapped for real assets.</p>
      </div>
    </section>

    <section class="block" id="tokens">
      <p class="eyebrow">Design system / 02</p>
      <h2 class="title">Colour tokens</h2>
      <p class="section-intro">Every colour in the UI comes from one of these two theme objects — never hard-code a colour outside your own token layer. <span class="mono">hc</span> is the high-contrast variant, swapped in live from the accessibility sheet.</p>

      <h3 class="title">Light</h3>
      <div class="token-grid" id="tokens-light"></div>

      <h3 class="title">Dark</h3>
      <div class="token-grid" id="tokens-dark"></div>

      <h3 class="title">Shadows</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Token</th><th>Light</th><th>Dark</th></tr></thead>
          <tbody>
            <tr><td class="mono">cardShadow</td><td class="mono">0 1px 2px rgba(16,24,40,.04), 0 10px 26px rgba(16,24,40,.07), inset 0 1px 0 #fff</td><td class="mono">0 1px 2px rgba(0,0,0,.4), 0 12px 30px rgba(0,0,0,.34)</td></tr>
            <tr><td class="mono">softShadow</td><td class="mono">0 1px 2px rgba(16,24,40,.04), 0 6px 16px rgba(16,24,40,.07), inset 0 1px 0 rgba(255,255,255,.9)</td><td class="mono">0 1px 2px rgba(0,0,0,.34), 0 6px 16px rgba(0,0,0,.28)</td></tr>
          </tbody>
        </table>
      </div>

      <h3 class="title">Backgrounds</h3>
      <p><code>frameBg</code> / <code>splashBg</code> are a 170×170px grain tile (<code>assets/grain-soft.png</code>) layered over a radial mesh gradient — light: lavender <code>#EFDCFF</code> base; dark: <code>#2A1B3D</code> base with purple → blue → mint radials. Hero cards sit <strong>flat</strong> on top of that mesh — no additional gradient is applied to the card itself.</p>
    </section>

    <section class="block" id="families">
      <p class="eyebrow">Design system / 03</p>
      <h2 class="title">Colour families</h2>
      <p class="section-intro">Used for topic, lesson, tile and quiz accents. Each family is a <code>[background, foreground]</code> pair that flips between themes rather than staying fixed.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Family</th><th>Light (bg / ink)</th><th>Dark (bg / ink)</th></tr></thead>
          <tbody>
            <tr><td class="mono">brand</td><td><span class="swatch-row"><span class="swatch" style="background:#E0AFFF"></span><span class="mono">#E0AFFF</span></span></td><td><span class="swatch-row"><span class="swatch" style="background:#3A2B50"></span><span class="mono">#3A2B50 / #E0AFFF</span></span></td></tr>
            <tr><td class="mono">ter</td><td><span class="swatch-row"><span class="swatch" style="background:#B4E0FF"></span><span class="mono">#B4E0FF</span></span></td><td><span class="swatch-row"><span class="swatch" style="background:#1B3A52"></span><span class="mono">#1B3A52 / #B4E0FF</span></span></td></tr>
            <tr><td class="mono">ok</td><td><span class="swatch-row"><span class="swatch" style="background:#A5FFDD"></span><span class="mono">#A5FFDD</span></span></td><td><span class="swatch-row"><span class="swatch" style="background:#14342A"></span><span class="mono">#14342A / #A5FFDD</span></span></td></tr>
            <tr><td class="mono">sec</td><td><span class="swatch-row"><span class="swatch" style="background:#EDE3FF"></span><span class="mono">#EDE3FF</span></span></td><td><span class="swatch-row"><span class="swatch" style="background:#2A2450"></span><span class="mono">#2A2450 / #CDB8F5</span></span></td></tr>
            <tr><td class="mono">mute</td><td><span class="swatch-row"><span class="swatch" style="background:#F3F5FA"></span><span class="mono">#F3F5FA / #4A4F5C</span></span></td><td><span class="swatch-row"><span class="swatch" style="background:#2A2C38"></span><span class="mono">#2A2C38 / #A7ABBA</span></span></td></tr>
          </tbody>
        </table>
      </div>
      <p>Foreground is <code>#000000</code> on every light-mode family swatch.</p>
    </section>

    <section class="block" id="type">
      <p class="eyebrow">Design system / 04</p>
      <h2 class="title">Typography</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Role</th><th>Family</th><th>Weights in use</th></tr></thead>
          <tbody>
            <tr><td>Wordmark &amp; display headings</td><td>Syne</td><td class="mono">600, 700, 800</td></tr>
            <tr><td>All UI &amp; body copy (default family)</td><td>Hanken Grotesk</td><td class="mono">400, 500, 600, 700</td></tr>
            <tr><td>Icons</td><td>Material Symbols Rounded</td><td class="mono">opsz 24, wght 400, FILL 1, GRAD 0</td></tr>
          </tbody>
        </table>
      </div>
      <h3 class="title">Size scale</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Use</th><th>Size / line-height</th><th>Tracking</th></tr></thead>
          <tbody>
            <tr><td>Splash wordmark</td><td class="mono num">58 / 64</td><td class="mono">+0.06em, 0.8px text-stroke</td></tr>
            <tr><td>Web brand-panel wordmark</td><td class="mono num">56 / 60</td><td class="mono">−0.02em</td></tr>
            <tr><td>Sidebar wordmark</td><td class="mono num">30</td><td class="mono">−0.02em</td></tr>
            <tr><td>Section titles (semibold)</td><td class="mono num">22 / 30</td><td class="mono">normal</td></tr>
            <tr><td>Lead paragraph</td><td class="mono num">17 / 26</td><td class="mono">normal</td></tr>
            <tr><td>Body</td><td class="mono num">16 / 24</td><td class="mono">normal</td></tr>
            <tr><td>Meta</td><td class="mono num">14 / 20</td><td class="mono">normal</td></tr>
            <tr><td>Labels &amp; chips</td><td class="mono num">12 / 16</td><td class="mono">normal</td></tr>
          </tbody>
        </table>
      </div>
      <p>Body copy uses <code>text-wrap: pretty</code> throughout.</p>
    </section>

    <section class="block" id="space">
      <p class="eyebrow">Design system / 05</p>
      <h2 class="title">Spacing &amp; radii</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Radius</th><th class="num">px</th><th>Use</th></tr></thead>
          <tbody>
            <tr><td>Mobile frame</td><td class="mono num">36</td><td>Outer device frame</td></tr>
            <tr><td>Web frame</td><td class="mono num">20</td><td>Outer device frame, large cards</td></tr>
            <tr><td>Pill controls</td><td class="mono num">22</td><td>Buttons and any 44px control</td></tr>
            <tr><td>Cards / sheets</td><td class="mono num">16</td><td>—</td></tr>
            <tr><td>Rows / fields</td><td class="mono num">12</td><td>Inputs, list rows</td></tr>
            <tr><td>Avatars / chips</td><td class="mono num">999</td><td>Fully round</td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>Spacing rhythm</strong> (px): <span class="mono">4 · 8 · 10 · 14 · 16 · 20 · 24 · 28 · 40 · 56 · 64</span>. Groups are laid out with flex/grid + <code>gap</code> — never margin between siblings.</p>
      <p><strong>Hit targets</strong> — every interactive element is at least <span class="mono">44 × 44px</span>, including ones that render smaller visually (icon buttons get invisible padding).</p>
    </section>

    <section class="block" id="brand">
      <p class="eyebrow">Design system / 06</p>
      <h2 class="title">Brand mark — brain illustration</h2>
      <p class="section-intro">A concentric-contour line drawing, supplied as SVG. It is <strong>pure black in light mode and pure white in dark mode on both devices — never tinted, never inverted with a CSS filter.</strong> All four variants share <code>viewBox="16.3 162.0 1968.6 1617.1"</code> (aspect 1.217) and are drawn with <code>fill:none; stroke-linejoin:round; stroke-linecap:round</code>.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>File</th><th>Contours</th><th class="num">Stroke</th><th>Use</th></tr></thead>
          <tbody>
            <tr><td class="mono">brain-line.svg</td><td class="num">9 (full)</td><td class="mono num">26</td><td>Light mode, ≥100px (splash 168px)</td></tr>
            <tr><td class="mono">brain-line-white.svg</td><td class="num">9 (full)</td><td class="mono num">26</td><td>Dark mode, ≥100px</td></tr>
            <tr><td class="mono">brain-mark.svg</td><td class="num">4 (outer)</td><td class="mono num">46</td><td>Light mode, ≤80px (headers/sidebar 50px, login panel 76px, byline fallback)</td></tr>
            <tr><td class="mono">brain-mark-white.svg</td><td class="num">4 (outer)</td><td class="mono num">46</td><td>Dark mode, ≤80px</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout warn">
        <p><strong>Not two logos.</strong> The split is optical sizing: at 44–76px the 9-contour version collapses into grey, so small sizes swap to the outer 4 contours at a heavier stroke. Pick the variant by rendered size, then by theme. Expose exactly two theme tokens — <code>brainSrc</code> (large) and <code>brainMark</code> (small) — as the source does.</p>
      </div>
      <p>Placement: always <code>center / contain no-repeat</code> in a square box (44 / 50 / 76 / 168px), wordmark in Syne 700 beside it — <span class="mono">gap 8px</span> at header sizes, <span class="mono">gap 14px</span> at 76px, <span class="mono">gap 10px</span> at 44px.</p>
      <p class="gap-note">Superseded — do not use: brain-mark.png, brain-mesh.png, brain-dark.png, brain-light.png, brain-navy.png.</p>
    </section>

    <section class="block" id="interactions">
      <p class="eyebrow">Design system / 07</p>
      <h2 class="title">Interaction &amp; timing</h2>
      <h3 class="title">Navigation model</h3>
      <p><span class="mono">go(screen, replaceStack)</span> pushes the current screen onto a stack unless replacing; back pops it (defaults to <span class="mono">home</span> when the stack is empty) and closes any open overlay first.</p>

      <h3 class="title">Global timings</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Moment</th><th class="num">Duration</th></tr></thead>
          <tbody>
            <tr><td>Splash → login (auto-advance)</td><td class="mono num">1800ms</td></tr>
            <tr><td>Analysing state</td><td class="mono num">1800ms</td></tr>
            <tr><td>Quiz answer feedback</td><td class="mono num">1500ms</td></tr>
            <tr><td>Lesson-complete return to topic</td><td class="mono num">700ms</td></tr>
            <tr><td>Badge toast, after completion</td><td class="mono num">900ms delay</td></tr>
            <tr><td>Toast lifetime</td><td class="mono num">3200ms</td></tr>
            <tr><td>Confetti burst</td><td class="mono num">1000ms</td></tr>
            <tr><td>Reset-password resend countdown</td><td class="mono num">30s, 1s ticks</td></tr>
            <tr><td>Quiz-play timer</td><td class="mono num">15s / question</td></tr>
          </tbody>
        </table>
      </div>

      <h3 class="title">Toast copy (exact strings)</h3>
      <p>Toasts are produced by <span class="mono">flash(text, icon)</span> — icon is a Material Symbols Rounded name. Copy is final, do not paraphrase:</p>
      <ul>
        <li><code>"Link copied"</code></li>
        <li><code>"Saved as a draft"</code></li>
        <li><code>"Pick a time first"</code></li>
        <li><code>"Lesson complete · +20 credits"</code></li>
        <li><code>"Topic complete — new badge earned"</code></li>
        <li><code>"Pick an answer to keep going"</code></li>
        <li><code>"Signed out"</code></li>
      </ul>

      <h3 class="title">Confetti</h3>
      <p>Fires on: path confirmed, quiz finished, topic finished, booking confirmed. <strong>Fully suppressed</strong> when reduced motion is on — do not fall back to a static celebratory state, simply skip it.</p>

      <h3 class="title">Validation</h3>
      <ul>
        <li>Password ≥ 4 characters to sign in; shorter shows the inline error state.</li>
        <li>A time slot must be selected before "Continue to payment" is enabled.</li>
        <li>An answer must be selected before a quiz question can advance — otherwise toast <code>"Pick an answer to keep going"</code>.</li>
      </ul>

      <h3 class="title">Accessibility layer</h3>
      <p>Reachable from the header globe icon and from More → Language and accessibility. Every control below takes effect immediately, no "apply" step:</p>
      <ul>
        <li><strong>High contrast</strong> — swaps <code>line</code>, <code>lineStrong</code>, <code>sub</code> to their stronger values (see token tables above).</li>
        <li><strong>Reduced motion</strong> — kills confetti and transitions.</li>
        <li><strong>Type scale</strong> — 3 steps.</li>
        <li><strong>Captions</strong> toggle and <strong>read-aloud</strong> preference.</li>
        <li><strong>Language</strong> selector.</li>
      </ul>
    </section>

    <section class="block" id="state">
      <p class="eyebrow">Design system / 08</p>
      <h2 class="title">State model</h2>
      <p class="section-intro">Session/screen state as used in the prototype — treat this as the shape of your client store, not literal variable names to keep:</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Group</th><th>Keys</th></tr></thead>
          <tbody>
            <tr><td>Navigation</td><td class="mono">screen, stack[], device, theme</td></tr>
            <tr><td>Accessibility</td><td class="mono">hc, reduced, captions, aloudPref, lang, sizeIdx</td></tr>
            <tr><td>Auth</td><td class="mono">email, pass, signingIn, resetSent, resendLeft</td></tr>
            <tr><td>Career quiz</td><td class="mono">qi, answers{}, pickedPath, path, exitModal</td></tr>
            <tr><td>Learning</td><td class="mono">done (topics complete), lessonsDone, topicIdx, lessonIdx</td></tr>
            <tr><td>Quiz play</td><td class="mono">pqi, pqPick, runXp, correct, timerLeft, gameOn</td></tr>
            <tr><td>Credits &amp; mentoring</td><td class="mono">credits, mentorKey, day, slot, payMethod, paying</td></tr>
            <tr><td>Content</td><td class="mono">articleKey, readPct, savedIds, eventKey, registered{}, seatsTaken{}, regBusy</td></tr>
            <tr><td>Notifications</td><td class="mono">unread, readAll, readIds{}, notifsOpen</td></tr>
            <tr><td>Chrome</td><td class="mono">accessOpen, toast, confetti</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout">
        <p><strong>Data-fetch shape for a real build.</strong> Static content lists (<code>QUIZ</code>, <code>PLAY</code>, <code>LESSONS</code>, <code>MENTORS</code>, <code>DAYS</code>, <code>SLOTS</code>, <code>PACKS</code>, articles, events) become API resources. Credits, progress, bookings, registrations and notifications are user-scoped mutations. Every simulated latency in the prototype (<span class="mono">after(...)</span>) marks a place that needs a real loading state — see the per-screen Loading row below for which ones.</p>
      </div>
    </section>

    <section class="block" id="assets">
      <p class="eyebrow">Design system / 09</p>
      <h2 class="title">Assets</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Group</th><th>Files</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>Brand</td><td class="mono">brain-line(-white).svg, brain-mark(-white).svg</td><td><span class="pill both">Final</span></td></tr>
            <tr><td>Texture / gradients</td><td class="mono">grain-soft.png, gradient-*.png, banner-gradient.png, web-login-panel.png</td><td><span class="pill both">Final</span></td></tr>
            <tr><td>Icons</td><td class="mono">mi-*.svg / ic-*.svg</td><td>Reference only — use your codebase's icon library or Material Symbols font</td></tr>
            <tr><td>People &amp; content imagery</td><td class="mono">av-*.png, avatar-*.png, face-*.png, author-devon.png, host-marcus.png, blog-*.png, ev-*.png, article-hero.png, event-banner.png</td><td><span class="pill gap">Placeholder</span> — swap for real photography/illustration</td></tr>
            <tr><td>Fonts</td><td class="mono">Syne, Hanken Grotesk, Material Symbols Rounded (Google Fonts)</td><td>Self-host via your font pipeline — don't rely on the CDN link in production</td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>Avatar assignments in the prototype</strong> — Marina → <code>"MA"</code> monogram, no image · Helena Cho → <code>av-6</code> · Devon Cole → <code>av-5</code> · Angela → <code>av-4</code> · Tomás → <code>av-2</code>.</p>
    </section>

    <hr class="hairline">

    <div id="screens-intro">
      <p class="eyebrow">Screens</p>
      <h2 class="title">26 screens, three flows</h2>
      <p class="section-intro">Each card below is a complete implementation spec for one <span class="mono">screen</span> value. Fields left blank in the source are marked rather than guessed.</p>
    </div>

    <!-- ============ ONBOARDING ============ -->
    <h3 class="title" style="margin-top:40px;">Onboarding</h3>

    <section class="screen" id="splash">
      <div class="screen-card">
        <div class="screen-head"><h3>01 · Splash</h3><span class="screen-key mono">screen: "splash"</span></div>
        <p class="screen-purpose">Centred brand lock-up over the mesh background, shown once on cold start.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Layout</h4><ul>
            <li>168px brain illustration (<code>brain-line</code> variant)</li>
            <li><code>cortex</code> — Syne 700, 58/64, +0.06em, 0.8px text-stroke</li>
            <li>"The next step towards your future" — 17/26</li>
          </ul></div>
          <div class="spec-field"><h4>Interaction</h4><ul>
            <li>Auto-advances to <b>login</b> after <b>1800ms</b></li>
            <li>Tap anywhere to skip immediately</li>
          </ul></div>
          <div class="spec-field"><h4>Background</h4><ul>
            <li><code>splashBg</code> — grain over theme mesh, see Backgrounds above</li>
          </ul></div>
          <div class="spec-field"><h4>Accessibility</h4><ul>
            <li>No confetti/motion here regardless of the reduced-motion setting — this screen is a static hold, not an animation</li>
            <li class="gap-note">Screen-reader announcement on entry not specified in source</li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="login">
      <div class="screen-card">
        <div class="screen-head"><h3>02 · Login</h3><span class="screen-key mono">screen: "login"</span></div>
        <p class="screen-purpose">Email + password sign-in, with a Google button and a link to account creation and password reset.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Layout — mobile</h4><ul>
            <li>Form directly on the frame background (no split panel)</li>
          </ul></div>
          <div class="spec-field"><h4>Layout — web</h4><ul>
            <li>Split: left brand panel (76px brain + Syne 700 56/60 −0.02em wordmark, headline, 3 benefit chips); right form column</li>
          </ul></div>
          <div class="spec-field full"><h4>Fields &amp; controls</h4><ul>
            <li>Email, password (show/hide toggle)</li>
            <li>"Continue with Google"</li>
            <li>"Forgot your password?" → <b>forgot</b></li>
            <li>"Create an account" link</li>
          </ul></div>
          <div class="spec-field"><h4>Validation</h4><ul>
            <li>Any syntactically-plausible email + password ≥ 4 chars → success</li>
            <li>Shorter password → inline error state (see <code>errBg</code>/<code>errInk</code>)</li>
          </ul></div>
          <div class="spec-field"><h4>States</h4><ul>
            <li><b>Loading</b> — submit button shows busy label "Signing you in", disabled</li>
            <li><b>Error</b> — inline banner above the field, field border → <code>errInk</code></li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="forgot">
      <div class="screen-card">
        <div class="screen-head"><h3>03 · Reset password</h3><span class="screen-key mono">screen: "forgot"</span></div>
        <p class="screen-purpose">Single email field; submitting moves to a confirmation state with a resend countdown.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Flow</h4><ul>
            <li>Email field → submit → "sent" state</li>
            <li>Sent state shows a 30s countdown: "Send it again in 0:SS"</li>
            <li>Countdown ticks every 1s; resend re-arms it</li>
          </ul></div>
          <div class="spec-field"><h4>Edge cases</h4><ul>
            <li>Resend tapped before countdown ends — <span class="gap-note">behaviour not specified; recommend disabling the resend control until 0:00</span></li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="quizIntro">
      <div class="screen-card">
        <div class="screen-head"><h3>04 · Career quiz — intro</h3><span class="screen-key mono">screen: "quizIntro"</span></div>
        <p class="screen-purpose">Sets expectations before the 5-question quiz: time cost, what the output looks like, and that the pick is changeable later.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Layout</h4><ul>
            <li>Hero card over the mesh background</li>
            <li>Title, three benefit rows (icon + line), "about five minutes" meta</li>
            <li>Primary CTA "Begin", secondary "Maybe later" → <b>home</b></li>
          </ul></div>
          <div class="spec-field"><h4>Copy (exact)</h4><ul>
            <li>"Stop any time — we save your place."</li>
            <li>"You'll see four directions, ranked by fit."</li>
            <li>"You can change your pick later in settings."</li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="quizQ">
      <div class="screen-card">
        <div class="screen-head"><h3>05 · Career quiz — question</h3><span class="screen-key mono">screen: "quizQ"</span></div>
        <p class="screen-purpose">One question per screen, single-select answers, linear progress.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Layout</h4><ul>
            <li>Progress bar + "Question N of M" counter</li>
            <li>Question text, single-select answer rows</li>
            <li>Footer: Back / Next — last question's Next reads "See my results"</li>
          </ul></div>
          <div class="spec-field"><h4>Interaction</h4><ul>
            <li>Exiting mid-quiz opens a confirm modal — <b>Resume</b> or <b>Discard</b> (discard saves a draft, toast "Saved as a draft")</li>
            <li>Advancing without a selection → toast "Pick an answer to keep going"</li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="analyzing">
      <div class="screen-card">
        <div class="screen-head"><h3>06 · Analysing</h3><span class="screen-key mono">screen: "analyzing"</span></div>
        <p class="screen-purpose">Indeterminate processing state between the quiz and its results.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Behaviour</h4><ul>
            <li>Indeterminate spinner/progress for a fixed <b>1800ms</b>, then auto-advances to <b>results</b></li>
            <li>In a real build this is where the scoring request actually resolves — treat 1800ms as a minimum hold, not a fixed delay, so a slow response doesn't get masked</li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="results">
      <div class="screen-card">
        <div class="screen-head"><h3>07 · Results</h3><span class="screen-key mono">screen: "results"</span></div>
        <p class="screen-purpose">Presents three (README) / four (token data — <code>PATHS</code> has 4 entries) recommended career paths as selectable cards.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Interaction</h4><ul>
            <li>Selecting + confirming a path: sets <code>path</code>, fires confetti, shows toast "Your plan is ready", then routes to <b>home</b></li>
          </ul></div>
          <div class="spec-field"><h4>Accessibility</h4><ul>
            <li>Confetti suppressed under reduced motion — toast still fires</li>
          </ul></div>
        </div>
      </div>
    </section>

    <!-- ============ CORE ============ -->
    <h3 class="title" style="margin-top:48px;">Core</h3>

    <section class="screen" id="home">
      <div class="screen-card">
        <div class="screen-head"><h3>08 · Dashboard</h3><span class="screen-key mono">screen: "home"</span></div>
        <p class="screen-purpose">Home base after onboarding: progress, a resumable lesson, and quick links into the rest of the app.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Layout</h4><ul>
            <li>Greeting header</li>
            <li>Resume-lesson card with a progress meter</li>
            <li>2×2 tile grid of quick links</li>
            <li>Stats row: "3 of 8 topics", "6-day streak" — <b>counts and labels must not wrap</b></li>
            <li>Notifications entry point</li>
          </ul></div>
          <div class="spec-field"><h4>State variants</h4><ul>
            <li><b>Before quiz confirmed</b> — quiz tile is live; three other tiles render locked (lock badge)</li>
            <li><b>Locked tile tapped</b> — explanatory toast, no navigation</li>
            <li><b>After quiz confirmed</b> — all four tiles unlocked, resume-lesson card populated</li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="learn">
      <div class="screen-card">
        <div class="screen-head"><h3>09 · Learning topics</h3><span class="screen-key mono">screen: "learn"</span></div>
        <p class="screen-purpose">All 8 topics with status, each tinted from its colour family.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Content</h4><ul>
            <li>8 rows, status one of <b>done / in progress / not started</b></li>
            <li>Row tint = the topic's assigned colour family (see Colour families)</li>
          </ul></div>
          <div class="spec-field"><h4>Edge cases</h4><ul>
            <li>Search/filter empty result — <span class="gap-note">empty-state copy not specified in source; write one consistent with the app's tone (e.g. "No topics match")</span></li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="topic">
      <div class="screen-card">
        <div class="screen-head"><h3>10 · Topic detail</h3><span class="screen-key mono">screen: "topic"</span></div>
        <p class="screen-purpose">Lesson list for one topic with a progress meter.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Content</h4><ul>
            <li>Per-lesson state indicator (done / current / locked)</li>
            <li>Topic-level progress meter at top</li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="lesson">
      <div class="screen-card">
        <div class="screen-head"><h3>11 · Lesson</h3><span class="screen-key mono">screen: "lesson"</span></div>
        <p class="screen-purpose">The reading/viewing surface for one lesson.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Interaction</h4><ul>
            <li>Completing: awards <b>+20 credits</b>, marks the lesson done, returns to <b>topic</b> after <b>700ms</b></li>
            <li>Finishing the last lesson in a topic additionally fires confetti + a badge toast, <b>900ms</b> after completion</li>
          </ul></div>
          <div class="spec-field"><h4>Content controls</h4><ul>
            <li>Captions toggle and read-aloud preference apply here (accessibility layer)</li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="quizzes">
      <div class="screen-card">
        <div class="screen-head"><h3>12 · Quizzes</h3><span class="screen-key mono">screen: "quizzes"</span></div>
        <p class="screen-purpose">Entry point into credit-earning quizzes, plus a referral card.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Content</h4><ul>
            <li>Playable quiz cards (see <code>QUIZ</code> data)</li>
            <li>Invite card — tapping copies a link, toast "Link copied"</li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="quizPlay">
      <div class="screen-card">
        <div class="screen-head"><h3>13 · Quiz in play</h3><span class="screen-key mono">screen: "quizPlay"</span></div>
        <p class="screen-purpose">Timed multiple-choice quiz runner (see <code>PLAY</code> data).</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Timing</h4><ul>
            <li><b>15s</b> countdown per question</li>
            <li>Answer feedback shown for <b>1500ms</b> before advancing</li>
          </ul></div>
          <div class="spec-field"><h4>Scoring</h4><ul>
            <li>Correct answer: <b>+15 XP</b>, or <b>+20 XP</b> with the streak bonus (<code>gameOn</code>) active</li>
          </ul></div>
          <div class="spec-field"><h4>Edge case</h4><ul>
            <li>Timer expires with no answer — <span class="gap-note">scored-as-wrong vs. re-prompt not specified; confirm with product before building</span></li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="quizDone">
      <div class="screen-card">
        <div class="screen-head"><h3>14 · Quiz results</h3><span class="screen-key mono">screen: "quizDone"</span></div>
        <p class="screen-purpose">Score summary with a replay path.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Content</h4><ul>
            <li>Score, accuracy %, credits earned this run</li>
            <li>"Play again" → restarts <b>quizPlay</b> with a fresh run</li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="mentors">
      <div class="screen-card">
        <div class="screen-head"><h3>15 · Mentoring</h3><span class="screen-key mono">screen: "mentors"</span></div>
        <p class="screen-purpose">Browsable list of bookable mentors (see <code>MENTORS</code> data).</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Card content</h4><ul>
            <li>Photo, name, role, rating, price shown in <b>both</b> currency and credits</li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="mentor">
      <div class="screen-card">
        <div class="screen-head"><h3>16 · Mentor profile</h3><span class="screen-key mono">screen: "mentor"</span></div>
        <p class="screen-purpose">One mentor's detail, leading into scheduling.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Content</h4><ul>
            <li>Bio, rating, price</li>
            <li>CTA "Schedule" → <b>sched</b></li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="sched">
      <div class="screen-card">
        <div class="screen-head"><h3>17 · Scheduler</h3><span class="screen-key mono">screen: "sched"</span></div>
        <p class="screen-purpose">Day strip + time-slot grid (see <code>DAYS</code>, <code>SLOTS</code> data).</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Validation</h4><ul>
            <li>CTA renders in its disabled-look state until a slot is picked</li>
            <li>Attempting to continue with no slot selected → toast "Pick a time first"</li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="pay">
      <div class="screen-card">
        <div class="screen-head"><h3>18 · Review and pay</h3><span class="screen-key mono">screen: "pay"</span></div>
        <p class="screen-purpose">Booking summary with a card/credits payment toggle.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Content</h4><ul>
            <li>Booking summary (mentor, day, slot)</li>
            <li>Payment method toggle — total renders in currency or credits depending on selection</li>
          </ul></div>
          <div class="spec-field"><h4>States</h4><ul>
            <li><b>Loading</b> — "Confirm and pay" shows busy label "Confirming"</li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="booked">
      <div class="screen-card">
        <div class="screen-head"><h3>19 · Booking confirmed</h3><span class="screen-key mono">screen: "booked"</span></div>
        <p class="screen-purpose">Confirmation state after a successful booking.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Side effects</h4><ul>
            <li>Confetti fires</li>
            <li>If paid in credits: balance is debited immediately</li>
            <li>Adds one unread notification</li>
          </ul></div>
          <div class="spec-field"><h4>Content</h4><ul>
            <li>"Add to calendar" CTA</li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="wallet">
      <div class="screen-card">
        <div class="screen-head"><h3>20 · Credits</h3><span class="screen-key mono">screen: "wallet"</span></div>
        <p class="screen-purpose">Balance and top-up entry point.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Content</h4><ul>
            <li>Balance display</li>
            <li>Credit packs grid (see <code>PACKS</code> data)</li>
            <li>Hint line copy changes based on the current balance — <span class="gap-note">exact copy variants/thresholds not enumerated in source; confirm with product</span></li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="profile">
      <div class="screen-card">
        <div class="screen-head"><h3>21 · More</h3><span class="screen-key mono">screen: "profile"</span></div>
        <p class="screen-purpose">Settings and secondary navigation hub.</p>
        <div class="spec-grid">
          <div class="spec-field full"><h4>Rows (in order)</h4><ul>
            <li>Edit profile</li>
            <li>Credits and wallet → <b>wallet</b></li>
            <li>Language and accessibility → opens the accessibility sheet</li>
            <li>Blog → <b>blog</b></li>
            <li>Events → <b>events</b></li>
            <li>Log out — <b>danger row</b> styling (<code>errInk</code>/<code>errBg</code> family); confirms, then toast "Signed out"</li>
          </ul></div>
        </div>
      </div>
    </section>

    <!-- ============ CONTENT ============ -->
    <h3 class="title" style="margin-top:48px;">Content</h3>

    <section class="screen" id="blog">
      <div class="screen-card">
        <div class="screen-head"><h3>22 · Blog</h3><span class="screen-key mono">screen: "blog"</span></div>
        <p class="screen-purpose">Article card grid.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Layout</h4><ul>
            <li>Grid rows are equal height — <code>grid-auto-rows: 1fr</code>, do not let taller excerpts stretch one card</li>
            <li>Artwork rendered with <code>object-fit: contain</code> at <b>200px</b> so the full 400×400 illustration is visible, <b>never cropped</b></li>
          </ul></div>
          <div class="spec-field"><h4>Per-card actions</h4><ul>
            <li>Save, share (each ≥44×44 tap target per the global rule)</li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="article">
      <div class="screen-card">
        <div class="screen-head"><h3>23 · Article</h3><span class="screen-key mono">screen: "article"</span></div>
        <p class="screen-purpose">Full article reading view.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Layout</h4><ul>
            <li>Hero image, byline row, body, related CTA</li>
            <li>Byline avatar: author photo, or the small brain mark on a tinted circle when there is no photo on file</li>
          </ul></div>
          <div class="spec-field"><h4>Interaction</h4><ul>
            <li>Read-progress bar is <b>scroll-linked</b>, not a timer — derive <code>readPct</code> from scroll position over content height</li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="events">
      <div class="screen-card">
        <div class="screen-head"><h3>24 · Events</h3><span class="screen-key mono">screen: "events"</span></div>
        <p class="screen-purpose">Event list with registration state visible at a glance.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Row states</h4><ul>
            <li><b>Registered</b> rows get <code>cardAlt</code> background + a <b>1.5px</b> <code>brandText</code> border — this is the only row-level visual state, don't invent a badge on top of it</li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="event">
      <div class="screen-card">
        <div class="screen-head"><h3>25 · Event detail</h3><span class="screen-key mono">screen: "event"</span></div>
        <p class="screen-purpose">Single event with capacity and registration.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Layout</h4><ul>
            <li>Banner rendered with <code>object-fit: contain</code> at <b>240px</b></li>
            <li>Seats-remaining indicator</li>
          </ul></div>
          <div class="spec-field"><h4>Edge case</h4><ul>
            <li>Full event (0 seats) — <span class="gap-note">sold-out treatment not specified; recommend disabling Register with a "Full" label rather than hiding the CTA</span></li>
          </ul></div>
        </div>
      </div>
    </section>

    <section class="screen" id="eventDone">
      <div class="screen-card">
        <div class="screen-head"><h3>26 · Event registered</h3><span class="screen-key mono">screen: "eventDone"</span></div>
        <p class="screen-purpose">Confirmation after registering for an event.</p>
        <div class="spec-grid">
          <div class="spec-field"><h4>Content</h4><ul>
            <li>Confirmation message</li>
            <li>"Add to calendar" CTA</li>
          </ul></div>
        </div>
      </div>
    </section>

    <hr class="hairline" id="overlays">

    <section class="block">
      <p class="eyebrow">Overlays</p>
      <h2 class="title">Not screens — global overlays</h2>
      <p class="section-intro">These render above whatever screen is active and don't participate in the back stack the same way; closing one returns focus to the underlying screen.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Overlay</th><th>Trigger</th><th>Notes</th></tr></thead>
          <tbody>
            <tr><td>Notifications panel</td><td>Header bell icon</td><td>Sets <code>notifsOpen</code>; badge count from <code>unread</code></td></tr>
            <tr><td>Accessibility sheet</td><td>Header globe icon, or More → Language and accessibility</td><td>Every toggle inside applies live — see Interaction &amp; timing above</td></tr>
            <tr><td>Exit-quiz confirm modal</td><td>Leaving <b>quizQ</b> mid-way</td><td>Resume / Discard (discard saves a draft)</td></tr>
            <tr><td>Toast</td><td><code>flash(text, icon)</code></td><td class="mono">3200ms</td></tr>
            <tr><td>Confetti burst</td><td>Path confirmed, quiz finished, topic finished, booking confirmed</td><td class="mono">1000ms — suppressed under reduced motion</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <hr class="hairline">
    <p style="font-family:var(--font-mono); font-size:12px; color:var(--faint);">Source: CORTEX Prototype.dc.html · tok() · renderVals() — Cortex UI design V4</p>

  </main>
</div>

<a href="#overview" class="top-link" id="topLink">Top ↑</a>

`

const SCRIPT = `
(function(){
  var light = {
    bg:"#FFFFFF", card:"#FFFFFF", cardAlt:"#FDFDFF", sheetBg:"#FFFFFF", fieldBg:"#F7F9FE",
    line:"rgba(16,24,40,.10)", lineStrong:"rgba(16,24,40,.18)",
    ink:"#000000", sub:"#4A4F5C", brand:"#000000", brandText:"#000000",
    okInk:"#0F5C43", okBg:"#A5FFDD", okFill:"#000000", terInk:"#14506B",
    errInk:"#8E1F1F", errBg:"#FFE2E2", badgeBg:"#000000", chipBg:"#F3F5FA",
    trackBg:"#EEF1F6", handle:"rgba(0,0,0,.25)", wordmarkInk:"#000000",
    heroG:"#E0AFFF", heroInk:"#000000", heroSub:"#3D4250", heroBtnBg:"#000000", heroBtnInk:"#FFFFFF",
    toastBg:"#000000", toastInk:"#FFFFFF", toastIconInk:"#A5FFDD", warnBg:"#FFE2E2", warnInk:"#8E1F1F"
  };
  var dark = {
    bg:"#0B0B10", card:"#171821", cardAlt:"#1E202B", sheetBg:"#171821", fieldBg:"#13141B",
    line:"rgba(255,255,255,.11)", lineStrong:"rgba(255,255,255,.22)",
    ink:"#FFFFFF", sub:"#A7ABBA", brand:"#5B3E7E", brandText:"#E0AFFF",
    okInk:"#8FE9C6", okBg:"#14342A", okFill:"#A5FFDD", terInk:"#9CD4EC",
    errInk:"#F2B3B3", errBg:"#3A1616", badgeBg:"#E0AFFF", chipBg:"#1E202B",
    trackBg:"#2A2C38", handle:"rgba(255,255,255,.32)", wordmarkInk:"#FFFFFF",
    heroG:"#5B3E7E", heroInk:"#FFFFFF", heroSub:"rgba(255,255,255,.82)", heroBtnBg:"#E0AFFF", heroBtnInk:"#17111F",
    toastBg:"#1E202B", toastInk:"#FFFFFF", toastIconInk:"#A5FFDD", warnBg:"#3A1616", warnInk:"#F2B3B3"
  };
  function renderTokens(obj, mountId){
    var mount = document.getElementById(mountId);
    var html = "";
    Object.keys(obj).forEach(function(k){
      var v = obj[k];
      var isColor = /^#|^rgba?\(/.test(v);
      html += '<div class="token-card">' +
        (isColor ? '<span class="swatch" style="background:'+v+'"></span>' : '<span class="swatch" style="background:transparent;border-style:dashed;"></span>') +
        '<span><span class="tname">'+k+'</span><br><span class="tval">'+v+'</span></span></div>';
    });
    mount.innerHTML = html;
  }
  renderTokens(light, 'tokens-light');
  renderTokens(dark, 'tokens-dark');

  // active nav highlight
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  var targets = links.map(function(a){ return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        var id = '#' + e.target.id;
        links.forEach(function(a){ a.classList.toggle('active', a.getAttribute('href') === id); });
      }
    });
  }, { rootMargin: "-10% 0px -75% 0px" });
  targets.forEach(function(t){ io.observe(t); });

  // back to top
  var topLink = document.getElementById('topLink');
  window.addEventListener('scroll', function(){
    topLink.classList.toggle('show', window.scrollY > 800);
  });
})();
`

export default function PaginaInicial() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLE }} />
      <div dangerouslySetInnerHTML={{ __html: BODY_HTML }} />
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </>
  )
}
