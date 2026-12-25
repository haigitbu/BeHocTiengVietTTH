/**
 * tips.js — Bộ 6 Thẻ Tranh "Mẹo Nhớ Siêu Dễ" giúp bé 5 tuổi & Lớp 1 tránh các lỗi chữ Tiếng Việt hay nhầm nhất
 * Mỗi thẻ dùng chữ chuẩn tiểu học (Andika), tranh SVG trực quan + tệp giọng nữ miền Bắc ấm áp offline.
 */
(function (global) {
  'use strict';

  var TIPS = [
    {
      id: 'tip_bdd',
      title: 'Phân biệt b – d – đ',
      badge: 'Chữ cái',
      color: '#FFF4E6',
      border: '#FF9F1A',
      summary: 'Chữ b bụng quay phải • Chữ d bụng quay trái • Chữ đ có thêm gạch ngang trên đầu!',
      audioKey: 'tip_bdd',
      svg:
        '<svg viewBox="0 0 260 118" class="tip-svg" xmlns="http://www.w3.org/2000/svg">' +
        '  <rect x="6" y="8" width="78" height="102" rx="16" fill="#EFF6FF" stroke="#3B82F6" stroke-width="3"/>' +
        '  <text x="45" y="72" text-anchor="middle" font-family="Andika, sans-serif" font-size="58" font-weight="700" fill="#1D4ED8">b</text>' +
        '  <text x="45" y="99" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1E40AF">Bụng phải ➡</text>' +
        '  <rect x="91" y="8" width="78" height="102" rx="16" fill="#ECFDF5" stroke="#22C55E" stroke-width="3"/>' +
        '  <text x="130" y="72" text-anchor="middle" font-family="Andika, sans-serif" font-size="58" font-weight="700" fill="#15803D">d</text>' +
        '  <text x="130" y="99" text-anchor="middle" font-size="11.5" font-weight="800" fill="#166534">⬅ Bụng trái</text>' +
        '  <rect x="176" y="8" width="78" height="102" rx="16" fill="#FFF1F2" stroke="#F43F5E" stroke-width="3"/>' +
        '  <text x="215" y="72" text-anchor="middle" font-family="Andika, sans-serif" font-size="58" font-weight="700" fill="#E11D48">đ</text>' +
        '  <text x="215" y="99" text-anchor="middle" font-size="11.5" font-weight="800" fill="#BE123C">Có gạch ngang</text>' +
        '</svg>'
    },
    {
      id: 'tip_pq',
      title: 'Phân biệt p – q',
      badge: 'Chữ cái',
      color: '#F3E8FF',
      border: '#9B59B6',
      summary: 'Chữ p bụng quay về bên phải • Chữ q bụng quay về bên trái, như hai bạn nhìn nhau!',
      audioKey: 'tip_pq',
      svg:
        '<svg viewBox="0 0 260 118" class="tip-svg" xmlns="http://www.w3.org/2000/svg">' +
        '  <rect x="10" y="8" width="114" height="102" rx="16" fill="#F5F3FF" stroke="#8B5CF6" stroke-width="3"/>' +
        '  <text x="67" y="68" text-anchor="middle" font-family="Andika, sans-serif" font-size="58" font-weight="700" fill="#6D28D9">p</text>' +
        '  <text x="67" y="98" text-anchor="middle" font-size="12" font-weight="800" fill="#5B21B6">Bụng bên phải ➡</text>' +
        '  <rect x="136" y="8" width="114" height="102" rx="16" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3"/>' +
        '  <text x="193" y="68" text-anchor="middle" font-family="Andika, sans-serif" font-size="58" font-weight="700" fill="#B45309">q</text>' +
        '  <text x="193" y="98" text-anchor="middle" font-size="12" font-weight="800" fill="#92400E">⬅ Bụng bên trái</text>' +
        '</svg>'
    },
    {
      id: 'tip_hats',
      title: 'Gia đình Có Mũ & Có Râu',
      badge: 'Nguyên âm',
      color: '#E6FCF5',
      border: '#00A896',
      summary: 'ă đội trăng khuyết cười • â, ê, ô đội nón xinh • ơ, ư có chiếc râu nhỏ bên phải!',
      audioKey: 'tip_hats',
      svg:
        '<svg viewBox="0 0 260 118" class="tip-svg" xmlns="http://www.w3.org/2000/svg">' +
        '  <rect x="6" y="8" width="76" height="102" rx="14" fill="#FEF9C3" stroke="#EAB308" stroke-width="3"/>' +
        '  <text x="44" y="66" text-anchor="middle" font-family="Andika, sans-serif" font-size="48" font-weight="700" fill="#CA8A04">ă</text>' +
        '  <text x="44" y="98" text-anchor="middle" font-size="11" font-weight="800" fill="#854D0E">🌙 Trăng cười</text>' +
        '  <rect x="88" y="8" width="88" height="102" rx="14" fill="#DBEAFE" stroke="#3B82F6" stroke-width="3"/>' +
        '  <text x="132" y="66" text-anchor="middle" font-family="Andika, sans-serif" font-size="34" font-weight="700" fill="#1D4ED8">â ê ô</text>' +
        '  <text x="132" y="98" text-anchor="middle" font-size="11" font-weight="800" fill="#1E40AF">👒 Đội nón</text>' +
        '  <rect x="182" y="8" width="72" height="102" rx="14" fill="#FCE7F3" stroke="#EC4899" stroke-width="3"/>' +
        '  <text x="218" y="66" text-anchor="middle" font-family="Andika, sans-serif" font-size="36" font-weight="700" fill="#BE185D">ơ ư</text>' +
        '  <text x="218" y="98" text-anchor="middle" font-size="11" font-weight="800" fill="#9D174D">🎀 Có râu</text>' +
        '</svg>'
    },
    {
      id: 'tip_tones',
      title: 'Bản đồ 5 Dấu Thanh',
      badge: 'Dấu thanh',
      color: '#ECFDF5',
      border: '#2ECC71',
      summary: 'Sắc đi lên ↗ • Huyền đi xuống ↘ • Hỏi móc câu ? • Ngã lượn sóng ~ • Nặng chấm dưới .',
      audioKey: 'tip_tones',
      svg:
        '<svg viewBox="0 0 260 118" class="tip-svg" xmlns="http://www.w3.org/2000/svg">' +
        '  <rect x="6" y="10" width="46" height="98" rx="12" fill="#FEE2E2" stroke="#EF4444" stroke-width="2.5"/>' +
        '  <path d="M 18 58 L 40 30" stroke="#DC2626" stroke-width="5" stroke-linecap="round"/>' +
        '  <polygon points="42,27 32,30 39,38" fill="#DC2626"/>' +
        '  <text x="29" y="82" text-anchor="middle" font-size="11" font-weight="900" fill="#991B1B">Sắc</text>' +
        '  <text x="29" y="97" text-anchor="middle" font-family="Andika, sans-serif" font-size="14" font-weight="700" fill="#DC2626">cá</text>' +
        '  <rect x="57" y="10" width="46" height="98" rx="12" fill="#DBEAFE" stroke="#3B82F6" stroke-width="2.5"/>' +
        '  <path d="M 69 30 L 91 58" stroke="#2563EB" stroke-width="5" stroke-linecap="round"/>' +
        '  <polygon points="93,61 90,50 83,56" fill="#2563EB"/>' +
        '  <text x="80" y="82" text-anchor="middle" font-size="11" font-weight="900" fill="#1E40AF">Huyền</text>' +
        '  <text x="80" y="97" text-anchor="middle" font-family="Andika, sans-serif" font-size="14" font-weight="700" fill="#2563EB">cà</text>' +
        '  <rect x="108" y="10" width="46" height="98" rx="12" fill="#DCFCE7" stroke="#22C55E" stroke-width="2.5"/>' +
        '  <path d="M 122 36 C 124 24, 140 24, 139 37 C 138 45, 130 48, 131 58" fill="none" stroke="#16A34A" stroke-width="4.5" stroke-linecap="round"/>' +
        '  <text x="131" y="82" text-anchor="middle" font-size="11" font-weight="900" fill="#166534">Hỏi</text>' +
        '  <text x="131" y="97" text-anchor="middle" font-family="Andika, sans-serif" font-size="14" font-weight="700" fill="#16A34A">cỏ</text>' +
        '  <rect x="159" y="10" width="46" height="98" rx="12" fill="#F3E8FF" stroke="#A855F7" stroke-width="2.5"/>' +
        '  <path d="M 168 48 Q 175 30 182 46 Q 189 60 196 42" fill="none" stroke="#9333EA" stroke-width="4.5" stroke-linecap="round"/>' +
        '  <text x="182" y="82" text-anchor="middle" font-size="11" font-weight="900" fill="#6B21A8">Ngã</text>' +
        '  <text x="182" y="97" text-anchor="middle" font-family="Andika, sans-serif" font-size="14" font-weight="700" fill="#9333EA">mũ</text>' +
        '  <rect x="210" y="10" width="44" height="98" rx="12" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.5"/>' +
        '  <circle cx="232" cy="48" r="7.5" fill="#D97706"/>' +
        '  <text x="232" y="82" text-anchor="middle" font-size="11" font-weight="900" fill="#92400E">Nặng</text>' +
        '  <text x="232" y="97" text-anchor="middle" font-family="Andika, sans-serif" font-size="14" font-weight="700" fill="#D97706">cọ</text>' +
        '</svg>'
    },
    {
      id: 'tip_ie_rule',
      title: 'Luật 3 anh em i – e – ê',
      badge: 'Lớp 1',
      color: '#EEF2FF',
      border: '#6C5CE7',
      summary: 'Chữ k, gh, ngh luôn đứng trước 3 bạn i, e, ê (ví dụ: kéo, ghế, nghé)!',
      audioKey: 'tip_ie_rule',
      svg:
        '<svg viewBox="0 0 260 118" class="tip-svg" xmlns="http://www.w3.org/2000/svg">' +
        '  <rect x="8" y="10" width="102" height="98" rx="16" fill="#E0E7FF" stroke="#6366F1" stroke-width="3"/>' +
        '  <text x="59" y="42" text-anchor="middle" font-family="Andika, sans-serif" font-size="26" font-weight="700" fill="#4338CA">k • gh</text>' +
        '  <text x="59" y="75" text-anchor="middle" font-family="Andika, sans-serif" font-size="26" font-weight="700" fill="#4338CA">ngh</text>' +
        '  <text x="59" y="98" text-anchor="middle" font-size="11" font-weight="800" fill="#312E81">Đi cùng nhau</text>' +
        '  <text x="130" y="66" text-anchor="middle" font-size="24" font-weight="900" fill="#F59E0B">🤝</text>' +
        '  <rect x="150" y="10" width="102" height="98" rx="16" fill="#FFF7ED" stroke="#F97316" stroke-width="3"/>' +
        '  <text x="201" y="64" text-anchor="middle" font-family="Andika, sans-serif" font-size="34" font-weight="700" fill="#C2410C">i  e  ê</text>' +
        '  <text x="201" y="98" text-anchor="middle" font-size="11" font-weight="800" fill="#9A3412">3 anh em thân</text>' +
        '</svg>'
    },
    {
      id: 'tip_orthography',
      title: 'Nhớ mặt chữ s/x • ch/tr • l/n',
      badge: 'Lớp 1',
      color: '#FDF2F8',
      border: '#E84393',
      summary: 'Nhớ cặp từ quen thuộc theo tranh: sâu / xô • trâu / chanh • nón / lê!',
      audioKey: 'tip_orthography',
      svg:
        '<svg viewBox="0 0 260 118" class="tip-svg" xmlns="http://www.w3.org/2000/svg">' +
        '  <rect x="6" y="8" width="80" height="102" rx="14" fill="#ECFDF5" stroke="#10B981" stroke-width="2.5"/>' +
        '  <text x="46" y="42" text-anchor="middle" font-family="Andika, sans-serif" font-size="20" font-weight="700" fill="#047857">🐛 sâu</text>' +
        '  <line x1="16" y1="58" x2="76" y2="58" stroke="#A7F3D0" stroke-width="2"/>' +
        '  <text x="46" y="86" text-anchor="middle" font-family="Andika, sans-serif" font-size="20" font-weight="700" fill="#0F766E">🪣 xô</text>' +
        '  <rect x="90" y="8" width="80" height="102" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.5"/>' +
        '  <text x="130" y="42" text-anchor="middle" font-family="Andika, sans-serif" font-size="19" font-weight="700" fill="#B45309">🐃 trâu</text>' +
        '  <line x1="100" y1="58" x2="160" y2="58" stroke="#FDE68A" stroke-width="2"/>' +
        '  <text x="130" y="86" text-anchor="middle" font-family="Andika, sans-serif" font-size="18" font-weight="700" fill="#15803D">🍋 chanh</text>' +
        '  <rect x="174" y="8" width="80" height="102" rx="14" fill="#FCE7F3" stroke="#EC4899" stroke-width="2.5"/>' +
        '  <text x="214" y="42" text-anchor="middle" font-family="Andika, sans-serif" font-size="20" font-weight="700" fill="#BE185D">👒 nón</text>' +
        '  <line x1="184" y1="58" x2="244" y2="58" stroke="#FBCFE8" stroke-width="2"/>' +
        '  <text x="214" y="86" text-anchor="middle" font-family="Andika, sans-serif" font-size="20" font-weight="700" fill="#65A30D">🍐 lê</text>' +
        '</svg>'
    }
  ];

  function getTipById(id) {
    for (var i = 0; i < TIPS.length; i++) {
      if (TIPS[i].id === id) return TIPS[i];
    }
    return null;
  }

  function getTipForProblemKind(kind) {
    if (!kind) return null;
    if (kind === 'ie_rule') return getTipById('tip_ie_rule');
    if (kind === 'ortho_pick') return getTipById('tip_orthography');
    if (kind === 'letter_hunt' || kind === 'letter_listen' || kind === 'letter_pic' || kind === 'letter_case' || kind === 'digraph_pick') return getTipById('tip_bdd');
    if (kind === 'tone_explore' || kind === 'tone_drop' || kind === 'tone_hard') return getTipById('tip_tones');
    if (kind === 'blend_open' || kind === 'blend_tone' || kind === 'blend_pick' || kind === 'rhyme_fill' || kind === 'rhyme_blend') return getTipById('tip_hats');
    return null;
  }

  global.VietTips = {
    TIPS: TIPS,
    getTipById: getTipById,
    getTipForProblemKind: getTipForProblemKind
  };
})(window);
