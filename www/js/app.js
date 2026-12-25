/**
 * app.js — Ứng dụng Bé học Tiếng Việt TTH (v1.0.0 — Chặng 1)
 * Giao diện 3 tầng • 5 Phân khu • Khu 1 (29 chữ cái + Vườn bong bóng săn chữ)
 * Khu 2 (Phím đàn 5 dấu thanh + Thả dấu 1 chạm) • Khu 3 (Ghép âm mở & có dấu + Karaoke Đánh vần)
 * Góc Phụ Huynh 3 tab • Hẹn giờ bảo vệ mắt • Sổ tay ôn sai • 6 Mẹo nhớ • 18 Hình dán Tiếng Việt
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'BeHocTiengViet_Save_v1';
  var CURRICULUM_KEY = 'BeHocTiengViet_Curriculum_v1';
  var QUESTIONS_PER_ROUND = 10;

  var defaultSave = {
    stars: 0,
    totalSolved: 0,
    totalCorrectFirstTry: 0,
    zoneSolved: { letters: 0, tones: 0, blending: 0, tracing: 0, reading: 0 },
    levelCompleted: {},
    unlockedStickers: [],
    mistakeNotebook: [], // [{ key, levelId, requireModule, summaryText, wrongCount }]
    seenLessons: [],     // Các bài hướng dẫn 15 giây bé đã xem lần đầu
    dailyCompletedDate: '',
    themeId: 'random',
    activeZone: 'letters',
    homeName: '',
    schoolName: '',
    nameMode: 'mixed',
    speechRate: 1.0,
    eyeLimitMin: 0,
    soundEnabled: true,
    voiceEnabled: true
  };

  var state = {
    save: loadSave(),
    curriculumConfig: loadCurriculumConfig(),
    customModulesOpen: false,
    currentScreen: 'home',
    levelId: 'let_explore',
    activeThemeId: 'animals',
    roundIndex: 0,
    roundTotal: QUESTIONS_PER_ROUND,
    reviewQueue: [],
    dailyMistakeInjects: [],
    streak: 0,
    problem: null,
    solvedCurrent: false,
    wrongCountOnCurrent: 0,
    // Interactive builder state (Khu 3)
    pickedOnset: null,
    pickedVowel: null,
    pickedTone: null,
    // Stage 2: Tracing, Poems & 15s Lessons
    activeTracer: null,
    activeLesson: null,
    lessonDoneCb: null,
    lessonUnlockTimer: null,
    poemPlaying: false,
    poemRewardedIds: {},
    // Confetti & timers
    nextQTimer: null,
    toastTimer: null,
    pendingSticker: null,
    gateAnswer: 42,
    gatePurpose: 'stats',
    activeParentTab: 'progress',
    eyeElapsedSec: 0,
    eyeRestPending: false
  };

  function cloneObj(o) { return JSON.parse(JSON.stringify(o)); }
  function $(id) { return document.getElementById(id); }

  function loadSave() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneObj(defaultSave);
      var parsed = JSON.parse(raw);
      var merged = cloneObj(defaultSave);
      for (var k in parsed) {
        if (Object.prototype.hasOwnProperty.call(parsed, k)) merged[k] = parsed[k];
      }
      if (!merged.levelCompleted) merged.levelCompleted = {};
      if (!merged.zoneSolved) merged.zoneSolved = cloneObj(defaultSave.zoneSolved);
      if (!Array.isArray(merged.unlockedStickers)) merged.unlockedStickers = [];
      if (!Array.isArray(merged.mistakeNotebook)) merged.mistakeNotebook = [];
      if (!Array.isArray(merged.seenLessons)) merged.seenLessons = [];
      return merged;
    } catch (e) {
      return cloneObj(defaultSave);
    }
  }

  function loadCurriculumConfig() {
    try {
      var raw = window.localStorage.getItem(CURRICULUM_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        var def = VietEngine.defaultCurriculumConfig();
        if (parsed && parsed.modules) {
          for (var k in def.modules) {
            if (Object.prototype.hasOwnProperty.call(parsed.modules, k)) def.modules[k] = !!parsed.modules[k];
          }
          def.preset = VietEngine.detectPreset(def.modules);
          return def;
        }
      }
    } catch (e) {}
    return VietEngine.defaultCurriculumConfig();
  }

  function persistSave() {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.save)); } catch (e) {}
  }

  function persistCurriculumConfig() {
    try { window.localStorage.setItem(CURRICULUM_KEY, JSON.stringify(state.curriculumConfig)); } catch (e) {}
  }

  function todayStamp() {
    var d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  function cleanName(s) {
    return (s || '').replace(/\s+/g, ' ').trim();
  }

  function formatHomeCall(raw) {
    var s = cleanName(raw);
    if (!s) return '';
    return (!/^bé\s/i.test(s) && s.split(' ').length === 1) ? ('bé ' + s) : s;
  }

  function childPrimaryShort() {
    var h = formatHomeCall(state.save.homeName);
    var s = cleanName(state.save.schoolName);
    return h || s || 'bé';
  }

  function childFullDisplay() {
    var h = cleanName(state.save.homeName);
    var s = cleanName(state.save.schoolName);
    if (s && h) return s + ' (' + formatHomeCall(h) + ')';
    if (s) return s;
    if (h) return formatHomeCall(h);
    return 'Bé yêu';
  }

  function syncChildNameUI() {
    var h = cleanName(state.save.homeName);
    var s = cleanName(state.save.schoolName);
    var primary = childPrimaryShort();
    var full = childFullDisplay();

    $('home-greeting').textContent = (h || s)
      ? ('Góc học Tiếng Việt vui nhộn của ' + full)
      : 'Góc học chữ tiền tiểu học dành cho bé yêu';
    $('btn-edit-profile').textContent = (h || s) ? '✏️ Đổi tên bé' : '✏️ Nhập tên bé';
    $('daily-title-text').textContent = 'Bài học hôm nay của ' + primary;
    $('themes-modal-title').textContent = '🎨 Chọn Thế Giới Hình Ảnh Của ' + primary;
    $('hint-modal-title').textContent = '💡 Gợi ý thông minh cho ' + primary;
    $('album-modal-title').textContent = 'Bộ Sưu Tập Hình Dán Của ' + primary;
    $('stats-modal-title').textContent = (h || s) ? ('📊 Góc Phụ Huynh — ' + full) : '📊 Góc Phụ Huynh';
    $('mistakes-heading').textContent = 'Sổ tay chữ ' + primary + ' hay nhầm';
    $('rest-title').textContent = '🌙 Đến giờ nghỉ mắt rồi ' + primary + ' ơi!';
    $('rest-body').textContent = full + ' đã học rất chăm chỉ! Con hãy đứng dậy uống ngụm nước và nhìn ra xa một chút cho đôi mắt thật khỏe nhé!';

    if ($('opt-name-mixed')) {
      $('opt-name-mixed').textContent = (h && s) ? ('Đan xen (' + h + ' & ' + s + ')') : 'Đan xen cả 2 tên';
      $('opt-name-home').textContent = h ? ('Chỉ gọi ' + formatHomeCall(h)) : 'Chỉ gọi tên ở nhà';
      $('opt-name-school').textContent = s ? ('Chỉ gọi ' + s) : 'Chỉ gọi tên đi học';
    }
  }

  // ==================== KHỞI TẠO & HẸN GIỜ BẢO VỆ MẮT ====================
  function init() {
    VietAudio.setSoundEnabled(state.save.soundEnabled);
    VietAudio.setVoiceEnabled(state.save.voiceEnabled);
    VietAudio.setChildNames(state.save.homeName, state.save.schoolName);
    VietAudio.setNameMode(state.save.nameMode);
    VietAudio.setSpeechRate(state.save.speechRate);

    renderThemePicker();
    renderZoneTabs();
    renderLevelsGrid();
    syncHomeUI();
    applyThemeBackground(resolveThemeId());
    bindEvents();
    initConfettiResize();
    startEyeCareLoop();
  }

  function startEyeCareLoop() {
    setInterval(function () {
      if (state.save.eyeLimitMin <= 0) {
        $('eye-timer-pill').classList.add('hidden');
        return;
      }
      if (document.hidden || !$('modal-eye-rest').classList.contains('hidden')) return;

      state.eyeElapsedSec += 1;
      var limitSec = state.save.eyeLimitMin * 60;
      var remain = Math.max(0, limitSec - state.eyeElapsedSec);
      var mm = Math.floor(remain / 60);
      var ss = remain % 60;
      $('eye-timer-val').textContent = mm + ':' + (ss < 10 ? '0' : '') + ss;
      $('eye-timer-pill').classList.remove('hidden');

      if (remain === 0 && !state.eyeRestPending) {
        state.eyeRestPending = true;
        if (state.currentScreen === 'home') showEyeRestScreen();
      }
    }, 1000);
  }

  function maybeTriggerEyeRest(isRoundFinished) {
    if (!state.eyeRestPending || state.save.eyeLimitMin <= 0) return false;
    if (!isRoundFinished && state.roundIndex >= state.roundTotal - 2) return false;
    showEyeRestScreen();
    return true;
  }

  function showEyeRestScreen() {
    state.eyeRestPending = false;
    clearPendingNext();
    destroyTracer();
    openModal('modal-eye-rest');
    VietAudio.speakEyeRest();
  }

  function resolveThemeId() {
    if (state.save.themeId === 'random') {
      var list = VietThemes.THEMES;
      return list[Math.floor(Math.random() * list.length)].id;
    }
    return state.save.themeId;
  }

  function applyThemeBackground(themeId) {
    var theme = VietThemes.getThemeById(themeId);
    state.activeThemeId = theme.id;
    $('bg-layer').style.backgroundImage = "url('" + theme.bgImage + "')";
  }

  // ==================== HOME UI ====================
  function renderThemePicker() {
    var html =
      '<button type="button" class="theme-chip' + (state.save.themeId === 'random' ? ' active' : '') + '" data-theme="random">' +
      '  <div class="theme-chip-icon">🎲</div><span>Ngẫu nhiên</span>' +
      '</button>';
    for (var i = 0; i < VietThemes.THEMES.length; i++) {
      var t = VietThemes.THEMES[i];
      html +=
        '<button type="button" class="theme-chip' + (state.save.themeId === t.id ? ' active' : '') + '" data-theme="' + t.id + '">' +
        '  <div class="theme-chip-icon">' + VietThemes.getItem(t.iconId).svg + '</div>' +
        '  <span>' + t.shortName + '</span>' +
        '</button>';
    }
    $('theme-picker').innerHTML = html;
  }

  function renderZoneTabs() {
    var html = '';
    for (var i = 0; i < VietEngine.ZONES.length; i++) {
      var z = VietEngine.ZONES[i];
      var isAct = z.id === state.save.activeZone;
      var style = isAct ? ('background:' + z.color + '; box-shadow: 0 5px 0 rgba(0,0,0,0.18);') : '';
      html +=
        '<button type="button" class="zone-tab-btn' + (isAct ? ' active' : '') + '" data-zone="' + z.id + '" style="' + style + '">' +
        '  <span class="z-ico">' + z.icon + '</span><span>' + z.title + '</span>' +
        '</button>';
    }
    $('zone-tabs').innerHTML = html;
  }

  function renderLevelsGrid() {
    var grid = $('levels-grid');
    var list = VietEngine.getLevelsByZone(state.save.activeZone, state.curriculumConfig);
    grid.classList.toggle('cols-2', list.length <= 2);

    var html = '';
    for (var i = 0; i < list.length; i++) {
      var lv = list[i];
      var doneCount = state.save.levelCompleted[lv.id] || 0;
      var starLabel = lv.comingSoon ? ('Sắp mở') : (doneCount > 0 ? ('⭐ ' + doneCount + ' vòng') : 'Mới');
      html +=
        '<button type="button" class="level-card' + (lv.comingSoon ? ' is-coming-soon' : '') + '" data-level="' + lv.id + '" style="background: linear-gradient(155deg, ' + lv.color + ' 0%, ' + lv.shadow + ' 100%); box-shadow: 0 7px 0 ' + lv.shadow + ';">' +
        '  <div class="level-card-top">' +
        '    <span class="level-badge-tag">' + lv.badge + '</span>' +
        '    <span class="level-stars-tag">' + starLabel + '</span>' +
        '  </div>' +
        '  <div>' +
        '    <div class="level-title">' + lv.title + '</div>' +
        '    <div class="level-sub">' + lv.subtitle + '</div>' +
        '    <div class="level-desc">' + lv.desc + '</div>' +
        '  </div>' +
        '</button>';
    }
    grid.innerHTML = html;
  }

  function syncHomeUI() {
    syncChildNameUI();
    $('home-star-total').textContent = state.save.stars;
    $('home-sticker-count').textContent = state.save.unlockedStickers.length + '/' + VietThemes.STICKERS.length;
    $('home-theme-label').textContent = state.save.themeId === 'random' ? 'Ngẫu nhiên' : VietThemes.getThemeById(state.save.themeId).shortName;

    var eligibleMistakes = VietEngine.filterMistakesForConfig(state.save.mistakeNotebook, state.curriculumConfig);
    var dailyBadge = $('daily-status-badge');
    if (state.save.dailyCompletedDate === todayStamp()) {
      dailyBadge.textContent = '✓ Hôm nay ' + childPrimaryShort() + ' đã xong!';
      dailyBadge.classList.add('done-today');
    } else {
      dailyBadge.textContent = eligibleMistakes.length > 0 ? ('10 câu + ôn ' + Math.min(2, eligibleMistakes.length) + ' câu cũ') : '10 câu trộn đều';
      dailyBadge.classList.remove('done-today');
    }

    var pKey = state.curriculumConfig.preset;
    $('daily-route-tag').textContent = pKey === 'custom' ? '🎛️ Tùy chỉnh' : VietEngine.CURRICULUM_PRESETS[pKey].label;

    var vBtn = $('btn-toggle-voice-home');
    vBtn.classList.toggle('is-off', !state.save.voiceEnabled);
    vBtn.textContent = state.save.voiceEnabled ? '🗣️' : '🤫';

    var sBtn = $('btn-toggle-sound-home');
    sBtn.classList.toggle('is-off', !state.save.soundEnabled);
    sBtn.textContent = state.save.soundEnabled ? '🔊' : '🔇';
  }

  // ==================== BẮT ĐẦU & ĐIỀU PHỐI VÒNG CHƠI ====================
  function clearPendingNext() {
    if (state.nextQTimer) { clearTimeout(state.nextQTimer); state.nextQTimer = null; }
  }

  function destroyTracer() {
    if (state.activeTracer) {
      try { state.activeTracer.destroy(); } catch (e) {}
      state.activeTracer = null;
    }
  }

  // ==================== HƯỚNG DẪN MINH HỌA ĐỘNG 15 GIÂY ====================
  function openLessonModal(lesson, isFirstAuto, onDone) {
    if (!lesson) { if (onDone) onDone(); return; }
    state.activeLesson = lesson;
    state.lessonDoneCb = onDone || null;
    if (state.lessonUnlockTimer) { clearTimeout(state.lessonUnlockTimer); state.lessonUnlockTimer = null; }

    $('lesson-title').textContent = lesson.title;
    $('lesson-stage').innerHTML = lesson.html;
    $('lesson-caption').textContent = lesson.caption;

    var btn = $('btn-lesson-start');
    btn.classList.remove('is-soft-locked', 'is-ready');
    if (isFirstAuto) {
      btn.classList.add('is-soft-locked');
      state.lessonUnlockTimer = setTimeout(function () {
        btn.classList.remove('is-soft-locked');
        btn.classList.add('is-ready');
      }, 3500);
    } else {
      btn.classList.add('is-ready');
    }

    openModal('modal-lesson');
    VietAudio.playClip(lesson.audioKey, lesson.caption);
  }

  function closeLessonModal() {
    if (state.lessonUnlockTimer) { clearTimeout(state.lessonUnlockTimer); state.lessonUnlockTimer = null; }
    closeModal('modal-lesson');
    VietAudio.stopSpeak();
    var cb = state.lessonDoneCb;
    state.lessonDoneCb = null;
    if (cb) cb();
  }

  function showScreen(name) {
    state.currentScreen = name;
    $('screen-home').classList.toggle('screen-active', name === 'home');
    $('screen-game').classList.toggle('screen-active', name === 'game');
    if (name === 'home') {
      clearPendingNext();
      destroyTracer();
      state.poemPlaying = false;
      VietAudio.stopSpeak();
      renderZoneTabs();
      renderLevelsGrid();
      syncHomeUI();
    }
  }

  function startLevel(levelId) {
    VietAudio.unlock();
    VietAudio.playClick();
    var lv = VietEngine.getLevel(levelId);
    if (lv.comingSoon) {
      showToast('Chế độ "' + lv.title + '" sẽ mở ở Chặng ' + (lv.stage || 3) + ' nhé!');
      return;
    }

    state.levelId = lv.id;
    state.roundIndex = 0;
    state.streak = 0;
    state.reviewQueue = [];
    state.dailyMistakeInjects = [];

    if (levelId === 'review') {
      var eligible = VietEngine.filterMistakesForConfig(state.save.mistakeNotebook, state.curriculumConfig);
      state.reviewQueue = eligible.slice(0, 8);
      if (!state.reviewQueue.length) {
        showToast('Sổ tay ôn sai đang trống — bé giỏi quá!');
        return;
      }
      state.roundTotal = state.reviewQueue.length;
    } else if (levelId === 'daily') {
      var eligibleD = VietEngine.filterMistakesForConfig(state.save.mistakeNotebook, state.curriculumConfig);
      state.dailyMistakeInjects = eligibleD.slice(0, 2);
      state.roundTotal = QUESTIONS_PER_ROUND;
    } else if (levelId === 'trace_lower' || levelId === 'trace_upper') {
      state.roundTotal = VietData.ALPHABET.length;
    } else if (levelId === 'read_poems') {
      state.roundTotal = VietData.POEMS.length;
    } else {
      state.roundTotal = QUESTIONS_PER_ROUND;
    }

    $('game-level-badge').textContent = lv.title;
    showScreen('game');

    // Tự động bật Hướng dẫn minh họa 15 giây ĐÚNG 1 LẦN ĐẦU khi mở dạng bài trong 5 Phân khu
    var introLesson = window.VietLessons ? window.VietLessons.getLessonForLevel(lv.id) : null;
    if (introLesson && state.save.seenLessons.indexOf(introLesson.id) === -1) {
      state.save.seenLessons.push(introLesson.id);
      persistSave();
      openLessonModal(introLesson, true, function () {
        if (state.currentScreen === 'game') nextQuestion();
      });
    } else {
      nextQuestion();
    }
  }

  function renderProgressBar() {
    $('q-current').textContent = Math.min(state.roundIndex + 1, state.roundTotal);
    $('q-total').textContent = state.roundTotal;
    $('game-stars').textContent = state.save.stars;

    var sb = $('game-streak-badge');
    if (state.streak >= 2) {
      sb.classList.remove('hidden');
      $('streak-num').textContent = state.streak;
    } else {
      sb.classList.add('hidden');
    }

    var dotsHtml = '';
    var showDots = Math.min(state.roundTotal, 10);
    var dotStep = state.roundIndex % showDots;
    for (var i = 0; i < showDots; i++) {
      var cls = i < dotStep ? 'done' : (i === dotStep ? 'current' : '');
      dotsHtml += '<span class="p-dot ' + cls + '"></span>';
    }
    $('progress-dots').innerHTML = dotsHtml;
  }

  function nextQuestion(customKey) {
    clearPendingNext();
    destroyTracer();
    state.poemPlaying = false;
    if (state.roundIndex >= state.roundTotal) {
      finishRound();
      return;
    }

    state.solvedCurrent = false;
    state.wrongCountOnCurrent = 0;
    state.pickedOnset = null;
    state.pickedVowel = null;
    state.pickedTone = null;

    var mistakeItem = null;
    var genLevelId = state.levelId;
    if (state.levelId === 'review') {
      mistakeItem = state.reviewQueue[state.roundIndex] || null;
    } else if (state.levelId === 'daily' && state.dailyMistakeInjects.length) {
      if (state.roundIndex === 3 && state.dailyMistakeInjects[0]) {
        genLevelId = 'review';
        mistakeItem = state.dailyMistakeInjects[0];
      } else if (state.roundIndex === 7 && state.dailyMistakeInjects[1]) {
        genLevelId = 'review';
        mistakeItem = state.dailyMistakeInjects[1];
      }
    }

    state.problem = VietEngine.generateProblem(genLevelId, state.roundIndex, state.curriculumConfig, mistakeItem, customKey);
    renderProgressBar();
    renderProblem(state.problem);
    speakCurrentProblem(false);
  }

  function speakCurrentProblem(isReplay) {
    var p = state.problem;
    if (!p) return;
    if (p.kind === 'read_poem') {
      if (isReplay) playActivePoem();
      return;
    }
    if (p.kind === 'read_sentence') {
      playActiveSentence(!isReplay);
      return;
    }
    if (p.kind === 'blend_pick' || p.kind === 'rhyme_blend') {
      runKaraokeSpelling(p.spellSteps, p.wordItem.word, !isReplay ? (p.kind === 'rhyme_blend' ? 'q_rhyme' : 'q_blend_pick') : null);
      return;
    }
    var keys = isReplay ? (p.replayKeys || p.audioKeys) : p.audioKeys;
    if (keys && keys.length) VietAudio.playQueue(keys, p.promptText || '');
  }

  // ==================== HIỂN THỊ CÁC DẠNG BÀI CHẶNG 1 & 2 ====================
  function renderProblem(p) {
    $('mascot-speech').textContent = p.promptText || '';
    var showSpellBtn = !!(p.spellSteps && p.spellSteps.length);
    $('btn-spell-help').classList.toggle('hidden', !showSpellBtn);

    var curLesson = window.VietLessons ? window.VietLessons.getLessonForProblemKind(p.kind) : null;
    $('btn-open-lesson').classList.toggle('hidden', !curLesson);

    var board = $('visual-board');
    var dock = $('answer-dock');
    board.innerHTML = '';
    dock.innerHTML = '';

    if (p.kind === 'letter_listen') {
      renderLetterListen(p, board, dock);
    } else if (p.kind === 'letter_pic') {
      renderLetterPic(p, board, dock);
    } else if (p.kind === 'letter_case') {
      renderLetterCase(p, board, dock);
    } else if (p.kind === 'letter_hunt') {
      renderLetterHunt(p, board, dock);
    } else if (p.kind === 'tone_explore') {
      renderToneExplore(p, board, dock);
    } else if (p.kind === 'tone_drop') {
      renderToneDrop(p, board, dock);
    } else if (p.kind === 'blend_open' || p.kind === 'blend_tone') {
      renderBlendBuilder(p, board, dock);
    } else if (p.kind === 'blend_pick') {
      renderBlendPick(p, board, dock);
    } else if (p.kind === 'trace_basic' || p.kind === 'trace_lower' || p.kind === 'trace_upper') {
      renderTraceProblem(p, board, dock);
    } else if (p.kind === 'read_word') {
      renderReadWord(p, board, dock);
    } else if (p.kind === 'read_poem') {
      renderReadPoem(p, board, dock);
    } else if (p.kind === 'digraph_pick') {
      renderDigraphPick(p, board, dock);
    } else if (p.kind === 'ie_rule') {
      renderIeRule(p, board, dock);
    } else if (p.kind === 'tone_hard') {
      renderToneHard(p, board, dock);
    } else if (p.kind === 'rhyme_fill') {
      renderRhymeFill(p, board, dock);
    } else if (p.kind === 'rhyme_blend') {
      renderBlendPick(p, board, dock);
    } else if (p.kind === 'read_sentence') {
      renderReadSentence(p, board, dock);
    } else if (p.kind === 'ortho_pick') {
      renderOrthoPick(p, board, dock);
    }
  }

  // --- 1A. Nghe âm chọn chữ cái ---
  function renderLetterListen(p, board, dock) {
    board.innerHTML =
      '<button type="button" class="sound-orb-btn" id="btn-orb-listen">' +
      '  <span>🔊</span>' +
      '  <span class="sound-orb-hint">Chạm nghe lại</span>' +
      '</button>' +
      '<div id="letter-reveal-slot"></div>';

    $('btn-orb-listen').addEventListener('click', function () {
      VietAudio.playClick();
      VietAudio.playClip(p.target.audioKey, p.target.phonetic);
    });

    renderFourChoices(p, dock, function (choice) {
      return choice.label;
    }, function () {
      var art = VietThemes.getItem(p.target.itemId).svg;
      $('letter-reveal-slot').innerHTML =
        '<div class="reveal-word-card">' +
        '  <div class="reveal-word-art">' + art + '</div>' +
        '  <div class="reveal-word-text viet-glyph">' + p.target.ch + ' — ' + p.target.kw + '</div>' +
        '</div>';
    });
  }

  // --- 1B. Nhìn tranh đoán chữ cái đầu ---
  function renderLetterPic(p, board, dock) {
    var art = VietThemes.getItem(p.target.itemId).svg;
    var rest = p.target.kw.slice(1);
    board.innerHTML =
      '<div class="pic-card-stage">' +
      '  <div class="big-art-box" id="btn-art-speak">' + art + '</div>' +
      '  <div class="tone-word-box" id="pic-word-box">' +
      '    <div class="tone-word-big viet-glyph" id="pic-word-text"><span style="color:#EF4444;">_</span>' + rest + '</div>' +
      '    <div class="tone-word-hint">🔊 Chạm hình nghe lại từ</div>' +
      '  </div>' +
      '</div>';

    var replay = function () {
      VietAudio.playClick();
      VietAudio.playClip(p.target.kwAudio, p.target.kw);
    };
    $('btn-art-speak').addEventListener('click', replay);
    $('pic-word-box').addEventListener('click', replay);

    renderFourChoices(p, dock, function (c) { return c.label; }, function () {
      $('pic-word-text').innerHTML = '<span style="color:#15803D;">' + p.target.ch + '</span>' + rest;
      $('pic-word-box').classList.add('is-solved');
    });
  }

  // --- 1C. Ghép chữ HOA ↔ chữ thường ---
  function renderLetterCase(p, board, dock) {
    var art = VietThemes.getItem(p.target.itemId).svg;
    board.innerHTML =
      '<div class="pic-card-stage">' +
      '  <div class="case-match-row">' +
      '    <div class="case-tile case-tile-upper viet-glyph" id="btn-upper-speak">' + p.target.upper + '</div>' +
      '    <div class="case-arrow">↔</div>' +
      '    <div class="case-tile case-tile-mystery viet-glyph" id="case-mystery-box">?</div>' +
      '  </div>' +
      '  <div class="big-art-box" id="btn-case-art">' + art + '</div>' +
      '</div>';

    var replay = function () {
      VietAudio.playClick();
      VietAudio.playClip(p.target.audioKey, p.target.phonetic);
    };
    $('btn-upper-speak').addEventListener('click', replay);
    $('btn-case-art').addEventListener('click', replay);

    renderFourChoices(p, dock, function (c) { return c.label; }, function () {
      var mb = $('case-mystery-box');
      mb.textContent = p.target.ch;
      mb.style.background = '#DCFCE7';
      mb.style.borderStyle = 'solid';
      mb.style.borderColor = '#22C55E';
      mb.style.color = '#15803D';
    });
  }

  function renderFourChoices(p, dock, getLabel, onRightVisual) {
    var colCls = p.choices.length === 2 ? ' cols-2' : (p.choices.length === 3 ? ' cols-3' : '');
    var html = '<div class="choices-grid' + colCls + '">';
    for (var i = 0; i < p.choices.length; i++) {
      var c = p.choices[i];
      html += '<button type="button" class="choice-btn viet-glyph" data-idx="' + i + '">' + getLabel(c) + '</button>';
    }
    html += '</div>';
    dock.innerHTML = html;

    var btns = dock.querySelectorAll('.choice-btn');
    for (var j = 0; j < btns.length; j++) {
      btns[j].addEventListener('click', function () {
        if (state.solvedCurrent) return;
        var idx = parseInt(this.getAttribute('data-idx'), 10);
        var chObj = p.choices[idx];
        if (chObj.value === p.answer) {
          this.classList.add('is-correct');
          if (onRightVisual) onRightVisual();
          handleCorrectAnswer();
        } else {
          this.classList.add('is-wrong');
          handleWrongAnswer(chObj.audioKey, chObj.label);
        }
      });
    }
  }

  // --- 1D. Vườn bong bóng Săn chữ & Cặp dễ nhầm ---
  function renderLetterHunt(p, board, dock) {
    var foundCount = 0;
    board.innerHTML =
      '<div class="hunt-header-strip">' +
      '  <button type="button" class="hunt-target-badge viet-glyph" id="btn-hunt-target">' + p.target.ch + '</button>' +
      '  <div class="hunt-meta">Tìm hết chữ <strong class="viet-glyph">"' + p.target.ch + '"</strong> • Còn lại: <strong id="hunt-remain">' + p.targetCount + '</strong> bong bóng!</div>' +
      '</div>' +
      '<div class="hunt-grid" id="hunt-grid"></div>';

    dock.innerHTML =
      '<div style="text-align:center;font-size:15px;font-weight:800;color:#0F766E;">💡 ' + p.group.tip + '</div>';

    $('btn-hunt-target').addEventListener('click', function () {
      VietAudio.playClick();
      VietAudio.playClip(p.target.audioKey, p.target.phonetic);
    });

    var grid = $('hunt-grid');
    var bHtml = '';
    for (var i = 0; i < p.bubbles.length; i++) {
      bHtml += '<button type="button" class="hunt-bubble viet-glyph" data-bidx="' + i + '">' + p.bubbles[i].ch + '</button>';
    }
    grid.innerHTML = bHtml;

    var bubbleBtns = grid.querySelectorAll('.hunt-bubble');
    for (var j = 0; j < bubbleBtns.length; j++) {
      bubbleBtns[j].addEventListener('click', function () {
        if (state.solvedCurrent) return;
        var bidx = parseInt(this.getAttribute('data-bidx'), 10);
        var bObj = p.bubbles[bidx];
        if (bObj.found) return;

        if (bObj.isTarget) {
          bObj.found = true;
          foundCount += 1;
          this.classList.add('found');
          VietAudio.playPop(foundCount * 2);
          $('hunt-remain').textContent = Math.max(0, p.targetCount - foundCount);
          if (foundCount >= p.targetCount) {
            handleCorrectAnswer();
          }
        } else {
          this.classList.remove('wrong-flash');
          void this.offsetWidth;
          this.classList.add('wrong-flash');
          var wrongLetter = VietData.getLetter(bObj.ch);
          state.wrongCountOnCurrent += 1;
          VietAudio.playWrong();
          VietAudio.playClip(wrongLetter.audioKey, wrongLetter.phonetic);
        }
      });
    }
  }

  // --- 2A. Khám phá 5 dấu thanh (Phím đàn cao độ + chọn tiếng) ---
  function renderToneExplore(p, board, dock) {
    var pianoHtml = '';
    for (var i = 0; i < p.family.forms.length; i++) {
      var f = p.family.forms[i];
      var tLbl = f.tone === 'ngang' ? 'Không dấu' : VietData.getTone(f.tone).shortName;
      var tCol = f.tone === 'ngang' ? '#64748B' : VietData.getTone(f.tone).color;
      pianoHtml +=
        '<button type="button" class="tone-piano-key" data-fidx="' + i + '" style="border-color:' + tCol + ';">' +
        '  <span class="tone-piano-word viet-glyph" style="color:' + tCol + ';">' + f.word + '</span>' +
        '  <span class="tone-piano-lbl">' + tLbl + '</span>' +
        '</button>';
    }

    board.innerHTML =
      '<div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;justify-content:center;">' +
      '  <button type="button" class="sound-orb-btn" id="btn-tone-orb" style="width:116px;height:116px;font-size:46px;">' +
      '    <span>🔊</span><span class="sound-orb-hint">Nghe tiếng</span>' +
      '  </button>' +
      '  <div style="text-align:left;max-width:340px;">' +
      '    <div style="font-size:17px;font-weight:900;color:#0F766E;">🎹 Phím đàn nghe thử 5 dấu thanh:</div>' +
      '    <div style="font-size:14px;font-weight:700;color:#475569;margin-top:3px;">Chạm từng phím bên dưới để nghe giọng đi lên, đi xuống rồi chọn đáp án ở hàng dưới cùng nhé!</div>' +
      '  </div>' +
      '</div>' +
      '<div class="tone-piano-bar" id="tone-piano-bar">' + pianoHtml + '</div>';

    $('btn-tone-orb').addEventListener('click', function () {
      VietAudio.playClick();
      VietAudio.playClip(p.targetForm.audioKey, p.targetForm.word);
    });

    var pKeys = $('tone-piano-bar').querySelectorAll('.tone-piano-key');
    for (var k = 0; k < pKeys.length; k++) {
      pKeys[k].addEventListener('click', function () {
        var idx = parseInt(this.getAttribute('data-fidx'), 10);
        var f = p.family.forms[idx];
        var self = this;
        self.classList.add('playing');
        setTimeout(function () { self.classList.remove('playing'); }, 450);
        VietAudio.playClip(f.audioKey, f.word);
      });
    }

    // Answer dock: 5 tiếng có dấu để bé chọn tiếng cô đọc
    var tonedChoices = p.family.forms.slice(1);
    var dHtml = '<div style="text-align:center;font-size:13.5px;font-weight:900;color:#64748B;margin-bottom:8px;">👇 Chạm chọn đúng tiếng cô vừa đọc:</div><div class="tone-buttons-grid">';
    for (var j = 0; j < tonedChoices.length; j++) {
      var tc = tonedChoices[j];
      var to = VietData.getTone(tc.tone);
      dHtml +=
        '<button type="button" class="tone-pick-btn" data-word="' + tc.word + '" data-akey="' + tc.audioKey + '" style="background:' + to.bg + ';border-color:' + to.color + ';color:' + to.color + ';">' +
        '  <span class="tone-pick-sym viet-glyph">' + tc.word + '</span>' +
        '  <span class="tone-pick-name">' + to.shortName + '</span>' +
        '</button>';
    }
    dHtml += '</div>';
    dock.innerHTML = dHtml;

    var ansBtns = dock.querySelectorAll('.tone-pick-btn');
    for (var m = 0; m < ansBtns.length; m++) {
      ansBtns[m].addEventListener('click', function () {
        if (state.solvedCurrent) return;
        var w = this.getAttribute('data-word');
        var akey = this.getAttribute('data-akey');
        if (w === p.answer) {
          this.classList.add('is-correct');
          handleCorrectAnswer();
        } else {
          this.classList.add('is-wrong');
          handleWrongAnswer(akey, w);
        }
      });
    }
  }

  // --- 2B. Thả dấu 1 chạm (Tap-to-place) cho đúng tranh ---
  function renderToneDrop(p, board, dock) {
    var wItem = p.wordItem;
    var art = VietThemes.getItem(wItem.itemId).svg;

    board.innerHTML =
      '<div class="tone-drop-stage">' +
      '  <div class="big-art-box" id="btn-td-art">' + art + '</div>' +
      '  <div class="tone-word-box" id="td-word-box">' +
      '    <div class="tone-word-big viet-glyph" id="td-word-display">' + wItem.base + '</div>' +
      '    <div class="tone-word-hint" id="td-word-hint">🔊 Chạm để nghe lại từ</div>' +
      '  </div>' +
      '</div>';

    var replay = function () {
      VietAudio.playClick();
      VietAudio.playClip(wItem.audioKey, wItem.word);
    };
    $('btn-td-art').addEventListener('click', replay);
    $('td-word-box').addEventListener('click', replay);

    var tHtml = '<div class="tone-buttons-grid">';
    for (var i = 0; i < VietData.TONES.length; i++) {
      var t = VietData.TONES[i];
      var sym = t.displaySym || t.symbol;
      tHtml +=
        '<button type="button" class="tone-pick-btn" data-tone="' + t.id + '" style="background:' + t.bg + ';border-color:' + t.color + ';color:' + t.color + ';">' +
        '  <span class="tone-pick-sym">' + sym + '</span>' +
        '  <span class="tone-pick-name">' + t.shortName + '</span>' +
        '  <span class="tone-pick-arrow">' + t.arrow + '</span>' +
        '</button>';
    }
    tHtml += '</div>';
    dock.innerHTML = tHtml;

    var tBtns = dock.querySelectorAll('.tone-pick-btn');
    for (var j = 0; j < tBtns.length; j++) {
      tBtns[j].addEventListener('click', function () {
        if (state.solvedCurrent) return;
        var tid = this.getAttribute('data-tone');
        var previewWord = VietData.applyToneToOpenSyllable(wItem.onset, wItem.vowel, tid);
        $('td-word-display').textContent = previewWord;

        if (tid === p.answer) {
          this.classList.add('is-correct');
          $('td-word-box').classList.add('is-solved');
          $('td-word-hint').textContent = '✨ ' + wItem.label + '!';
          handleCorrectAnswer();
        } else {
          this.classList.add('is-wrong');
          var tObj = VietData.getTone(tid);
          handleWrongAnswer(tObj.fullAudio, tObj.name);
        }
      });
    }
  }

  // --- 3A & 3B. Khay Ghép 2 mảnh (Âm mở) / 3 mảnh (Có dấu) + Karaoke Đánh vần ---
  function renderKaraokeStripHtml(steps) {
    var html = '<div class="karaoke-strip" id="karaoke-strip">';
    for (var i = 0; i < steps.length; i++) {
      if (i > 0) html += '<span class="k-arrow">→</span>';
      var st = steps[i];
      var label = st.role === 'tone' ? (st.sym + ' ' + st.text) : st.text;
      html += '<span class="k-step viet-glyph" data-kidx="' + i + '">' + label + '</span>';
    }
    html += '</div>';
    return html;
  }

  function runKaraokeSpelling(steps, fallbackText, prefixKey, onDone) {
    if (!steps || !steps.length) {
      if (onDone) onDone();
      return;
    }
    var keys = prefixKey ? [prefixKey] : [];
    var offset = prefixKey ? 1 : 0;
    for (var i = 0; i < steps.length; i++) keys.push(steps[i].audioKey);

    var clearActive = function () {
      var nodes = document.querySelectorAll('#karaoke-strip .k-step');
      for (var n = 0; n < nodes.length; n++) nodes[n].classList.remove('k-active');
    };

    VietAudio.speakSpelling(keys, fallbackText, function (stepIdx) {
      clearActive();
      var kIdx = stepIdx - offset;
      if (kIdx >= 0) {
        var el = document.querySelector('#karaoke-strip .k-step[data-kidx="' + kIdx + '"]');
        if (el) el.classList.add('k-active');
      }
    }, function () {
      clearActive();
      if (onDone) onDone();
    });
  }

  function renderBlendBuilder(p, board, dock) {
    var wItem = p.wordItem;
    var isToned = p.kind === 'blend_tone';
    var art = VietThemes.getItem(wItem.itemId).svg;

    var slotsHtml =
      '<div class="f-slot viet-glyph" id="slot-onset">?</div>' +
      '<span class="f-op">+</span>' +
      '<div class="f-slot viet-glyph" id="slot-vowel">?</div>';
    if (isToned) {
      slotsHtml += '<span class="f-op">+</span><div class="f-slot" id="slot-tone">?</div>';
    }
    slotsHtml += '<span class="f-op">=</span><div class="f-slot slot-result viet-glyph" id="slot-result">?</div>';

    board.innerHTML =
      '<div class="blend-stage-wrap">' +
      '  <div class="big-art-box" id="btn-blend-art" style="width:124px;height:124px;">' + art + '</div>' +
      '  <div class="fusion-slots">' + slotsHtml + '</div>' +
      '</div>' +
      renderKaraokeStripHtml(p.spellSteps);

    $('btn-blend-art').addEventListener('click', function () {
      VietAudio.playClick();
      VietAudio.playClip(wItem.audioKey, wItem.word);
    });

    // Build rows in answer dock
    var onsetBtns = '';
    for (var i = 0; i < p.onsets.length; i++) {
      onsetBtns += '<button type="button" class="tile-btn tile-onset viet-glyph" data-onset="' + p.onsets[i].ch + '" data-akey="' + p.onsets[i].audioKey + '">' + p.onsets[i].ch + '</button>';
    }
    var vowelBtns = '';
    for (var j = 0; j < p.vowels.length; j++) {
      vowelBtns += '<button type="button" class="tile-btn tile-vowel viet-glyph" data-vowel="' + p.vowels[j].ch + '" data-akey="' + p.vowels[j].audioKey + '">' + p.vowels[j].ch + '</button>';
    }

    var rowsHtml =
      '<div class="builder-rows">' +
      '  <div class="builder-row"><span class="builder-row-lbl">1️⃣ Âm đầu:</span><div class="builder-tiles" id="row-onsets">' + onsetBtns + '</div></div>' +
      '  <div class="builder-row"><span class="builder-row-lbl">2️⃣ Nguyên âm:</span><div class="builder-tiles" id="row-vowels">' + vowelBtns + '</div></div>';

    if (isToned) {
      var toneBtns = '';
      for (var t = 0; t < VietData.TONES.length; t++) {
        var to = VietData.TONES[t];
        toneBtns += '<button type="button" class="tile-btn tile-tone" data-tone="' + to.id + '" data-akey="' + to.fullAudio + '" style="background:' + to.bg + ';border-color:' + to.color + ';color:' + to.color + ';">' + (to.displaySym || to.symbol) + ' ' + to.shortName + '</button>';
      }
      rowsHtml += '  <div class="builder-row"><span class="builder-row-lbl">3️⃣ Dấu thanh:</span><div class="builder-tiles" id="row-tones">' + toneBtns + '</div></div>';
    }
    rowsHtml += '</div>';
    dock.innerHTML = rowsHtml;

    function updateFusionAndCheck() {
      var so = $('slot-onset');
      var sv = $('slot-vowel');
      var st = $('slot-tone');
      var sr = $('slot-result');

      so.textContent = state.pickedOnset || '?';
      so.classList.toggle('filled-onset', !!state.pickedOnset);
      sv.textContent = state.pickedVowel || '?';
      sv.classList.toggle('filled-vowel', !!state.pickedVowel);

      if (isToned && st) {
        if (state.pickedTone) {
          var tObj = VietData.getTone(state.pickedTone);
          st.textContent = tObj.displaySym || tObj.symbol;
          st.classList.add('filled-tone');
        } else {
          st.textContent = '?';
          st.classList.remove('filled-tone');
        }
      }

      if (state.pickedOnset && state.pickedVowel) {
        var formed = isToned
          ? VietData.applyToneToOpenSyllable(state.pickedOnset, state.pickedVowel, state.pickedTone || 'ngang')
          : (state.pickedOnset + state.pickedVowel);
        sr.textContent = formed;

        var complete = isToned ? !!state.pickedTone : true;
        if (complete) {
          if (formed === p.answer) {
            sr.classList.add('is-solved');
            state.solvedCurrent = true;
            VietAudio.playCorrect();
            recordSolvedStats(p);
            runKaraokeSpelling(p.spellSteps, wItem.word, null, function () {
              showToast(VietAudio.speakPraise());
              scheduleNextQuestion(1650);
            });
          } else {
            state.wrongCountOnCurrent += 1;
            recordMistake(p);
            VietAudio.playWrong();
            showToast('Chưa đúng tiếng "' + wItem.word + '" rồi, bé thử ghép lại nhé!');
          }
        }
      } else {
        sr.textContent = '?';
      }
    }

    var oBtns = $('row-onsets').querySelectorAll('.tile-btn');
    for (var a = 0; a < oBtns.length; a++) {
      oBtns[a].addEventListener('click', function () {
        if (state.solvedCurrent) return;
        for (var x = 0; x < oBtns.length; x++) oBtns[x].classList.remove('selected');
        this.classList.add('selected');
        state.pickedOnset = this.getAttribute('data-onset');
        VietAudio.playClip(this.getAttribute('data-akey'), state.pickedOnset);
        updateFusionAndCheck();
      });
    }

    var vBtns = $('row-vowels').querySelectorAll('.tile-btn');
    for (var b = 0; b < vBtns.length; b++) {
      vBtns[b].addEventListener('click', function () {
        if (state.solvedCurrent) return;
        for (var x = 0; x < vBtns.length; x++) vBtns[x].classList.remove('selected');
        this.classList.add('selected');
        state.pickedVowel = this.getAttribute('data-vowel');
        VietAudio.playClip(this.getAttribute('data-akey'), state.pickedVowel);
        updateFusionAndCheck();
      });
    }

    if (isToned && $('row-tones')) {
      var tnBtns = $('row-tones').querySelectorAll('.tile-btn');
      for (var c = 0; c < tnBtns.length; c++) {
        tnBtns[c].addEventListener('click', function () {
          if (state.solvedCurrent) return;
          for (var x = 0; x < tnBtns.length; x++) tnBtns[x].classList.remove('selected');
          this.classList.add('selected');
          state.pickedTone = this.getAttribute('data-tone');
          VietAudio.playClip(this.getAttribute('data-akey'), state.pickedTone);
          updateFusionAndCheck();
        });
      }
    }
  }

  // --- 3C. Nghe đánh vần chọn đúng tiếng ---
  function renderBlendPick(p, board, dock) {
    var art = VietThemes.getItem(p.wordItem.itemId).svg;
    board.innerHTML =
      '<div class="pic-card-stage">' +
      '  <div class="big-art-box" id="btn-bp-art">' + art + '</div>' +
      '</div>' +
      renderKaraokeStripHtml(p.spellSteps);

    $('btn-bp-art').addEventListener('click', function () {
      VietAudio.playClick();
      runKaraokeSpelling(p.spellSteps, p.wordItem.word);
    });

    renderFourChoices(p, dock, function (c) { return c.label; });
  }

  // --- 4A, 4B, 4C. Khu 4: Bảng Tập tô 10 nét cơ bản, 29 chữ thường & 29 chữ in hoa ---
  function renderTraceProblem(p, board, dock) {
    var isBasic = p.traceMode === 'basic';
    var isUpper = p.traceMode === 'upper';
    var refGlyph = isBasic ? p.traceItem.glyph : (isUpper ? p.target.upper : p.target.ch);
    var refLbl = isBasic ? p.traceItem.label : ((isUpper ? 'Chữ hoa "' : 'Chữ "') + refGlyph + '" • ' + p.target.kw);
    var soundKey = isBasic ? p.traceItem.audioKey : p.target.audioKey;

    board.innerHTML =
      '<div class="trace-stage">' +
      '  <div class="trace-canvas-frame"><canvas id="trace-canvas"></canvas></div>' +
      '  <div class="trace-side-col">' +
      '    <button type="button" class="trace-ref-card" id="btn-trace-ref">' +
      '      <span class="trace-ref-glyph viet-glyph">' + refGlyph + '</span>' +
      '      <span class="trace-ref-lbl">🔊 ' + refLbl + '</span>' +
      '    </button>' +
      '    <div class="trace-controls-row">' +
      '      <button type="button" class="mini-cta cta-blue" id="btn-trace-demo">👀 Xem mẫu</button>' +
      '      <button type="button" class="mini-cta cta-white" id="btn-trace-reset">🔄 Tô lại</button>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    // Thanh chọn nhanh nét cơ bản / 29 chữ cái thường ở Answer Dock
    var pickerHtml = '<div class="trace-picker-bar" id="trace-picker-bar">';
    if (isBasic) {
      for (var i = 0; i < VietTracer.BASIC_STROKES.length; i++) {
        var bs = VietTracer.BASIC_STROKES[i];
        var actB = bs.id === p.traceKey ? ' active' : '';
        pickerHtml += '<button type="button" class="trace-pick-chip basic-chip' + actB + '" data-tidx="' + i + '" data-tkey="' + bs.id + '">' + bs.label + '</button>';
      }
    } else {
      for (var j = 0; j < VietData.ALPHABET.length; j++) {
        var al = VietData.ALPHABET[j];
        var chDisplay = isUpper ? al.upper : al.ch;
        var actL = chDisplay === p.traceKey ? ' active' : '';
        pickerHtml += '<button type="button" class="trace-pick-chip viet-glyph' + actL + '" data-tidx="' + j + '" data-tkey="' + chDisplay + '">' + chDisplay + '</button>';
      }
    }
    pickerHtml += '</div>';
    dock.innerHTML = pickerHtml;

    var canvas = $('trace-canvas');
    state.activeTracer = VietTracer.create(canvas, p.traceMode, p.traceKey, function () {
      if (state.solvedCurrent) return;
      state.solvedCurrent = true;
      VietAudio.playCorrect();
      recordSolvedStats(p);
      showToast(VietAudio.speakTraceDone());
      scheduleNextQuestion(1850);
    });

    $('btn-trace-ref').addEventListener('click', function () {
      VietAudio.playClick();
      VietAudio.playClip(soundKey, refLbl);
    });
    $('btn-trace-demo').addEventListener('click', function () {
      VietAudio.playClick();
      if (state.activeTracer) state.activeTracer.playDemo();
    });
    $('btn-trace-reset').addEventListener('click', function () {
      VietAudio.playClick();
      if (state.activeTracer) state.activeTracer.reset();
    });

    $('trace-picker-bar').addEventListener('click', function (e) {
      var chip = e.target.closest('.trace-pick-chip');
      if (!chip) return;
      VietAudio.playClick();
      var idx = parseInt(chip.getAttribute('data-tidx'), 10);
      var key = chip.getAttribute('data-tkey');
      if (state.levelId === 'trace_basic' || state.levelId === 'trace_lower' || state.levelId === 'trace_upper') {
        state.roundIndex = idx;
      }
      nextQuestion(key);
    });
  }

  // --- 5A. Khu 5: Đọc từ theo 6 thế giới hình ảnh ---
  function renderReadWord(p, board, dock) {
    board.innerHTML =
      '<button type="button" class="read-word-banner" id="btn-rw-speak">' +
      '  <div class="read-word-text viet-glyph">' + p.target.display + '</div>' +
      '  <div class="read-word-sub">🔊 Chạm vào từ để nghe cô đọc lại nhé!</div>' +
      '</button>';

    $('btn-rw-speak').addEventListener('click', function () {
      VietAudio.playClick();
      VietAudio.playClip(p.target.audioKey, p.target.word);
    });

    var html = '<div class="read-pic-grid">';
    for (var i = 0; i < p.choices.length; i++) {
      var c = p.choices[i];
      html +=
        '<button type="button" class="read-pic-card" data-item="' + c.itemId + '" data-akey="' + c.audioKey + '" data-lbl="' + c.display + '">' +
        '  <div class="read-pic-art">' + VietThemes.getItem(c.itemId).svg + '</div>' +
        '</button>';
    }
    html += '</div>';
    dock.innerHTML = html;

    var cards = dock.querySelectorAll('.read-pic-card');
    for (var j = 0; j < cards.length; j++) {
      cards[j].addEventListener('click', function () {
        if (state.solvedCurrent) return;
        var itemId = this.getAttribute('data-item');
        if (itemId === p.answer) {
          this.classList.add('is-correct');
          handleCorrectAnswer();
        } else {
          this.classList.add('is-wrong');
          handleWrongAnswer(this.getAttribute('data-akey'), this.getAttribute('data-lbl'));
        }
      });
    }
  }

  // --- 5B. Khu 5: Thơ & Đồng dao 4 câu Karaoke Highlight ---
  function playActivePoem() {
    var p = state.problem;
    if (!p || p.kind !== 'read_poem') return;
    var poem = p.poem;
    var timings = (window.VietPoemTimings && window.VietPoemTimings[poem.id]) ? window.VietPoemTimings[poem.id] : [];
    var wordEls = document.querySelectorAll('#poem-lines .poem-word');

    state.poemPlaying = true;
    var playBtn = $('btn-poem-play');
    if (playBtn) playBtn.textContent = '⏹ Dừng đọc';

    VietAudio.playTimedAudio(poem.id, poem.lines.join('. '), function (curSec) {
      var activeIdx = -1;
      for (var i = 0; i < timings.length; i++) {
        if (curSec >= timings[i][0] - 0.04 && curSec <= timings[i][1] + 0.12) {
          activeIdx = i;
          break;
        }
      }
      for (var j = 0; j < wordEls.length; j++) {
        wordEls[j].classList.toggle('is-lit', j === activeIdx);
        wordEls[j].classList.toggle('is-read', activeIdx > -1 && j < activeIdx);
      }
    }, function () {
      state.poemPlaying = false;
      if (playBtn) playBtn.textContent = '▶ Nghe đọc lại';
      for (var j = 0; j < wordEls.length; j++) {
        wordEls[j].classList.remove('is-lit');
        wordEls[j].classList.add('is-read');
      }
      // Thưởng 1 sao lần đầu nghe trọn bài thơ trong phiên
      if (!state.poemRewardedIds[poem.id]) {
        state.poemRewardedIds[poem.id] = true;
        VietAudio.playCorrect();
        recordSolvedStats(p);
        showToast('⭐ Bé nghe xong bài "' + poem.title + '"! Thưởng +1 sao!');
      }
    });
  }

  function renderReadPoem(p, board, dock) {
    var poem = p.poem;
    var art = VietThemes.getItem(poem.itemId).svg;
    var wCounter = 0;
    var linesHtml = '';
    for (var i = 0; i < poem.lines.length; i++) {
      var words = poem.lines[i].split(' ');
      linesHtml += '<div class="poem-line">';
      for (var j = 0; j < words.length; j++) {
        linesHtml += '<span class="poem-word viet-glyph" data-widx="' + (wCounter++) + '">' + words[j] + '</span>';
      }
      linesHtml += '</div>';
    }

    board.innerHTML =
      '<div class="poem-stage">' +
      '  <div class="poem-art-col">' +
      '    <div class="big-art-box" id="btn-poem-art" style="width:132px;height:132px;">' + art + '</div>' +
      '  </div>' +
      '  <div class="poem-card">' +
      '    <div class="poem-title">🎵 ' + poem.title + '</div>' +
      '    <div class="poem-lines" id="poem-lines">' + linesHtml + '</div>' +
      '  </div>' +
      '</div>';

    var pickHtml = '';
    for (var k = 0; k < VietData.POEMS.length; k++) {
      var pm = VietData.POEMS[k];
      pickHtml += '<button type="button" class="poem-pick-chip' + (k === p.poemIdx ? ' active' : '') + '" data-pidx="' + k + '">' + (k + 1) + '. ' + pm.title + '</button>';
    }

    dock.innerHTML =
      '<div class="poem-actions-row">' +
      '  <button type="button" class="big-cta cta-green" id="btn-poem-play">▶ Nghe đọc thơ</button>' +
      '  <button type="button" class="big-cta cta-blue" id="btn-poem-next">Bài tiếp theo ▶</button>' +
      '</div>' +
      '<div class="poem-picker-bar" id="poem-picker-bar">' + pickHtml + '</div>';

    $('btn-poem-art').addEventListener('click', function () {
      VietAudio.playClick();
      playActivePoem();
    });
    $('btn-poem-play').addEventListener('click', function () {
      VietAudio.playClick();
      if (state.poemPlaying) {
        state.poemPlaying = false;
        VietAudio.stopSpeak();
        this.textContent = '▶ Nghe đọc thơ';
      } else {
        playActivePoem();
      }
    });
    $('btn-poem-next').addEventListener('click', function () {
      VietAudio.playClick();
      VietAudio.stopSpeak();
      state.roundIndex = (p.poemIdx + 1) % VietData.POEMS.length;
      nextQuestion();
    });
    $('poem-picker-bar').addEventListener('click', function (e) {
      var chip = e.target.closest('.poem-pick-chip');
      if (!chip) return;
      VietAudio.playClick();
      VietAudio.stopSpeak();
      state.roundIndex = parseInt(chip.getAttribute('data-pidx'), 10);
      nextQuestion();
    });

    // Tự động đọc bài thơ sau 300ms cho bé 5 tuổi nghe ngay (100% Nghe – Nhìn – Chạm)
    setTimeout(function () {
      if (state.currentScreen === 'game' && state.problem === p && $('modal-lesson').classList.contains('hidden')) {
        playActivePoem();
      }
    }, 320);
  }

  // ==================== CÁC DẠNG BÀI LỚP 1 — BỘ GD&ĐT (CHẶNG 3) ====================

  // --- G1-1. Nhận biết 11 Phụ âm ghép theo tranh + từ có nghĩa ---
  function renderDigraphPick(p, board, dock) {
    var art = VietThemes.getItem(p.target.itemId).svg;
    board.innerHTML =
      '<div class="pic-card-stage">' +
      '  <div class="big-art-box" id="btn-dg-art">' + art + '</div>' +
      '  <div class="tone-word-box" id="dg-word-box">' +
      '    <div class="tone-word-big viet-glyph" id="dg-word-text"><span style="color:#EF4444;">__</span>' + p.target.rest + '</div>' +
      '    <div class="tone-word-hint">🔊 Chạm hình nghe lại từ</div>' +
      '  </div>' +
      '</div>';

    var replay = function () {
      VietAudio.playClick();
      VietAudio.playClip(p.target.wordAudio, p.target.word);
    };
    $('btn-dg-art').addEventListener('click', replay);
    $('dg-word-box').addEventListener('click', replay);

    renderFourChoices(p, dock, function (c) { return c.label; }, function () {
      $('dg-word-text').innerHTML = '<span style="color:#15803D;">' + p.target.ch + '</span>' + p.target.rest;
      $('dg-word-box').classList.add('is-solved');
    });
  }

  // --- G1-2. Quy tắc 3 anh em i, e, ê: c/k • g/gh • ng/ngh ---
  function renderIeRule(p, board, dock) {
    var item = p.item;
    var art = VietThemes.getItem(item.itemId).svg;
    var firstV = item.rest.charAt(0);
    var restTail = item.rest.slice(1);
    board.innerHTML =
      '<div class="pic-card-stage">' +
      '  <div class="big-art-box" id="btn-ie-art">' + art + '</div>' +
      '  <div class="tone-word-box" id="ie-word-box">' +
      '    <div class="tone-word-big viet-glyph" id="ie-word-text"><span style="color:#EF4444;">_</span><span class="ie-vowel-glow">' + firstV + '</span>' + restTail + '</div>' +
      '    <div class="tone-word-hint">👀 Nhìn chữ vàng phía sau rồi chọn nhé!</div>' +
      '  </div>' +
      '</div>' +
      '<div id="ie-rule-feedback"></div>';

    var replay = function () {
      VietAudio.playClick();
      VietAudio.playClip(item.audioKey, item.word);
    };
    $('btn-ie-art').addEventListener('click', replay);
    $('ie-word-box').addEventListener('click', replay);

    renderFourChoices(p, dock, function (c) { return c.label; }, function () {
      $('ie-word-text').innerHTML = '<span style="color:#15803D;">' + item.answer + '</span>' + item.rest;
      $('ie-word-box').classList.add('is-solved');
      $('ie-rule-feedback').innerHTML = '<div class="rule-confirm-pill">✨ ' + item.ruleHint + '</div>';
    });
  }

  // --- G1-3. Phân biệt Hỏi–Ngã & Sắc–Nặng kèm đường sóng giọng ---
  function toneWaveSvg(toneId, color) {
    if (toneId === 'sac') return '<svg viewBox="0 0 100 38" class="tone-wave-svg"><path d="M 12 30 Q 52 24 86 8" fill="none" stroke="' + color + '" stroke-width="5" stroke-linecap="round"/><polygon points="90,6 76,7 84,17" fill="' + color + '"/></svg>';
    if (toneId === 'nang') return '<svg viewBox="0 0 100 38" class="tone-wave-svg"><path d="M 14 10 Q 50 18 70 28" fill="none" stroke="' + color + '" stroke-width="5" stroke-linecap="round"/><circle cx="82" cy="28" r="7" fill="' + color + '"/></svg>';
    if (toneId === 'hoi') return '<svg viewBox="0 0 100 38" class="tone-wave-svg"><path d="M 14 16 Q 48 34 86 14" fill="none" stroke="' + color + '" stroke-width="5" stroke-linecap="round"/></svg>';
    return '<svg viewBox="0 0 100 38" class="tone-wave-svg"><path d="M 12 22 Q 30 8 48 22 Q 66 34 88 10" fill="none" stroke="' + color + '" stroke-width="5" stroke-linecap="round"/></svg>';
  }

  function renderToneHard(p, board, dock) {
    var item = p.item;
    var art = VietThemes.getItem(item.itemId).svg;
    board.innerHTML =
      '<div class="tone-drop-stage">' +
      '  <div class="big-art-box" id="btn-th-art">' + art + '</div>' +
      '  <div class="tone-word-box" id="th-word-box">' +
      '    <div class="tone-word-big viet-glyph" id="th-word-display">' + item.base + '</div>' +
      '    <div class="tone-word-hint">🔊 Chạm để nghe kỹ giọng đọc nhé!</div>' +
      '  </div>' +
      '</div>';

    var replay = function () {
      VietAudio.playClick();
      VietAudio.playClip(item.audioKey, item.word);
    };
    $('btn-th-art').addEventListener('click', replay);
    $('th-word-box').addEventListener('click', replay);

    var html = '<div class="tone-hard-grid">';
    for (var i = 0; i < p.pairTones.length; i++) {
      var t = p.pairTones[i];
      html +=
        '<button type="button" class="tone-hard-btn" data-tone="' + t.id + '" style="background:' + t.bg + ';border-color:' + t.color + ';color:' + t.color + ';">' +
        '  ' + toneWaveSvg(t.id, t.color) +
        '  <span class="tone-pick-sym">' + (t.displaySym || t.symbol) + ' ' + t.name + '</span>' +
        '</button>';
    }
    html += '</div>';
    dock.innerHTML = html;

    var btns = dock.querySelectorAll('.tone-hard-btn');
    for (var j = 0; j < btns.length; j++) {
      btns[j].addEventListener('click', function () {
        if (state.solvedCurrent) return;
        var tid = this.getAttribute('data-tone');
        if (tid === p.answer) {
          this.classList.add('is-correct');
          $('th-word-display').textContent = item.word;
          $('th-word-box').classList.add('is-solved');
          handleCorrectAnswer();
        } else {
          this.classList.add('is-wrong');
          var tObj = VietData.getTone(tid);
          handleWrongAnswer(tObj.fullAudio, tObj.name);
        }
      });
    }
  }

  // --- G1-4. Điền vần cơ bản / nâng cao Lớp 1 + Karaoke Đánh vần ---
  function renderRhymeFill(p, board, dock) {
    var wItem = p.wordItem;
    var art = VietThemes.getItem(wItem.itemId).svg;
    board.innerHTML =
      '<div class="pic-card-stage">' +
      '  <div class="big-art-box" id="btn-rf-art" style="width:128px;height:128px;">' + art + '</div>' +
      '  <div class="tone-word-box" id="rf-word-box">' +
      '    <div class="tone-word-big viet-glyph" id="rf-word-text">' + wItem.onset + '<span style="color:#EF4444;">___</span></div>' +
      '    <div class="tone-word-hint">🔊 Chạm hình nghe lại tiếng</div>' +
      '  </div>' +
      '</div>' +
      renderKaraokeStripHtml(p.spellSteps);

    var replay = function () {
      VietAudio.playClick();
      VietAudio.playClip(wItem.audioKey, wItem.word);
    };
    $('btn-rf-art').addEventListener('click', replay);
    $('rf-word-box').addEventListener('click', replay);

    renderFourChoices(p, dock, function (c) { return c.label; }, function () {
      $('rf-word-text').textContent = wItem.word;
      $('rf-word-box').classList.add('is-solved');
    });
  }

  // --- G1-5. Đọc câu ngắn 4–7 tiếng Karaoke + Chọn tranh hiểu ý ---
  function playActiveSentence(withPrompt) {
    var p = state.problem;
    if (!p || p.kind !== 'read_sentence') return;
    var sent = p.sentence;
    var timings = (window.VietSentenceTimings && window.VietSentenceTimings[sent.id]) ? window.VietSentenceTimings[sent.id] : [];
    var wordEls = document.querySelectorAll('#sentence-words-row .poem-word');

    var startKaraoke = function () {
      if (state.problem !== p) return;
      VietAudio.playTimedAudio(sent.id, sent.text, function (curSec) {
        var activeIdx = -1;
        for (var i = 0; i < timings.length; i++) {
          if (curSec >= timings[i][0] - 0.04 && curSec <= timings[i][1] + 0.14) {
            activeIdx = i;
            break;
          }
        }
        for (var j = 0; j < wordEls.length; j++) {
          wordEls[j].classList.toggle('is-lit', j === activeIdx);
          wordEls[j].classList.toggle('is-read', activeIdx > -1 && j < activeIdx);
        }
      }, function () {
        for (var j = 0; j < wordEls.length; j++) {
          wordEls[j].classList.remove('is-lit');
          wordEls[j].classList.add('is-read');
        }
      });
    };

    if (withPrompt) {
      VietAudio.playClip('q_sentence', p.promptText, startKaraoke);
    } else {
      startKaraoke();
    }
  }

  function renderReadSentence(p, board, dock) {
    var sent = p.sentence;
    var words = sent.text.split(' ');
    var wHtml = '';
    for (var i = 0; i < words.length; i++) {
      wHtml += '<span class="poem-word viet-glyph" data-sw="' + i + '">' + words[i] + '</span>';
    }
    board.innerHTML =
      '<div class="sentence-karaoke-card" id="btn-sent-replay">' +
      '  <div class="sentence-words-row" id="sentence-words-row">' + wHtml + '</div>' +
      '  <div class="sentence-replay-hint">🔊 Chạm vào câu để nghe đọc lại từng tiếng!</div>' +
      '</div>';

    $('btn-sent-replay').addEventListener('click', function () {
      VietAudio.playClick();
      playActiveSentence(false);
    });

    var pHtml = '<div class="read-pic-grid cols-3">';
    for (var j = 0; j < p.picChoices.length; j++) {
      var pid = p.picChoices[j];
      pHtml +=
        '<button type="button" class="read-pic-card" data-pid="' + pid + '">' +
        '  <div class="read-pic-art">' + VietThemes.getItem(pid).svg + '</div>' +
        '</button>';
    }
    pHtml += '</div>';
    dock.innerHTML = pHtml;

    var cards = dock.querySelectorAll('.read-pic-card');
    for (var k = 0; k < cards.length; k++) {
      cards[k].addEventListener('click', function () {
        if (state.solvedCurrent) return;
        var pid = this.getAttribute('data-pid');
        if (pid === p.answer) {
          this.classList.add('is-correct');
          handleCorrectAnswer();
        } else {
          this.classList.add('is-wrong');
          handleWrongAnswer();
        }
      });
    }
  }

  // --- G1-6. Chính tả Lớp 1 (s/x • ch/tr • l/n • r/d/gi) — LUÔN kèm tranh + từ có nghĩa ---
  function renderOrthoPick(p, board, dock) {
    var ortho = p.ortho;
    var art = VietThemes.getItem(ortho.itemId).svg;
    board.innerHTML =
      '<div class="pic-card-stage">' +
      '  <div class="big-art-box" id="btn-or-art">' + art + '</div>' +
      '  <div class="tone-word-box" id="or-word-box">' +
      '    <div class="tone-word-big viet-glyph" id="or-word-text"><span style="color:#EF4444;">_</span>' + ortho.rest + '</div>' +
      '    <div class="tone-word-hint">🔊 Chính tả (' + ortho.group + ') — Chạm nghe từ</div>' +
      '  </div>' +
      '</div>';

    var replay = function () {
      VietAudio.playClick();
      VietAudio.playClip(ortho.audioKey, ortho.word);
    };
    $('btn-or-art').addEventListener('click', replay);
    $('or-word-box').addEventListener('click', replay);

    renderFourChoices(p, dock, function (c) { return c.label; }, function () {
      $('or-word-text').innerHTML = '<span style="color:#15803D;">' + ortho.answer + '</span>' + ortho.rest;
      $('or-word-box').classList.add('is-solved');
    });
  }

  // ==================== XỬ LÝ ĐÚNG / SAI / KẾT THÚC VÒNG ====================
  function recordSolvedStats(p) {
    state.save.stars += 1;
    state.save.totalSolved += 1;
    if (state.wrongCountOnCurrent === 0) {
      state.save.totalCorrectFirstTry += 1;
      state.streak += 1;
      // Nếu bé trả lời đúng ngay lần đầu trong chế độ Ôn sai thì xóa khỏi sổ tay!
      if (p.summaryKey) {
        state.save.mistakeNotebook = state.save.mistakeNotebook.filter(function (m) {
          return m.key !== p.summaryKey;
        });
      }
    } else {
      state.streak = 0;
    }
    if (p.zone && state.save.zoneSolved[p.zone] !== undefined) {
      state.save.zoneSolved[p.zone] += 1;
    }
    persistSave();
    $('game-stars').textContent = state.save.stars;
  }

  function recordMistake(p) {
    if (!p || !p.summaryKey) return;
    var list = state.save.mistakeNotebook;
    for (var i = 0; i < list.length; i++) {
      if (list[i].key === p.summaryKey) {
        list[i].wrongCount += 1;
        persistSave();
        return;
      }
    }
    list.unshift({
      key: p.summaryKey,
      levelId: p.levelId,
      requireModule: p.requireModule || null,
      summaryText: p.summaryText || p.promptText,
      wrongCount: 1
    });
    if (list.length > 30) list.pop();
    persistSave();
  }

  function scheduleNextQuestion(delayMs) {
    clearPendingNext();
    state.nextQTimer = setTimeout(function () {
      state.roundIndex += 1;
      if (maybeTriggerEyeRest(state.roundIndex >= state.roundTotal)) return;
      nextQuestion();
    }, delayMs || 1600);
  }

  function handleCorrectAnswer() {
    if (state.solvedCurrent) return;
    state.solvedCurrent = true;
    VietAudio.playCorrect();
    recordSolvedStats(state.problem);
    var msg = VietAudio.speakPraise();
    showToast(msg);
    scheduleNextQuestion(1650);
  }

  function handleWrongAnswer(audioKey, fallbackText) {
    state.wrongCountOnCurrent += 1;
    state.streak = 0;
    recordMistake(state.problem);
    VietAudio.playWrong();
    if (audioKey) {
      VietAudio.playClip(audioKey, fallbackText || '', function () {
        VietAudio.speakEncourage();
      });
    } else {
      VietAudio.speakEncourage();
    }
  }

  function finishRound() {
    if (state.levelId === 'daily') {
      state.save.dailyCompletedDate = todayStamp();
    } else if (state.levelId !== 'review') {
      state.save.levelCompleted[state.levelId] = (state.save.levelCompleted[state.levelId] || 0) + 1;
    }
    persistSave();

    // Chuẩn bị phần thưởng hình dán chưa mở khóa
    var locked = VietThemes.STICKERS.filter(function (st) {
      return state.save.unlockedStickers.indexOf(st.id) === -1;
    });
    state.pendingSticker = locked.length ? locked[Math.floor(Math.random() * locked.length)] : null;

    $('celebrate-title').textContent = 'Chúc mừng ' + childFullDisplay() + '!';
    $('celebrate-sub').textContent = 'Con đã hoàn thành xuất sắc ' + state.roundTotal + ' câu Tiếng Việt và có ' + state.save.stars + ' ngôi sao lấp lánh!';
    $('btn-open-gift').classList.remove('hidden');
    $('reward-reveal').classList.add('hidden');

    openModal('modal-celebrate');
    launchConfetti();
    VietAudio.playFanfare();
    setTimeout(function () { VietAudio.speakRoundWin(); }, 650);
  }

  // ==================== MODALS: TIPS, ALBUM, PARENT CORNER ====================
  function openModal(id) { $(id).classList.remove('hidden'); }
  function closeModal(id) { $(id).classList.add('hidden'); }

  function renderTipsModal() {
    var html = '';
    for (var i = 0; i < VietTips.TIPS.length; i++) {
      var t = VietTips.TIPS[i];
      html +=
        '<button type="button" class="tip-card" data-tip="' + t.id + '" style="background:' + t.color + ';border-color:' + t.border + ';">' +
        '  <div class="tip-card-head"><span class="tip-title">🔊 ' + t.title + '</span><span class="tip-badge">' + t.badge + '</span></div>' +
        '  ' + t.svg +
        '  <div class="tip-summary">' + t.summary + '</div>' +
        '</button>';
    }
    $('tips-grid').innerHTML = html;
    var cards = $('tips-grid').querySelectorAll('.tip-card');
    for (var j = 0; j < cards.length; j++) {
      cards[j].addEventListener('click', function () {
        var tip = VietTips.getTipById(this.getAttribute('data-tip'));
        if (tip) {
          VietAudio.playClick();
          VietAudio.playClip(tip.audioKey, tip.summary);
        }
      });
    }
  }

  function renderAlbumModal() {
    $('album-progress').textContent = state.save.unlockedStickers.length + '/' + VietThemes.STICKERS.length;
    var html = '';
    for (var i = 0; i < VietThemes.STICKERS.length; i++) {
      var st = VietThemes.STICKERS[i];
      var unlocked = state.save.unlockedStickers.indexOf(st.id) !== -1;
      html +=
        '<div class="sticker-card' + (unlocked ? '' : ' locked') + '" data-stid="' + st.id + '" style="background:' + st.color + ';">' +
        '  <div class="sticker-art">' + (unlocked ? VietThemes.getItem(st.itemId).svg : '🔒') + '</div>' +
        '  <div class="sticker-name">' + (unlocked ? st.title : 'Chưa mở') + '</div>' +
        '</div>';
    }
    $('album-grid').innerHTML = html;
    var items = $('album-grid').querySelectorAll('.sticker-card:not(.locked)');
    for (var j = 0; j < items.length; j++) {
      items[j].addEventListener('click', function () {
        var id = this.getAttribute('data-stid');
        for (var k = 0; k < VietThemes.STICKERS.length; k++) {
          if (VietThemes.STICKERS[k].id === id) {
            VietAudio.playClick();
            VietAudio.speakStickerTitle(id, VietThemes.STICKERS[k].title);
            break;
          }
        }
      });
    }
  }

  function openParentGate(purpose) {
    state.gatePurpose = purpose || 'stats';
    $('gate-title').textContent = purpose === 'eye_unlock' ? '🔒 Bố mẹ mở thêm +10 phút' : '🔒 Góc dành cho Bố Mẹ';
    var a = 4 + Math.floor(Math.random() * 5);
    var b = 5 + Math.floor(Math.random() * 5);
    var ans = a * b;
    state.gateAnswer = ans;
    $('gate-question').textContent = a + ' × ' + b + ' = ?';

    var opts = [ans];
    while (opts.length < 4) {
      var cand = ans + (Math.floor(Math.random() * 11) - 5);
      if (cand > 10 && opts.indexOf(cand) === -1) opts.push(cand);
    }
    opts.sort(function () { return Math.random() - 0.5; });

    var html = '';
    for (var i = 0; i < opts.length; i++) {
      html += '<button type="button" class="gate-btn" data-val="' + opts[i] + '">' + opts[i] + '</button>';
    }
    $('gate-choices').innerHTML = html;
    var btns = $('gate-choices').querySelectorAll('.gate-btn');
    for (var j = 0; j < btns.length; j++) {
      btns[j].addEventListener('click', function () {
        var v = parseInt(this.getAttribute('data-val'), 10);
        if (v === state.gateAnswer) {
          VietAudio.playClick();
          closeModal('modal-parent-gate');
          if (state.gatePurpose === 'eye_unlock') {
            state.eyeElapsedSec = Math.max(0, (state.save.eyeLimitMin - 10) * 60);
            state.eyeRestPending = false;
            closeModal('modal-eye-rest');
            showToast('Đã mở thêm +10 phút học cho bé!');
          } else {
            openStatsModal(state.gatePurpose === 'profile' ? 'voice' : 'progress');
          }
        } else {
          VietAudio.playWrong();
        }
      });
    }
    openModal('modal-parent-gate');
  }

  function openStatsModal(tabName) {
    switchParentTab(tabName || 'progress');
    renderParentStats();
    renderParentSettings();
    openModal('modal-stats');
  }

  function switchParentTab(tabName) {
    state.activeParentTab = tabName;
    var btns = $('parent-tabs').querySelectorAll('.ptab-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].getAttribute('data-ptab') === tabName);
    }
    $('ptab-progress').classList.toggle('hidden', tabName !== 'progress');
    $('ptab-voice').classList.toggle('hidden', tabName !== 'voice');
    $('ptab-filter').classList.toggle('hidden', tabName !== 'filter');
  }

  function renderParentStats() {
    var acc = state.save.totalSolved > 0 ? Math.round((state.save.totalCorrectFirstTry / state.save.totalSolved) * 100) : 100;
    var zs = state.save.zoneSolved;
    $('stats-content').innerHTML =
      '<div class="stat-box"><div class="stat-val">⭐ ' + state.save.stars + '</div><div class="stat-lbl">Tổng ngôi sao</div></div>' +
      '<div class="stat-box"><div class="stat-val">' + acc + '%</div><div class="stat-lbl">Đúng lần đầu</div></div>' +
      '<div class="stat-box"><div class="stat-val">' + (zs.letters || 0) + '</div><div class="stat-lbl">🔤 Chữ cái</div></div>' +
      '<div class="stat-box"><div class="stat-val">' + (zs.tones || 0) + '</div><div class="stat-lbl">🎵 Dấu thanh</div></div>' +
      '<div class="stat-box"><div class="stat-val">' + (zs.blending || 0) + '</div><div class="stat-lbl">🧩 Ghép vần</div></div>' +
      '<div class="stat-box"><div class="stat-val">' + (zs.tracing || 0) + '</div><div class="stat-lbl">✍️ Tập tô</div></div>' +
      '<div class="stat-box"><div class="stat-val">' + (zs.reading || 0) + '</div><div class="stat-lbl">📖 Đọc hiểu</div></div>';

    var list = VietEngine.filterMistakesForConfig(state.save.mistakeNotebook, state.curriculumConfig);
    $('mistakes-count').textContent = list.length;
    if (!list.length) {
      $('mistakes-list').innerHTML = '<div style="font-size:14px;color:#64748B;font-weight:700;">Chưa có chữ hay dấu nào bé hay nhầm — tuyệt vời lắm!</div>';
    } else {
      var mHtml = '';
      for (var i = 0; i < list.length; i++) {
        mHtml += '<div class="mistake-row"><span>' + list[i].summaryText + '</span><span style="color:#EA580C;">Nhầm ' + list[i].wrongCount + ' lần</span></div>';
      }
      $('mistakes-list').innerHTML = mHtml;
    }
  }

  function renderParentSettings() {
    $('input-home-name').value = state.save.homeName || '';
    $('input-school-name').value = state.save.schoolName || '';

    var nmBtns = $('name-mode-selector').querySelectorAll('.seg-btn');
    for (var i = 0; i < nmBtns.length; i++) nmBtns[i].classList.toggle('active', nmBtns[i].getAttribute('data-name-mode') === state.save.nameMode);

    var rBtns = $('rate-mode-selector').querySelectorAll('.seg-btn');
    for (var j = 0; j < rBtns.length; j++) rBtns[j].classList.toggle('active', parseFloat(rBtns[j].getAttribute('data-rate')) === state.save.speechRate);

    var eBtns = $('eye-timer-selector').querySelectorAll('.seg-btn');
    for (var k = 0; k < eBtns.length; k++) eBtns[k].classList.toggle('active', parseInt(eBtns[k].getAttribute('data-eye'), 10) === state.save.eyeLimitMin);

    var pBtns = $('curriculum-preset-selector').querySelectorAll('.seg-btn');
    for (var p = 0; p < pBtns.length; p++) pBtns[p].classList.toggle('active', pBtns[p].getAttribute('data-preset') === state.curriculumConfig.preset);

    var notes = {
      age5: '🐣 Chế độ Tiền tiểu học (5 tuổi — mặc định): Ẩn sạch các thẻ Lớp 1, chỉ giữ bài học nhẹ nhàng cho bé chưa biết chữ.',
      grade1: '🎒 Chế độ Chuẩn Lớp 1 (Bộ GD&ĐT): Bật thêm các chuyên đề Lớp 1 (Chữ ghép, Hỏi–Ngã, Vần cơ bản, Chữ hoa, Đọc câu & Chính tả).',
      advanced: '🚀 Chế độ Nâng cao: Mở toàn bộ chuyên đề bao gồm cả vần khó (oa, oe, iên, uôn, ươn...).',
      custom: '🎛️ Chế độ Tùy chỉnh: Bố mẹ đang tự gạt từng chuyên đề Lớp 1 theo tốc độ riêng của bé.'
    };
    $('curriculum-preset-note').textContent = notes[state.curriculumConfig.preset] || notes.age5;

    var mHtml = '';
    for (var m = 0; m < VietEngine.CURRICULUM_MODULES.length; m++) {
      var mod = VietEngine.CURRICULUM_MODULES[m];
      var checked = state.curriculumConfig.modules[mod.key] ? ' checked' : '';
      mHtml +=
        '<label class="mod-switch-item">' +
        '  <span>' + mod.label + '</span>' +
        '  <input type="checkbox" data-mod="' + mod.key + '"' + checked + '>' +
        '</label>';
    }
    $('custom-modules-panel').innerHTML = mHtml;
    var inputs = $('custom-modules-panel').querySelectorAll('input[data-mod]');
    for (var u = 0; u < inputs.length; u++) {
      inputs[u].addEventListener('change', function () {
        var key = this.getAttribute('data-mod');
        state.curriculumConfig.modules[key] = this.checked;
        state.curriculumConfig.preset = VietEngine.detectPreset(state.curriculumConfig.modules);
        persistCurriculumConfig();
        renderParentSettings();
        renderLevelsGrid();
        syncHomeUI();
      });
    }
  }

  function showToast(msg) {
    if (!msg) return;
    var t = $('toast-praise');
    t.textContent = msg;
    t.classList.remove('hidden');
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () { t.classList.add('hidden'); }, 2200);
  }

  // ==================== CONFETTI PHÁO HOA ====================
  var confettiPieces = [];
  var confettiRunning = false;

  function initConfettiResize() {
    var canvas = $('confetti-canvas');
    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);
  }

  function launchConfetti() {
    var colors = ['#EF4444', '#F59E0B', '#22C55E', '#3B82F6', '#EC4899', '#A855F7'];
    confettiPieces = [];
    for (var i = 0; i < 85; i++) {
      confettiPieces.push({
        x: Math.random() * window.innerWidth,
        y: -20 - Math.random() * 140,
        r: 6 + Math.random() * 6,
        vx: (Math.random() - 0.5) * 4,
        vy: 3 + Math.random() * 4,
        c: colors[i % colors.length],
        rot: Math.random() * 360
      });
    }
    if (!confettiRunning) {
      confettiRunning = true;
      requestAnimationFrame(tickConfetti);
    }
  }

  function tickConfetti() {
    var canvas = $('confetti-canvas');
    var ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var alive = false;
    for (var i = 0; i < confettiPieces.length; i++) {
      var p = confettiPieces[i];
      p.x += p.vx;
      p.y += p.vy;
      p.rot += 6;
      if (p.y < canvas.height + 20) alive = true;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot * Math.PI / 180);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.65);
      ctx.restore();
    }
    if (alive) requestAnimationFrame(tickConfetti);
    else { confettiRunning = false; ctx.clearRect(0, 0, canvas.width, canvas.height); }
  }

  // ==================== GẮN SỰ KIỆN ====================
  function bindEvents() {
    $('btn-home-mascot').addEventListener('click', function () {
      VietAudio.unlock();
      VietAudio.playClick();
      showToast(VietAudio.speakHello());
    });

    $('btn-edit-profile').addEventListener('click', function () {
      VietAudio.playClick();
      openParentGate('profile');
    });

    $('btn-daily-mission').addEventListener('click', function () { startLevel('daily'); });

    $('zone-tabs').addEventListener('click', function (e) {
      var btn = e.target.closest('.zone-tab-btn');
      if (!btn) return;
      VietAudio.playClick();
      state.save.activeZone = btn.getAttribute('data-zone');
      persistSave();
      renderZoneTabs();
      renderLevelsGrid();
    });

    $('levels-grid').addEventListener('click', function (e) {
      var card = e.target.closest('.level-card');
      if (!card) return;
      startLevel(card.getAttribute('data-level'));
    });

    $('btn-open-themes').addEventListener('click', function () { VietAudio.playClick(); openModal('modal-themes'); });
    $('btn-switch-theme-ingame').addEventListener('click', function () { VietAudio.playClick(); openModal('modal-themes'); });
    $('theme-picker').addEventListener('click', function (e) {
      var chip = e.target.closest('.theme-chip');
      if (!chip) return;
      VietAudio.playClick();
      state.save.themeId = chip.getAttribute('data-theme');
      persistSave();
      renderThemePicker();
      syncHomeUI();
      applyThemeBackground(resolveThemeId());
      closeModal('modal-themes');
    });

    $('btn-open-tips').addEventListener('click', function () {
      VietAudio.playClick();
      renderTipsModal();
      openModal('modal-tips');
    });

    $('btn-open-album').addEventListener('click', function () {
      VietAudio.playClick();
      renderAlbumModal();
      openModal('modal-album');
    });

    $('btn-open-stats').addEventListener('click', function () {
      VietAudio.playClick();
      openParentGate('stats');
    });

    $('btn-toggle-voice-home').addEventListener('click', function () {
      state.save.voiceEnabled = !state.save.voiceEnabled;
      VietAudio.setVoiceEnabled(state.save.voiceEnabled);
      persistSave();
      syncHomeUI();
    });

    $('btn-toggle-sound-home').addEventListener('click', function () {
      state.save.soundEnabled = !state.save.soundEnabled;
      VietAudio.setSoundEnabled(state.save.soundEnabled);
      persistSave();
      syncHomeUI();
    });

    // Game Header & Tools
    $('btn-back-home').addEventListener('click', function () {
      VietAudio.playClick();
      showScreen('home');
    });

    $('btn-speak').addEventListener('click', function () {
      VietAudio.playClick();
      speakCurrentProblem(true);
    });
    $('btn-mascot-replay').addEventListener('click', function () {
      VietAudio.playClick();
      speakCurrentProblem(true);
    });

    $('btn-spell-help').addEventListener('click', function () {
      var p = state.problem;
      if (p && p.spellSteps) {
        VietAudio.playClick();
        runKaraokeSpelling(p.spellSteps, p.wordItem ? p.wordItem.word : '');
      }
    });

    $('btn-open-lesson').addEventListener('click', function () {
      var p = state.problem;
      var les = (p && window.VietLessons) ? window.VietLessons.getLessonForProblemKind(p.kind) : null;
      if (les) {
        VietAudio.playClick();
        openLessonModal(les, false);
      }
    });

    $('btn-lesson-replay').addEventListener('click', function () {
      if (state.activeLesson) {
        VietAudio.playClick();
        VietAudio.playClip(state.activeLesson.audioKey, state.activeLesson.caption);
      }
    });

    $('btn-lesson-start').addEventListener('click', function () {
      VietAudio.playClick();
      closeLessonModal();
    });

    $('btn-hint-watch-lesson').addEventListener('click', function () {
      var p = state.problem;
      var les = (p && window.VietLessons) ? window.VietLessons.getLessonForProblemKind(p.kind) : null;
      closeModal('modal-hint');
      if (les) openLessonModal(les, false);
    });

    $('btn-reset-lessons').addEventListener('click', function () {
      state.save.seenLessons = [];
      persistSave();
      showToast('Đã bật lại toàn bộ bài hướng dẫn 15 giây!');
    });

    $('btn-hint').addEventListener('click', function () {
      var p = state.problem;
      if (!p) return;
      VietAudio.playClick();
      var tip = VietTips.getTipForProblemKind(p.kind);
      var les = window.VietLessons ? window.VietLessons.getLessonForProblemKind(p.kind) : null;
      $('btn-hint-watch-lesson').classList.toggle('hidden', !les);
      $('hint-body').innerHTML =
        '<p style="margin:0 0 10px;">' + (p.promptText || '') + '</p>' +
        (tip ? ('<div style="margin-top:8px;">' + tip.svg + '<p style="margin:6px 0 0;font-size:14px;color:#0F766E;">' + tip.summary + '</p></div>') : '');
      openModal('modal-hint');
      if (p.hintAudioKey) VietAudio.playClip(p.hintAudioKey, p.promptText || '');
    });

    // Celebrate & Gift Box
    $('btn-open-gift').addEventListener('click', function () {
      VietAudio.playPop(5);
      $('btn-open-gift').classList.add('hidden');
      $('reward-reveal').classList.remove('hidden');
      if (state.pendingSticker) {
        state.save.unlockedStickers.push(state.pendingSticker.id);
        persistSave();
        $('reward-sticker-art').innerHTML = VietThemes.getItem(state.pendingSticker.itemId).svg;
        $('reward-sticker-name').textContent = '🎉 ' + state.pendingSticker.title;
        VietAudio.speakGiftSticker(state.pendingSticker.id, state.pendingSticker.title);
      } else {
        state.save.stars += 10;
        persistSave();
        $('reward-sticker-art').innerHTML = VietThemes.getItem('crown').svg;
        $('reward-sticker-name').textContent = '👑 Đủ 18 hình dán! Thưởng +10 ⭐';
        VietAudio.speakGiftAll();
      }
    });

    $('btn-play-again').addEventListener('click', function () {
      closeModal('modal-celebrate');
      startLevel(state.levelId);
    });
    $('btn-celebrate-album').addEventListener('click', function () {
      closeModal('modal-celebrate');
      renderAlbumModal();
      openModal('modal-album');
    });
    $('btn-celebrate-home').addEventListener('click', function () {
      closeModal('modal-celebrate');
      showScreen('home');
    });

    // Parent Corner Tabs & Settings
    $('parent-tabs').addEventListener('click', function (e) {
      var btn = e.target.closest('.ptab-btn');
      if (!btn) return;
      VietAudio.playClick();
      switchParentTab(btn.getAttribute('data-ptab'));
    });

    $('btn-review-mistakes').addEventListener('click', function () {
      closeModal('modal-stats');
      startLevel('review');
    });

    $('btn-clear-mistakes').addEventListener('click', function () {
      state.save.mistakeNotebook = [];
      persistSave();
      renderParentStats();
      syncHomeUI();
      showToast('Đã xóa sạch sổ tay ôn sai!');
    });

    $('btn-save-names').addEventListener('click', function () {
      state.save.homeName = cleanName($('input-home-name').value);
      state.save.schoolName = cleanName($('input-school-name').value);
      VietAudio.setChildNames(state.save.homeName, state.save.schoolName);
      persistSave();
      syncChildNameUI();
      renderParentSettings();
      showToast(VietAudio.speakHello());
    });

    $('name-mode-selector').addEventListener('click', function (e) {
      var btn = e.target.closest('.seg-btn');
      if (!btn) return;
      state.save.nameMode = btn.getAttribute('data-name-mode');
      VietAudio.setNameMode(state.save.nameMode);
      persistSave();
      renderParentSettings();
    });

    $('rate-mode-selector').addEventListener('click', function (e) {
      var btn = e.target.closest('.seg-btn');
      if (!btn) return;
      state.save.speechRate = parseFloat(btn.getAttribute('data-rate')) || 1.0;
      VietAudio.setSpeechRate(state.save.speechRate);
      persistSave();
      renderParentSettings();
      VietAudio.speakPraise();
    });

    $('eye-timer-selector').addEventListener('click', function (e) {
      var btn = e.target.closest('.seg-btn');
      if (!btn) return;
      state.save.eyeLimitMin = parseInt(btn.getAttribute('data-eye'), 10) || 0;
      state.eyeElapsedSec = 0;
      state.eyeRestPending = false;
      persistSave();
      renderParentSettings();
    });

    $('curriculum-preset-selector').addEventListener('click', function (e) {
      var btn = e.target.closest('.seg-btn');
      if (!btn) return;
      var pk = btn.getAttribute('data-preset');
      if (!VietEngine.CURRICULUM_PRESETS[pk]) return;
      state.curriculumConfig.preset = pk;
      state.curriculumConfig.modules = cloneObj(VietEngine.CURRICULUM_PRESETS[pk].modules);
      persistCurriculumConfig();
      renderParentSettings();
      renderLevelsGrid();
      syncHomeUI();
    });

    $('btn-toggle-custom-modules').addEventListener('click', function () {
      state.customModulesOpen = !state.customModulesOpen;
      $('custom-modules-panel').classList.toggle('hidden', !state.customModulesOpen);
      $('custom-modules-arrow').textContent = state.customModulesOpen ? '▴' : '▾';
    });

    $('btn-reset-progress').addEventListener('click', function () {
      if (!window.confirm('Đặt lại toàn bộ sao, hình dán và tiến độ học của bé?')) return;
      state.save = cloneObj(defaultSave);
      persistSave();
      closeModal('modal-stats');
      showScreen('home');
      showToast('Đã đặt lại tiến độ từ đầu!');
    });

    // Eye Rest Modal
    $('btn-rest-parent-unlock').addEventListener('click', function () { openParentGate('eye_unlock'); });
    $('btn-rest-home').addEventListener('click', function () {
      closeModal('modal-eye-rest');
      showScreen('home');
    });

    // Generic close buttons
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-close]');
      if (btn) {
        VietAudio.playClick();
        closeModal(btn.getAttribute('data-close'));
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
