// ============================================================================
// MODE: Lookalike Letters Drill (Distinguishing visually similar Hebrew glyphs)
// ============================================================================
registerMode({
  id: 'lookalikes',
  title: 'Lookalike Letters',
  badge: 'Visual Drill',
  hebrewSample: 'ב · כ',
  accent: '#D1495B',
  accentSoft: '#FCE8EB',
  description: 'Train your eye on Hebrew letters that look nearly identical—with side-by-side duels, lookalike hunts, and visual stroke cues.',

  getSummary() {
    try {
      const s = JSON.parse(localStorage.getItem('hebrew_lookalikes_v1'));
      if (!s || !s.solved) return '8 lookalike groups';
      return `Best streak: ${s.bestStreak || 0} · Solved: ${s.solved}`;
    } catch (_) {
      return '8 lookalike groups';
    }
  },

  css: `
    .la-filter-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 6px;
      width: 100%;
      direction: ltr;
      margin-bottom: 4px;
    }

    .la-chip {
      border: 1.5px solid #DED8CC;
      background: #FFFDF9;
      color: #4A463F;
      font-family: 'Frank Ruhl Libre', system-ui, serif;
      font-size: 0.92rem;
      font-weight: 700;
      padding: 4px 11px;
      border-radius: 999px;
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .la-chip.active {
      background: #22223b;
      color: #FFFDF9;
      border-color: #22223b;
    }

    .la-prompt-box {
      --accent: #D1495B;
      --accent-soft: #FCE8EB;
      background: #FFFDF9;
      border: 2px solid var(--accent);
      border-radius: 20px;
      padding: 12px 24px;
      min-width: min(100%, 305px);
      text-align: center;
      box-shadow: 0 4px 14px rgba(0,0,0,0.045);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      direction: ltr;
      font-family: system-ui, -apple-system, sans-serif;
    }

    .la-kicker {
      font-size: 0.76rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      color: var(--accent);
    }

    .la-target-name {
      font-size: clamp(1.5rem, 5.5vw, 1.9rem);
      font-weight: 800;
      color: #22223b;
      line-height: 1.15;
    }

    .la-target-sound {
      font-size: 0.9rem;
      color: #6b655d;
      font-weight: 600;
    }

    .la-dots {
      display: flex;
      gap: 6px;
      margin-top: 4px;
    }

    .la-dot {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      border: 2px solid var(--accent);
      background: transparent;
      transition: all 0.18s ease;
    }

    .la-dot.filled {
      background: var(--accent);
      transform: scale(1.15);
    }

    .la-stage-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 18px;
      width: 100%;
      padding: 8px 0;
    }

    /* Duel Cards */
    .la-duel-row {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 16px;
      direction: ltr;
    }

    .la-duel-card {
      width: clamp(104px, 27vw, 136px);
      height: clamp(122px, 31vw, 156px);
      border-radius: 22px;
      border: 2px solid #E2DDD3;
      background: #FFFDF9;
      color: #22223b;
      font-family: 'Frank Ruhl Libre', serif;
      font-size: clamp(3.4rem, 11vw, 4.4rem);
      font-weight: 700;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      position: relative;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(0,0,0,0.04);
      transition: transform 0.15s ease, border-color 0.2s ease, background 0.2s ease;
      touch-action: manipulation;
    }

    .la-duel-card:hover { border-color: #BFB7A8; }
    .la-duel-card:active { transform: scale(0.95); }

    .la-key-hint {
      position: absolute;
      top: 8px;
      left: 10px;
      font-family: system-ui, sans-serif;
      font-size: 0.72rem;
      font-weight: 700;
      color: #A39C91;
    }

    .la-duel-card.correct {
      border-color: #2E7D6F;
      background: #E3F3F0;
      color: #1F574D;
      animation: pop 0.34s cubic-bezier(.4, 2, .3, .9);
    }

    .la-duel-card.wrong {
      border-color: #E5A3AC;
      background: #FCE8EB;
      color: #9F1239;
      opacity: 0.7;
    }

    /* 3x3 Hunt Grid */
    .la-hunt-grid {
      display: grid;
      grid-template-columns: repeat(3, clamp(74px, 21vw, 94px));
      gap: 12px;
      direction: rtl;
    }

    .la-hunt-tile {
      height: clamp(78px, 22vw, 96px);
      border-radius: 18px;
      border: 2px solid #E2DDD3;
      background: #FFFDF9;
      color: #22223b;
      font-family: 'Frank Ruhl Libre', serif;
      font-size: clamp(2.5rem, 8vw, 3.1rem);
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 3px 8px rgba(0,0,0,0.03);
      transition: transform 0.14s ease, background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
      touch-action: manipulation;
    }

    .la-hunt-tile:active { transform: scale(0.93); }

    .la-hunt-tile.found {
      background: var(--found-soft, #E3F3F0);
      border-color: var(--found-main, #2E7D6F);
      color: var(--found-main, #2E7D6F);
      animation: pop 0.32s cubic-bezier(.4, 2, .3, .9);
      cursor: default;
    }

    .la-hunt-tile.wrong-flash {
      border-color: #D1495B;
      background: #FCE8EB;
    }

    /* Word Spotter Card */
    .la-word-card {
      background: #FFFDF9;
      border: 2px solid #E5DFD3;
      border-radius: 22px;
      padding: 18px 26px 14px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      box-shadow: 0 4px 14px rgba(0,0,0,0.04);
    }

    .la-word-letters {
      display: inline-flex;
      direction: rtl;
      gap: 0.08em;
      font-size: clamp(2.7rem, 10vw, 3.8rem);
      font-family: 'Frank Ruhl Libre', serif;
      font-weight: 700;
    }

    .la-word-char {
      border: 0;
      background: transparent;
      color: #22223b;
      font-family: inherit;
      font-size: inherit;
      font-weight: inherit;
      padding: 2px 6px;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.16s ease;
    }

    .la-word-char:hover { background: #F3EFE8; }
    .la-word-char.found {
      background: var(--found-soft, #E3F3F0);
      color: var(--found-main, #2E7D6F);
      animation: pop 0.32s cubic-bezier(.4, 2, .3, .9);
      cursor: default;
    }

    .la-word-gloss {
      font-family: system-ui, sans-serif;
      font-size: 0.92rem;
      color: #6b655d;
      direction: ltr;
      min-height: 1.3em;
    }

    /* Visual Tip Callout */
    .la-tip-card {
      background: #FFFDF9;
      border: 1.5px solid #E2DDD3;
      border-radius: 16px;
      padding: 11px 16px;
      max-width: 470px;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 0.88rem;
      line-height: 1.42;
      color: #3D3933;
      direction: ltr;
      text-align: center;
      box-shadow: 0 3px 10px rgba(0,0,0,0.03);
    }

    .la-tip-card.tip-warn {
      border-color: #E5A3AC;
      background: #FFF8F9;
    }

    .la-tip-card.tip-good {
      border-color: #A7D7CE;
      background: #F4FBF9;
    }

    .la-inline-glyph {
      font-family: 'Frank Ruhl Libre', serif;
      font-size: 1.3rem;
      font-weight: 700;
      padding: 0 3px;
    }

    /* Cheat Sheet Modal */
    .la-guide-panel {
      background: #FAF7F2;
      border-radius: 24px;
      width: min(100%, 680px);
      max-height: 88dvh;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      box-shadow: 0 20px 50px rgba(34, 34, 59, 0.24);
      direction: ltr;
      font-family: system-ui, -apple-system, sans-serif;
    }

    .la-guide-header {
      padding: 15px 20px;
      background: #FFFDF9;
      border-bottom: 1px solid #E7E1D6;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .la-guide-header h2 { margin: 0; font-size: 1.15rem; }

    .la-guide-list {
      padding: 16px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .la-guide-group {
      background: #FFFDF9;
      border: 1.5px solid #E7E1D6;
      border-radius: 18px;
      padding: 12px 14px;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
      gap: 10px;
    }

    .la-guide-item {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .la-guide-char {
      font-family: 'Frank Ruhl Libre', serif;
      font-size: 2.35rem;
      font-weight: 700;
      min-width: 46px;
      height: 54px;
      border-radius: 12px;
      background: #F5F1E9;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #22223b;
    }

    .la-guide-text strong {
      display: block;
      font-size: 0.9rem;
      color: #22223b;
    }

    .la-guide-text span {
      display: block;
      font-size: 0.8rem;
      color: #6b655d;
      line-height: 1.3;
    }
  `,

  mount(ctx) {
    const { PALETTE, DATA, shuffle, baseLetter } = ctx;
    const STORAGE_KEY = 'hebrew_lookalikes_v1';

    const GLYPH_DETAILS = {
      'ב': { name: 'Bet', sound: 'b / v', cue: 'Square bottom-right heel sticking out past the right wall' },
      'כ': { name: 'Kaf', sound: 'k / kh', cue: 'Smooth rounded curve on the right—no sticking-out heel' },
      'ד': { name: 'Dalet', sound: 'd', cue: 'Crisp roof overhang sticking out at the top-right corner' },
      'ר': { name: 'Resh', sound: 'r', cue: 'Smooth rounded top-right bend; stops at the baseline' },
      'ך': { name: 'Final Kaf', sound: 'kh (end)', cue: 'Long vertical leg dropping well below the baseline' },
      'ה': { name: 'He', sound: 'h', cue: 'Open breathing gap at the top of the left leg' },
      'ח': { name: 'Chet', sound: 'ch', cue: 'Solid closed roof connecting both legs cleanly' },
      'ת': { name: 'Tav', sound: 't', cue: 'Closed roof PLUS a little left foot kicking outward' },
      'ו': { name: 'Vav', sound: 'v / o / u', cue: 'Narrow top hook pointing left; stops at the baseline' },
      'ז': { name: 'Zayin', sound: 'z', cue: 'Top roof extends on BOTH sides of the vertical stem' },
      'ן': { name: 'Final Nun', sound: 'n (end)', cue: 'Extra-long straight stem dropping below the baseline' },
      'ס': { name: 'Samekh', sound: 's', cue: 'Rounded oval/circle loop at the bottom' },
      'ם': { name: 'Final Mem', sound: 'm (end)', cue: 'Flat, boxy square corner at the bottom' },
      'ג': { name: 'Gimel', sound: 'g', cue: 'Arched kick-out leg notched at the bottom' },
      'נ': { name: 'Nun', sound: 'n', cue: 'Flat horizontal floor extending cleanly to the left' },
      'ע': { name: 'Ayin', sound: 'silent / vowel', cue: 'Left branch sweeps down and underneath to the left' },
      'צ': { name: 'Tsadi', sound: 'ts', cue: 'Bent right arm resting on a flat horizontal base' },
      'ץ': { name: 'Final Tsadi', sound: 'ts (end)', cue: 'Right arm joins a long straight tail below the line' },
      'ט': { name: 'Tet', sound: 't', cue: 'Open dip at the top with the left rim curling inward' },
      'מ': { name: 'Mem', sound: 'm', cue: 'Top-right horn with a tiny opening at the bottom-left' }
    };

    const GROUPS = [
      { id: 'bet-kaf', label: 'ב / כ', glyphs: ['ב', 'כ'] },
      { id: 'dalet-resh-fkaf', label: 'ד / ר / ך', glyphs: ['ד', 'ר', 'ך'] },
      { id: 'he-chet-tav', label: 'ה / ח / ת', glyphs: ['ה', 'ח', 'ת'] },
      { id: 'vav-zayin-fnun', label: 'ו / ז / ן', glyphs: ['ו', 'ז', 'ן'] },
      { id: 'samekh-fmem', label: 'ס / ם', glyphs: ['ס', 'ם'] },
      { id: 'gimel-nun', label: 'ג / נ', glyphs: ['ג', 'נ'] },
      { id: 'ayin-tsadi', label: 'ע / צ / ץ', glyphs: ['ע', 'צ', 'ץ'] },
      { id: 'tet-mem', label: 'ט / מ', glyphs: ['ט', 'מ'] }
    ];

    function metaFor(ch) {
      const fallback = GLYPH_DETAILS[ch] || { name: ch, sound: '', cue: '' };
      const gName = DATA.glyphName[ch];
      const lInfo = DATA.letterInfo[baseLetter(ch)];
      return {
        name: gName || (lInfo && lInfo.name) || fallback.name,
        sound: (lInfo && lInfo.sound) || fallback.sound,
        cue: fallback.cue
      };
    }

    let stats = ctx.loadSave(STORAGE_KEY, { streak: 0, bestStreak: 0, solved: 0 });

    const state = {
      selectedGroupId: 'all',
      roundCount: 0,
      colorIdx: 0,
      busy: false,
      lastTarget: null,
      activeDuelHandler: null
    };

    // Nav bar buttons
    ctx.navActions.innerHTML = `
      <button class="pill-btn" id="la-guide-btn" type="button">Compare Shapes</button>
      <div class="mode-pill" id="la-streak-pill">🔥 ${stats.streak || 0}</div>
    `;

    // Top slot: group filter chips + prompt card
    ctx.topSlot.innerHTML = `
      <div class="la-filter-row" id="la-filter-row"></div>
      <div class="la-prompt-box" id="la-prompt-box" aria-live="polite"></div>
    `;

    // Main stage + Cheat sheet modal
    ctx.stage.innerHTML = `
      <div class="la-stage-wrap">
        <div id="la-board-area"></div>
        <div id="la-tip-slot"></div>
      </div>

      <div class="modal-backdrop" id="la-guide-backdrop">
        <div class="la-guide-panel">
          <div class="la-guide-header">
            <h2>Lookalike Field Guide</h2>
            <button class="pill-btn" id="la-close-guide" type="button">Back to Drill</button>
          </div>
          <div class="la-guide-list" id="la-guide-list"></div>
        </div>
      </div>
    `;

    const streakPill = ctx.navActions.querySelector('#la-streak-pill');
    const guideBtn = ctx.navActions.querySelector('#la-guide-btn');
    const filterRow = ctx.topSlot.querySelector('#la-filter-row');
    const promptBox = ctx.topSlot.querySelector('#la-prompt-box');
    const boardArea = ctx.stage.querySelector('#la-board-area');
    const tipSlot = ctx.stage.querySelector('#la-tip-slot');
    const guideBackdrop = ctx.stage.querySelector('#la-guide-backdrop');
    const guidePanel = ctx.stage.querySelector('.la-guide-panel');
    const guideList = ctx.stage.querySelector('#la-guide-list');
    const closeGuideBtn = ctx.stage.querySelector('#la-close-guide');

    guidePanel.addEventListener('click', e => e.stopPropagation());

    function updateStats(cleanSolve) {
      if (cleanSolve) {
        stats.streak = (stats.streak || 0) + 1;
        stats.bestStreak = Math.max(stats.bestStreak || 0, stats.streak);
      } else {
        stats.streak = 0;
      }
      stats.solved = (stats.solved || 0) + 1;
      ctx.saveData(STORAGE_KEY, stats);
      streakPill.textContent = `🔥 ${stats.streak}`;
    }

    function renderFilterChips() {
      filterRow.innerHTML = '';
      const allBtn = document.createElement('button');
      allBtn.type = 'button';
      allBtn.className = 'la-chip' + (state.selectedGroupId === 'all' ? ' active' : '');
      allBtn.style.fontFamily = 'system-ui, sans-serif';
      allBtn.style.fontSize = '0.8rem';
      allBtn.textContent = 'All Pairs';
      allBtn.addEventListener('click', () => {
        if (state.busy) return;
        state.selectedGroupId = 'all';
        renderFilterChips();
        nextRound();
      });
      filterRow.appendChild(allBtn);

      GROUPS.forEach(g => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'la-chip' + (state.selectedGroupId === g.id ? ' active' : '');
        chip.textContent = g.label;
        chip.addEventListener('click', () => {
          if (state.busy) return;
          state.selectedGroupId = g.id;
          renderFilterChips();
          nextRound();
        });
        filterRow.appendChild(chip);
      });
    }

    function showTip(html, kind = '') {
      tipSlot.innerHTML = `<div class="la-tip-card ${kind}">${html}</div>`;
    }

    function clearTip() {
      tipSlot.innerHTML = '';
    }

    function pickGroup() {
      if (state.selectedGroupId !== 'all') {
        return GROUPS.find(g => g.id === state.selectedGroupId) || GROUPS[0];
      }
      return GROUPS[Math.floor(Math.random() * GROUPS.length)];
    }

    function nextRound() {
      state.busy = false;
      state.activeDuelHandler = null;
      clearTip();

      const group = pickGroup();
      const candidates = group.glyphs.filter(g => g !== state.lastTarget);
      const target = (candidates.length ? candidates : group.glyphs)[
        Math.floor(Math.random() * (candidates.length || group.glyphs.length))
      ];
      state.lastTarget = target;

      const color = PALETTE[state.colorIdx % PALETTE.length];
      state.colorIdx++;
      promptBox.style.setProperty('--accent', color.main);
      promptBox.style.setProperty('--accent-soft', color.soft);

      // Rotate between Duel, 3x3 Twin Hunt, and Real-Word Spotter (when available)
      const matchingWords = DATA.words.filter(w => Array.from(w.hebrew).includes(target));
      const roll = state.roundCount % 3;
      state.roundCount++;

      if (roll === 0) {
        renderDuelRound(group, target, color);
      } else if (roll === 1 || matchingWords.length === 0) {
        renderHuntRound(group, target, color);
      } else {
        const word = matchingWords[Math.floor(Math.random() * matchingWords.length)];
        renderWordSpotRound(group, target, word, color);
      }
    }

    /* 1. Side-by-Side Duel */
    function renderDuelRound(group, target, color) {
      ctx.setModeLabel('Lookalike Duel');
      const targetMeta = metaFor(target);
      let hadError = false;

      promptBox.innerHTML = `
        <span class="la-kicker">Which letter is…</span>
        <span class="la-target-name">${targetMeta.name}</span>
        <span class="la-target-sound">Sound: ${targetMeta.sound}</span>
      `;
      ctx.setFooter('Tap the matching Hebrew letter (or press 1, 2, 3)');

      const options = shuffle(group.glyphs);
      const row = document.createElement('div');
      row.className = 'la-duel-row';

      const buttons = options.map((glyph, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'la-duel-card';
        btn.innerHTML = `<span class="la-key-hint">${idx + 1}</span><span>${glyph}</span>`;

        btn.addEventListener('click', () => choose(glyph, btn));
        row.appendChild(btn);
        return { glyph, btn };
      });

      function choose(glyph, btn) {
        if (state.busy || btn.disabled) return;
        const tappedMeta = metaFor(glyph);

        if (glyph === target) {
          state.busy = true;
          ctx.vibrate(10);
          btn.classList.add('correct');
          updateStats(!hadError);
          showTip(
            `✓ <span class="la-inline-glyph">${target}</span> <strong>${targetMeta.name}</strong> — ${targetMeta.cue}.`,
            'tip-good'
          );
          ctx.setTimeout(nextRound, 950);
        } else {
          hadError = true;
          stats.streak = 0;
          streakPill.textContent = '🔥 0';
          btn.classList.add('wrong', 'shake');
          btn.disabled = true;
          showTip(
            `That's <span class="la-inline-glyph">${glyph}</span> <strong>${tappedMeta.name}</strong> (${tappedMeta.cue.toLowerCase()}).<br>` +
            `Look for <strong>${targetMeta.name}</strong>: ${targetMeta.cue.toLowerCase()}!`,
            'tip-warn'
          );
        }
      }

      state.activeDuelHandler = (numIdx) => {
        if (buttons[numIdx]) choose(buttons[numIdx].glyph, buttons[numIdx].btn);
      };

      boardArea.innerHTML = '';
      boardArea.appendChild(row);
    }

    /* 2. 3x3 Twin Grid Hunt */
    function renderHuntRound(group, target, color) {
      ctx.setModeLabel('Twin Grid Hunt');
      const targetMeta = metaFor(target);
      const targetGoal = 3;
      let foundCount = 0;
      let hadError = false;

      function updateDots() {
        const dots = promptBox.querySelector('.la-dots');
        if (!dots) return;
        dots.innerHTML = Array.from({ length: targetGoal }, (_, i) =>
          `<span class="la-dot ${i < foundCount ? 'filled' : ''}"></span>`
        ).join('');
      }

      promptBox.innerHTML = `
        <span class="la-kicker">Tap all ${targetGoal} matching letters</span>
        <span class="la-target-name">${targetMeta.name}</span>
        <span class="la-target-sound">Sound: ${targetMeta.sound}</span>
        <div class="la-dots"></div>
      `;
      updateDots();
      ctx.setFooter(`Scan carefully — every tile is from the ${group.label} lookalike family`);

      const others = group.glyphs.filter(g => g !== target);
      const cells = [target, target, target];
      while (cells.length < 9) {
        cells.push(others[Math.floor(Math.random() * others.length)]);
      }

      const grid = document.createElement('div');
      grid.className = 'la-hunt-grid';

      shuffle(cells).forEach(glyph => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'la-hunt-tile';
        btn.textContent = glyph;

        let isFound = false;
        btn.addEventListener('click', () => {
          if (state.busy || isFound) return;
          if (glyph === target) {
            isFound = true;
            foundCount++;
            ctx.vibrate(10);
            btn.style.setProperty('--found-main', color.main);
            btn.style.setProperty('--found-soft', color.soft);
            btn.classList.add('found');
            updateDots();

            if (foundCount >= targetGoal) {
              state.busy = true;
              updateStats(!hadError);
              showTip(
                `✓ All ${targetGoal} spotted! <span class="la-inline-glyph">${target}</span> <strong>${targetMeta.name}</strong>: ${targetMeta.cue.toLowerCase()}.`,
                'tip-good'
              );
              ctx.setTimeout(nextRound, 950);
            }
          } else {
            hadError = true;
            stats.streak = 0;
            streakPill.textContent = '🔥 0';
            const wrongMeta = metaFor(glyph);
            btn.classList.remove('shake', 'wrong-flash');
            void btn.offsetWidth;
            btn.classList.add('shake', 'wrong-flash');
            ctx.setTimeout(() => btn.classList.remove('wrong-flash'), 340);
            showTip(
              `Careful — <span class="la-inline-glyph">${glyph}</span> is <strong>${wrongMeta.name}</strong> (${wrongMeta.cue.toLowerCase()}).`,
              'tip-warn'
            );
          }
        });

        grid.appendChild(btn);
      });

      boardArea.innerHTML = '';
      boardArea.appendChild(grid);
    }

    /* 3. Spot Inside a Real Hebrew Word */
    function renderWordSpotRound(group, target, word, color) {
      ctx.setModeLabel('Spot in a Word');
      const targetMeta = metaFor(target);
      const chars = Array.from(word.hebrew);
      const totalTargets = chars.filter(c => c === target).length;
      let foundCount = 0;
      let hadError = false;

      promptBox.innerHTML = `
        <span class="la-kicker">Find inside this Hebrew word</span>
        <span class="la-target-name">${targetMeta.name}</span>
        <span class="la-target-sound">Sound: ${targetMeta.sound}</span>
      `;
      ctx.setFooter(`Tap ${totalTargets > 1 ? `all ${totalTargets}` : 'the'} ${targetMeta.name} inside the word`);

      const card = document.createElement('div');
      card.className = 'la-word-card';

      const wordRow = document.createElement('div');
      wordRow.className = 'la-word-letters';

      const gloss = document.createElement('div');
      gloss.className = 'la-word-gloss';
      gloss.textContent = 'Reveal the letter to see the word meaning';

      chars.forEach(ch => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'la-word-char';
        btn.textContent = ch;
        let done = false;

        btn.addEventListener('click', () => {
          if (state.busy || done) return;
          if (ch === target) {
            done = true;
            foundCount++;
            ctx.vibrate(10);
            btn.style.setProperty('--found-main', color.main);
            btn.style.setProperty('--found-soft', color.soft);
            btn.classList.add('found');

            if (foundCount >= totalTargets) {
              state.busy = true;
              updateStats(!hadError);
              gloss.innerHTML = `<strong>${word.english}</strong> · <em>${word.translit}</em>`;
              showTip(
                `✓ <span class="la-inline-glyph">${target}</span> <strong>${targetMeta.name}</strong> spotted in "${word.hebrew}" (${word.english})!`,
                'tip-good'
              );
              ctx.setTimeout(nextRound, 1150);
            }
          } else {
            hadError = true;
            stats.streak = 0;
            streakPill.textContent = '🔥 0';
            const tappedInfo = metaFor(ch);
            btn.classList.remove('shake');
            void btn.offsetWidth;
            btn.classList.add('shake');
            showTip(
              `That letter is <span class="la-inline-glyph">${ch}</span> <strong>${tappedInfo.name}</strong>. Keep looking for <strong>${targetMeta.name}</strong> (${targetMeta.cue.toLowerCase()}).`,
              'tip-warn'
            );
          }
        });

        wordRow.appendChild(btn);
      });

      card.appendChild(wordRow);
      card.appendChild(gloss);
      boardArea.innerHTML = '';
      boardArea.appendChild(card);
    }

    /* Field Guide Modal */
    function openGuide() {
      guideList.innerHTML = GROUPS.map(g => {
        const items = g.glyphs.map(ch => {
          const m = metaFor(ch);
          return `
            <div class="la-guide-item">
              <div class="la-guide-char">${ch}</div>
              <div class="la-guide-text">
                <strong>${m.name} (${m.sound})</strong>
                <span>${m.cue}</span>
              </div>
            </div>
          `;
        }).join('');
        return `<div class="la-guide-group">${items}</div>`;
      }).join('');
      guideBackdrop.classList.add('open');
    }

    function closeGuide() {
      guideBackdrop.classList.remove('open');
    }

    guideBtn.addEventListener('click', openGuide);
    closeGuideBtn.addEventListener('click', closeGuide);
    guideBackdrop.addEventListener('click', closeGuide);

    ctx.onKey(e => {
      if (guideBackdrop.classList.contains('open')) {
        if (e.key === 'Escape') closeGuide();
        return;
      }
      if (state.activeDuelHandler && ['1', '2', '3'].includes(e.key)) {
        state.activeDuelHandler(Number(e.key) - 1);
      }
    });

    renderFilterChips();
    nextRound();
  }
});
