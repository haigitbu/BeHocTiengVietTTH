/**
 * vietEngine.js — Bộ sinh bài học & Cấu hình Lộ trình 2 tầng Tiếng Việt (5 tuổi & Lớp 1 GDPT 2018)
 * Chặng 1: Hoàn thiện 100% Khu 1 (29 chữ cái + Săn chữ), Khu 2 (5 dấu thanh + Thả dấu),
 *          Khu 3 (Ghép âm mở không dấu + Ghép tiếng có dấu), Bài học hôm nay & Ôn câu hay sai.
 * Chặng 2 & 3 sẽ mở tiếp Khu 4 (Tập tô), Khu 5 (Đọc hiểu & Đồng dao) và các chuyên đề Lớp 1.
 */
(function (global) {
  'use strict';

  var CURRICULUM_MODULES = [
    { key: 'digraphsRule', label: '11 Phụ âm ghép & Luật c/k, g/gh, ng/ngh' },
    { key: 'hardTones', label: 'Phân biệt Hỏi–Ngã & Sắc–Nặng' },
    { key: 'basicRhymes', label: 'Ghép vần cơ bản Lớp 1 (an, ai, ao, ông...)' },
    { key: 'advRhymes', label: 'Vần nâng cao (oa, oe, iên, uôn, ươn...)' },
    { key: 'traceUpper', label: 'Tập tô 29 chữ in hoa' },
    { key: 'sentenceOrtho', label: 'Đọc câu hiểu & Chính tả s/x, ch/tr, l/n' }
  ];

  var CURRICULUM_PRESETS = {
    age5: {
      label: '🐣 5 tuổi',
      modules: { digraphsRule: false, hardTones: false, basicRhymes: false, advRhymes: false, traceUpper: false, sentenceOrtho: false }
    },
    grade1: {
      label: '🎒 Chuẩn Lớp 1',
      modules: { digraphsRule: true, hardTones: true, basicRhymes: true, advRhymes: false, traceUpper: true, sentenceOrtho: true }
    },
    advanced: {
      label: '🚀 Nâng cao',
      modules: { digraphsRule: true, hardTones: true, basicRhymes: true, advRhymes: true, traceUpper: true, sentenceOrtho: true }
    }
  };

  function defaultCurriculumConfig() {
    // Mặc định dành cho bé 5 tuổi tiền tiểu học
    return {
      preset: 'age5',
      modules: JSON.parse(JSON.stringify(CURRICULUM_PRESETS.age5.modules))
    };
  }

  function detectPreset(modules) {
    var keys = ['age5', 'grade1', 'advanced'];
    for (var i = 0; i < keys.length; i++) {
      var p = CURRICULUM_PRESETS[keys[i]].modules;
      var same = true;
      for (var m = 0; m < CURRICULUM_MODULES.length; m++) {
        var mk = CURRICULUM_MODULES[m].key;
        if (!!modules[mk] !== !!p[mk]) { same = false; break; }
      }
      if (same) return keys[i];
    }
    return 'custom';
  }

  function isLevelEnabled(lv, cfg) {
    if (!lv || !cfg || !cfg.modules) return true;
    var mods = cfg.modules;
    if (lv.requireModule) return !!mods[lv.requireModule];
    if (lv.requireAny) {
      for (var i = 0; i < lv.requireAny.length; i++) {
        if (mods[lv.requireAny[i]]) return true;
      }
      return false;
    }
    return true;
  }

  // 5 Phân khu gọn đẹp — nhãn 2 chữ, không bao giờ rớt dòng trên iPad dọc
  var ZONES = [
    { id: 'letters', title: 'Chữ cái', icon: '🔤', color: '#2ECC71' },
    { id: 'tones', title: 'Dấu thanh', icon: '🎵', color: '#FF793F' },
    { id: 'blending', title: 'Ghép vần', icon: '🧩', color: '#8E44AD' },
    { id: 'tracing', title: 'Tập tô', icon: '✍️', color: '#2980B9' },
    { id: 'reading', title: 'Đọc hiểu', icon: '📖', color: '#E84393' }
  ];

  var LEVELS = [
    // ===== KHU 1: CHỮ CÁI =====
    {
      id: 'let_explore', zone: 'letters', stage: 1,
      title: 'Khám phá 29 chữ cái', subtitle: 'Nghe âm • Nhìn tranh • Thường ↔ Hoa', badge: '29 chữ',
      color: '#2ECC71', shadow: '#229954',
      desc: 'Đọc đúng chuẩn âm bờ, cờ, dờ, đờ kèm hình minh họa dễ nhớ'
    },
    {
      id: 'let_hunt', zone: 'letters', stage: 1,
      title: 'Săn chữ & Cặp dễ nhầm', subtitle: 'b/d/đ • p/q • a/ă/â • o/ô/ơ', badge: 'Vườn chữ',
      color: '#16A085', shadow: '#0E6655',
      desc: 'Chạm bắt bong bóng chữ cái giúp bé không còn nhầm cặp giống nhau!'
    },
    {
      id: 'let_digraphs', zone: 'letters', stage: 3, requireModule: 'digraphsRule',
      title: '11 Chữ ghép & Luật c/k', subtitle: 'ch, tr, nh, ng, ngh & i/e/ê', badge: 'Lớp 1',
      color: '#0097A7', shadow: '#006064',
      desc: 'Làm quen 11 phụ âm ghép và quy tắc k, gh, ngh đi với i, e, ê'
    },

    // ===== KHU 2: DẤU THANH =====
    {
      id: 'tone_explore', zone: 'tones', stage: 1,
      title: 'Khám phá 5 dấu thanh', subtitle: 'co → có • cò • cỏ • cõ • cọ', badge: '5 dấu',
      color: '#FF793F', shadow: '#CD6133',
      desc: 'Bấm phím đàn 5 dấu nghe cao độ giọng nói thay đổi siêu vui!'
    },
    {
      id: 'tone_drop', zone: 'tones', stage: 1,
      title: 'Thả dấu cho đúng tranh', subtitle: 'Chạm 1 chạm đặt dấu vào chữ', badge: 'Tương tác',
      color: '#F39C12', shadow: '#B9770E',
      desc: 'Nhìn tranh chọn đúng dấu sắc, huyền, hỏi, ngã, nặng thật nhanh!'
    },
    {
      id: 'tone_hard', zone: 'tones', stage: 3, requireModule: 'hardTones',
      title: 'Phân biệt Hỏi–Ngã / Sắc–Nặng', subtitle: 'Luyện 2 cặp dấu khó Lớp 1', badge: 'Lớp 1',
      color: '#E74C3C', shadow: '#B03A2E',
      desc: 'Nghe phân biệt dấu hỏi – dấu ngã, dấu sắc – dấu nặng kèm sóng giọng'
    },

    // ===== KHU 3: GHÉP VẦN (Tách 2 thẻ 5 tuổi cân đối + 2 thẻ Lớp 1) =====
    {
      id: 'blend_open', zone: 'blending', stage: 1,
      title: 'Ghép âm mở không dấu', subtitle: 'ba • ca • xe • bi • lê • nơ', badge: '5 tuổi',
      color: '#8E44AD', shadow: '#6C3483',
      desc: 'Ghép 2 mảnh chữ trượt vào nhau + nút ✨ Đánh vần giúp bé 3 bước!'
    },
    {
      id: 'blend_tone', zone: 'blending', stage: 1,
      title: 'Ghép tiếng có dấu thanh', subtitle: 'cá • bò • mẹ • lá • mũ • hổ', badge: 'Đánh vần',
      color: '#9B59B6', shadow: '#7D3C98',
      desc: 'Ghép âm đầu + nguyên âm + dấu thanh, đánh vần chuẩn 5 bước!'
    },
    {
      id: 'blend_rhyme', zone: 'blending', stage: 3, requireModule: 'basicRhymes',
      title: 'Ghép vần cơ bản Lớp 1', subtitle: 'eo • ao • âu • am • anh • ăng...', badge: 'Lớp 1',
      color: '#6C5CE7', shadow: '#4834D4',
      desc: 'Ghép phụ âm với nhóm vần đóng phổ biến học kỳ 1 Lớp 1'
    },
    {
      id: 'blend_adv', zone: 'blending', stage: 3, requireModule: 'advRhymes',
      title: 'Vần nâng cao & Điền vần', subtitle: 'oa • ua • ưa • uôi • ươm • uyên...', badge: 'Nâng cao',
      color: '#3742FA', shadow: '#262EB8',
      desc: 'Chinh phục nhóm vần có âm đệm và nguyên âm đôi'
    },

    // ===== KHU 4: TẬP TÔ (Chặng 2 & 3) =====
    {
      id: 'trace_basic', zone: 'tracing', stage: 2,
      title: 'Tô nét cơ bản', subtitle: '10 nét thẳng • ngang • cong • móc', badge: '10 nét',
      color: '#2980B9', shadow: '#1F618D',
      desc: 'Khởi động tay bé với 10 nét cơ bản chuẩn tiền tiểu học trên bảng ô ly'
    },
    {
      id: 'trace_lower', zone: 'tracing', stage: 2,
      title: 'Tập tô 29 chữ cái thường', subtitle: 'Chữ in thường tròn nét chuẩn', badge: '29 chữ',
      color: '#0097A7', shadow: '#006064',
      desc: 'Tô từng nét bằng ngón tay theo chấm sáng chạy mẫu trên 4 tầm ô ly'
    },
    {
      id: 'trace_upper', zone: 'tracing', stage: 3, requireModule: 'traceUpper',
      title: 'Tập tô 29 chữ in hoa', subtitle: 'Chữ in hoa A – Y (Lớp 1)', badge: 'Lớp 1',
      color: '#1E3A8A', shadow: '#172554',
      desc: 'Luyện viết 29 chữ cái in hoa chuẩn nét tiểu học'
    },

    // ===== KHU 5: ĐỌC HIỂU (Chặng 2 & 3) =====
    {
      id: 'read_words', zone: 'reading', stage: 2,
      title: 'Đọc từ theo 6 thế giới', subtitle: 'Nhìn chữ chọn tranh • Chạm nghe từ', badge: '36 từ',
      color: '#E84393', shadow: '#B32D6F',
      desc: 'Nhận mặt 36 từ quen thuộc quanh bé kèm hình minh họa sinh động'
    },
    {
      id: 'read_poems', zone: 'reading', stage: 2,
      title: 'Thơ & Đồng dao Karaoke', subtitle: '10 bài đồng dao 4 câu chạy chữ', badge: 'Karaoke',
      color: '#FF5E7E', shadow: '#C93B58',
      desc: 'Nghe đọc đồng dao vui nhộn, chữ tự sáng màu theo từng tiếng'
    },
    {
      id: 'read_ortho', zone: 'reading', stage: 3, requireModule: 'sentenceOrtho',
      title: 'Đọc câu & Chính tả s/x, l/n', subtitle: 'Đọc câu 4–7 tiếng & chọn chữ theo tranh', badge: 'Lớp 1',
      color: '#D63031', shadow: '#9E1F20',
      desc: 'Đọc hiểu câu ngắn 1 chạm và nhớ mặt chữ s/x, ch/tr, l/n, r/d/gi'
    }
  ];

  var DAILY_LEVEL = {
    id: 'daily', zone: 'daily',
    title: '🌟 Bài học hôm nay', subtitle: '10 câu trộn đều vui nhộn', badge: 'Hôm nay',
    color: '#FF9F1A', shadow: '#CC7A00'
  };

  var REVIEW_LEVEL = {
    id: 'review', zone: 'review',
    title: '📝 Ôn chữ hay nhầm', subtitle: 'Luyện lại các câu bé từng nhầm', badge: 'Ôn tập',
    color: '#00A896', shadow: '#007A6E'
  };

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function getLevel(levelId) {
    if (levelId === 'daily') return DAILY_LEVEL;
    if (levelId === 'review') return REVIEW_LEVEL;
    for (var i = 0; i < LEVELS.length; i++) {
      if (LEVELS[i].id === levelId) return LEVELS[i];
    }
    return LEVELS[0];
  }

  function getLevelsByZone(zoneId, cfg) {
    var out = [];
    for (var i = 0; i < LEVELS.length; i++) {
      if (LEVELS[i].zone === zoneId && isLevelEnabled(LEVELS[i], cfg)) {
        out.push(LEVELS[i]);
      }
    }
    return out;
  }

  // ==================== BỘ SINH CÂU HỎI CHẶNG 1 ====================

  // 1A. Khu 1 — Thẻ 1: Khám phá 29 chữ cái (3 biến thể: nghe âm, nhìn tranh đoán chữ đầu, ghép HOA ↔ thường)
  function genLetterExplore(stepIdx) {
    var D = global.VietData;
    var modeRoll = stepIdx % 3; // Xen kẽ đều 3 dạng cho đỡ chán
    var target = pick(D.ALPHABET);

    if (modeRoll === 0) {
      // Nghe âm chọn chữ (chống trùng âm 100%: không bao giờ xếp c/k, i/y, s/x, r/d cùng câu!)
      var pool = D.ALPHABET.filter(function (l) {
        return l.ch !== target.ch && !D.isHomophonePair(l.ch, target.ch);
      });
      var distractors = shuffle(pool).slice(0, 3);
      var choices = shuffle([target].concat(distractors)).map(function (l) {
        return { value: l.ch, label: l.ch, audioKey: l.audioKey };
      });
      return {
        kind: 'letter_listen',
        zone: 'letters',
        levelId: 'let_explore',
        requireModule: null,
        target: target,
        answer: target.ch,
        choices: choices,
        promptText: 'Nghe cô đọc rồi chạm đúng chữ cái nhé!',
        audioKeys: ['q_listen_letter', target.audioKey],
        replayKeys: [target.audioKey],
        hintAudioKey: 'hint_letter',
        summaryKey: 'let_' + target.ch,
        summaryText: 'Chữ cái "' + target.ch + '" (đọc là ' + target.phonetic + ')'
      };
    }

    if (modeRoll === 1) {
      // Nhìn tranh + nghe từ khóa → chọn chữ cái tương ứng (tránh từ có chữ nằm giữa như 'trăng' / 'bi' / 'bơ' / 'đu đủ' / 'sư tử' chỉ chọn các từ bắt đầu đúng chữ!)
      var startCandidates = D.ALPHABET.filter(function (l) {
        return l.kw.charAt(0).toLowerCase() === l.ch;
      });
      target = pick(startCandidates);
      var pool2 = D.ALPHABET.filter(function (l) {
        return l.ch !== target.ch && !D.isHomophonePair(l.ch, target.ch);
      });
      var dist2 = shuffle(pool2).slice(0, 3);
      var choices2 = shuffle([target].concat(dist2)).map(function (l) {
        return { value: l.ch, label: l.ch, audioKey: l.audioKey };
      });
      return {
        kind: 'letter_pic',
        zone: 'letters',
        levelId: 'let_explore',
        requireModule: null,
        target: target,
        answer: target.ch,
        choices: choices2,
        promptText: 'Từ "' + target.kw + '" bắt đầu bằng chữ cái nào?',
        audioKeys: ['q_pic_letter', target.kwAudio],
        replayKeys: [target.kwAudio, target.audioKey],
        hintAudioKey: 'hint_letter',
        summaryKey: 'letpic_' + target.ch,
        summaryText: 'Chữ đầu của từ "' + target.kw + '" → ' + target.ch
      };
    }

    // Mode 2: Ghép chữ IN HOA ↔ chữ in thường (nhẹ nhàng cho bé 5 tuổi)
    var pool3 = D.ALPHABET.filter(function (l) { return l.ch !== target.ch; });
    var dist3 = shuffle(pool3).slice(0, 3);
    var choices3 = shuffle([target].concat(dist3)).map(function (l) {
      return { value: l.ch, label: l.ch, audioKey: l.audioKey };
    });
    return {
      kind: 'letter_case',
      zone: 'letters',
      levelId: 'let_explore',
      requireModule: null,
      target: target,
      answer: target.ch,
      choices: choices3,
      promptText: 'Tìm chữ thường giống bạn chữ hoa ' + target.upper + ' nhé!',
      audioKeys: ['q_match_case', target.audioKey],
      replayKeys: [target.audioKey],
      hintAudioKey: 'hint_letter',
      summaryKey: 'letcase_' + target.ch,
      summaryText: 'Chữ hoa ' + target.upper + ' ↔ chữ thường ' + target.ch
    };
  }

  // 1B. Khu 1 — Thẻ 2: Vườn bong bóng Săn chữ & Cặp dễ nhầm (b/d/đ, p/q, a/ă/â, o/ô/ơ...)
  function genLetterHunt() {
    var D = global.VietData;
    var group = pick(D.CONFUSABLE_GROUPS);
    var targetCh = pick(group.letters);
    var targetObj = D.getLetter(targetCh);
    var others = group.letters.filter(function (c) { return c !== targetCh; });

    // Tạo 9 bong bóng gồm 3 hoặc 4 chữ đúng + phần còn lại là chữ dễ nhầm cùng nhóm
    var targetCount = Math.random() < 0.5 ? 3 : 4;
    var bubbles = [];
    for (var i = 0; i < targetCount; i++) {
      bubbles.push({ id: i, ch: targetCh, isTarget: true, found: false });
    }
    for (var j = targetCount; j < 9; j++) {
      bubbles.push({ id: j, ch: others[(j - targetCount) % others.length], isTarget: false, found: false });
    }
    bubbles = shuffle(bubbles);

    return {
      kind: 'letter_hunt',
      zone: 'letters',
      levelId: 'let_hunt',
      requireModule: null,
      group: group,
      target: targetObj,
      targetCount: targetCount,
      bubbles: bubbles,
      promptText: 'Chạm bắt hết ' + targetCount + ' bong bóng có chữ "' + targetCh + '" nhé!',
      audioKeys: ['q_hunt_prefix', targetObj.audioKey],
      replayKeys: ['q_hunt_prefix', targetObj.audioKey],
      hintAudioKey: 'hint_hunt',
      summaryKey: 'hunt_' + group.id + '_' + targetCh,
      summaryText: 'Săn chữ "' + targetCh + '" trong nhóm ' + group.label
    };
  }

  // 2A. Khu 2 — Thẻ 1: Khám phá 5 dấu thanh (Phím đàn cao độ + nghe chọn đúng tiếng)
  function genToneExplore() {
    var D = global.VietData;
    var family = pick(D.TONE_FAMILIES);
    // Chọn 1 tiếng có dấu (bỏ thanh ngang để tập trung 5 dấu thanh, đôi khi có thể hỏi thanh ngang)
    var tonedForms = family.forms.slice(1);
    var targetForm = pick(tonedForms);
    var toneObj = D.getTone(targetForm.tone);

    return {
      kind: 'tone_explore',
      zone: 'tones',
      levelId: 'tone_explore',
      requireModule: null,
      family: family,
      targetForm: targetForm,
      toneObj: toneObj,
      answer: targetForm.word,
      promptText: 'Nghe cô đọc tiếng "' + targetForm.word + '" rồi chạm đúng tiếng nhé!',
      audioKeys: ['q_tone_listen', targetForm.audioKey],
      replayKeys: [targetForm.audioKey],
      hintAudioKey: 'hint_tone',
      summaryKey: 'toneexp_' + targetForm.word,
      summaryText: 'Phân biệt dấu thanh tiếng "' + targetForm.word + '" (' + toneObj.name + ')'
    };
  }

  // 2B. Khu 2 — Thẻ 2: Thả dấu 1 chạm cho đúng tranh (Tap-to-place)
  function genToneDrop() {
    var D = global.VietData;
    var item = pick(D.TONED_WORDS);
    var toneObj = D.getTone(item.tone);

    return {
      kind: 'tone_drop',
      zone: 'tones',
      levelId: 'tone_drop',
      requireModule: null,
      wordItem: item,
      toneObj: toneObj,
      answer: item.tone,
      promptText: 'Chạm đúng dấu thanh để tạo thành tiếng "' + item.word + '"!',
      audioKeys: ['q_tone_drop', item.audioKey],
      replayKeys: [item.audioKey],
      hintAudioKey: 'hint_tone',
      summaryKey: 'tonedrop_' + item.word,
      summaryText: 'Đặt ' + toneObj.name.toLowerCase() + ' vào "' + item.base + '" → "' + item.word + '"'
    };
  }

  // 3A. Khu 3 — Thẻ 1: Ghép âm mở KHÔNG DẤU (Khay ghép 2 mảnh + Đánh vần 3 bước)
  function genBlendOpen(stepIdx) {
    var D = global.VietData;
    var item = pick(D.OPEN_WORDS);
    var spellSteps = D.getSpellSteps(item);

    // Xen kẽ: 60% Khay tự ghép 2 mảnh (Âm đầu + Nguyên âm), 40% Nghe đánh vần chọn tiếng đúng
    if (stepIdx % 5 === 2 || stepIdx % 5 === 4) {
      var others = shuffle(D.OPEN_WORDS.filter(function (w) { return w.word !== item.word; })).slice(0, 3);
      var choices = shuffle([item].concat(others)).map(function (w) {
        return { value: w.word, label: w.word, audioKey: w.audioKey };
      });
      return {
        kind: 'blend_pick',
        zone: 'blending',
        levelId: 'blend_open',
        requireModule: null,
        wordItem: item,
        spellSteps: spellSteps,
        answer: item.word,
        choices: choices,
        promptText: 'Nghe đánh vần rồi chọn đúng tiếng nhé!',
        audioKeys: ['q_blend_pick', item.onsetAudio, item.vowelAudio, item.audioKey],
        replayKeys: [item.onsetAudio, item.vowelAudio, item.audioKey],
        hintAudioKey: 'hint_blend',
        summaryKey: 'blendopen_' + item.word,
        summaryText: 'Đánh vần "' + item.onset + ' + ' + item.vowel + ' → ' + item.word + '"'
      };
    }

    // Tạo danh sách 3 âm đầu (1 đúng + 2 nhiễu không trùng âm) và 3 nguyên âm (1 đúng + 2 nhiễu)
    var onsetPool = ['b', 'c', 'd', 'g', 'h', 'l', 'm', 'n', 't', 'v', 'x'].filter(function (c) {
      return c !== item.onset && !D.isHomophonePair(c, item.onset);
    });
    var vowelPool = ['a', 'e', 'ê', 'i', 'o', 'ô', 'ơ', 'u'].filter(function (v) { return v !== item.vowel; });
    var onsets = shuffle([item.onset].concat(shuffle(onsetPool).slice(0, 2))).map(function (c) {
      var lo = D.getLetter(c);
      return { ch: c, audioKey: lo.audioKey };
    });
    var vowels = shuffle([item.vowel].concat(shuffle(vowelPool).slice(0, 2))).map(function (v) {
      var lo = D.getLetter(v);
      return { ch: v, audioKey: lo.audioKey };
    });

    return {
      kind: 'blend_open',
      zone: 'blending',
      levelId: 'blend_open',
      requireModule: null,
      wordItem: item,
      spellSteps: spellSteps,
      onsets: onsets,
      vowels: vowels,
      answer: item.word,
      promptText: 'Ghép 2 mảnh chữ để tạo thành tiếng "' + item.word + '"!',
      audioKeys: ['q_blend_open', item.audioKey],
      replayKeys: [item.audioKey],
      hintAudioKey: 'hint_blend',
      summaryKey: 'blendopen_' + item.word,
      summaryText: 'Ghép "' + item.onset + ' + ' + item.vowel + '" → "' + item.word + '"'
    };
  }

  // 3B. Khu 3 — Thẻ 2: Ghép tiếng CÓ DẤU THANH (3 mảnh: Âm đầu + Nguyên âm + Dấu thanh + Đánh vần 5 bước)
  function genBlendTone(stepIdx) {
    var D = global.VietData;
    var item = pick(D.TONED_WORDS);
    var spellSteps = D.getSpellSteps(item);
    var toneObj = D.getTone(item.tone);

    // Xen kẽ: 60% Khay ghép 3 bước, 40% Nghe đánh vần 5 bước chọn đúng tiếng
    if (stepIdx % 5 === 2 || stepIdx % 5 === 4) {
      var others = shuffle(D.TONED_WORDS.filter(function (w) { return w.word !== item.word; })).slice(0, 3);
      var choices = shuffle([item].concat(others)).map(function (w) {
        return { value: w.word, label: w.word, audioKey: w.audioKey };
      });
      return {
        kind: 'blend_pick',
        zone: 'blending',
        levelId: 'blend_tone',
        requireModule: null,
        wordItem: item,
        spellSteps: spellSteps,
        answer: item.word,
        choices: choices,
        promptText: 'Nghe đánh vần 5 bước rồi chọn đúng tiếng nhé!',
        audioKeys: ['q_blend_pick', item.onsetAudio, item.vowelAudio, item.baseAudio, toneObj.audioKey, item.audioKey],
        replayKeys: [item.onsetAudio, item.vowelAudio, item.baseAudio, toneObj.audioKey, item.audioKey],
        hintAudioKey: 'hint_blend',
        summaryKey: 'blendtone_' + item.word,
        summaryText: 'Đánh vần "' + item.word + '" (' + item.onset + ' + ' + item.vowel + ' + ' + toneObj.shortName.toLowerCase() + ')'
      };
    }

    var onsetPool = ['b', 'c', 'd', 'đ', 'g', 'h', 'l', 'm', 'n', 'r', 'v'].filter(function (c) {
      return c !== item.onset && !D.isHomophonePair(c, item.onset);
    });
    var vowelPool = ['a', 'e', 'ê', 'i', 'o', 'ô', 'ơ', 'u'].filter(function (v) { return v !== item.vowel; });
    var onsets = shuffle([item.onset].concat(shuffle(onsetPool).slice(0, 2))).map(function (c) {
      var lo = D.getLetter(c);
      return { ch: c, audioKey: c === 'k' ? 'ph_c' : lo.audioKey };
    });
    var vowels = shuffle([item.vowel].concat(shuffle(vowelPool).slice(0, 2))).map(function (v) {
      var lo = D.getLetter(v);
      return { ch: v, audioKey: lo.audioKey };
    });

    return {
      kind: 'blend_tone',
      zone: 'blending',
      levelId: 'blend_tone',
      requireModule: null,
      wordItem: item,
      spellSteps: spellSteps,
      onsets: onsets,
      vowels: vowels,
      answer: item.word,
      promptText: 'Ghép chữ và đặt dấu thanh để tạo tiếng "' + item.word + '"!',
      audioKeys: ['q_blend_tone', item.audioKey],
      replayKeys: [item.audioKey],
      hintAudioKey: 'hint_blend',
      summaryKey: 'blendtone_' + item.word,
      summaryText: 'Ghép tiếng "' + item.word + '" (' + item.onset + ' + ' + item.vowel + ' + ' + toneObj.name.toLowerCase() + ')'
    };
  }

  // 4A. Khu 4 — Thẻ 1: Tô 10 nét cơ bản tiền tiểu học
  function genTraceBasic(stepIdx, customKey) {
    var list = global.VietTracer ? global.VietTracer.BASIC_STROKES : [];
    var item = customKey
      ? (global.VietTracer ? global.VietTracer.getBasicById(customKey) : list[0])
      : list[stepIdx % list.length];
    return {
      kind: 'trace_basic',
      zone: 'tracing',
      levelId: 'trace_basic',
      requireModule: null,
      traceMode: 'basic',
      traceKey: item.id,
      traceItem: item,
      promptText: 'Tập tô "' + item.label + '" từ chấm cam số 1 đến ngôi sao ⭐ nhé!',
      audioKeys: stepIdx === 0 ? ['q_trace_basic', item.audioKey] : [item.audioKey],
      replayKeys: [item.audioKey],
      hintAudioKey: 'hint_trace',
      summaryKey: 'tbasic_' + item.id,
      summaryText: 'Tô ' + item.label
    };
  }

  // 4B. Khu 4 — Thẻ 2: Tập tô 29 chữ cái in thường
  function genTraceLower(stepIdx, customKey) {
    var D = global.VietData;
    var letter = customKey ? D.getLetter(customKey) : D.ALPHABET[stepIdx % D.ALPHABET.length];
    return {
      kind: 'trace_lower',
      zone: 'tracing',
      levelId: 'trace_lower',
      requireModule: null,
      traceMode: 'lower',
      traceKey: letter.ch,
      target: letter,
      promptText: 'Tập tô chữ "' + letter.ch + '" (đọc là ' + letter.phonetic + ') theo chấm cam số 1 nhé!',
      audioKeys: stepIdx === 0 ? ['q_trace_letter', letter.audioKey] : [letter.audioKey],
      replayKeys: [letter.audioKey],
      hintAudioKey: 'hint_trace',
      summaryKey: 'tlow_' + letter.ch,
      summaryText: 'Tập tô chữ "' + letter.ch + '"'
    };
  }

  // 5A. Khu 5 — Thẻ 1: Đọc từ theo 6 thế giới hình ảnh (Nhìn từ chọn đúng tranh SVG)
  function genReadWord() {
    var D = global.VietData;
    var target = pick(D.READ_WORDS);
    var others = shuffle(D.READ_WORDS.filter(function (w) { return w.itemId !== target.itemId; })).slice(0, 3);
    var choices = shuffle([target].concat(others));
    return {
      kind: 'read_word',
      zone: 'reading',
      levelId: 'read_words',
      requireModule: null,
      target: target,
      answer: target.itemId,
      choices: choices,
      promptText: 'Đọc từ trên bảng rồi chạm vào đúng bức tranh nhé!',
      audioKeys: ['q_read_word', target.audioKey],
      replayKeys: [target.audioKey],
      hintAudioKey: 'hint_read',
      summaryKey: 'rword_' + target.itemId,
      summaryText: 'Đọc từ "' + target.display + '"'
    };
  }

  // 5B. Khu 5 — Thẻ 2: Thơ & Đồng dao Karaoke 4 câu
  function genReadPoem(stepIdx) {
    var D = global.VietData;
    var poem = D.POEMS[stepIdx % D.POEMS.length];
    return {
      kind: 'read_poem',
      zone: 'reading',
      levelId: 'read_poems',
      requireModule: null,
      poem: poem,
      poemIdx: stepIdx % D.POEMS.length,
      promptText: 'Bấm nút Nghe đọc thơ và nhìn từng tiếng sáng màu theo giọng cô nhé!',
      audioKeys: [],
      replayKeys: [poem.id],
      hintAudioKey: 'hint_read',
      summaryKey: 'poem_' + poem.id,
      summaryText: 'Đồng dao "' + poem.title + '"'
    };
  }

  // ==================== BỘ SINH CÂU HỎI LỚP 1 (CHẶNG 3) ====================

  // 1C. Khu 1 — Thẻ 3: 11 Phụ âm ghép & Quy tắc c/k, g/gh, ng/ngh
  function genDigraphsAndRule(stepIdx) {
    var D = global.VietData;
    if (stepIdx % 2 === 0) {
      // Nhận biết 11 phụ âm ghép theo tranh + từ có nghĩa
      var target = pick(D.DIGRAPHS);
      var pool = D.DIGRAPHS.filter(function (d) {
        return d.ch !== target.ch && !D.isHomophonePair(d.ch, target.ch);
      });
      var choices = shuffle([target].concat(shuffle(pool).slice(0, 3))).map(function (d) {
        return { value: d.ch, label: d.ch, audioKey: d.audioKey };
      });
      return {
        kind: 'digraph_pick',
        zone: 'letters',
        levelId: 'let_digraphs',
        requireModule: 'digraphsRule',
        target: target,
        answer: target.ch,
        choices: choices,
        promptText: 'Nhìn tranh và chọn đúng chữ ghép đầu của từ "' + target.word + '" nhé!',
        audioKeys: ['q_digraph', target.wordAudio],
        replayKeys: [target.wordAudio, target.audioKey],
        hintAudioKey: 'hint_digraph',
        summaryKey: 'dg_' + target.ch,
        summaryText: 'Chữ ghép "' + target.ch + '" trong từ "' + target.word + '"'
      };
    }

    // Luật chơi 3 anh em i, e, ê: c/k • g/gh • ng/ngh
    var item = pick(D.IE_RULE_ITEMS);
    var pairChoices = item.pair.map(function (ch) {
      return { value: ch, label: ch, audioKey: ch === 'k' ? 'ph_k' : (ch === 'gh' ? 'dg_gh' : (ch === 'ngh' ? 'dg_ngh' : (ch === 'ng' ? 'dg_ng' : (ch === 'g' ? 'ph_g' : 'ph_c')))) };
    });
    return {
      kind: 'ie_rule',
      zone: 'letters',
      levelId: 'let_digraphs',
      requireModule: 'digraphsRule',
      item: item,
      answer: item.answer,
      choices: pairChoices,
      promptText: 'Nhớ luật i, e, ê: chọn "' + item.pair[0] + '" hay "' + item.pair[1] + '" cho từ "' + item.word + '"?',
      audioKeys: ['q_ie_rule', item.audioKey],
      replayKeys: [item.audioKey],
      hintAudioKey: 'hint_digraph',
      summaryKey: 'ierule_' + item.word,
      summaryText: 'Luật i/e/ê: từ "' + item.word + '" dùng "' + item.answer + '"'
    };
  }

  // 2C. Khu 2 — Thẻ 3: Phân biệt Hỏi–Ngã & Sắc–Nặng (Lớp 1)
  function genToneHard() {
    var D = global.VietData;
    var item = pick(D.HARD_TONE_ITEMS);
    var t1 = D.getTone(item.pair[0]);
    var t2 = D.getTone(item.pair[1]);
    var ansTone = D.getTone(item.tone);
    return {
      kind: 'tone_hard',
      zone: 'tones',
      levelId: 'tone_hard',
      requireModule: 'hardTones',
      item: item,
      pairTones: [t1, t2],
      answer: item.tone,
      promptText: 'Nghe thật kỹ: từ "' + item.word + '" mang ' + t1.name.toLowerCase() + ' hay ' + t2.name.toLowerCase() + '?',
      audioKeys: ['q_tone_hard', item.audioKey],
      replayKeys: [item.audioKey],
      hintAudioKey: 'hint_tone',
      summaryKey: 'thard_' + item.word,
      summaryText: 'Phân biệt dấu "' + item.word + '" → ' + ansTone.name
    };
  }

  // 3C & 3D. Khu 3 — Thẻ 3 (Vần cơ bản) & Thẻ 4 (Vần nâng cao & Điền vần)
  function genRhymeLevel(isAdv, stepIdx) {
    var D = global.VietData;
    var bank = isAdv ? D.ADV_RHYME_WORDS : D.BASIC_RHYME_WORDS;
    var item = pick(bank);
    var spellSteps = D.getRhymeSpellSteps(item);
    var modKey = isAdv ? 'advRhymes' : 'basicRhymes';
    var lvId = isAdv ? 'blend_adv' : 'blend_rhyme';

    // Xen kẽ 50% Điền vần còn thiếu + 50% Ghép chọn từ theo đánh vần Karaoke
    if (stepIdx % 2 === 0) {
      // Điền vần còn thiếu (nhìn tranh + âm đầu + ô trống → chọn đúng cụm vần)
      var uniqueRhymes = [];
      for (var i = 0; i < bank.length; i++) {
        if (uniqueRhymes.indexOf(bank[i].rhyme) === -1 && bank[i].rhyme !== item.rhyme) {
          uniqueRhymes.push(bank[i].rhyme);
        }
      }
      var distRhymes = shuffle(uniqueRhymes).slice(0, 3);
      var rhymeChoices = shuffle([item.rhyme].concat(distRhymes)).map(function (rh) {
        var found = bank.find(function (w) { return w.rhyme === rh; });
        return { value: rh, label: rh, audioKey: found ? found.rhymeAudio : '' };
      });
      return {
        kind: 'rhyme_fill',
        zone: 'blending',
        levelId: lvId,
        requireModule: modKey,
        wordItem: item,
        spellSteps: spellSteps,
        answer: item.rhyme,
        choices: rhymeChoices,
        promptText: 'Nhìn tranh chọn đúng vần để ghép thành tiếng "' + item.word + '" nhé!',
        audioKeys: ['q_fill_rhyme', item.audioKey],
        replayKeys: [item.audioKey],
        hintAudioKey: 'hint_rhyme',
        summaryKey: 'rhfill_' + item.word,
        summaryText: 'Điền vần "' + item.rhyme + '" cho tiếng "' + item.word + '"'
      };
    }

    // Nghe đánh vần Karaoke chọn đúng tiếng
    var others = shuffle(bank.filter(function (w) { return w.word !== item.word; })).slice(0, 3);
    var wordChoices = shuffle([item].concat(others)).map(function (w) {
      return { value: w.word, label: w.word, audioKey: w.audioKey };
    });
    return {
      kind: 'rhyme_blend',
      zone: 'blending',
      levelId: lvId,
      requireModule: modKey,
      wordItem: item,
      spellSteps: spellSteps,
      answer: item.word,
      choices: wordChoices,
      promptText: 'Nghe đánh vần vần Lớp 1 rồi chọn đúng tiếng nhé!',
      audioKeys: ['q_rhyme', item.audioKey],
      replayKeys: [item.audioKey],
      hintAudioKey: 'hint_rhyme',
      summaryKey: 'rhblend_' + item.word,
      summaryText: 'Ghép vần "' + item.onset + ' + ' + item.rhyme + '" → "' + item.word + '"'
    };
  }

  // 4C. Khu 4 — Thẻ 3: Tập tô 29 chữ in hoa (Lớp 1)
  function genTraceUpper(stepIdx, customKey) {
    var D = global.VietData;
    var letter = customKey
      ? D.ALPHABET.find(function (l) { return l.upper === customKey || l.ch === customKey; }) || D.ALPHABET[0]
      : D.ALPHABET[stepIdx % D.ALPHABET.length];
    return {
      kind: 'trace_upper',
      zone: 'tracing',
      levelId: 'trace_upper',
      requireModule: 'traceUpper',
      traceMode: 'upper',
      traceKey: letter.upper,
      target: letter,
      promptText: 'Tập tô chữ hoa "' + letter.upper + '" (đọc là ' + letter.phonetic + ') theo chấm cam số 1 nhé!',
      audioKeys: stepIdx === 0 ? ['q_trace_upper', letter.audioKey] : [letter.audioKey],
      replayKeys: [letter.audioKey],
      hintAudioKey: 'hint_trace',
      summaryKey: 'tup_' + letter.upper,
      summaryText: 'Tập tô chữ hoa "' + letter.upper + '"'
    };
  }

  // 5C. Khu 5 — Thẻ 3: Đọc câu ngắn Karaoke & Chính tả s/x, ch/tr, l/n, r/d/gi (Lớp 1)
  function genSentenceAndOrtho(stepIdx) {
    var D = global.VietData;
    if (stepIdx % 2 === 0) {
      var sent = D.SHORT_SENTENCES[Math.floor(stepIdx / 2) % D.SHORT_SENTENCES.length];
      var picIds = shuffle([sent.itemId].concat(sent.distractors));
      return {
        kind: 'read_sentence',
        zone: 'reading',
        levelId: 'read_ortho',
        requireModule: 'sentenceOrtho',
        sentence: sent,
        answer: sent.itemId,
        picChoices: picIds,
        promptText: 'Nghe cô đọc câu rồi chạm vào bức tranh đúng với ý câu nhé!',
        audioKeys: ['q_sentence'],
        replayKeys: [sent.id],
        hintAudioKey: 'hint_sentence',
        summaryKey: 'sent_' + sent.id,
        summaryText: 'Đọc hiểu câu "' + sent.text + '"'
      };
    }

    // Chính tả s/x • ch/tr • l/n • r/d/gi — LUÔN kèm tranh & từ có nghĩa
    var ortho = pick(D.ORTHO_ITEMS);
    var opts = ortho.options.map(function (o) {
      return { value: o, label: o };
    });
    return {
      kind: 'ortho_pick',
      zone: 'reading',
      levelId: 'read_ortho',
      requireModule: 'sentenceOrtho',
      ortho: ortho,
      answer: ortho.answer,
      choices: opts,
      promptText: 'Nhìn tranh chọn đúng chữ cái đầu (' + ortho.group + ') cho từ "' + ortho.word + '" nhé!',
      audioKeys: ['q_ortho', ortho.audioKey],
      replayKeys: [ortho.audioKey],
      hintAudioKey: 'hint_sentence',
      summaryKey: 'ortho_' + ortho.word,
      summaryText: 'Chính tả (' + ortho.group + '): từ "' + ortho.word + '"'
    };
  }

  function generateProblem(levelId, stepIdx, cfg, mistakeItem, customKey) {
    var effectiveId = (levelId === 'review' && mistakeItem && mistakeItem.levelId) ? mistakeItem.levelId : levelId;

    if (effectiveId === 'daily') {
      // Lọc danh sách bài học hợp lệ theo lộ trình phụ huynh đang bật (5 tuổi / Lớp 1 / Nâng cao / Tùy chỉnh)
      var mods = (cfg && cfg.modules) ? cfg.modules : {};
      var pool = ['let_explore', 'let_hunt', 'tone_explore', 'tone_drop', 'blend_open', 'blend_tone', 'trace_lower', 'read_words'];
      if (mods.digraphsRule) pool.push('let_digraphs');
      if (mods.hardTones) pool.push('tone_hard');
      if (mods.basicRhymes) pool.push('blend_rhyme');
      if (mods.advRhymes) pool.push('blend_adv');
      if (mods.traceUpper) pool.push('trace_upper');
      if (mods.sentenceOrtho) pool.push('read_ortho');
      effectiveId = pool[stepIdx % pool.length];
    }

    switch (effectiveId) {
      case 'let_explore': return genLetterExplore(stepIdx);
      case 'let_hunt': return genLetterHunt();
      case 'let_digraphs': return genDigraphsAndRule(stepIdx);
      case 'tone_explore': return genToneExplore();
      case 'tone_drop': return genToneDrop();
      case 'tone_hard': return genToneHard();
      case 'blend_open': return genBlendOpen(stepIdx);
      case 'blend_tone': return genBlendTone(stepIdx);
      case 'blend_rhyme': return genRhymeLevel(false, stepIdx);
      case 'blend_adv': return genRhymeLevel(true, stepIdx);
      case 'trace_basic': return genTraceBasic(stepIdx, customKey);
      case 'trace_lower': return genTraceLower(stepIdx, customKey);
      case 'trace_upper': return genTraceUpper(stepIdx, customKey);
      case 'read_words': return genReadWord();
      case 'read_poems': return genReadPoem(stepIdx);
      case 'read_ortho': return genSentenceAndOrtho(stepIdx);
      default: return genLetterExplore(stepIdx);
    }
  }

  function filterMistakesForConfig(mistakes, cfg) {
    if (!Array.isArray(mistakes)) return [];
    return mistakes.filter(function (m) {
      if (!m || !m.requireModule) return true;
      return !!(cfg && cfg.modules && cfg.modules[m.requireModule]);
    });
  }

  global.VietEngine = {
    CURRICULUM_MODULES: CURRICULUM_MODULES,
    CURRICULUM_PRESETS: CURRICULUM_PRESETS,
    ZONES: ZONES,
    LEVELS: LEVELS,
    defaultCurriculumConfig: defaultCurriculumConfig,
    detectPreset: detectPreset,
    isLevelEnabled: isLevelEnabled,
    getLevel: getLevel,
    getLevelsByZone: getLevelsByZone,
    generateProblem: generateProblem,
    filterMistakesForConfig: filterMistakesForConfig
  };
})(window);
