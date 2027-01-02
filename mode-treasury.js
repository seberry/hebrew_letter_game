// ============================================================================
// MODE: Hebrew Word Treasury (Original Coloring Board + Word/Letter Challenges)
// ============================================================================
registerMode({
  id: 'treasury',
  title: 'Word Treasury',
  badge: 'Words & Challenges',
  hebrewSample: 'שלום',
  accent: '#2E7D6F',
  accentSoft: '#E3F3F0',
  description: 'Color matching Hebrew letters to reveal illustrated words, unlock reading & spelling challenges, and collect all 20 in gold.',

  getSummary(DATA) {
    const total = DATA.words.length || 20;
    try {
      const parsed = JSON.parse(localStorage.getItem('hebrew_word_treasury_v1'));
      if (!parsed || !parsed.words) return `★ 0/${total} Collected`;
      let owned = 0, mastered = 0;
      Object.values(parsed.words).forEach(p => {
        if ((Number(p.colored) || 0) >= 5) owned++;
        if ((Number(p.challenges) || 0) >= 5) mastered++;
      });
      return `★ ${mastered}/${total} Collected · ${owned}/${total} Owned`;
    } catch (_) {
      return `★ 0/${total} Collected`;
    }
  },

  css: `
    #target-box {
      --accent: #3B7DDD;
      --accent-soft: #E6F0FD;
      background: var(--accent-soft);
      border: 2px solid var(--accent);
      color: var(--accent);
      padding: 10px 26px;
      border-radius: 20px;
      min-width: 175px;
      text-align: center;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.05);
      transition: background 0.25s ease, border-color 0.25s ease, color 0.25s ease;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 3px;
      direction: ltr;
    }

    .target-hebrew {
      font-family: 'Frank Ruhl Libre', serif;
      font-size: clamp(2rem, 7.5vw, 2.65rem);
      font-weight: 700;
      line-height: 1.05;
      direction: rtl;
    }

    .target-english {
      font-size: 0.92rem;
      font-weight: 700;
      letter-spacing: 0.03em;
      font-family: system-ui, -apple-system, sans-serif;
    }

    .target-sound {
      font-size: 0.82rem;
      font-weight: 600;
      opacity: 0.82;
      font-family: system-ui, -apple-system, sans-serif;
    }

    .target-dots {
      display: flex;
      gap: 6px;
      margin-top: 5px;
      min-height: 10px;
    }

    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      border: 2px solid var(--accent);
      background: transparent;
      transition: background 0.2s ease, transform 0.2s ease;
    }

    .dot.filled {
      background: var(--accent);
      transform: scale(1.15);
    }

    #challenge-box {
      display: none;
      background: #FFFDF9;
      border: 2px solid #3B6FD4;
      color: #22223b;
      padding: 12px 26px;
      border-radius: 20px;
      min-width: min(100%, 310px);
      text-align: center;
      box-shadow: 0 4px 14px rgba(59, 111, 212, 0.08);
      flex-direction: column;
      align-items: center;
      gap: 4px;
      direction: ltr;
      font-family: system-ui, -apple-system, sans-serif;
    }

    .challenge-kicker {
      font-size: 0.78rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      color: #3B6FD4;
    }

    .challenge-meaning {
      font-size: clamp(1.5rem, 5.5vw, 1.9rem);
      font-weight: 800;
      color: #22223b;
      line-height: 1.15;
    }

    .challenge-translit {
      font-size: 1rem;
      color: #6b655d;
      font-style: italic;
      font-weight: 600;
    }

    .challenge-stars {
      font-size: 0.88rem;
      color: #D97706;
      letter-spacing: 0.12em;
      margin-top: 2px;
    }

    #board {
      flex: 1;
      display: flex;
      flex-wrap: wrap;
      align-content: center;
      justify-content: center;
      gap: 16px;
      width: 100%;
      user-select: none;
      direction: rtl;
      padding: 8px 0;
    }

    .word-card {
      background: #FFFDF9;
      border: 1.5px solid #E7E1D6;
      border-radius: 20px;
      padding: 12px 18px 10px;
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      box-shadow: 0 3px 10px rgba(0,0,0,0.03);
      transition: transform 0.25s ease, opacity 0.24s ease;
    }

    .word-card.vanishing {
      transform: scale(0.72) translateY(-14px);
      opacity: 0;
      pointer-events: none;
    }

    .word {
      display: inline-flex;
      align-items: center;
      white-space: nowrap;
      gap: 0.05em;
      font-size: clamp(2.35rem, 9.5vw, 3.45rem);
      direction: rtl;
    }

    .ownership-pips {
      display: flex;
      gap: 4px;
      direction: ltr;
      align-items: center;
    }

    .pip {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #E2DDD3;
    }

    .pip.owned-pip { background: #2E7D6F; }
    .pip.gold-pip  { background: #D97706; }

    .letter {
      cursor: pointer;
      border: 0;
      font-size: inherit;
      line-height: 1.15;
      min-width: 1.02em;
      min-height: 1.18em;
      touch-action: manipulation;
      padding: 0 0.07em;
      border-radius: 0.18em;
      transition:
        color 0.2s ease,
        background 0.2s ease,
        -webkit-text-stroke-color 0.2s ease,
        transform 0.15s ease;
      font-family: 'Frank Ruhl Libre', serif;
      background: transparent;
      color: transparent;
      -webkit-text-stroke: 2px #b5afa6;
    }

    .letter:active { transform: scale(0.92); }

    .letter.colored {
      color: var(--letter-color, #3B7DDD);
      -webkit-text-stroke: 2px var(--letter-color, #3B7DDD);
      background: var(--letter-soft, #E6F0FD);
      animation: pop 0.36s cubic-bezier(.4, 2, .3, .9);
      cursor: default;
    }

    #challenge-stage {
      display: none;
      flex: 1;
      width: 100%;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 20px;
      padding: 8px 0;
    }

    .choices-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(130px, 190px));
      gap: 14px;
      direction: rtl;
    }

    .word-choice-btn {
      font-family: 'Frank Ruhl Libre', serif;
      font-size: clamp(2rem, 7vw, 2.5rem);
      font-weight: 700;
      padding: 16px 14px;
      border-radius: 18px;
      border: 2px solid #DED8CC;
      background: #FFFDF9;
      color: #22223b;
      cursor: pointer;
      touch-action: manipulation;
      transition: transform 0.14s ease, border-color 0.2s ease, background 0.2s ease;
    }

    .word-choice-btn:active { transform: scale(0.96); }
    .word-choice-btn.wrong {
      border-color: #E5A3AC;
      background: #FCE8EB;
      color: #9F1239;
      opacity: 0.65;
    }
    .word-choice-btn.correct {
      border-color: #2E7D6F;
      background: #E3F3F0;
      color: #1F574D;
    }

    .slots-row {
      display: flex;
      gap: 10px;
      direction: rtl;
      justify-content: center;
    }

    .slot {
      width: clamp(52px, 15vw, 66px);
      height: clamp(62px, 17vw, 76px);
      border-radius: 16px;
      border: 2.5px dashed #C7C0B3;
      background: #F5F1E9;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Frank Ruhl Libre', serif;
      font-size: clamp(2.1rem, 7vw, 2.6rem);
      font-weight: 700;
      color: #22223b;
      transition: all 0.2s ease;
    }

    .slot.active-slot {
      border-style: solid;
      border-color: #3B6FD4;
      background: #EEF4FF;
      box-shadow: 0 0 0 4px rgba(59, 111, 212, 0.12);
    }

    .slot.filled-slot {
      border-style: solid;
      border-color: #2E7D6F;
      background: #E3F3F0;
      color: #1F574D;
      animation: pop 0.32s cubic-bezier(.4, 2, .3, .9);
    }

    .tile-pool {
      display: grid;
      grid-template-columns: repeat(3, minmax(64px, 82px));
      gap: 10px;
      direction: rtl;
    }

    .tile-btn {
      font-family: 'Frank Ruhl Libre', serif;
      font-size: clamp(1.85rem, 6vw, 2.25rem);
      font-weight: 700;
      height: 62px;
      border-radius: 16px;
      border: 2px solid #DED8CC;
      background: #FFFDF9;
      color: #22223b;
      cursor: pointer;
      touch-action: manipulation;
      box-shadow: 0 2px 5px rgba(0,0,0,0.04);
      transition: transform 0.12s ease, background 0.18s ease, border-color 0.18s ease;
    }

    .tile-btn:active { transform: scale(0.93); }
    .tile-btn.wrong-flash {
      border-color: #D1495B;
      background: #FCE8EB;
    }

    .reveal-card {
      background: #FFFDF9;
      border: 2px solid #E5DFD3;
      border-radius: 26px;
      padding: 22px 24px 18px;
      width: min(100%, 340px);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      box-shadow: 0 18px 42px rgba(34, 34, 59, 0.18);
      animation: cardIn 0.26s cubic-bezier(.3, 1.4, .4, 1);
      cursor: pointer;
      direction: ltr;
      text-align: center;
    }

    .reveal-card.gold-card {
      border-color: #D97706;
      background: linear-gradient(155deg, #FFFDF7 0%, #FEF3C7 100%);
    }

    @keyframes cardIn {
      from { transform: scale(0.86) translateY(10px); opacity: 0; }
      to   { transform: scale(1) translateY(0); opacity: 1; }
    }

    .reveal-svg { width: 104px; height: 104px; }

    .reveal-hebrew {
      font-family: 'Frank Ruhl Libre', serif;
      font-size: 2.8rem;
      font-weight: 700;
      line-height: 1.05;
      direction: rtl;
      display: inline-flex;
      gap: 2px;
    }

    .reveal-translit {
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 1.08rem;
      font-weight: 600;
      color: #6b655d;
      font-style: italic;
    }

    .reveal-english {
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 1.45rem;
      font-weight: 800;
      color: #22223b;
    }

    .reveal-badge {
      margin-top: 4px;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 0.85rem;
      font-weight: 700;
      padding: 6px 14px;
      border-radius: 999px;
      background: #EFECE6;
      color: #4A463F;
    }

    .reveal-badge.owned-badge { background: #E3F3F0; color: #1F574D; }
    .reveal-badge.gold-badge  { background: #FDE68A; color: #92400E; }

    .tap-note {
      margin-top: 4px;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 0.78rem;
      color: #8C857B;
    }

    .box-panel {
      background: #FAF7F2;
      border-radius: 26px;
      width: min(100%, 720px);
      max-height: 88dvh;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      box-shadow: 0 20px 50px rgba(34, 34, 59, 0.24);
      direction: ltr;
      font-family: system-ui, -apple-system, sans-serif;
    }

    .box-header {
      padding: 16px 20px 12px;
      background: #FFFDF9;
      border-bottom: 1px solid #E7E1D6;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .box-title-group h2 {
      margin: 0;
      font-size: 1.2rem;
      color: #22223b;
    }

    .box-stats {
      font-size: 0.83rem;
      color: #6b655d;
      margin-top: 2px;
    }

    .box-grid {
      padding: 16px;
      overflow-y: auto;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 12px;
    }

    .collect-tile {
      border-radius: 18px;
      padding: 12px 10px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
      min-height: 158px;
      text-align: center;
      position: relative;
      transition: transform 0.15s ease;
    }

    .collect-tile.unseen {
      border: 2px dashed #DED8CC;
      background: #F3EFE8;
      color: #9E978C;
      justify-content: center;
    }

    .collect-tile.sketching {
      border: 1.5px solid #DED8CC;
      background: #FFFDF9;
      cursor: pointer;
    }

    .collect-tile.owned {
      border: 2px solid #2E7D6F;
      background: #FFFDF9;
      cursor: pointer;
    }

    .collect-tile.mastered {
      border: 2px solid #D97706;
      background: linear-gradient(145deg, #FFFDF6 0%, #FEF3C7 55%, #FDE68A 100%);
      box-shadow: 0 4px 14px rgba(217, 119, 6, 0.16), inset 0 0 0 2px rgba(255, 253, 245, 0.85);
      cursor: pointer;
    }

    .collect-tile.clickable:active { transform: scale(0.96); }

    .seal-badge {
      position: absolute;
      top: 7px;
      right: 8px;
      font-size: 0.78rem;
      background: #D97706;
      color: #FFF;
      width: 22px;
      height: 22px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 4px rgba(180, 83, 9, 0.3);
    }

    .tile-svg { width: 54px; height: 54px; }
    .tile-svg.faint { filter: grayscale(0.55); opacity: 0.65; }

    .tile-hebrew {
      font-family: 'Frank Ruhl Libre', serif;
      font-size: 1.65rem;
      font-weight: 700;
      line-height: 1.05;
      direction: rtl;
      color: #22223b;
    }

    .tile-hebrew.outlined {
      color: transparent;
      -webkit-text-stroke: 1.4px #8C857B;
    }

    .tile-meta {
      font-size: 0.8rem;
      color: #4A463F;
      font-weight: 600;
      line-height: 1.25;
    }

    .tile-sub {
      font-size: 0.72rem;
      color: #7A746B;
    }

    .box-footer {
      padding: 10px 18px 14px;
      background: #FFFDF9;
      border-top: 1px solid #E7E1D6;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.8rem;
      color: #7A746B;
    }

    .reset-link {
      border: none;
      background: transparent;
      color: #9E978C;
      font-size: 0.78rem;
      cursor: pointer;
      text-decoration: underline;
    }
  `,

  mount(ctx) {
    const { PALETTE, DATA, shuffle, baseLetter, displayForms } = ctx;
    const WORDS_LIST = DATA.words;
    const STORAGE_KEY = 'hebrew_word_treasury_v1';
    const ACTIVE_POOL_SIZE = 6;
    const BOARD_WORD_COUNT = 4;
    const WORD_MAP = Object.fromEntries(WORDS_LIST.map(w => [w.id, w]));

    // Build mode DOM slots
    ctx.navActions.innerHTML = `
      <button class="pill-btn" id="mode-toggle-btn" style="display:none;" type="button">Color Board</button>
      <button class="pill-btn" id="box-btn" type="button">Word Box · ★ 0/${WORDS_LIST.length}</button>
    `;

    ctx.topSlot.innerHTML = `
      <div id="target-box" aria-live="polite"></div>
      <div id="challenge-box" aria-live="polite"></div>
    `;

    ctx.stage.innerHTML = `
      <div id="board"></div>
      <div id="challenge-stage"></div>

      <div class="modal-backdrop" id="reveal-backdrop">
        <div class="reveal-card" id="reveal-card"></div>
      </div>

      <div class="modal-backdrop" id="box-backdrop">
        <div class="box-panel">
          <div class="box-header">
            <div class="box-title-group">
              <h2>Word Box</h2>
              <div class="box-stats" id="box-stats"></div>
            </div>
            <button class="pill-btn" id="close-box-btn" type="button">Back to Game</button>
          </div>
          <div class="box-grid" id="box-grid"></div>
          <div class="box-footer">
            <span>Tap any Owned or ★ Collected word to practice it</span>
            <button class="reset-link" id="reset-btn" type="button">Reset progress</button>
          </div>
        </div>
      </div>
    `;

    const modeToggleBtn = ctx.navActions.querySelector('#mode-toggle-btn');
    const boxBtn = ctx.navActions.querySelector('#box-btn');
    const targetBox = ctx.topSlot.querySelector('#target-box');
    const challengeBox = ctx.topSlot.querySelector('#challenge-box');
    const boardEl = ctx.stage.querySelector('#board');
    const challengeStage = ctx.stage.querySelector('#challenge-stage');
    const revealBackdrop = ctx.stage.querySelector('#reveal-backdrop');
    const revealCard = ctx.stage.querySelector('#reveal-card');
    const boxBackdrop = ctx.stage.querySelector('#box-backdrop');
    const boxPanel = ctx.stage.querySelector('.box-panel');
    const boxGrid = ctx.stage.querySelector('#box-grid');
    const boxStats = ctx.stage.querySelector('#box-stats');
    const closeBoxBtn = ctx.stage.querySelector('#close-box-btn');
    const resetBtn = ctx.stage.querySelector('#reset-btn');

    boxPanel.addEventListener('click', e => e.stopPropagation());

    function loadProgress() {
      const parsed = ctx.loadSave(STORAGE_KEY, null);
      const wordsProg = {};
      WORDS_LIST.forEach(w => {
        const saved = parsed && parsed.words && parsed.words[w.id];
        wordsProg[w.id] = {
          colored: saved ? Number(saved.colored) || 0 : 0,
          challenges: saved ? Math.min(5, Number(saved.challenges) || 0) : 0
        };
      });
      const validPool = Array.isArray(parsed && parsed.activePool)
        ? parsed.activePool.filter(id => WORD_MAP[id] && wordsProg[id].colored < 5)
        : [];
      return { words: wordsProg, activePool: validPool };
    }

    let save = loadProgress();

    const state = {
      mode: 'coloring',
      boardCards: [],
      letters: [],
      currentTarget: null,
      currentColor: PALETTE[0],
      colorIndex: 0,
      busy: false,
      challengeQueue: [],
      lastChallengedIds: [],
      activeChallenge: null,
      revealCallback: null,
      revealOpenedAt: 0,
      resetArmed: false
    };

    function getCounts() {
      let seen = 0, owned = 0, mastered = 0;
      WORDS_LIST.forEach(w => {
        const p = save.words[w.id];
        if (p.colored > 0) seen++;
        if (p.colored >= 5) owned++;
        if (p.challenges >= 5) mastered++;
      });
      return { seen, owned, mastered };
    }

    function updateHeaderCounts() {
      const { owned, mastered } = getCounts();
      boxBtn.textContent = `Word Box · ★ ${mastered}/${WORDS_LIST.length}`;
      if (owned === WORDS_LIST.length && mastered < WORDS_LIST.length && WORDS_LIST.length > 0) {
        modeToggleBtn.style.display = '';
        modeToggleBtn.textContent = state.mode === 'coloring' ? 'Challenges' : 'Color Board';
      } else {
        modeToggleBtn.style.display = 'none';
      }
    }

    function persist() {
      ctx.saveData(STORAGE_KEY, save);
      updateHeaderCounts();
    }

    function refillActivePool() {
      save.activePool = save.activePool.filter(id => WORD_MAP[id] && save.words[id].colored < 5);
      if (save.activePool.length >= ACTIVE_POOL_SIZE) return;
      const candidates = shuffle(
        WORDS_LIST.map(w => w.id).filter(id => save.words[id].colored < 5 && !save.activePool.includes(id))
      );
      while (save.activePool.length < ACTIVE_POOL_SIZE && candidates.length > 0) {
        save.activePool.push(candidates.pop());
      }
    }

    function pickBoardWords() {
      refillActivePool();
      const chosen = shuffle(save.activePool).slice(0, BOARD_WORD_COUNT);
      if (chosen.length < BOARD_WORD_COUNT) {
        const unmastered = shuffle(
          WORDS_LIST.map(w => w.id).filter(id => !chosen.includes(id) && save.words[id].challenges < 5)
        );
        while (chosen.length < BOARD_WORD_COUNT && unmastered.length > 0) {
          chosen.push(unmastered.pop());
        }
      }
      if (chosen.length < BOARD_WORD_COUNT) {
        const rest = shuffle(WORDS_LIST.map(w => w.id).filter(id => !chosen.includes(id)));
        while (chosen.length < BOARD_WORD_COUNT && rest.length > 0) {
          chosen.push(rest.pop());
        }
      }
      return shuffle(chosen).map(id => WORD_MAP[id]);
    }

    function renderPipsHtml(wordId) {
      const p = save.words[wordId];
      if (p.challenges >= 5) {
        return Array.from({ length: 5 }, () => `<span class="pip gold-pip"></span>`).join('');
      }
      return Array.from({ length: 5 }, (_, i) =>
        `<span class="pip ${i < Math.min(5, p.colored) ? 'owned-pip' : ''}"></span>`
      ).join('');
    }

    function startColoringBoard() {
      if (WORDS_LIST.length === 0) {
        ctx.setFooter('words.js was not found — make sure words.js is in the same folder.', true);
        return;
      }
      state.mode = 'coloring';
      state.busy = false;
      ctx.setModeLabel('Coloring Board');
      challengeBox.style.display = 'none';
      challengeStage.style.display = 'none';
      targetBox.style.display = 'flex';
      boardEl.style.display = 'flex';
      ctx.setFooter('Tap every matching Hebrew letter to reveal each word');
      updateHeaderCounts();

      const boardWords = pickBoardWords();
      boardEl.innerHTML = '';
      state.boardCards = [];
      state.letters = [];

      boardWords.forEach((word, cardIdx) => {
        const cardEl = document.createElement('div');
        cardEl.className = 'word-card';

        const wordSpan = document.createElement('div');
        wordSpan.className = 'word';

        const pipsEl = document.createElement('div');
        pipsEl.className = 'ownership-pips';
        pipsEl.innerHTML = renderPipsHtml(word.id);

        const cardLetterIndices = [];

        Array.from(word.hebrew).forEach(char => {
          const idx = state.letters.length;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'letter';
          btn.textContent = char;
          btn.setAttribute('aria-label', DATA.glyphName[char] || char);
          btn.addEventListener('click', () => handleLetterClick(idx));

          state.letters.push({
            char,
            base: baseLetter(char),
            colored: false,
            color: null,
            cardIdx,
            dom: btn
          });
          cardLetterIndices.push(idx);
          wordSpan.appendChild(btn);
        });

        cardEl.appendChild(wordSpan);
        cardEl.appendChild(pipsEl);
        boardEl.appendChild(cardEl);

        state.boardCards.push({
          word,
          cleared: false,
          letterIndices: cardLetterIndices,
          dom: cardEl,
          pipsDom: pipsEl
        });
      });

      persist();
      pickNextTarget();
    }

    function activeRemainingLetters() {
      return state.letters.filter(l => !state.boardCards[l.cardIdx].cleared && !l.colored);
    }

    function updateTargetDots() {
      const matching = state.letters.filter(
        l => !state.boardCards[l.cardIdx].cleared && l.base === state.currentTarget
      );
      const dotsEl = targetBox.querySelector('.target-dots');
      if (!dotsEl) return;
      dotsEl.innerHTML = matching
        .map(l => `<span class="dot ${l.colored ? 'filled' : ''}"></span>`)
        .join('');
    }

    function renderTargetBox(base) {
      const info = DATA.letterInfo[base] || { name: '', sound: '' };
      targetBox.style.setProperty('--accent', state.currentColor.main);
      targetBox.style.setProperty('--accent-soft', state.currentColor.soft);
      targetBox.innerHTML = `
        <span class="target-hebrew">${displayForms(base)}</span>
        <span class="target-english">${info.name}</span>
        <span class="target-sound">Sound: ${info.sound}</span>
        <div class="target-dots"></div>
      `;
      updateTargetDots();
    }

    function pickNextTarget() {
      const remaining = activeRemainingLetters();
      if (remaining.length === 0) {
        state.currentTarget = null;
        onBoardCleared();
        return;
      }
      const uniqueBases = [...new Set(remaining.map(l => l.base))];
      const nextBase = uniqueBases[Math.floor(Math.random() * uniqueBases.length)];
      state.currentTarget = nextBase;
      state.currentColor = PALETTE[state.colorIndex % PALETTE.length];
      state.colorIndex++;
      renderTargetBox(nextBase);
    }

    function handleLetterClick(idx) {
      if (state.busy || state.mode !== 'coloring') return;
      const l = state.letters[idx];
      const card = state.boardCards[l.cardIdx];
      if (card.cleared || l.colored) return;

      if (l.base !== state.currentTarget) {
        l.dom.classList.remove('shake');
        void l.dom.offsetWidth;
        l.dom.classList.add('shake');
        return;
      }

      ctx.vibrate(10);

      l.colored = true;
      l.color = state.currentColor;
      l.dom.style.setProperty('--letter-color', l.color.main);
      l.dom.style.setProperty('--letter-soft', l.color.soft);
      l.dom.classList.add('colored');
      updateTargetDots();

      const wordDone = card.letterIndices.every(i => state.letters[i].colored);

      if (wordDone) {
        state.busy = true;
        save.words[card.word.id].colored += 1;
        const newCount = save.words[card.word.id].colored;
        refillActivePool();
        persist();
        card.pipsDom.innerHTML = renderPipsHtml(card.word.id);

        const paintedLetters = card.letterIndices.map(i => ({
          char: state.letters[i].char,
          color: state.letters[i].color.main
        }));

        let badgeText = `Colored ${Math.min(5, newCount)} of 5`;
        let badgeClass = '';
        if (newCount === 5) {
          badgeText = 'Word Owned! Challenges unlocked';
          badgeClass = 'owned-badge';
        } else if (newCount > 5) {
          const ch = save.words[card.word.id].challenges;
          badgeText = ch >= 5 ? '★ Collected Word' : `Owned · ★ ${ch}/5 challenges`;
          badgeClass = ch >= 5 ? 'gold-badge' : 'owned-badge';
        }

        ctx.setTimeout(() => {
          openRevealModal({
            word: card.word,
            paintedLetters,
            badgeText,
            badgeClass,
            isGold: save.words[card.word.id].challenges >= 5,
            onClose: () => {
              card.dom.classList.add('vanishing');
              boxBtn.classList.remove('gold-pulse');
              void boxBtn.offsetWidth;
              boxBtn.classList.add('gold-pulse');

              ctx.setTimeout(() => {
                card.cleared = true;
                card.dom.style.display = 'none';
                state.busy = false;
                advanceTargetAfterClick();
              }, 230);
            }
          });
        }, 260);
      } else {
        advanceTargetAfterClick();
      }
    }

    function advanceTargetAfterClick() {
      const stillHasTarget = activeRemainingLetters().some(l => l.base === state.currentTarget);
      if (stillHasTarget) {
        updateTargetDots();
      } else {
        ctx.setTimeout(pickNextTarget, 220);
      }
    }

    function onBoardCleared() {
      const { owned } = getCounts();
      const challengeCandidates = WORDS_LIST.filter(w => {
        const p = save.words[w.id];
        return p.colored >= 5 && p.challenges < 5;
      });

      if (challengeCandidates.length > 0) {
        const fresh = shuffle(challengeCandidates.filter(w => !state.lastChallengedIds.includes(w.id)));
        const fallback = shuffle(challengeCandidates.filter(w => state.lastChallengedIds.includes(w.id)));
        const ordered = [...fresh, ...fallback];
        const batchSize = owned === WORDS_LIST.length ? Math.min(4, ordered.length) : Math.min(2, ordered.length);
        state.challengeQueue = ordered.slice(0, batchSize).map(w => w.id);
        state.lastChallengedIds = [...state.challengeQueue];
        runNextChallenge();
      } else {
        startColoringBoard();
      }
    }

    function startSinglePracticeChallenge(wordId) {
      closeWordBox();
      state.challengeQueue = [wordId];
      runNextChallenge();
    }

    function runNextChallenge() {
      if (state.challengeQueue.length === 0) {
        const { owned, mastered } = getCounts();
        if (owned === WORDS_LIST.length && mastered < WORDS_LIST.length) {
          onBoardCleared();
        } else {
          startColoringBoard();
        }
        return;
      }

      const wordId = state.challengeQueue.shift();
      const word = WORD_MAP[wordId];
      const prog = save.words[wordId];
      const tier = prog.challenges < 2 ? 'choice' : 'spell';

      state.mode = 'challenge';
      state.busy = false;
      state.activeChallenge = {
        word,
        tier,
        hadError: false,
        slotIndex: 0
      };

      ctx.setModeLabel(tier === 'choice' ? 'Word Challenge' : 'Letter Challenge');
      targetBox.style.display = 'none';
      boardEl.style.display = 'none';
      challengeBox.style.display = 'flex';
      challengeStage.style.display = 'flex';
      updateHeaderCounts();

      const starsStr = '★'.repeat(prog.challenges) + '☆'.repeat(Math.max(0, 5 - prog.challenges));
      challengeBox.innerHTML = `
        <span class="challenge-kicker">${tier === 'choice' ? 'Pick the Hebrew word' : 'Spell right-to-left'}</span>
        <span class="challenge-meaning">${word.english}</span>
        <span class="challenge-translit">${word.translit}</span>
        <span class="challenge-stars" aria-label="${prog.challenges} of 5 clean challenges">${starsStr}</span>
      `;

      if (tier === 'choice') {
        ctx.setFooter('Choose the matching Hebrew word on the first try for a ★');
        renderMultipleChoiceChallenge(word);
      } else {
        ctx.setFooter('Tap Hebrew letters from right to left to match the sounds');
        renderSpellingChallenge(word);
      }
    }

    function renderMultipleChoiceChallenge(word) {
      challengeStage.innerHTML = '';
      const wordBases = new Set(Array.from(word.hebrew).map(baseLetter));

      const distractors = WORDS_LIST
        .filter(w => w.id !== word.id)
        .map(w => {
          let score = Math.random() * 1.4;
          if (Math.abs(w.hebrew.length - word.hebrew.length) <= 1) score += 1.5;
          if (Array.from(w.hebrew).some(ch => wordBases.has(baseLetter(ch)))) score += 1;
          return { w, score };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
        .map(x => x.w);

      const options = shuffle([word, ...distractors]);
      const grid = document.createElement('div');
      grid.className = 'choices-grid';

      options.forEach(opt => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'word-choice-btn';
        btn.textContent = opt.hebrew;
        btn.addEventListener('click', () => {
          if (state.busy) return;
          if (opt.id === word.id) {
            btn.classList.add('correct');
            completeChallengeRound();
          } else {
            state.activeChallenge.hadError = true;
            btn.classList.add('wrong', 'shake');
            btn.disabled = true;
            ctx.setFooter(`"${opt.hebrew}" means ${opt.english} (${opt.translit}) — try again!`, true);
          }
        });
        grid.appendChild(btn);
      });

      challengeStage.appendChild(grid);
    }

    function buildLetterTilePool(word) {
      const pool = new Set();
      const chars = Array.from(word.hebrew);

      chars.forEach(ch => {
        pool.add(ch);
        if (DATA.finalToBase[ch]) pool.add(DATA.finalToBase[ch]);
        if (DATA.baseToFinal[ch]) pool.add(DATA.baseToFinal[ch]);
      });

      const confusables = [];
      chars.forEach(ch => {
        (DATA.confusables[ch] || []).forEach(c => confusables.push(c));
      });
      shuffle(confusables).forEach(c => {
        if (pool.size < 9) pool.add(c);
      });

      const allGlyphs = shuffle(Object.keys(DATA.glyphName));
      for (const g of allGlyphs) {
        if (pool.size >= 9) break;
        pool.add(g);
      }

      return shuffle([...pool]);
    }

    function renderSpellingChallenge(word) {
      challengeStage.innerHTML = '';
      const chars = Array.from(word.hebrew);

      const slotsRow = document.createElement('div');
      slotsRow.className = 'slots-row';
      const slotEls = chars.map((_, idx) => {
        const s = document.createElement('div');
        s.className = 'slot' + (idx === 0 ? ' active-slot' : '');
        slotsRow.appendChild(s);
        return s;
      });

      const poolEl = document.createElement('div');
      poolEl.className = 'tile-pool';
      const tiles = buildLetterTilePool(word);

      tiles.forEach(glyph => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tile-btn';
        btn.textContent = glyph;
        btn.setAttribute('aria-label', DATA.glyphName[glyph] || glyph);

        btn.addEventListener('click', () => {
          if (state.busy) return;
          const chState = state.activeChallenge;
          const expected = chars[chState.slotIndex];

          if (glyph === expected) {
            ctx.vibrate(10);
            const curSlot = slotEls[chState.slotIndex];
            curSlot.textContent = glyph;
            curSlot.classList.remove('active-slot');
            curSlot.classList.add('filled-slot');

            chState.slotIndex++;
            if (chState.slotIndex < chars.length) {
              slotEls[chState.slotIndex].classList.add('active-slot');
              if (!chState.hadError) {
                ctx.setFooter('Nice! Pick the next letter to the left');
              }
            } else {
              completeChallengeRound();
            }
          } else {
            chState.hadError = true;
            btn.classList.remove('shake', 'wrong-flash');
            void btn.offsetWidth;
            btn.classList.add('shake', 'wrong-flash');
            ctx.setTimeout(() => btn.classList.remove('wrong-flash'), 340);
            ctx.setFooter(`${glyph} is ${DATA.glyphName[glyph] || glyph} — keep trying!`, true);
          }
        });

        poolEl.appendChild(btn);
      });

      challengeStage.appendChild(slotsRow);
      challengeStage.appendChild(poolEl);
    }

    function completeChallengeRound() {
      state.busy = true;
      const { word, hadError } = state.activeChallenge;
      const prog = save.words[word.id];
      const wasAlreadyMastered = prog.challenges >= 5;

      let badgeText = '';
      let badgeClass = '';

      if (!hadError) {
        prog.challenges = Math.min(5, prog.challenges + 1);
        persist();
        if (prog.challenges === 5 && !wasAlreadyMastered) {
          badgeText = '★ Collected! Added to your Word Box in gold';
          badgeClass = 'gold-badge';
        } else if (prog.challenges === 5) {
          badgeText = '★ Clean review! (5 / 5 Collected)';
          badgeClass = 'gold-badge';
        } else {
          badgeText = `★ Clean! (${prog.challenges} of 5 toward Collection)`;
          badgeClass = 'owned-badge';
        }
      } else {
        badgeText = `Solved! (${prog.challenges} / 5 ★ — error-free run adds a star)`;
        badgeClass = '';
      }

      const paintedLetters = Array.from(word.hebrew).map((char, i) => ({
        char,
        color: PALETTE[(state.colorIndex + i) % PALETTE.length].main
      }));

      ctx.setTimeout(() => {
        openRevealModal({
          word,
          paintedLetters,
          badgeText,
          badgeClass,
          isGold: prog.challenges >= 5,
          onClose: () => {
            if (!hadError) {
              boxBtn.classList.remove('gold-pulse');
              void boxBtn.offsetWidth;
              boxBtn.classList.add('gold-pulse');
            }
            state.busy = false;
            runNextChallenge();
          }
        });
      }, 280);
    }

    function openRevealModal({ word, paintedLetters, badgeText, badgeClass, isGold, onClose }) {
      state.revealCallback = onClose;
      state.revealOpenedAt = performance.now();

      const coloredWordHtml = paintedLetters
        .map(l => `<span style="color:${l.color}">${l.char}</span>`)
        .join('');

      revealCard.className = 'reveal-card' + (isGold ? ' gold-card' : '');
      revealCard.innerHTML = `
        <div class="reveal-svg">${word.svg || ''}</div>
        <div class="reveal-hebrew">${coloredWordHtml}</div>
        <div class="reveal-english">${word.english}</div>
        <div class="reveal-translit">${word.translit}</div>
        <div class="reveal-badge ${badgeClass}">${badgeText}</div>
        <div class="tap-note">Tap anywhere to continue</div>
      `;
      revealBackdrop.classList.add('open');
    }

    function dismissRevealModal() {
      if (!revealBackdrop.classList.contains('open')) return;
      if (performance.now() - state.revealOpenedAt < 220) return;
      revealBackdrop.classList.remove('open');
      const cb = state.revealCallback;
      state.revealCallback = null;
      if (cb) cb();
    }

    revealBackdrop.addEventListener('click', dismissRevealModal);

    function openWordBox() {
      state.resetArmed = false;
      resetBtn.textContent = 'Reset progress';
      const { seen, owned, mastered } = getCounts();
      const tot = WORDS_LIST.length;
      boxStats.textContent = `Discovered ${seen}/${tot} · Owned ${owned}/${tot} · ★ Collected ${mastered}/${tot}`;

      boxGrid.innerHTML = '';
      WORDS_LIST.forEach(word => {
        const p = save.words[word.id];
        const tile = document.createElement('div');

        if (p.colored === 0) {
          tile.className = 'collect-tile unseen';
          tile.innerHTML = `
            <div style="font-size:1.7rem; font-weight:700;">?</div>
            <div class="tile-sub">Undiscovered</div>
          `;
        } else if (p.colored < 5) {
          tile.className = 'collect-tile sketching clickable';
          const pips = Array.from({ length: 5 }, (_, i) =>
            `<span class="pip ${i < p.colored ? 'owned-pip' : ''}"></span>`
          ).join('');
          tile.innerHTML = `
            <div class="tile-svg faint">${word.svg || ''}</div>
            <div class="tile-hebrew outlined">${word.hebrew}</div>
            <div class="tile-meta">${word.english} · <em>${word.translit}</em></div>
            <div class="ownership-pips">${pips}</div>
            <div class="tile-sub">Colored ${p.colored}/5</div>
          `;
          tile.addEventListener('click', () => previewWordFromBox(word));
        } else if (p.challenges < 5) {
          tile.className = 'collect-tile owned clickable';
          const stars = '★'.repeat(p.challenges) + '☆'.repeat(5 - p.challenges);
          tile.innerHTML = `
            <div class="tile-svg">${word.svg || ''}</div>
            <div class="tile-hebrew">${word.hebrew}</div>
            <div class="tile-meta">${word.english} · <em>${word.translit}</em></div>
            <div class="tile-sub" style="color:#D97706; font-weight:700;">${stars}</div>
          `;
          tile.addEventListener('click', () => startSinglePracticeChallenge(word.id));
        } else {
          tile.className = 'collect-tile mastered clickable';
          tile.innerHTML = `
            <div class="seal-badge" title="Collected!">★</div>
            <div class="tile-svg">${word.svg || ''}</div>
            <div class="tile-hebrew">${word.hebrew}</div>
            <div class="tile-meta">${word.english} · <em>${word.translit}</em></div>
            <div class="tile-sub" style="color:#92400E; font-weight:700;">★★★★★ Collected</div>
          `;
          tile.addEventListener('click', () => startSinglePracticeChallenge(word.id));
        }

        boxGrid.appendChild(tile);
      });

      boxBackdrop.classList.add('open');
    }

    function previewWordFromBox(word) {
      const p = save.words[word.id];
      closeWordBox();
      openRevealModal({
        word,
        paintedLetters: Array.from(word.hebrew).map((char, i) => ({
          char,
          color: PALETTE[i % PALETTE.length].main
        })),
        badgeText: `Colored ${p.colored} of 5 — color ${5 - p.colored} more to unlock challenges`,
        badgeClass: '',
        isGold: false,
        onClose: () => openWordBox()
      });
    }

    function closeWordBox() {
      boxBackdrop.classList.remove('open');
    }

    boxBtn.addEventListener('click', openWordBox);
    closeBoxBtn.addEventListener('click', closeWordBox);
    boxBackdrop.addEventListener('click', closeWordBox);

    modeToggleBtn.addEventListener('click', () => {
      if (state.busy) return;
      if (state.mode === 'coloring') {
        onBoardCleared();
      } else {
        state.challengeQueue = [];
        startColoringBoard();
      }
    });

    resetBtn.addEventListener('click', () => {
      if (!state.resetArmed) {
        state.resetArmed = true;
        resetBtn.textContent = 'Tap again to confirm reset';
        resetBtn.style.color = '#B42338';
        return;
      }
      localStorage.removeItem(STORAGE_KEY);
      save = loadProgress();
      resetBtn.style.color = '';
      closeWordBox();
      startColoringBoard();
    });

    ctx.onKey(e => {
      if (revealBackdrop.classList.contains('open') && (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape')) {
        e.preventDefault();
        dismissRevealModal();
      } else if (boxBackdrop.classList.contains('open') && e.key === 'Escape') {
        closeWordBox();
      }
    });

    startColoringBoard();
  }
});
