/*
  TIDY THE SHELF — a Christmas card for The People's Letters
  A messy bookcase of 20 (made-up) books. Tap a book to pick it up, tap where
  it should go. Sort them however you like, for as long as you like. When you
  press "I think I've finished", the shop guesses how you sorted it.
  "Yes, that's it!" ends the card; "Not yet" lets you keep tidying.
  Follows the contract in AGENTS.md: startGame(stage, cardComplete).
*/

function startGame(stage, cardComplete) {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ===== THE BOOKS (all invented) =====
  // "spine" is an optional shorter title for the spine when the full one is long.
  const BOOKS = [
    { title: "A Long Table for Everyone", author: "Nadia Farouk", cat: "Cookbooks", colour: "#c8553d" },
    { title: "Rice, Salt & Sunday", author: "Teodora Quispe", cat: "Cookbooks", colour: "#e9c46a", best: true },
    { title: "A Kitchen Called Home", author: "Leila Haddad-Moore", cat: "Cookbooks", colour: "#ffb4a2" },
    { title: "Who Owns the Corner Shop?", author: "Desmond Achterberg", cat: "Politics", colour: "#264653" },
    { title: "Ten Hands, One Roof", author: "Ffion Adeyemi", cat: "Politics", colour: "#2a9d8f" },
    { title: "The Mutual Aid Almanac", author: "Corinne Delacroix", cat: "Politics", colour: "#bc4749", best: true },
    { title: "We Kept the Lights On", author: "Marisol Ortega", cat: "Politics", colour: "#ffd166" },
    { title: "Rent Strike Lullabies", author: "Mo Kaur", cat: "Poetry", colour: "#8e5572" },
    { title: "Library of Small Kindnesses", author: "Hamid Şahin", cat: "Poetry", colour: "#a7c957" },
    { title: "Odes to the Night Bus", author: "Tomek Lisowski", cat: "Poetry", colour: "#457b9d", best: true },
    { title: "Lavender Lines", author: "Sunny Achebe-Park", cat: "Queer stories", colour: "#b8a1d9" },
    { title: "Soft Armour for Hard Days", author: "Jules Okafor-Byrne", cat: "Queer stories", colour: "#f4a6c0" },
    { title: "Glitter on the Picket Line", author: "Alex Rowan-Tse", cat: "Queer stories", colour: "#9b5de5" },
    { title: "Postcards from Brick Lane", author: "Rubina Chowdhury", cat: "Migrant stories", colour: "#b5651d", best: true },
    { title: "Salt Water Passport", author: "Kofi Mensah-Lowe", cat: "Migrant stories", colour: "#3d5a80" },
    { title: "Two Mothers and a Kite", author: "Yusuf Hart", cat: "Kids", colour: "#f6bd60", best: true },
    { title: "The Bus That Waited", author: "Lin Abernathy", cat: "Kids", colour: "#84a59d" },
    { title: "Grandma's Allotment", author: "Bea Nwosu", cat: "Kids", colour: "#6a994e" },
    { title: "Cut & Paste Revolution", author: "Mile End Zine Collective", sortName: "Mile End", cat: "Zines", colour: "#2b2b2b" },
    { title: "How to Fix a Bike (and Other Freedoms)", spine: "How to Fix a Bike", author: "Pip Varga", cat: "Zines", colour: "#e76f51" }
  ];
  const SHELVES = 3;
  const CAP = 9; // books per shelf: 27 spaces for 20 books, so there's room to group

  // Dark or light lettering, whichever reads better on the spine colour.
  function inkFor(hex) {
    const n = parseInt(hex.slice(1), 16);
    const r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? "#2a2118" : "#fffaf0";
  }
  const rand = (a, b) => a + Math.random() * (b - a);

  // ===== STYLES (all classes start with "pl-") =====
  const style = document.createElement("style");
  style.textContent = `
    .pl-root { position:absolute; inset:0; display:flex; flex-direction:column; gap:10px; padding:12px;
      background:#f6efe3; color:#2a2118; font:15px/1.35 Nunito, system-ui, sans-serif; }
    .pl-cap { min-height:42px; margin:0; padding:6px 12px; border-radius:10px; background:#fffdf8;
      box-shadow:0 1px 0 #e4d9c6; display:flex; align-items:center; justify-content:center; text-align:center; }
    .pl-cap b { font-family:Fraunces, Georgia, serif; font-weight:600; }
    .pl-case { flex:1; min-height:0; display:flex; flex-direction:column; gap:0; padding:8px 8px 0;
      background:#6e4529; border-radius:8px 8px 4px 4px; box-shadow:inset 0 0 0 4px #5a381f; }
    .pl-shelf { flex:1; min-height:0; display:flex; align-items:flex-end; padding:6px 6px 0;
      background:linear-gradient(#3d2614, #4e311b); border-bottom:10px solid #9a6a43; cursor:default; }
    .pl-shelf + .pl-shelf { margin-top:6px; }
    .pl-book, .pl-slot { flex:0 0 auto; height:100%; display:flex; align-items:flex-end; padding:0; border:0;
      background:none; margin-right:1px; -webkit-tap-highlight-color:transparent; }
    .pl-book { width:calc(var(--w) * 10.4%); cursor:pointer; }
    .pl-book:focus-visible { outline:none; }
    .pl-book:focus-visible .pl-cover { outline:3px solid #fff; outline-offset:1px; }
    .pl-cover { width:100%; height:var(--h); border-radius:3px 3px 1px 1px; overflow:hidden;
      display:flex; justify-content:center; padding:7px 1px; background:var(--c); color:var(--ink);
      box-shadow:inset 0 5px 0 rgba(0,0,0,.14), inset 0 -5px 0 rgba(0,0,0,.14), inset -3px 0 0 rgba(0,0,0,.12);
      transform-origin:50% 100%; transform:rotate(var(--tilt)); transition:transform .25s, box-shadow .25s; }
    .pl-moved .pl-cover { --tilt:0deg; }
    .pl-title { writing-mode:vertical-rl; font:700 clamp(9px,2.6vw,12px)/1.1 Nunito, system-ui, sans-serif;
      overflow:hidden; text-align:center; max-height:100%; }
    .pl-lifted .pl-cover { transform:translateY(-14px) rotate(0deg);
      box-shadow:0 10px 14px rgba(0,0,0,.45), 0 0 0 2px #ffe8a3, inset 0 5px 0 rgba(0,0,0,.14), inset 0 -5px 0 rgba(0,0,0,.14); }
    .pl-slot { width:10.4%; cursor:pointer; }
    .pl-slot span { display:block; width:100%; height:80%; border:2px dashed rgba(255,232,163,.7); border-radius:3px; }
    .pl-slot:focus-visible span { border-color:#fff; border-style:solid; }
    .pl-wiggle { animation:pl-wiggle .35s; }
    @keyframes pl-wiggle { 25% { transform:translateX(-4px); } 75% { transform:translateX(4px); } }
    .pl-foot { display:flex; justify-content:center; }
    .pl-ask { position:absolute; inset:0; display:grid; place-items:center; padding:18px; background:rgba(42,33,24,.45); }
    .pl-card { width:min(100%, 360px); background:#fffdf8; border-radius:12px; padding:22px; text-align:center;
      box-shadow:0 16px 30px rgba(0,0,0,.3); }
    .pl-card h3 { margin:0 0 8px; font:600 24px/1.15 Fraunces, Georgia, serif; }
    .pl-card p { margin:0 0 16px; }
    .pl-card .row { justify-content:center; }
  `;

  // ===== BUILD THE SHELF =====
  const root = document.createElement("div");
  root.className = "pl-root";
  root.innerHTML = `
    <p class="pl-cap" aria-live="polite"></p>
    <div class="pl-case" role="group" aria-label="Bookcase"></div>
    <div class="pl-foot"><button type="button" class="btn pl-done">I think I've finished</button></div>
  `;
  stage.append(style, root);
  const cap = root.querySelector(".pl-cap");
  const bookcase = root.querySelector(".pl-case");
  const doneBtn = root.querySelector(".pl-done");

  // One button per book. The outer button is what moves; the inner cover tilts and lifts.
  const spines = BOOKS.map((b, i) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "pl-book";
    el.dataset.i = i;
    el.setAttribute("aria-label", `${b.title} by ${b.author}, ${b.cat}`);
    el.setAttribute("aria-pressed", "false");
    el.style.setProperty("--w", rand(0.8, 1).toFixed(2));
    el.style.setProperty("--h", rand(74, 96).toFixed(0) + "%");
    el.style.setProperty("--c", b.colour);
    el.style.setProperty("--ink", inkFor(b.colour));
    el.style.setProperty("--tilt", rand(-7, 7).toFixed(1) + "deg");
    el.innerHTML = `<span class="pl-cover"><span class="pl-title"></span></span>`;
    el.querySelector(".pl-title").textContent = b.spine || b.title;
    el.addEventListener("click", () => tapBook(i));
    return el;
  });

  // A messy start: shuffle the books and spread them over the shelves.
  const order = BOOKS.map((_, i) => i).sort(() => Math.random() - 0.5);
  const shelves = [];
  for (let s = 0; s < SHELVES; s++) {
    shelves.push(order.filter((_, k) => k % SHELVES === s));
    const el = document.createElement("div");
    el.className = "pl-shelf";
    el.dataset.s = s;
    // Tapping the empty part of a shelf puts the lifted book at the end of it.
    el.addEventListener("click", e => { if (e.target === el) tapShelfEnd(s); });
    bookcase.append(el);
  }
  const shelfEls = [...bookcase.children];

  let lifted = null; // index of the book being held, or null

  function say(html) { cap.innerHTML = html; }
  function idleCaption() { say("Tap a book to pick it up. Sort them however you like."); }

  // Put the DOM in the same order as `shelves`, sliding books smoothly to their new spots.
  function render() {
    const before = new Map(spines.map(el => [el, el.getBoundingClientRect()]));
    shelfEls.forEach((shelfEl, s) => {
      shelfEl.replaceChildren(...shelves[s].map(i => spines[i]));
      if (lifted !== null && shelves[s].length < CAP && !shelves[s].includes(lifted)) {
        const slot = document.createElement("button");
        slot.type = "button";
        slot.className = "pl-slot";
        slot.setAttribute("aria-label", `Put it at the end of shelf ${s + 1}`);
        slot.innerHTML = "<span></span>";
        slot.addEventListener("click", () => tapShelfEnd(s));
        shelfEl.append(slot);
      }
    });
    spines.forEach((el, i) => {
      el.classList.toggle("pl-lifted", i === lifted);
      el.setAttribute("aria-pressed", String(i === lifted));
    });
    if (reduceMotion) return;
    spines.forEach(el => {
      const a = before.get(el), b = el.getBoundingClientRect();
      const dx = a.left - b.left, dy = a.top - b.top;
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }],
          { duration: 320, easing: "cubic-bezier(.3,.7,.3,1)" });
      }
    });
  }

  function shelfOf(i) { return shelves.findIndex(list => list.includes(i)); }

  // Move the lifted book to shelf s, just before book `beforeBook` (or at the end).
  function place(s, beforeBook) {
    const from = shelfOf(lifted);
    if (from !== s && shelves[s].length >= CAP) {
      shelfEls[s].classList.remove("pl-wiggle");
      void shelfEls[s].offsetWidth; // restart the animation
      shelfEls[s].classList.add("pl-wiggle");
      say("This shelf's full. Try another one.");
      return;
    }
    shelves[from].splice(shelves[from].indexOf(lifted), 1);
    const at = beforeBook === null ? shelves[s].length : shelves[s].indexOf(beforeBook);
    shelves[s].splice(at, 0, lifted);
    spines[lifted].classList.add("pl-moved"); // a moved book stands up straight
    const keepFocus = document.activeElement && root.contains(document.activeElement);
    const moved = lifted;
    lifted = null;
    render();
    if (keepFocus) spines[moved].focus({ preventScroll: true });
    idleCaption();
  }

  function tapBook(i) {
    if (lifted === null) {
      lifted = i;
      const b = BOOKS[i];
      say(`<span><b></b> by <span class="pl-a"></span> · <span class="pl-k"></span><br>Now tap where it should go.</span>`);
      cap.querySelector("b").textContent = b.title;
      cap.querySelector(".pl-a").textContent = b.author;
      cap.querySelector(".pl-k").textContent = b.cat + (b.best ? " · ★ Bestseller" : "");
      render();
    } else if (lifted === i) {
      lifted = null; // put it back down
      render();
      idleCaption();
    } else {
      place(shelfOf(i), i);
    }
  }

  function tapShelfEnd(s) {
    if (lifted !== null) place(s, null);
  }

  // ===== THE SHOP'S GUESS (plain rules, no AI) =====
  // Read the shelf like a page: top shelf left to right, then the next shelf down.
  // Each way of sorting gets a score from 0 (looks random) to 1 (spot on).

  // Share of all pairs that are in order by key, rescaled so random ≈ 0 and perfect = 1.
  // Pairs with equal keys are skipped.
  function agree(order, key) {
    let yes = 0, all = 0;
    for (let a = 0; a < order.length; a++) {
      for (let b = a + 1; b < order.length; b++) {
        const x = key(order[a]), y = key(order[b]);
        if (x === y) continue;
        all++;
        if (x < y) yes++;
      }
    }
    return all ? Math.max(0, (yes / all - 0.5) / 0.5) : 0;
  }
  // The same, but a reversed sort (Z to A) counts too.
  const eitherWay = (order, key) => Math.max(agree(order, key), agree(order.slice().reverse(), key));

  // Hue (0–360) of a spine colour, or null for blacks, greys and very pale colours.
  function hue(hex) {
    const n = parseInt(hex.slice(1), 16);
    const r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
    const sat = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    if (sat < 0.15 || l < 0.2) return null;
    let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return (h * 60 + 360) % 360;
  }
  const HUES = BOOKS.map(b => hue(b.colour));
  const sortTitle = t => t.toLowerCase().replace(/^(the|a) /, "");
  const surname = b => (b.sortName || b.author.split(" ").pop()).toLowerCase();

  function scores(order) {
    // Colour: a rainbow can start anywhere on the colour wheel and run either way.
    const coloured = order.filter(i => HUES[i] !== null);
    let colour = 0;
    coloured.forEach(start => {
      colour = Math.max(colour, eitherWay(coloured, i => (HUES[i] - HUES[start] + 360) % 360));
    });

    // Category: how many neighbours share a category, compared with a random shelf.
    const cats = new Set(BOOKS.map(b => b.cat));
    let same = 0;
    for (let k = 1; k < order.length; k++) if (BOOKS[order[k]].cat === BOOKS[order[k - 1]].cat) same++;
    const most = order.length - cats.size;
    let chance = 0;
    cats.forEach(c => { const m = BOOKS.filter(b => b.cat === c).length; chance += m * (m - 1); });
    const base = (chance / (order.length * (order.length - 1))) * (order.length - 1) / most;
    const category = Math.max(0, (same / most - base) / (1 - base));

    return {
      category,
      alphabetical: eitherWay(order, i => sortTitle(BOOKS[i].title)),
      author: eitherWay(order, i => surname(BOOKS[i])),
      colour,
      bestsellers: agree(order, i => BOOKS[i].best ? 0 : 1)
    };
  }

  const GUESSES = {
    category: "By category?",
    alphabetical: "Alphabetical, A to Z?",
    author: "By author's surname?",
    colour: "By colour, like a rainbow?",
    bestsellers: "Bestsellers first?",
    lend: "Hmm, I can't quite tell… by which one you'd lend your neighbour?"
  };

  // How high each score must be before the shop is confident. Tuned so a messy shelf almost
  // never fools it, but a shelf with two or three books out of place still counts.
  // (Category is a gentler measure; bestsellers is easy to get by luck with only 5 of them.)
  const BAR = { category: 0.45, alphabetical: 0.6, author: 0.6, colour: 0.65, bestsellers: 0.75 };

  // The score furthest over its bar wins; ties go to whichever is listed first above.
  function guess() {
    const s = scores(shelves.flat());
    let pick = "lend", best = 0;
    Object.keys(BAR).forEach(k => {
      const margin = s[k] - BAR[k];
      if (margin >= 0 && (pick === "lend" || margin > best)) { pick = k; best = margin; }
    });
    return pick;
  }

  // ===== THE ENDING =====
  // "I think I've finished" is always there, so there's always a way to the end.
  let finishTimer = null;
  let ask = null;

  doneBtn.addEventListener("click", () => {
    if (ask) return;
    if (lifted !== null) { lifted = null; render(); idleCaption(); }
    ask = document.createElement("div");
    ask.className = "pl-ask";
    ask.innerHTML = `
      <div class="pl-card" role="dialog" aria-modal="true" aria-labelledby="pl-ask-h">
        <h3 id="pl-ask-h">Ooh, lovely! Let me guess…</h3>
        <p class="pl-guess"></p>
        <div class="row">
          <button type="button" class="btn pl-yes">Yes, that's it!</button>
          <button type="button" class="btn ghost pl-no">Not yet</button>
        </div>
      </div>`;
    const g = guess();
    ask.dataset.guess = g;
    ask.querySelector(".pl-guess").textContent = GUESSES[g];
    root.append(ask);
    ask.querySelector(".pl-yes").focus();

    ask.querySelector(".pl-no").addEventListener("click", () => {
      ask.remove();
      ask = null;
      doneBtn.focus();
    });

    ask.querySelector(".pl-yes").addEventListener("click", () => {
      // ===== THE GAME ENDS HERE =====
      const card = ask.querySelector(".pl-card");
      card.innerHTML = `<h3>Perfect.</h3><p>There's no wrong way to sort a shelf. Thank you for helping out at The People's Letters.</p>`;
      card.setAttribute("aria-live", "polite");
      finishTimer = setTimeout(cardComplete, 1800);
    });
  });

  render();
  idleCaption();

  // ===== THE STOP FUNCTION =====
  return function stopGame() {
    clearTimeout(finishTimer);
  };
}
