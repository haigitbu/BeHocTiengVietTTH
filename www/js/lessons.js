/**
 * lessons.js — 4 Bài Hướng Dẫn Minh Họa Động 15 Giây cho chế độ 5 tuổi (Chặng 2)
 * (Chặng 3 sẽ bổ sung thêm 4 bài hướng dẫn Lớp 1: 11 chữ ghép, Luật k/gh/ngh, Vần đóng, Đọc câu hiểu)
 * - Tự hiện 1 lần duy nhất khi bé lần đầu mở từng dạng bài trong 5 Phân khu
 * - KHÔNG tự bật trong Bài học hôm nay (daily) và Sổ tay ôn sai (review)
 * - Nút "🚀 Bé hiểu rồi! Chơi ngay" mờ nhẹ 3,5 giây đầu rồi sáng nhún
 */
(function (global) {
  'use strict';

  var LESSONS = {
    les_letters: {
      id: 'les_letters',
      title: '🎬 Cách nghe & nhận biết 29 Chữ cái',
      audioKey: 'les_letters',
      caption: 'Nghe thật kỹ giọng cô đọc theo âm chuẩn (bờ, cờ, dờ...), nhìn dáng chữ in thường tròn nét và nhớ tranh minh họa nhé!',
      html:
        '<div class="les-split">' +
        '  <div class="les-box les-box-green">' +
        '    <div class="les-tag tag-green">🔊 Nghe âm chuẩn GDPT 2018</div>' +
        '    <div class="les-anim-row">' +
        '      <span class="les-sound-badge anim-pop">🔊 "bờ"</span>' +
        '      <span class="les-arrow">→</span>' +
        '      <span class="les-big-glyph viet-glyph c-blue anim-bounce">b</span>' +
        '      <span class="les-mini-art">' + (global.VietThemes ? global.VietThemes.getItem('cow').svg : '🐄') + '</span>' +
        '    </div>' +
        '    <div class="les-eq-mini viet-glyph">b — con bò</div>' +
        '  </div>' +
        '  <div class="les-box les-box-amber">' +
        '    <div class="les-tag tag-amber">👀 Nhìn kỹ cặp dễ nhầm</div>' +
        '    <div class="les-anim-row">' +
        '      <span class="les-big-glyph viet-glyph c-blue anim-step-1">b</span>' +
        '      <span class="les-big-glyph viet-glyph c-green anim-step-2">d</span>' +
        '      <span class="les-big-glyph viet-glyph c-rose anim-step-3">đ</span>' +
        '    </div>' +
        '    <div class="les-eq-mini">Bụng phải • Bụng trái • Gạch ngang</div>' +
        '  </div>' +
        '</div>'
    },

    les_tones: {
      id: 'les_tones',
      title: '🎬 Cách phân biệt 5 Dấu Thanh',
      audioKey: 'les_tones',
      caption: 'Sắc đi lên ↗ • Huyền đi xuống ↘ • Hỏi móc câu ? • Ngã lượn sóng ~ • Nặng chấm tròn dưới chân chữ!',
      html:
        '<div class="les-single les-box-blue">' +
        '  <div class="les-tones-strip">' +
        '    <div class="les-tone-pill anim-step-1" style="background:#FEE2E2;border-color:#EF4444;color:#DC2626;"><strong class="viet-glyph">có</strong><span>↗ Sắc</span></div>' +
        '    <div class="les-tone-pill anim-step-2" style="background:#DBEAFE;border-color:#3B82F6;color:#2563EB;"><strong class="viet-glyph">cò</strong><span>↘ Huyền</span></div>' +
        '    <div class="les-tone-pill anim-step-3" style="background:#DCFCE7;border-color:#22C55E;color:#16A34A;"><strong class="viet-glyph">cỏ</strong><span>? Hỏi</span></div>' +
        '    <div class="les-tone-pill anim-step-1" style="background:#F3E8FF;border-color:#A855F7;color:#9333EA;"><strong class="viet-glyph">cõ</strong><span>~ Ngã</span></div>' +
        '    <div class="les-tone-pill anim-step-2" style="background:#FEF3C7;border-color:#F59E0B;color:#D97706;"><strong class="viet-glyph">cọ</strong><span>● Nặng</span></div>' +
        '  </div>' +
        '  <div class="les-eq-mini" style="margin-top:8px;">Cùng 1 tiếng gốc <strong class="viet-glyph">co</strong> — đổi dấu thanh là đổi ngay thành tiếng mới!</div>' +
        '</div>'
    },

    les_blending: {
      id: 'les_blending',
      title: '🎬 Cách ghép âm & Đánh vần thành tiếng',
      audioKey: 'les_blending',
      caption: 'Ghép mảnh âm đầu + nguyên âm trượt lại thành tiếng, thêm dấu thanh để tạo từ mới nhé!',
      html:
        '<div class="les-single les-box-purple">' +
        '  <div class="les-anim-row">' +
        '    <span class="les-tile-chip tile-c-blue viet-glyph anim-slide-r">c</span>' +
        '    <span class="les-sym">+</span>' +
        '    <span class="les-tile-chip tile-c-green viet-glyph anim-slide-l">a</span>' +
        '    <span class="les-sym">→</span>' +
        '    <span class="les-tile-chip tile-c-purple viet-glyph">ca</span>' +
        '    <span class="les-sym">+</span>' +
        '    <span class="les-tile-chip tile-c-rose">´</span>' +
        '    <span class="les-sym">=</span>' +
        '    <span class="les-tile-chip tile-c-gold viet-glyph anim-pop">cá</span>' +
        '    <span class="les-mini-art">' + (global.VietThemes ? global.VietThemes.getItem('fish').svg : '🐟') + '</span>' +
        '  </div>' +
        '  <div class="les-eq-mini" style="margin-top:8px;">✨ Đánh vần: <strong>cờ → a → ca → sắc → cá!</strong></div>' +
        '</div>'
    },

    les_tracing: {
      id: 'les_tracing',
      title: '🎬 Cách tô nét & Tập viết chữ cái',
      audioKey: 'les_tracing',
      caption: 'Đặt ngón tay vào chấm cam số 1, tô theo đường nét đứt tới ngôi sao ⭐ trên 4 tầm ô ly chuẩn nhé!',
      html:
        '<div class="les-single les-box-pink">' +
        '  <svg viewBox="0 0 280 150" class="les-trace-svg">' +
        '    <line x1="20" y1="30" x2="260" y2="30" stroke="#CBD5E1" stroke-dasharray="5,5" stroke-width="1.5"/>' +
        '    <line x1="20" y1="68" x2="260" y2="68" stroke="#94A3B8" stroke-dasharray="5,5" stroke-width="1.5"/>' +
        '    <line x1="20" y1="112" x2="260" y2="112" stroke="#14B8A6" stroke-width="2.5"/>' +
        '    <path d="M 116 74 A 24 22 0 1 0 116 106" fill="none" stroke="#CBD5E1" stroke-width="16" stroke-linecap="round"/>' +
        '    <path d="M 116 74 A 24 22 0 1 0 116 106" fill="none" stroke="#3B82F6" stroke-width="3.5" stroke-dasharray="6,6" stroke-linecap="round"/>' +
        '    <line x1="118" y1="68" x2="118" y2="112" stroke="#CBD5E1" stroke-width="14" stroke-linecap="round"/>' +
        '    <circle cx="116" cy="74" r="11" fill="#FF9F1A"/>' +
        '    <text x="116" y="78" text-anchor="middle" font-size="13" font-weight="900" fill="#FFF">1</text>' +
        '    <text x="118" y="128" text-anchor="middle" font-size="20">⭐</text>' +
        '    <circle r="9" fill="#FF4757" stroke="#FFF" stroke-width="2.5">' +
        '      <animateMotion dur="2s" repeatCount="indefinite" path="M 116 74 A 24 22 0 1 0 116 106"/>' +
        '    </circle>' +
        '    <text x="202" y="64" text-anchor="middle" font-size="14" font-weight="900" fill="#1D4ED8">Tô từ chấm 1</text>' +
        '    <text x="202" y="88" text-anchor="middle" font-size="14" font-weight="900" fill="#D97706">tới ngôi sao ⭐</text>' +
        '  </svg>' +
        '</div>'
    },

    // ===== 4 BÀI HƯỚNG DẪN LỚP 1 (CHẶNG 3) =====
    les_digraphs: {
      id: 'les_digraphs',
      title: '🎬 Cách nhận biết 11 Chữ Ghép (Lớp 1)',
      audioKey: 'les_digraphs',
      caption: 'Hai chữ cái nắm tay nhau tạo thành một âm mới: c + h → ch (chờ), t + h → th (thờ)!',
      html:
        '<div class="les-split">' +
        '  <div class="les-box les-box-blue">' +
        '    <div class="les-tag tag-green">🤝 Nắm tay thành chữ ghép</div>' +
        '    <div class="les-anim-row">' +
        '      <span class="les-tile-chip tile-c-blue viet-glyph anim-slide-r">c</span>' +
        '      <span class="les-sym">+</span>' +
        '      <span class="les-tile-chip tile-c-green viet-glyph anim-slide-l">h</span>' +
        '      <span class="les-sym">→</span>' +
        '      <span class="les-tile-chip tile-c-gold viet-glyph anim-pop">ch</span>' +
        '    </div>' +
        '    <div class="les-eq-mini viet-glyph">ch (chờ) — con chó</div>' +
        '  </div>' +
        '  <div class="les-box les-box-amber">' +
        '    <div class="les-tag tag-amber">✨ 11 Chữ ghép Lớp 1</div>' +
        '    <div class="les-eq-mini viet-glyph" style="font-size:20px;line-height:1.6;color:#92400E;">ch • tr • nh • ng • ngh<br>th • ph • kh • gh • gi • qu</div>' +
        '  </div>' +
        '</div>'
    },

    les_ie_rule: {
      id: 'les_ie_rule',
      title: '🎬 Quy tắc 3 anh em i – e – ê (Lớp 1)',
      audioKey: 'les_ie_rule',
      caption: 'Chữ k, gh, ngh luôn đứng trước 3 bạn i, e, ê (VD: kéo, ghế, nghé)!',
      html:
        '<div class="les-single les-box-purple">' +
        '  <div class="les-anim-row">' +
        '    <span class="les-tile-chip tile-c-purple viet-glyph anim-slide-r">k • gh • ngh</span>' +
        '    <span class="les-sym">🤝</span>' +
        '    <span class="les-tile-chip tile-c-gold viet-glyph anim-slide-l">i • e • ê</span>' +
        '  </div>' +
        '  <div class="les-eq-mini viet-glyph" style="margin-top:8px;">Ví dụ: <strong>kéo</strong> • <strong>ghế</strong> • <strong>nghé</strong> (đi với e, ê)</div>' +
        '</div>'
    },

    les_rhymes: {
      id: 'les_rhymes',
      title: '🎬 Cách ghép Vần đóng & Vần nâng cao (Lớp 1)',
      audioKey: 'les_rhymes',
      caption: 'Ghép phụ âm đầu với nguyên cả cụm vần (eo, ao, an, oa, ươm...) rồi thêm dấu thanh nhé!',
      html:
        '<div class="les-single les-box-green">' +
        '  <div class="les-anim-row">' +
        '    <span class="les-tile-chip tile-c-blue viet-glyph anim-slide-r">m</span>' +
        '    <span class="les-sym">+</span>' +
        '    <span class="les-tile-chip tile-c-green viet-glyph anim-slide-l">eo</span>' +
        '    <span class="les-sym">+</span>' +
        '    <span class="les-tile-chip tile-c-purple">`</span>' +
        '    <span class="les-sym">=</span>' +
        '    <span class="les-tile-chip tile-c-gold viet-glyph anim-pop">mèo</span>' +
        '    <span class="les-mini-art">' + (global.VietThemes ? global.VietThemes.getItem('cat').svg : '🐱') + '</span>' +
        '  </div>' +
        '  <div class="les-eq-mini" style="margin-top:8px;">✨ Đánh vần: <strong>mờ → eo → meo → huyền → mèo!</strong></div>' +
        '</div>'
    },

    les_sentences: {
      id: 'les_sentences',
      title: '🎬 Đọc câu Karaoke & Chính tả theo tranh (Lớp 1)',
      audioKey: 'les_sentences',
      caption: 'Nghe từng tiếng sáng màu để hiểu câu chuyện và chọn đúng hình • Nhìn tranh để nhớ đúng chữ s/x, ch/tr, l/n!',
      html:
        '<div class="les-split">' +
        '  <div class="les-box les-box-pink">' +
        '    <div class="les-tag tag-green">📖 Chữ sáng theo giọng đọc</div>' +
        '    <div class="les-anim-row">' +
        '      <span class="les-tile-chip tile-c-gold viet-glyph anim-step-1" style="font-size:22px;">Bé</span>' +
        '      <span class="les-tile-chip tile-c-blue viet-glyph anim-step-2" style="font-size:22px;">cho</span>' +
        '      <span class="les-tile-chip tile-c-green viet-glyph anim-step-3" style="font-size:22px;">cá ăn</span>' +
        '    </div>' +
        '  </div>' +
        '  <div class="les-box les-box-amber">' +
        '    <div class="les-tag tag-amber">✍️ Nhớ chữ theo tranh</div>' +
        '    <div class="les-eq-mini viet-glyph" style="font-size:20px;line-height:1.6;"><strong>s</strong>âu / <strong>x</strong>ô • <strong>tr</strong>âu / <strong>ch</strong>anh<br><strong>n</strong>ón / <strong>l</strong>á • <strong>r</strong>ùa / <strong>d</strong>ê</div>' +
        '  </div>' +
        '</div>'
    }
  };

  function getLessonForLevel(levelId) {
    if (!levelId || levelId === 'daily' || levelId === 'review') return null;
    if (levelId === 'let_explore' || levelId === 'let_hunt') return LESSONS.les_letters;
    if (levelId === 'let_digraphs') return LESSONS.les_digraphs;
    if (levelId === 'tone_explore' || levelId === 'tone_drop' || levelId === 'tone_hard') return LESSONS.les_tones;
    if (levelId === 'blend_open' || levelId === 'blend_tone') return LESSONS.les_blending;
    if (levelId === 'blend_rhyme' || levelId === 'blend_adv') return LESSONS.les_rhymes;
    if (levelId === 'trace_basic' || levelId === 'trace_lower' || levelId === 'trace_upper') return LESSONS.les_tracing;
    if (levelId === 'read_ortho') return LESSONS.les_sentences;
    return null;
  }

  function getLessonForProblemKind(kind) {
    if (!kind) return null;
    if (kind === 'digraph_pick') return LESSONS.les_digraphs;
    if (kind === 'ie_rule') return LESSONS.les_ie_rule;
    if (kind.indexOf('letter_') === 0) return LESSONS.les_letters;
    if (kind.indexOf('tone_') === 0) return LESSONS.les_tones;
    if (kind === 'rhyme_blend' || kind === 'rhyme_fill') return LESSONS.les_rhymes;
    if (kind.indexOf('blend_') === 0) return LESSONS.les_blending;
    if (kind.indexOf('trace_') === 0) return LESSONS.les_tracing;
    if (kind === 'read_sentence' || kind === 'ortho_pick') return LESSONS.les_sentences;
    return null;
  }

  global.VietLessons = {
    LESSONS: LESSONS,
    getLessonForLevel: getLessonForLevel,
    getLessonForProblemKind: getLessonForProblemKind
  };
})(window);
