// ---------------------------------------------------------------
// 1. YOUR CONTENT — each disc is one section of the site.
//    `title` is the full name; `short` is the one word printed on the case.
// ---------------------------------------------------------------
// Small pixel icons for the contact page. Each row of text is one row of pixels (# = ink).
const ICONS = {
  mail: [
    "...............",
    "###############",
    "##...........##",
    "#.#.........#.#",
    "#..#.......#..#",
    "#...#.....#...#",
    "#....#...#....#",
    "#.....#.#.....#",
    "#......#......#",
    "#.............#",
    "#.............#",
    "###############",
    "..............."
  ],
  github: [
    ".##.........##.",
    ".###.......###.",
    ".#############.",
    "###############",
    "###############",
    "###..#####..###",
    "###..#####..###",
    "###############",
    "###############",
    ".#############.",
    "..###########..",
    "....#######....",
    "..............."
  ],
  linkedin: [
    ".#############.",
    "###############",
    "###############",
    "###..##########",
    "###..##########",
    "###############",
    "###..#......###",
    "###..#..##..###",
    "###..#..##..###",
    "###..#..##..###",
    "###..#..##..###",
    "###############",
    ".#############."
  ]
};
function icon(name, label) {
  const rows = ICONS[name];
  let rects = "";
  rows.forEach((row, y) => {
    for (const m of row.matchAll(/#+/g)) rects += `<rect x="${m.index}" y="${y}" width="${m[0].length}" height="1"/>`;
  });
  return `<span class="ico"><svg viewBox="0 0 ${rows[0].length} ${rows.length}" role="img" aria-label="${label}" shape-rendering="crispEdges" fill="currentColor">${rects}</svg></span>`;
}

const DISCS = [
  {
    no: "01", title: "About me", short: "About", sub: "The debut album",
    html: `
      <p class="lead">Hi, I'm Hieu.</p>
      <p>I study Computational Data Science (Y2) at The Chinese University of Hong Kong.</p>
      <p>I like building, automating and developing anything AI related.</p>
      <p>I collect CDs, play video games, and I'm an enthusiast of anything tech related.</p>
      <figure class="art">
        <img src="wave.png" width="176" height="116" alt="Pixel art of The Great Wave off Kanagawa by Hokusai">
        <figcaption><i>My favourite art piece.</i></figcaption>
      </figure>`
  },
  {
    no: "02", title: "Education", short: "Study", sub: "The early years",
    html: `
      <ol class="timeline">
        <li><span class="when">2025 to 2028</span><b>The Chinese University of Hong Kong</b>
          BSc in Computational Data Science, Year 2. Minor in Risk Management Science.
          <small>Studying regression, optimization, data structures and programming. A mix of statistics and computer science.</small></li>
        <li><span class="when">High school</span><b>Nguyen Sieu High School, Vietnam</b>
          The Vietnamese programme and A-levels, side by side.
          <small>SAT 1540 · IGCSE 4A* 1A · A-levels 2A* 1A · GPA 9.3</small></li>
      </ol>`
  },
  {
    no: "03", title: "Projects", short: "Builds", sub: "The compilation",
    html: `
      <ol class="timeline">
        <li><span class="when">Jun 2026 to now</span><b>Quill</b>
          Everything I need to find an internship, in one place. It finds jobs, tracks my applications, writes my CVs and cover letters, and helps me prepare for interviews.
          <a href="https://quillcv.vercel.app/?demo=1" target="_blank" rel="noopener">Demo</a></li>
        <li><span class="when">Jun 2026</span><b>ISA website</b>
          The website for CUHK's International Student Association.
          <a href="https://github.com/trihieu0510/isa" target="_blank" rel="noopener">GitHub</a></li>
        <li><span class="when">Jun 2026</span><b>Job watcher</b>
          A bot that checks for new internships in Hong Kong every morning and sends them to my Discord.
          <a href="https://github.com/trihieu0510/hk-job-watcher" target="_blank" rel="noopener">GitHub</a></li>
        <li><span class="when">May to Aug 2026</span><b>Robot arm</b>
          A robot arm that listens to what you say and picks things up.
          <a href="https://github.com/trihieu0510/Summer-Research---VLA-ArmPi-Ultra" target="_blank" rel="noopener">GitHub</a></li>
        <li><span class="when">Mar 2026</span><b>Closing the First Mile</b>
          A map of where Hong Kong could put more recycling bins. Made for CUHK DataHack.
          <a href="https://github.com/trihieu0510/Data-web-final" target="_blank" rel="noopener">GitHub</a></li>
      </ol>`
  },
  {
    no: "04", title: "Career", short: "Work", sub: "Greatest hits",
    html: `
      <ol class="tracks">
        <li><span class="n">1</span><div><p class="head"><b>General Learning</b><i></i><span class="len">2026 to now</span></p>AI Product Intern<p class="what">I speed up humanity's rate of learning with AI.</p></div></li>
        <li><span class="n">2</span><div><p class="head"><b>Department of Systems Engineering and Engineering Management, CUHK</b><i></i><span class="len">2026</span></p>Research Intern<p class="what">I built a voice-controlled vision-language-action robot arm.</p></div></li>
        <li><span class="n">3</span><div><p class="head"><b>International Student Association, CUHK</b><i></i><span class="len">2026 to now</span></p>IT Manager<p class="what">I manage the membership payment system, built the website, and automate repetitive tasks.</p></div></li>
      </ol>`
  },
  {
    no: "05", title: "Skills", short: "Skills", sub: "The instrumental",
    html: `
      <dl class="skills">
        <dt>Code</dt><dd><span>Python</span><span>SQL</span><span>C</span><span>C++</span><span>R</span></dd>
        <dt>Data</dt><dd><span>Pandas</span><span>NumPy</span><span>scikit-learn</span></dd>
        <dt>AI</dt><dd><span>LLM APIs</span><span>Multi-agent pipelines</span><span>Structured JSON output</span><span>OpenCV</span></dd>
        <dt>Web</dt><dd><span>FastAPI</span><span>PostgreSQL</span><span>Supabase</span></dd>
        <dt>Robotics</dt><dd><span>ROS 2</span></dd>
        <dt>Tools</dt><dd><span>Git</span><span>GitHub</span><span>Pytest</span><span>CI</span></dd>
        <dt>Speak</dt><dd><span>Vietnamese (native)</span><span>English (IELTS 8.0)</span></dd>
      </dl>`
  },
  {
    no: "06", title: "Collection", short: "Likes", sub: "The B-sides",
    html: `
      <h2>Albums</h2>
      <div class="covers">
        <figure><a href="https://www.youtube.com/results?search_query=RPT+MCK+HVL" target="_blank" rel="noopener" title="Listen to HVL on YouTube"><img src="covers/hvl.png" width="224" height="224" alt="HVL album cover"></a><figcaption><b>HVL</b>MCK</figcaption></figure>
        <figure><a href="https://www.youtube.com/results?search_query=Daniel+Caesar+NEVER+ENOUGH+full+album" target="_blank" rel="noopener" title="Listen to Never Enough on YouTube"><img src="covers/never.png" width="224" height="224" alt="Never Enough album cover"></a><figcaption><b>Never Enough</b>Daniel Caesar</figcaption></figure>
        <figure><a href="https://www.youtube.com/results?search_query=Ng%E1%BB%8Dt+Ng'bthg+full+album" target="_blank" rel="noopener" title="Listen to Ng'bthg on YouTube"><img src="covers/ngbthg.png" width="224" height="224" alt="Ng'bthg album cover"></a><figcaption><b>Ng'bthg</b>Ngot</figcaption></figure>
        <figure><a href="https://www.youtube.com/results?search_query=Lamp+%E6%81%8B%E4%BA%BA%E3%81%B8+For+Lovers+full+album" target="_blank" rel="noopener" title="Listen to For Lovers on YouTube"><img src="covers/lamp.png" width="224" height="224" alt="For Lovers album cover"></a><figcaption><b>For Lovers</b>Lamp</figcaption></figure>
        <figure><a href="https://www.youtube.com/results?search_query=Joji+Nectar+full+album" target="_blank" rel="noopener" title="Listen to Nectar on YouTube"><img src="covers/nectar.png" width="224" height="224" alt="Nectar album cover"></a><figcaption><b>Nectar</b>Joji</figcaption></figure>
      </div>
      <h2>Films and shows</h2>
      <div class="covers">
        <figure><a href="https://www.imdb.com/title/tt3783958/" target="_blank" rel="noopener" title="La La Land on IMDb"><img src="covers/lalaland.png" width="224" height="336" alt="La La Land poster"></a><figcaption><b>La La Land</b></figcaption></figure>
        <figure><a href="https://www.imdb.com/title/tt2582802/" target="_blank" rel="noopener" title="Whiplash on IMDb"><img src="covers/whiplash.png" width="224" height="336" alt="Whiplash poster"></a><figcaption><b>Whiplash</b></figcaption></figure>
        <figure><a href="https://www.imdb.com/title/tt1160419/" target="_blank" rel="noopener" title="Dune on IMDb"><img src="covers/dune.png" width="224" height="336" alt="Dune poster"></a><figcaption><b>Dune</b></figcaption></figure>
        <figure><a href="https://www.imdb.com/title/tt3901826/" target="_blank" rel="noopener" title="The Breadwinner on IMDb"><img src="covers/breadwinner.png" width="224" height="336" alt="The Breadwinner poster"></a><figcaption><b>The Breadwinner</b></figcaption></figure>
        <figure><a href="https://www.imdb.com/title/tt0898266/" target="_blank" rel="noopener" title="The Big Bang Theory on IMDb"><img src="covers/bigbang.png" width="224" height="336" alt="The Big Bang Theory poster"></a><figcaption><b>The Big Bang Theory</b></figcaption></figure>
      </div>
      <h2>Games</h2>
      <dl class="games">
        <dt>Solo</dt><dd>Dead Cells</dd><dd>Hades I / II</dd><dd>Moonlighter</dd>
        <dt>Competitive</dt><dd>League of Legends</dd><dd>Valorant</dd><dd>Brawl Stars</dd>
      </dl>`
  },
  {
    no: "07", title: "Contact", short: "Hello", sub: "The single",
    html: `
      <ul class="rows contact">
        <li>${icon("mail", "Email")}<div><a href="mailto:ngtrihieu2007@gmail.com">ngtrihieu2007@gmail.com</a></div></li>
        <li>${icon("github", "GitHub")}<div><a href="https://github.com/trihieu0510" target="_blank" rel="noopener">github.com/trihieu0510</a></div></li>
        <li>${icon("linkedin", "LinkedIn")}<div><a href="https://www.linkedin.com/in/nguyentrihieu/" target="_blank" rel="noopener">linkedin.com/in/nguyentrihieu</a></div></li>
      </ul>`
  },
  {
    // The hidden track: its case only appears on the shelf once every other disc has been played.
    no: "08", title: "Hidden track", short: "?", sub: "You found it", hidden: true, guestbook: true,
    html: `
      <p class="lead">Hi, thanks for making it this far.</p>
      <p>I hope this website gives you a better idea of me. It has been my vision ever
      since I wanted to make a page that fully expresses who I am. I hope you enjoyed the whole experience,
      and feel free to drop a note underneath :)</p>
      <p>I'm always open to meeting new people and ideas, so feel free to get in touch with me. (Like, fr.)</p>
      <p class="sign">Hieu</p>
      <blockquote>"[Jazz] is conflict and compromise."<cite>Sebastian, La La Land</cite></blockquote>

      <h2>The mixtape</h2>
      <p class="quiet"><a href="https://music.youtube.com/playlist?list=PLeIGDhOD9r0k" target="_blank" rel="noopener">Open the whole playlist</a></p>
      <ol class="tracks mix">
        <li><span class="n">1</span><div><p class="head"><b><a href="https://www.youtube.com/watch?v=4XKjtyMb_6A&amp;list=PLeIGDhOD9r0k" target="_blank" rel="noopener">Mia &amp; Sebastian's Theme</a></b><i></i><span class="len">Justin Hurwitz</span></p></div></li>
        <li><span class="n">2</span><div><p class="head"><b><a href="https://www.youtube.com/watch?v=pfU0QORkRpY&amp;list=PLeIGDhOD9r0k" target="_blank" rel="noopener">Ylang Ylang EP (Live Session)</a></b><i></i><span class="len">FKJ</span></p></div></li>
        <li><span class="n">3</span><div><p class="head"><b><a href="https://www.youtube.com/watch?v=RkXStDkolwE&amp;list=PLeIGDhOD9r0k" target="_blank" rel="noopener">Cho</a></b><i></i><span class="len">Ngot</span></p></div></li>
        <li><span class="n">4</span><div><p class="head"><b><a href="https://www.youtube.com/watch?v=TH2IZJqNMTI&amp;list=PLeIGDhOD9r0k" target="_blank" rel="noopener">Emily's Song</a></b><i></i><span class="len">Daniel Caesar</span></p></div></li>
        <li><span class="n">5</span><div><p class="head"><b><a href="https://www.youtube.com/watch?v=M_pwXvnAZZo&amp;list=PLeIGDhOD9r0k" target="_blank" rel="noopener">Ocho Rios</a></b><i></i><span class="len">Daniel Caesar</span></p></div></li>
        <li><span class="n">6</span><div><p class="head"><b><a href="https://www.youtube.com/watch?v=Eakt1tkxIXc&amp;list=PLeIGDhOD9r0k" target="_blank" rel="noopener">Loose</a></b><i></i><span class="len">Daniel Caesar</span></p></div></li>
        <li><span class="n">7</span><div><p class="head"><b><a href="https://www.youtube.com/watch?v=EZE62LpaqHg&amp;list=PLeIGDhOD9r0k" target="_blank" rel="noopener">See You Again</a></b><i></i><span class="len">Tyler, The Creator</span></p></div></li>
        <li><span class="n">8</span><div><p class="head"><b><a href="https://www.youtube.com/watch?v=RaaccfAJiOo&amp;list=PLeIGDhOD9r0k" target="_blank" rel="noopener">Toronto 2014</a></b><i></i><span class="len">Daniel Caesar</span></p></div></li>
        <li><span class="n">9</span><div><p class="head"><b><a href="https://www.youtube.com/watch?v=qU9mHegkTc4&amp;list=PLeIGDhOD9r0k" target="_blank" rel="noopener">505</a></b><i></i><span class="len">Arctic Monkeys</span></p></div></li>
        <li><span class="n">10</span><div><p class="head"><b><a href="https://www.youtube.com/watch?v=UnuEzP1rDLY&amp;list=PLeIGDhOD9r0k" target="_blank" rel="noopener">Babydoll</a></b><i></i><span class="len">Dominic Fike</span></p></div></li>
        <li><span class="n">11</span><div><p class="head"><b><a href="https://www.youtube.com/watch?v=1aokooixKIo&amp;list=PLeIGDhOD9r0k" target="_blank" rel="noopener">Sparks</a></b><i></i><span class="len">Coldplay</span></p></div></li>
        <li><span class="n">12</span><div><p class="head"><b><a href="https://www.youtube.com/watch?v=Iy-dJwHVX84&amp;list=PLeIGDhOD9r0k" target="_blank" rel="noopener">Money Trees</a></b><i></i><span class="len">Kendrick Lamar</span></p></div></li>
        <li><span class="n">13</span><div><p class="head"><b><a href="https://www.youtube.com/watch?v=3vEiqil5d3Q&amp;list=PLeIGDhOD9r0k" target="_blank" rel="noopener">Notion</a></b><i></i><span class="len">The Rare Occasions</span></p></div></li>
      </ol>

      <h2>Guestbook</h2>
      <p class="quiet">Only people who found this disc can sign it.</p>
      <form class="guest" id="guestForm">
        <input id="guestName" maxlength="40" placeholder="Your name" aria-label="Your name" required>
        <input id="guestMessage" maxlength="200" placeholder="Leave a note" aria-label="Your note" required>
        <button type="submit">Sign</button>
      </form>
      <p class="quiet" id="guestStatus" aria-live="polite"></p>
      <ul class="guestlist" id="guestList"></ul>`
  }
];

// ---------------------------------------------------------------
// 2. The pixel-art scene. Everything is drawn on a 248x260 canvas
//    and scaled up by a whole number, so every pixel stays sharp.
//    Objects use one fixed 3D projection: depth goes up and to the right.
// ---------------------------------------------------------------
const canvas = document.getElementById("canvas");
const g = canvas.getContext("2d");

// palette: white, black, and four greys for shading
const W = "#ffffff", K = "#111111", G1 = "#ececec", G2 = "#d2d2d2", G3 = "#a3a3a3", G4 = "#5c5c5c";

const F = 0.35;                 // how much depth is squashed on screen
const D = 32;                   // on-screen depth of a case / the reader
const X0 = 50, Y0 = 58;         // top-left corner of the first case
const SW = 12, SH = 92;         // case spine: width, height (cases stand upright)
const PITCH = 11;               // distance between cases: they stand tight together, sharing an edge
const POP = 8;                  // how far a case pops out
const DISC_R = 39;
const RX = 5, RY = 200, RW = 104, RH = 20;          // reader
const WELL = { x: RX + RW / 2 + D / 2, y: RY - D / 2 };   // centre of the reader's top

const caseX = (j) => X0 + j * PITCH;
const px = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };

// A 3D box: front face plus the top and right faces receding up-right.
// topRows / sideCols draw only the near strip of a face (the rest is hidden by a neighbour).
function box(x, y, w, h, d, front, top, side, topRows = d, sideCols = d) {
  topRows = Math.min(d, topRows); sideCols = Math.min(d, sideCols);
  for (let i = 1; i <= sideCols; i++) {                                       // right face
    px(x + w - 1 + i, y - i, 1, h, side);
    px(x + w - 1 + i, y - i + h - 1, 1, 1, K);
    px(x + w - 1 + i, y - i, 1, 1, K);
  }
  if (sideCols === d) px(x + w - 1 + d, y - d, 1, h, K);
  for (let i = 1; i <= topRows; i++) {                                        // top face
    px(x + i, y - i, w, 1, top);
    px(x + i, y - i, 1, 1, K);
    px(x + w - 1 + i, y - i, 1, 1, K);
  }
  if (topRows === d) px(x + d, y - d, w, 1, K);
  px(x, y, w, h, K);                                                          // front face
  px(x + 1, y + 1, w - 2, h - 2, front);
}

// A circle in 3D (a disc, or the reader's well).
// tilt 1 = lying flat, tilt 0 = standing upright inside a case, edge towards you.
// colour(u, v, r) gets coordinates on the circle; clip(depth) can hide the back part.
function circle(cx, cy, R, colour, clip, tilt = 1) {
  cx = Math.round(cx); cy = Math.round(cy);
  const th = (tilt * Math.PI) / 2, sin = Math.sin(th), cos = Math.cos(th);
  // two axes of the circle on screen: one runs into the depth, the other swings from up to sideways
  const ax = F, ay = -F, bx = -sin, by = -cos, det = ax * by - ay * bx;
  const at = (sx, sy) => [(sx * by - sy * bx) / det, (ax * sy - ay * sx) / det];
  const inside = (sx, sy) => {
    const [a, b] = at(sx, sy);
    return a * a + b * b <= R * R && (!clip || clip(a));
  };
  const rx = Math.ceil(R * (F + Math.abs(sin))) + 2, ry = Math.ceil(R * (F + Math.abs(cos))) + 2;
  for (let sy = -ry; sy <= ry; sy++) {
    for (let sx = -rx; sx <= rx; sx++) {
      if (!inside(sx, sy)) continue;
      const edge = !inside(sx - 1, sy) || !inside(sx + 1, sy) || !inside(sx, sy - 1) || !inside(sx, sy + 1);
      const [a, b] = at(sx, sy);
      px(cx + sx, cy + sy, 1, 1, edge ? K : colour(b, a, Math.hypot(a, b)));
    }
  }
}

function drawDisc(cx, cy, angle, clip, tilt = 1) {
  circle(cx + (tilt < 0.5 ? 1 : 0), cy + (tilt < 0.5 ? 0 : 1), DISC_R, () => K, clip, tilt);   // thickness
  circle(cx, cy, DISC_R, (u, v, r) => {
    if (r < 3.5) return K;                              // hole
    if (r < 5) return G3;                               // its ring
    if (r < 11) return W;                               // clear plastic hub
    if (r < 12.5) return G3;                            // where the silver begins
    if (r > DISC_R - 2.5) return G1;                    // clear outer rim
    let a = (Math.atan2(v, u) - angle) % Math.PI;       // silver, with two opposite streaks of light
    if (a < 0) a += Math.PI;
    const d = Math.min(a, Math.PI - a), across = Math.abs(a - Math.PI / 2);
    return d < 0.13 ? W : d < 0.3 ? G1 : across < 0.1 ? G1 : G2;
  }, clip, tilt);
}

// 3x5 pixel letters and digits for the spines and the reader display
const FONT = {
  0: "111101101101111", 1: "010110010010111", 2: "111001111100111", 3: "111001111001111", 4: "101101111001001",
  5: "111100111001111", 6: "111100111101111", 7: "111001001001001", 8: "111101111101111", 9: "111101111001111",
  A: "010101111101101", B: "110101110101110", C: "011100100100011", D: "110101101101110", E: "111100110100111",
  F: "111100110100100", G: "011100101101011", H: "101101111101101", I: "111010010010111", J: "001001001101010",
  K: "101101110101101", L: "100100100100111", M: "101111111101101", N: "110101101101101", O: "010101101101010",
  P: "110101110100100", Q: "010101101111011", R: "110101110101101", S: "011100010001110", T: "111010010010010",
  U: "101101101101111", V: "101101101101010", W: "101101111111101", X: "101101010101101", Y: "101101010010010",
  Z: "111001010100111", "?": "111001011000010"
};
// plot(n, col, row) is called for every lit pixel of character number n
function glyphs(str, plot) {
  [...str.toUpperCase()].forEach((ch, n) => {
    const bits = FONT[ch];
    if (bits) for (let k = 0; k < 15; k++) if (bits[k] === "1") plot(n, k % 3, (k / 3) | 0);
  });
}
const text = (str, x, y, c) => glyphs(str, (n, col, row) => px(x + n * 4 + col, y + row, 1, 1, c));

// Every case has its own spine, like a collection built up over time.
//   paper / ink: the two colours    short: how much lower than a standard case it stands
//   rule, band, edge, low: small design differences (see drawCase)
// The spines of seven music albums. Every jewel case is the same size; only the paper inside differs.
//   paper / ink: the two colours     mark: a small solid block, like a record label's logo
//   low: the mark sits at the bottom instead of the top     rule, band, stripes, dots: small decorations
const SPINES = [
  { paper: W,  ink: K, mark: true },
  { paper: K,  ink: W, stripes: true },
  { paper: G2, ink: K, mark: true, low: true },
  { paper: W,  ink: K, rule: true, band: true },
  { paper: G4, ink: W, mark: true },
  { paper: W,  ink: K, mark: true, low: true, dots: true },
  { paper: G1, ink: K, rule: true, stripes: true }
];
const HIDDEN_SPINE = { paper: K, ink: W };        // the hidden disc is solid black

// One jewel case seen from its spine: clear plastic at the top and bottom, and in between a strip
// of paper with the name running down it.
function drawCase(j, pop) {
  const d = DISCS[j], st = d.hidden ? HIDDEN_SPINE : SPINES[j % SPINES.length];
  const x = caseX(j) - pop, y = Y0 + pop, in0 = y + 4, in1 = y + SH - 4;      // the paper runs from in0 to in1
  const last = j + 1 >= DISCS.length || !onShelf(j + 1);
  // the top always shows a little; the side shows only as far as the case is pulled out, so it stops at the next case
  box(x, y, SW, SH, D, st.paper, G1, G2, 2 + pop, last ? 3 + pop : pop);
  if (pop && !last) px(x + SW - 1 + pop, y - pop, 1, SH, K);                  // a black edge where the side meets the next case
  px(x + 1, y + 1, SW - 2, 2, W); px(x + 1, y + 3, SW - 2, 1, G3);            // clear plastic ends
  px(x + 1, in1 + 1, SW - 2, 2, W); px(x + 1, in1, SW - 2, 1, G3);
  px(x + 3, y + 1, 1, 2, G2); px(x + SW - 4, y + 1, 1, 2, G2);                // the little teeth that hold the paper
  px(x + 3, in1 + 1, 1, 2, G2); px(x + SW - 4, in1 + 1, 1, 2, G2);

  const top = st.mark && !st.low ? 8 : st.rule ? 5 : 3;                       // how far down the name starts
  if (st.mark) px(x + 1, st.low ? in1 - 5 : in0, SW - 2, 5, st.ink);
  if (st.rule) px(x + 1, in0 + 2, SW - 2, 1, st.ink);
  glyphs(d.short, (n, col, row) => px(x + 3 + (4 - row), in0 + top + n * 4 + col, 1, 1, st.ink));   // name, top to bottom

  const far = st.low ? in0 + 44 : in1 - 14;                                   // decorations sit at the other end
  if (st.band) px(x + 1, far, SW - 2, 8, st.ink);
  if (st.stripes) { px(x + 1, far + 8, SW - 2, 1, st.ink); px(x + 1, far + 10, SW - 2, 1, st.ink); }
  if (st.dots) for (let k = 0; k < 4; k++) px(x + 3 + k * 2, far + 2, 1, 1, st.ink);
}

// The shelf: a box open at the front, with the cases standing side by side.
function drawRack(pops) {
  const inner = Math.round(slots * PITCH) - (PITCH - SW);
  const left = X0 - 5, width = inner + 12, top = Y0 - 6, bottom = Y0 + SH + 1, tall = bottom - top - 4;
  box(left, bottom, width, 4, D, G1, G2, G2);                         // bottom board
  px(X0 - 1, top + 4, inner + 4, tall, G3);                           // shadow inside
  px(left, top + 4, 4, tall, K);                                      // left wall
  px(left + 1, top + 4, 2, tall, G1);
  box(left + width - 4, top + 4, 4, tall, D, G1, W, G2);              // right wall
  DISCS.map((_, j) => j).filter(onShelf).sort((a, b) => pops[a] - pops[b] || a - b)   // popped-out cases are drawn last
    .forEach((j) => drawCase(j, pops[j]));
  box(left, top, width, 4, D, G1, W, G2);                             // top board

  // wood grain: faint lines along the top board and down the side panel
  for (const [i, a, len] of [[5, 8, 30], [5, 52, 24], [11, 20, 40], [17, 6, 22], [17, 44, 34], [23, 14, 50], [28, 30, 26]])
    px(left + i + a, top - i, Math.min(len, width - 2 - a), 1, G2);
  const sx = left + width - 1, sy = top + 4;                           // front top corner of the side panel
  for (const [i, a, len] of [[5, 6, 30], [5, 50, 36], [10, 20, 48], [15, 2, 26], [15, 40, 44], [21, 12, 60], [26, 4, 30], [26, 48, 38]])
    px(sx + i, sy - i + a, 1, len, G3);

  // stickers on the side panel. (i, v) = how far back and how far down; they lean with the panel.
  const stick = (rows, i0, v0, colours) => rows.forEach((row, r) => [...row].forEach((ch, c) => {
    if (colours[ch]) px(sx + i0 + c, sy - (i0 + c) + v0 + r, 1, 1, colours[ch]);
  }));
  // shaped stickers lean less than the panel really does, or they would smear into streaks
  // Each is drawn twice: first a pixel bigger in black, for the outline, then in its own colours.
  const shape = (rows, i0, v0, colours) => [true, false].forEach((outline) => rows.forEach((row, r) => [...row].forEach((ch, c) => {
    const across = Math.round(c * 0.8);
    if (!colours[ch]) return;
    const x = sx + i0 + across, y = sy - i0 - Math.round(across * 0.55) + v0 + r;
    if (outline) px(x - 1, y - 1, 3, 3, K); else px(x, y, 1, 1, colours[ch]);
  })));
  shape(STICKERS.record, 11, 12, { "#": K, w: W });
  shape(STICKERS.star, 4, 30, { "#": W });
  shape(STICKERS.heart, 18, 50, { "#": G4, w: W });
  shape(STICKERS.bolt, 6, 54, { "#": G1 });
  const pill = Array.from({ length: 9 }, (_, r) => (r === 0 || r === 8 ? ".." + "#".repeat(15) + ".." : r === 1 || r === 7 ? ".#" + "w".repeat(15) + "#." : "#" + "w".repeat(17) + "#"));
  stick(pill, 7, 78, { "#": K, w: W });
  glyphs("JAZZ", (n, col, row) => { const c = 2 + n * 4 + col; px(sx + 7 + c, sy - (7 + c) + 80 + row, 1, 1, K); });

  drawStack(left, top);
}

const STICKERS = {
  record: [
    "....#####....",
    "..#########..",
    ".###########.",
    ".###########.",
    "#####www#####",
    "####ww#ww####",
    "#####www#####",
    ".###########.",
    ".###########.",
    "..#########..",
    "....#####...."
  ],
  star: [
    "......#......",
    "......#......",
    ".....###.....",
    ".....###.....",
    "#############",
    ".###########.",
    "..#########..",
    "...#######...",
    "...#######...",
    "..####.####..",
    "..###...###..",
    ".##.......##."
  ],
  heart: [
    ".###...###.",
    "#####.#####",
    "##w########",
    "#w#########",
    "###########",
    ".#########.",
    "..#######..",
    "...#####...",
    "....###....",
    ".....#....."
  ],
  bolt: [
    "....####",
    "...####.",
    "..####..",
    ".####...",
    "#######.",
    "...####.",
    "..####..",
    ".####...",
    "####....",
    "###.....",
    "##......",
    "#......."
  ]
};

// Two albums left lying on top of the shelf, spines facing you, with a loose disc on top of them.
function drawStack(left, top) {
  const flat = (x, y, paper, ink, mark) => {
    const w = 84;
    box(x, y, w, 8, 28, paper, G1, G2);
    px(x + 1, y + 1, 3, 6, W); px(x + 4, y + 1, 1, 6, G3);             // clear plastic ends
    px(x + w - 4, y + 1, 3, 6, W); px(x + w - 5, y + 1, 1, 6, G3);
    if (mark) px(x + w - 16, y + 2, 8, 4, ink);                        // a small block where a label's logo would be
    else { px(x + 8, y + 3, 14, 1, ink); px(x + 8, y + 5, 14, 1, ink); }   // or a pair of thin lines
    return [x + w / 2 + 14, y - 14];                                   // the middle of its top
  };
  flat(left + 4, top - 10, K, W, false);
  const [cx, cy] = flat(left + 9, top - 20, W, K, true);
  drawDisc(cx - 2, cy, 0.5);
}

// A small picture made of rows of characters: each character is one pixel, "." is empty.
function sprite(rows, x, y, colours, flip = false) {
  rows.forEach((row, r) => [...row].forEach((ch, c) => {
    if (colours[ch]) px(x + (flip ? row.length - 1 - c : c), y + r, 1, 1, colours[ch]);
  }));
}
// Thin lines that sit straight on the page background (the wires, the headphone band) are black
// with the lights on and white with the lights off, so they never disappear.
const line = () => (document.documentElement.classList.contains("dark") ? W : K);
const lineCore = () => (document.documentElement.classList.contains("dark") ? K : W);

// Turns a list of points along a curve into a clean line of pixels: repeats are dropped, and so is
// any pixel that only makes an L-shaped kink between its neighbours (those are what make a line look wobbly).
function tidy(points) {
  const once = points.filter((p, i) => i === 0 || p[0] !== points[i - 1][0] || p[1] !== points[i - 1][1]);
  const out = [];
  once.forEach((p, i) => {
    const a = out[out.length - 1], b = once[i + 1];
    const kink = a && b && Math.abs(a[0] - b[0]) === 1 && Math.abs(a[1] - b[1]) === 1 && (p[0] === a[0] || p[1] === a[1]) && (p[0] === b[0] || p[1] === b[1]);
    if (!kink) out.push(p);
  });
  return out;
}

// A cable: a thin line. It is given as a list of curves, each one
// [x0, y0, x1, y1, x2, y2, x3, y3]: from (x0, y0) to (x3, y3), bent towards the two points in between.
function cable(...curves) {
  const pts = [];
  for (const [x0, y0, x1, y1, x2, y2, x3, y3] of curves) for (let k = 0; k <= 160; k++) {
    const t = k / 160, u = 1 - t;
    pts.push([Math.round(u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3),
              Math.round(u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3)]);
  }
  tidy(pts).forEach(([x, y]) => px(x, y, 1, 1, line()));
}

// A pair of old-style headphones, about as big as a CD, lying on the table to the right of the player
// and plugged in through a small DAC: a bare metal strip, and at each end a round foam pad with a small
// hub in the middle of its outer side, where the strip is fixed. A thin wire runs to both pads.
const RED = "#e5332a";            // the one coloured pixel on the page: the DAC's light

// A short drum lying on its side, turned towards you so its round end looks round.
// (cx, cy) is the middle of its far end, R its radius, T its thickness;
// side(sy) and face(r, sx, sy) give the colours of the curved side and of the round end.
// Normally the round end you see is on the right; with flip it is on the left (a mirror image).
function drum(cx, cy, R, T, side, face, flip = false) {
  const where = (sx, sy) => Math.hypot(sx, sy + sx * 0.1);              // distance from the middle of a disc
  const slice = (sx, sy) => { for (let d = T; d >= 0; d--) if (where(sx - d, sy) <= R) return d; return -1; };
  const reach = R + 2, tall = Math.ceil(R * 1.1) + 2;
  for (let sy = -tall; sy <= tall; sy++) for (let sx = -reach; sx <= reach + T; sx++) {
    const d = slice(sx, sy);
    if (d < 0) continue;
    const outline = slice(sx - 1, sy) < 0 || slice(sx + 1, sy) < 0 || slice(sx, sy - 1) < 0 || slice(sx, sy + 1) < 0;
    const rim = d === T && (where(sx - T - 1, sy) > R || where(sx - T, sy - 1) > R || where(sx - T, sy + 1) > R);   // the edge between the side and the round end
    px(cx + (flip ? -sx : sx), cy + sy, 1, 1, outline || rim ? K : d === T ? face(where(sx - T, sy), sx, sy) : side(sy));
  }
}

function drawHeadphones() {
  const LX = 171, RX2 = 202, HY = RY + 50, PAD = 12, DEEP = 7, THIN = 4, HUB = 4;   // the inner end of each pad (left pad: its right; right pad: its left); the table under them; pad radius and thickness; hub radius
  const cy = HY - PAD;
  // the plug, pushed right into the side of the player: socket, black body, then the wire to the DAC
  px(113, RY + 3, 1, 9, K);
  px(114, RY + 4, 7, 7, K); px(115, RY + 5, 5, 1, G4);
  px(121, RY + 6, 2, 3, G4);
  cable([123, RY + 7, 128, RY + 8, 118, RY + 16, 124, RY + 18]);       // into the near end of the DAC
  cable([147, RY + 16, 152, RY + 19, 150, RY + 28, 136, RY + 29],      // out of its far end, curving back,
        [136, RY + 29, 100, RY + 30, 62, RY + 26, 32, RY + 31],        // all the way along the front of the player,
        [32, RY + 31, 6, RY + 35, 8, RY + 52, 36, RY + 50],            // round in a turn,
        [36, RY + 50, 70, RY + 48, 100, RY + 57, 128, RY + 54]);       // and back to where it splits in two
  px(127, RY + 53, 3, 3, line());
  box(123, RY + 16, 20, 5, 5, G1, W, G2);                              // the DAC, with a blinking light
  px(129, RY + 18, 10, 1, G3);
  px(125, RY + 18, 1, 1, calm || performance.now() % 1600 < 800 ? RED : G4);

  // The metal strip lies flat on the table: a round loop from the hub of the left pad, away from you, and back
  // to the hub of the right pad. It is worked out on the table top (across, back) and then drawn in perspective:
  // an arm up from the left hub, one big rounded curve, and a short hook in to the right hub.
  const hl = LX - THIN - 1, hr = RX2 + DEEP + 1;                       // the two hubs
  const OUT_L = 14, OUT_R = 15, RISE = 50, HOOK = 24, ROUND = 70;      // how far the loop stands out from the hubs; depth of the left arm and of the right hook; depth of the curve
  const flat = [];
  // left arm: it leaves the hub leaning just enough that on screen it rises straight up over the top of the pad, then eases into the curve
  for (let j = 0; j <= 80; j++) {
    const t = j / 80, u = 1 - t, b1 = 3 * u * u * t, b2 = 3 * u * t * t, b3 = t * t * t;
    flat.push([hl - (30 * F) * b1 - OUT_L * b2 - OUT_L * b3, 30 * b1 + 34 * b2 + RISE * b3]);
  }
  const m = (hl - OUT_L + hr + OUT_R) / 2, w = (hr + OUT_R - hl + OUT_L) / 2;
  for (let j = 1; j <= 400; j++) { const t = Math.PI * j / 400; flat.push([m - w * Math.cos(t), RISE + (HOOK - RISE) * j / 400 + ROUND * Math.sin(t)]); }   // the curve
  for (let j = 1; j <= 60; j++) { const t = Math.PI / 2 * (1 - j / 60); flat.push([hr + OUT_R * Math.sin(t), HOOK - HOOK * Math.cos(t)]); }   // right hook
  const strip = tidy(flat.map(([across, back], i) => [Math.round(across + back * F), Math.round(cy - back * F), i * 320 / (flat.length - 1)]));
  const metal = (part) => {
    const arm = (k) => k < 80 || k > 240;                              // the lower part at each end is an arm; the top is a bare, thinner strip
    strip.forEach(([x, y, k]) => { if (part(k) && !arm(k)) px(x, y, 2, 2, line()); });
    strip.forEach(([x, y, k]) => { if (part(k) && arm(k)) px(x - 1, y - 1, 3, 3, line()); });     // arms: an edge
    strip.forEach(([x, y, k]) => { if (part(k) && arm(k)) px(x, y, 1, 1, lineCore()); });              // round a core of the other colour
  };
  metal(() => true);

  // White foam pads, mirror images of each other and toed in, so you see the outer side of each one:
  // a round face with a small grey hub in the middle, where the band and the wire are fixed.
  const foamSide = (sy) => (sy > PAD * 0.35 ? G2 : sy > -PAD * 0.3 ? G1 : W), foamFace = () => W, hubColour = () => G4;
  drum(LX, cy, PAD, THIN, foamSide, foamFace, true);                   // the left pad is turned less, so it looks thinner
  drum(RX2, cy, PAD, DEEP, foamSide, foamFace);
  metal((k) => k < 70 || k > 250);                                     // the ends of the band lie over the pads
  cable([128, RY + 54, 142, RY + 56, 164, RY + 59, 166, RY + 52],             // one wire runs along the front
        [166, RY + 52, 166, RY + 48, 166, RY + 43, 166, RY + 38]);            // and straight up to the left hub, in the line of the band
  cable([128, RY + 54, 146, RY + 59, 176, RY + 59, 188, RY + 58],             // the other does the same
        [188, RY + 58, 198, RY + 56, 189, RY + 46, 195, RY + 42],
        [195, RY + 42, 199, RY + 40, 204, RY + 39, 209, RY + 38]);            // to the right hub
  drum(LX - THIN, cy, HUB, 2, hubColour, hubColour, true);
  drum(RX2 + DEEP, cy, HUB, 2, hubColour, hubColour);
}

// The CD player: a top-loading deck with a platter, a display, transport buttons and a volume knob.
function drawReader(display, ledOn, now = 0) {
  px(RX + 6, RY + RH, 10, 2, K); px(RX + RW - 16, RY + RH, 10, 2, K);        // feet
  box(RX, RY, RW, RH, D, G1, W, G2);

  // side: cooling slots that follow the perspective
  for (let k = 0; k < 4; k++) for (let i = 9; i < 25; i++) px(RX + RW - 1 + i, RY - i + 5 + k * 3, 1, 1, G4);

  // top: hinge blocks at the back, then the platter well
  px(RX + D + 16, RY - D - 2, 14, 2, K); px(RX + D + RW - 32, RY - D - 2, 14, 2, K);
  circle(WELL.x, WELL.y, DISC_R + 4, (u, v, r) =>                      // an empty tray: a pale recess with a spindle in the middle
    (r > DISC_R + 1 ? G1 : r > DISC_R ? G4 : r > DISC_R - 3 ? (v > 0 ? G2 : W) : r < 2.5 ? K : r < 6 ? G2 : r < 7.2 ? G4 : W));

  // front: a darker base strip, the display, three transport buttons, a light and a volume knob
  px(RX + 1, RY + RH - 4, RW - 2, 3, G2);
  px(RX + 1, RY + RH - 5, RW - 2, 1, G3);
  px(RX + 5, RY + 3, 46, 11, K);                                       // display window
  px(RX + 6, RY + 4, 44, 9, G4);
  px(RX + 7, RY + 5, 42, 7, K);
  if (display) {
    text(display, RX + 9, RY + 6, W);
    for (let k = 0; k < 3; k++) px(RX + 43 + k * 2, RY + 10 - k * 2, 1, 1 + k * 2, G3);   // level bars
  } else if (calm) for (let k = 0; k < 2; k++) px(RX + 9 + k * 4, RY + 8, 3, 1, G4);
  else {                                                               // nothing loaded: a message scrolls past
    const msg = touch ? "TAP A DISC" : "PICK A DISC";
    g.save(); g.beginPath(); g.rect(RX + 7, RY + 5, 42, 7); g.clip();
    text(msg, RX + 49 - Math.floor(now / 90) % (msg.length * 4 + 42), RY + 6, G2);
    g.restore();
  }
  const icons = [["..#", ".##", "###", ".##", "..#"], ["#..", "##.", "###", "##.", "#.."], ["#.#", "#.#", "#.#", "#.#", "#.#"]];
  icons.forEach((rows, k) => {                                         // previous, play, pause
    const bx = RX + 55 + k * 10;
    px(bx, RY + 4, 8, 9, K); px(bx + 1, RY + 5, 6, 7, W);
    px(bx + 1, RY + 11, 6, 1, G2);
    rows.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === "#") px(bx + 2 + x + (k === 2 ? 0 : 0), RY + 6 + y, 1, 1, K); }));
  });
  px(RX + 86, RY + 4, 3, 3, K); px(RX + 87, RY + 5, 1, 1, ledOn ? K : W);    // light
  // volume knob
  for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) {
    const r = Math.hypot(x, y);
    if (r <= 4.5) px(RX + 96 + x, RY + 9 + y, 1, 1, r > 3.5 ? K : x + y < -2 ? W : G1);
  }
  px(RX + 96, RY + 6, 1, 3, K);                                        // knob marker
  drawHeadphones();
}

// Where the disc is during its trip: 0 = inside its case, 1 = in the reader.
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t));
function discSpot(i, p, pop) {
  const fx0 = caseX(i) - pop + SW / 2, fy0 = Y0 + pop + SH / 2;   // middle of the spine
  if (p < 0.5) {                       // sliding out of the case, upright, towards you
    const depth = 46 - 90 * ease(p / 0.5);
    return { x: fx0 + depth * F, y: fy0 - depth * F, tilt: 0, clip: (a) => depth + a <= 0 };
  }
  const e = ease((p - 0.5) / 0.5);     // travelling to the reader, tipping flat on the way
  const ox = fx0 - 44 * F, oy = fy0 + 44 * F;
  return { x: ox + (WELL.x - ox) * e, y: oy + (WELL.y - 1 - oy) * e, tilt: e };
}

// ---------------------------------------------------------------
// 3. State + page elements
// ---------------------------------------------------------------
const scene = document.getElementById("scene"), panel = document.getElementById("panel");
const touch = matchMedia("(hover: none)").matches;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

let hovered = null;      // disc under the cursor / keyboard focus
let picked = null;       // touch: disc popped out by a first tap
let loaded = null;       // disc sitting in the reader
let flight = null;       // { i, p } while a disc is travelling
let reading = false;     // reader is "reading" (light blinks)
let busy = false, skipping = false, plays = 0;
let angle = 0;
const pops = DISCS.map(() => 0);
const running = new Set();

// Which discs this visitor has played. Playing all of them unlocks the hidden one.
const BONUS = DISCS.findIndex((d) => d.hidden);
let played = new Set();
try { played = new Set(JSON.parse(localStorage.getItem("played") || "[]")); } catch {}
const unlocked = () => DISCS.every((d, i) => d.hidden || played.has(i));
// The shelf only has room for the hidden disc once it has been revealed: it widens by one slot.
let revealed = false;
try { revealed = localStorage.getItem("revealed") === "yes"; } catch {}
let slots = DISCS.length - (revealed ? 0 : 1);          // how many cases wide the shelf is (animated)
const onShelf = (i) => !DISCS[i].hidden || revealed;
const available = onShelf;                              // the player bar offers it only after the reveal too
function markPlayed(i) {
  if (DISCS[i].hidden || played.has(i)) return;
  const before = unlocked();
  played.add(i);
  try { localStorage.setItem("played", JSON.stringify([...played])); } catch {}
  if (!before && unlocked()) refreshLock();
}
function refreshLock() {
  picks[BONUS].hidden = !revealed;
  jumps[BONUS].hidden = !revealed;
}

const picks = DISCS.map((d, i) => {
  const el = document.createElement("button");
  el.type = "button";
  el.className = "pick";
  el.setAttribute("aria-label", `${d.no} ${d.title}`);
  el.title = d.title;
  el.addEventListener("mouseenter", () => (hovered = i));
  el.addEventListener("mouseleave", () => hovered === i && (hovered = null));
  el.addEventListener("focus", () => (hovered = i));
  el.addEventListener("blur", () => hovered === i && (hovered = null));
  el.addEventListener("click", () => {
    primeAudio();
    // On touch screens there is no hover: first tap pops out, second tap plays.
    if (touch && picked !== i && loaded !== i) { setPicked(i); return; }
    loaded === i ? eject() : play(i);
  });
  scene.append(el);
  return el;
});

function setPicked(i) {
  picked = i;
  picks.forEach((p, k) => p.classList.toggle("picked", k === i));
  const note = document.getElementById("hint"), again = "Tap it again to play";
  if (touch && i !== null) note.textContent = again;                   // phones: the first tap only picks
  else if (note.textContent === again) note.textContent = "";
}

function layout() {
  const s = innerWidth >= 620 && innerHeight >= 900 ? 3 : 2;   // screen pixels per art pixel
  scene.style.setProperty("--s", s);
  scene.style.zoom = Math.min(1, (Math.min(innerWidth, screen.width || innerWidth) - 8) / (canvas.width * s));   // shrink to fit narrow phones
  picks.forEach((el, j) => {
    el.style.left = (caseX(j) - 2) * s + "px";
    el.style.width = PITCH * s + "px";
    el.style.top = (Y0 - 2) * s + "px";
    el.style.height = (SH + 4) * s + "px";
  });
}
addEventListener("resize", layout);
layout();

// ---------------------------------------------------------------
// Music: every disc has its own song
// ---------------------------------------------------------------
// The music is one small jazz band that keeps playing while you read.
// It never restarts between sections: bass, chords and cymbal carry on, and only the
// melody changes, on the next bar line, so each section has its own tune without a jolt.
// To use a real recording instead, put an audio file in this folder and name it here
// (for example "music/jazz.mp3"); it will loop across every section.
const MUSIC_FILE = "";

const soundBtn = document.getElementById("sound");
let soundOn = true;
try { soundOn = localStorage.getItem("sound") !== "off"; } catch {}
let actx = null, band = null, audioEl = null;

// Browsers only allow sound after a click, so this runs inside the click.
function primeAudio() {
  if (!soundOn) return;
  try { actx ??= new AudioContext(); actx.resume(); } catch {}
}

// A ii-V-I-vi turnaround in C, one chord per bar. Notes are MIDI numbers.
//   root: bass note   third: minor (3) or major (4)   tones: piano voicing   scale: notes the melody may use
const CHORDS = [
  { root: 38, third: 3, tones: [53, 57, 60, 64], scale: [62, 65, 67, 69, 72, 74, 77] },   // Dm7
  { root: 43, third: 4, tones: [53, 57, 59, 64], scale: [62, 65, 67, 69, 71, 74, 77] },   // G7
  { root: 36, third: 4, tones: [52, 55, 59, 62], scale: [64, 67, 69, 71, 72, 76, 79] },   // Cmaj7
  { root: 45, third: 3, tones: [55, 60, 64, 67], scale: [64, 67, 69, 72, 74, 76, 79] }    // Am7
];
const BEAT = 0.62;                                  // seconds per beat (about 97 bpm)
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);
const seeded = (seed) => () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;

function startMusic(i) {
  if (!soundOn) return;
  if (MUSIC_FILE) {
    if (!audioEl) { audioEl = new Audio(MUSIC_FILE); audioEl.loop = true; audioEl.volume = 0.5; audioEl.play().catch(() => {}); }
    return;
  }
  primeAudio();
  if (!actx) return;
  if (band) { band.section = i; return; }           // already playing: just hand the melody to the new section

  const out = actx.createGain(), warm = actx.createBiquadFilter(), now = actx.currentTime;
  warm.type = "lowpass"; warm.frequency.value = 3600;
  out.gain.setValueAtTime(0.0001, now);
  out.gain.exponentialRampToValueAtTime(0.55, now + 1.5);          // fade in
  out.connect(warm).connect(actx.destination);
  const noise = actx.createBuffer(1, actx.sampleRate * 0.25, actx.sampleRate), data = noise.getChannelData(0);
  for (let k = 0; k < data.length; k++) data[k] = Math.random() * 2 - 1;

  // one note: an oscillator with a quick attack and a slow fade, like a struck key
  const note = (type, midi, at, len, vol) => {
    const o = actx.createOscillator(), e = actx.createGain();
    o.type = type; o.frequency.value = hz(midi);
    e.gain.setValueAtTime(0.0001, at);
    e.gain.exponentialRampToValueAtTime(vol, at + 0.015);
    e.gain.exponentialRampToValueAtTime(0.0001, at + len);
    o.connect(e).connect(out); o.start(at); o.stop(at + len + 0.05);
  };
  const cymbal = (at, vol, len) => {
    const src = actx.createBufferSource(), hp = actx.createBiquadFilter(), e = actx.createGain();
    src.buffer = noise; hp.type = "highpass"; hp.frequency.value = 7000;
    e.gain.setValueAtTime(vol, at);
    e.gain.exponentialRampToValueAtTime(0.0001, at + len);
    src.connect(hp).connect(e).connect(actx.destination); src.start(at); src.stop(at + len + 0.02);
  };

  band = { out, step: 0, next: now + 0.12, section: i, playing: i, rnd: seeded(i * 97 + 5), at: 3 };
  const me = band;
  const schedule = () => {
    while (me.next < actx.currentTime + 0.3) {
      const n = me.step, beat = (n >> 1) % 4, off = n & 1, bar = n >> 3, t = me.next;
      const ch = CHORDS[bar % 4], nextCh = CHORDS[(bar + 1) % 4];
      if (n % 8 === 0) me.playing = me.section;                           // a new section takes over on the bar line
      if (n % 16 === 0) me.rnd = seeded(me.playing * 97 + 5 + (bar >> 3)); // each section has its own two-bar idea

      if (!off) {                                                         // walking bass, one note per beat
        const walk = [ch.root, ch.root + ch.third, ch.root + 7, nextCh.root - 1][beat];
        note("triangle", walk, t, BEAT * 0.95, 0.5);
        cymbal(t, beat % 2 ? 0.05 : 0.03, beat % 2 ? 0.09 : 0.05);        // ride, a little louder on 2 and 4
      } else if (beat % 2) cymbal(t, 0.02, 0.04);                         // the swung skip note
      if ((beat === 0 && !off) || (beat === 1 && off)) {                  // piano chord on 1 and the "and" of 2
        ch.tones.forEach((m) => { note("sine", m, t, BEAT * 1.9, 0.055); note("sine", m + 12, t, BEAT * 0.9, 0.012); });
      }
      if (me.rnd() < (off ? 0.4 : 0.55)) {                                // melody: a wandering line with rests
        me.at = Math.max(0, Math.min(ch.scale.length - 1, me.at + [-2, -1, -1, 1, 1, 2][Math.floor(me.rnd() * 6)]));
        note(me.playing % 2 ? "triangle" : "sine", ch.scale[me.at] + (me.playing % 3 === 2 ? 12 : 0), t, BEAT * (me.rnd() < 0.3 ? 1.8 : 0.8), 0.11);
      }
      me.next += BEAT * (off ? 0.34 : 0.66);                              // swing: long-short
      me.step++;
    }
  };
  schedule();
  band.timer = setInterval(schedule, 60);
}

function stopMusic() {
  if (audioEl) { audioEl.pause(); audioEl = null; }
  if (!band) return;
  clearInterval(band.timer);
  const out = band.out;
  out.gain.cancelScheduledValues(actx.currentTime);
  out.gain.setTargetAtTime(0, actx.currentTime, 0.2);                      // fade out
  setTimeout(() => out.disconnect(), 1500);
  band = null;
}

// Short sound effects, made on the spot (no audio files).
function sfx(kind) {
  if (!soundOn) return;
  primeAudio();
  if (!actx) return;
  const t = actx.currentTime, out = actx.createGain();
  out.connect(actx.destination);
  const tone = (type, from, to, len, vol) => {
    const o = actx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(to, t + len);
    out.gain.setValueAtTime(vol, t);
    out.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(out); o.start(t); o.stop(t + len + 0.02);
  };
  if (kind === "click") tone("square", 900, 600, 0.05, 0.05);          // a button or a case
  else if (kind === "thunk") tone("sine", 150, 55, 0.14, 0.25);        // the disc lands
  else if (kind === "blip") tone("triangle", 660, 1320, 0.09, 0.08);   // someone signed the guestbook
  else if (kind === "whirr") {                                         // the reader spins up
    const len = 0.8, buf = actx.createBuffer(1, actx.sampleRate * len, actx.sampleRate), data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = actx.createBufferSource(), band = actx.createBiquadFilter();
    src.buffer = buf;
    band.type = "bandpass"; band.Q.value = 4;
    band.frequency.setValueAtTime(250, t);
    band.frequency.exponentialRampToValueAtTime(2200, t + len);
    out.gain.setValueAtTime(0.001, t);
    out.gain.exponentialRampToValueAtTime(0.09, t + len * 0.6);
    out.gain.exponentialRampToValueAtTime(0.001, t + len);
    src.connect(band).connect(out); src.start(t);
  }
}

// Pixel icons for the player buttons, built from small bitmaps so they follow the page colours.
const KEYS = {
  play:  ["#......", "###....", "#####..", "#######", "#####..", "###....", "#......"],
  pause: ["##...##", "##...##", "##...##", "##...##", "##...##", "##...##", "##...##"],
  prev:  ["#.....#", "#...###", "#.#####", "#######", "#.#####", "#...###", "#.....#"],
  next:  ["#.....#", "###...#", "#####.#", "#######", "#####.#", "###...#", "#.....#"]
};
function keyIcon(name) {
  let rects = "";
  KEYS[name].forEach((row, y) => [...row].forEach((ch, x) => { if (ch === "#") rects += `<rect x="${x}" y="${y}" width="1" height="1"/>`; }));
  return `<svg viewBox="0 0 7 7" width="14" height="14" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
}
const toggleBtn = document.getElementById("toggle");
document.getElementById("prev").innerHTML = keyIcon("prev");
document.getElementById("next").innerHTML = keyIcon("next");

function showSound() {
  soundBtn.textContent = soundOn ? "Sound: on" : "Sound: off";
  soundBtn.setAttribute("aria-pressed", soundOn);
  toggleBtn.innerHTML = keyIcon(soundOn ? "pause" : "play");
  toggleBtn.setAttribute("aria-label", soundOn ? "Pause the music" : "Play the music");
}
function toggleSound() {
  soundOn = !soundOn;
  try { localStorage.setItem("sound", soundOn ? "on" : "off"); } catch {}
  showSound();
  if (soundOn && loaded !== null && !busy) { primeAudio(); sfx("click"); startMusic(loaded); }
  else stopMusic();
}
soundBtn.addEventListener("click", toggleSound);
toggleBtn.addEventListener("click", toggleSound);
showSound();

// ---------------------------------------------------------------
// Small details: lights, cursor, browser tab
// ---------------------------------------------------------------
// The light switch flips the whole site between white and black.
const lightsBtn = document.getElementById("lights");
let lightsOn = true;
try { lightsOn = localStorage.getItem("lights") !== "off"; } catch {}
function showLights() {
  document.documentElement.classList.toggle("dark", !lightsOn);
  lightsBtn.setAttribute("aria-pressed", lightsOn);
}
lightsBtn.addEventListener("click", () => {
  lightsOn = !lightsOn;
  try { localStorage.setItem("lights", lightsOn ? "on" : "off"); } catch {}
  primeAudio(); sfx("click");
  showLights();
});
showLights();

// A pixel hand for anything you can press.
(() => {
  const hand = [
    "......##........", ".....#ww#.......", ".....#ww#.......", ".....#ww#.......",
    ".....#ww###.....", ".....#ww#ww###..", ".###.#ww#ww#ww#.", ".#ww##wwwwwwww#.",
    ".#wwwwwwwwwwww#.", "..#wwwwwwwwwww#.", "..#wwwwwwwwwww#.", "...#wwwwwwwww#..",
    "...#wwwwwwwww#..", "....#wwwwwww#...", "....#########...", "................"];
  const c = document.createElement("canvas");
  c.width = c.height = 32;
  const x = c.getContext("2d");
  hand.forEach((row, py) => [...row].forEach((ch, px2) => {
    if (ch === ".") return;
    x.fillStyle = ch === "#" ? K : W;
    x.fillRect(px2 * 2, py * 2, 2, 2);
  }));
  document.documentElement.style.setProperty("--hand", `url(${c.toDataURL()}) 13 1, pointer`);
})();

// The browser tab: a small disc that turns while a section is playing, and the section's name.
const SITE = document.title, favLink = document.getElementById("favicon");
const fav = document.createElement("canvas");
fav.width = fav.height = 16;
function drawFav(a) {
  const x = fav.getContext("2d");
  x.clearRect(0, 0, 16, 16);
  for (let py = 0; py < 16; py++) {
    for (let px2 = 0; px2 < 16; px2++) {
      const dx = px2 - 7.5, dy = py - 7.5, r = Math.hypot(dx, dy);
      if (r > 8) continue;
      let c = W;
      if (r > 7 || r < 1.5) c = K;
      else if (r < 3) c = G2;
      else {
        let t = (Math.atan2(dy, dx) - a) % Math.PI;
        if (t < 0) t += Math.PI;
        if (Math.min(t, Math.PI - t) < 0.35) c = G3;
      }
      x.fillStyle = c;
      x.fillRect(px2, py, 1, 1);
    }
  }
  favLink.href = fav.toDataURL();
}
drawFav(0.6);

// ---------------------------------------------------------------
// 4. Drawing loop
// ---------------------------------------------------------------
let last = performance.now();
function frame(now) {
  const dt = Math.min(50, now - last);
  last = now;

  // While nothing is happening, one case after another nudges out for a moment, as a hint.
  const idle = !calm && hovered === null && picked === null && loaded === null && !flight && !busy;
  const shelf = DISCS.map((_, j) => j).filter(onShelf);
  const nudge = idle && now % 4000 > 3600 ? shelf[Math.floor(now / 4000) % shelf.length] : -1;
  DISCS.forEach((_, i) => {
    const target = i === hovered || i === picked || i === loaded || (flight && flight.i === i) ? POP : i === nudge ? 2 : 0;
    const step = calm ? POP : dt * 0.07;
    pops[i] += Math.max(-step, Math.min(step, target - pops[i]));
  });
  if (loaded !== null && !flight) angle += dt * 0.004;

  const shown = pops.map(Math.round);
  g.clearRect(0, 0, canvas.width, canvas.height);
  drawRack(shown);
  const inReader = loaded !== null && !flight;
  drawReader(inReader && !reading ? DISCS[loaded].short : null, reading ? Math.floor(now / 120) % 2 === 0 : inReader || (idle && now % 2400 < 400), now);
  if (flight) {
    const spot = discSpot(flight.i, flight.p, shown[flight.i]);
    drawDisc(spot.x, spot.y, flight.p * 5, spot.clip, spot.tilt);
  } else if (loaded !== null) {
    drawDisc(WELL.x, WELL.y - 1, angle);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// ---------------------------------------------------------------
// 5. The sequence: pop out -> disc slides out -> into the reader -> content takes over the page
// ---------------------------------------------------------------
const speed = () => (calm || skipping ? 0.001 : plays > 0 ? 0.7 : 1);

// Runs fn(t) with t going 0 -> 1 over `ms`. A click anywhere finishes it at once.
function tween(ms, fn = () => {}) {
  return new Promise((done) => {
    const t0 = performance.now();
    const item = { finish: () => { running.delete(item); fn(1); done(); } };
    running.add(item);
    const step = (now) => {
      if (!running.has(item)) return;
      const t = Math.min(1, (now - t0) / (ms * speed()));
      t < 1 ? (fn(t), requestAnimationFrame(step)) : item.finish();
    };
    requestAnimationFrame(step);
  });
}
document.addEventListener("click", () => {
  if (!busy) return;
  skipping = true;
  [...running].forEach((r) => r.finish());
}, true);

async function putBack() {          // the loaded disc returns to its case
  const i = loaded;
  stopMusic();
  picks[i].classList.remove("playing");
  flight = { i, p: 1 };
  await tween(550, (t) => (flight.p = 1 - t));
  flight = null;
  loaded = null;
}

// The page has two views:
//   rack view    - the big rack and reader, for choosing a disc
//   reading view - the content fills the page, with a slim player bar at the bottom
const stage = document.getElementById("stage"), hint = document.getElementById("hint");
const bar = document.getElementById("bar"), nowEl = document.getElementById("now"), timeEl = document.getElementById("time");
const idleHint = "";        // the player's display already says what to do

// Section buttons in the player bar: jump straight to another disc
const jumps = DISCS.map((d, i) => {
  const el = document.createElement("button");
  el.type = "button";
  el.innerHTML = `<span class="no">${d.no}</span><span class="name"> ${d.title}</span>`;
  el.setAttribute("aria-label", `${d.no} ${d.title}`);
  el.addEventListener("click", () => { primeAudio(); switchTo(i); });
  document.getElementById("jumps").append(el);
  return el;
});

// Track time in the player bar. It only runs while the music is on.
let seconds = 0, clockTimer = null;
const showClock = () => (timeEl.textContent = String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0"));
function startClock() {
  seconds = 0;
  showClock();
  clearInterval(clockTimer);
  clockTimer = setInterval(() => { if (soundOn) { seconds++; showClock(); drawFav(seconds * 0.7); } }, 1000);
}

function showContent(i) {
  const d = DISCS[i];
  panel.innerHTML = `
    <div class="reveal">
      <div class="meta">Disc ${d.no} / ${d.sub}</div>
      <h1>${d.title}</h1>${d.html}
    </div>`;
  nowEl.textContent = d.title;
  jumps.forEach((el, k) => el.classList.toggle("on", k === i));
  document.title = `${d.title} · ${SITE}`;
  startClock();
  markPlayed(i);
  if (d.guestbook) setupGuestbook();
  scrollTo(0, 0);
}

async function play(i) {
  if (busy || loaded === i) return;
  busy = true;
  skipping = false;
  setPicked(null);
  const d = DISCS[i];

  if (loaded !== null) await putBack();
  sfx("click");
  flight = { i, p: 0 };
  await tween(200);                                    // the case pops out
  await tween(1300, (t) => (flight.p = t));            // the disc slides out and travels
  flight = null;
  loaded = i;
  sfx("thunk");

  reading = true;
  sfx("whirr");
  hint.textContent = `Reading ${d.title}...`;
  await tween(700);
  reading = false;

  stage.classList.add("leaving");                      // the rack fades away
  await tween(350);
  stage.hidden = true;
  document.body.classList.add("reading");
  panel.hidden = false;
  bar.hidden = false;
  plays++;
  startMusic(i);
  showContent(i);
  setAddress(i);
  busy = false;
}

// From the player bar: change disc without going back to the rack.
function switchTo(i, record = true) {
  if (busy || loaded === null || loaded === i || !available(i)) return;
  loaded = i;
  sfx("click");
  startMusic(i);
  showContent(i);
  if (record) setAddress(i);
}

// Previous / next disc, wrapping round, skipping the hidden one until it is unlocked.
function step(dir) {
  if (loaded === null) return;
  let i = loaded;
  do { i = (i + dir + DISCS.length) % DISCS.length; } while (!available(i));
  switchTo(i);
}

// Back to the rack; the disc returns to its case.
async function eject(record = true) {
  if (busy || loaded === null) return;
  busy = true;
  skipping = false;
  if (record) setAddress(null);
  sfx("click");
  stopMusic();
  clearInterval(clockTimer);
  document.title = SITE;
  drawFav(0.6);
  document.body.classList.remove("reading");
  panel.hidden = true;
  bar.hidden = true;
  panel.innerHTML = "";
  hint.textContent = idleHint;
  stage.hidden = false;
  scrollTo(0, 0);
  stage.offsetWidth;                                   // lets the fade-in start from invisible
  stage.classList.remove("leaving");
  await tween(350);
  await putBack();
  if (unlocked() && !revealed) await revealBonus();
  busy = false;
}

// Every disc has been played: the shelf stretches one slot wider and the hidden disc slides in.
async function revealBonus() {
  await tween(400);
  sfx("whirr");
  const from = slots;
  await tween(900, (t) => (slots = from + (DISCS.length - from) * ease(t)));
  revealed = true;
  try { localStorage.setItem("revealed", "yes"); } catch {}
  pops[BONUS] = POP * 2.5;                             // it starts pulled out, then settles into place
  refreshLock();
  sfx("thunk");
  await tween(450);
  hint.textContent = "A hidden disc appeared on the shelf.";
}

document.getElementById("eject").addEventListener("click", () => eject());
document.getElementById("prev").addEventListener("click", () => { primeAudio(); step(-1); });
document.getElementById("next").addEventListener("click", () => { primeAudio(); step(1); });
hint.textContent = idleHint;
refreshLock();

// Each section has its own address (for example .../#projects), so a link can point straight
// at one, and the browser's Back and Forward buttons move between the shelf and the sections.
const slug = (i) => DISCS[i].title.toLowerCase().replace(/[^a-z]+/g, "-");
function sectionInAddress() {
  const i = DISCS.findIndex((_, k) => slug(k) === location.hash.slice(1));
  return i >= 0 && available(i) ? i : null;
}
function setAddress(i) {
  const want = i === null ? "" : "#" + slug(i);
  if (location.hash === want) return;
  try { history.pushState(null, "", want || location.pathname + location.search); } catch {}
}
// Open a section straight away, with no animation: used for links and for Back / Forward.
function openDirect(i) {
  loaded = i;
  setPicked(null);
  stage.classList.add("leaving");
  stage.hidden = true;
  document.body.classList.add("reading");
  panel.hidden = false;
  bar.hidden = false;
  plays++;
  startMusic(i);
  showContent(i);
}
function followAddress() {
  if (busy) return;
  const i = sectionInAddress();
  if (i === null) { if (loaded !== null) eject(false); }
  else if (loaded === null) openDirect(i);
  else switchTo(i, false);
}
addEventListener("popstate", followAddress);
if (sectionInAddress() !== null) openDirect(sectionInAddress());
// unlocked on an earlier visit but never seen: show the reveal shortly after the page opens
if (unlocked() && !revealed) setTimeout(async () => {
  if (busy || loaded !== null) return;
  busy = true; skipping = false;
  await revealBonus();
  busy = false;
}, 900);

// ---------------------------------------------------------------
// 6. The hidden track: the guestbook
// ---------------------------------------------------------------
// To make the guestbook real (shared between all visitors), create a Supabase project,
// run guestbook.sql in its SQL editor, then paste the project URL and the anon public key here.
// While these are empty the guestbook runs in preview mode and only saves on this device.
const GUESTBOOK = { url: "https://tjngaepcdqrhtxxhfnqt.supabase.co", key: "sb_publishable_tnzn9PJcfDHheVARODypAQ_0QZtoEdM" };

function setupGuestbook() {
  const form = document.getElementById("guestForm"), list = document.getElementById("guestList");
  const status = document.getElementById("guestStatus");
  const live = GUESTBOOK.url && GUESTBOOK.key;
  const api = live ? GUESTBOOK.url.replace(/\/$/, "") + "/rest/v1/guestbook" : "";
  const headers = { apikey: GUESTBOOK.key, Authorization: "Bearer " + GUESTBOOK.key, "Content-Type": "application/json" };

  const local = () => { try { return JSON.parse(localStorage.getItem("guestbook") || "[]"); } catch { return []; } };
  const show = (entries) => {
    list.textContent = "";
    entries.forEach((e) => {
      const li = document.createElement("li"), who = document.createElement("b"), when = document.createElement("span");
      who.textContent = e.name;                                    // textContent: visitors' text is never treated as HTML
      when.textContent = new Date(e.created_at).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
      li.append(who, when, document.createTextNode(e.message));
      list.append(li);
    });
  };

  async function load() {
    if (!live) { status.textContent = "Preview mode: notes are only saved on this device for now."; return show(local()); }
    try {
      const r = await fetch(api + "?select=name,message,created_at&approved=eq.true&order=created_at.desc&limit=50", { headers });
      if (!r.ok) throw new Error(r.status);
      show(await r.json());
    } catch { status.textContent = "The guestbook could not be loaded right now."; }
  }

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const name = document.getElementById("guestName").value.trim(), message = document.getElementById("guestMessage").value.trim();
    if (!name || !message) return;
    if (!live) {
      const all = [{ name, message, created_at: new Date().toISOString() }, ...local()].slice(0, 50);
      try { localStorage.setItem("guestbook", JSON.stringify(all)); } catch {}
      show(all);
    } else {
      try {
        const r = await fetch(api, { method: "POST", headers: { ...headers, Prefer: "return=minimal" }, body: JSON.stringify({ name, message }) });
        if (!r.ok) throw new Error(r.status);
        status.textContent = "Thanks for signing.";
        await load();
      } catch { status.textContent = "That did not go through. Please try again later."; return; }
    }
    sfx("blip");
    form.reset();
  });
  load();
}
