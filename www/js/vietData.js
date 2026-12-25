/**
 * vietData.js — Học liệu chuẩn Tiếng Việt Tiền Tiểu Học (5 tuổi) & Lớp 1 (GDPT 2018)
 * - 29 chữ cái Phonics + nhóm chống trùng âm (c/k, g/gh, ng/ngh, i/y, s/x, ch/tr, r/d/gi)
 * - Nhóm cặp dễ nhầm (b/d/đ, p/q, a/ă/â, o/ô/ơ, u/ư, e/ê, m/n)
 * - 5 dấu thanh + bộ tiếng gốc 6 gia đình thanh điệu
 * - Kho từ vần mở không dấu & có dấu kèm công thức đánh vần chuẩn 3 bước / 5 bước
 */
(function (global) {
  'use strict';

  // 29 chữ cái Tiếng Việt chuẩn GDPT 2018
  var ALPHABET = [
    { ch: 'a', upper: 'A', audioKey: 'ph_a', phonetic: 'a', isVowel: true, kw: 'áo', kwAudio: 'kw_ao', itemId: 'shirt' },
    { ch: 'ă', upper: 'Ă', audioKey: 'ph_aw', phonetic: 'á', isVowel: true, kw: 'trăng', kwAudio: 'kw_trang', itemId: 'moon' },
    { ch: 'â', upper: 'Â', audioKey: 'ph_aa', phonetic: 'ớ', isVowel: true, kw: 'ấm', kwAudio: 'kw_am', itemId: 'teapot' },
    { ch: 'b', upper: 'B', audioKey: 'ph_b', phonetic: 'bờ', isVowel: false, kw: 'bò', kwAudio: 'w_bo_huyen', itemId: 'cow' },
    { ch: 'c', upper: 'C', audioKey: 'ph_c', phonetic: 'cờ', isVowel: false, kw: 'cá', kwAudio: 'w_ca_sac', itemId: 'fish' },
    { ch: 'd', upper: 'D', audioKey: 'ph_d', phonetic: 'dờ', isVowel: false, kw: 'dê', kwAudio: 'syl_dee', itemId: 'goat' },
    { ch: 'đ', upper: 'Đ', audioKey: 'ph_dd', phonetic: 'đờ', isVowel: false, kw: 'đò', kwAudio: 'w_ddo_huyen', itemId: 'boat' },
    { ch: 'e', upper: 'E', audioKey: 'ph_e', phonetic: 'e', isVowel: true, kw: 'em bé', kwAudio: 'kw_embe', itemId: 'baby' },
    { ch: 'ê', upper: 'Ê', audioKey: 'ph_ee', phonetic: 'ê', isVowel: true, kw: 'ếch', kwAudio: 'kw_ech', itemId: 'frog' },
    { ch: 'g', upper: 'G', audioKey: 'ph_g', phonetic: 'gờ', isVowel: false, kw: 'gà', kwAudio: 'w_ga_huyen', itemId: 'chicken' },
    { ch: 'h', upper: 'H', audioKey: 'ph_h', phonetic: 'hờ', isVowel: false, kw: 'hổ', kwAudio: 'w_hoo_hoi', itemId: 'tiger' },
    { ch: 'i', upper: 'I', audioKey: 'ph_i', phonetic: 'i', isVowel: true, kw: 'bi', kwAudio: 'syl_bi', itemId: 'marble' },
    { ch: 'k', upper: 'K', audioKey: 'ph_k', phonetic: 'ca', isVowel: false, kw: 'kéo', kwAudio: 'kw_keo', itemId: 'scissors' },
    { ch: 'l', upper: 'L', audioKey: 'ph_l', phonetic: 'lờ', isVowel: false, kw: 'lá', kwAudio: 'w_la_sac', itemId: 'leaf' },
    { ch: 'm', upper: 'M', audioKey: 'ph_m', phonetic: 'mờ', isVowel: false, kw: 'mũ', kwAudio: 'w_mu_nga', itemId: 'hat' },
    { ch: 'n', upper: 'N', audioKey: 'ph_n', phonetic: 'nờ', isVowel: false, kw: 'nơ', kwAudio: 'syl_now', itemId: 'bow' },
    { ch: 'o', upper: 'O', audioKey: 'ph_o', phonetic: 'o', isVowel: true, kw: 'ong', kwAudio: 'kw_ong', itemId: 'bee' },
    { ch: 'ô', upper: 'Ô', audioKey: 'ph_oo', phonetic: 'ô', isVowel: true, kw: 'ô', kwAudio: 'kw_oo', itemId: 'umbrella' },
    { ch: 'ơ', upper: 'Ơ', audioKey: 'ph_ow', phonetic: 'ơ', isVowel: true, kw: 'bơ', kwAudio: 'syl_bow', itemId: 'avocado' },
    { ch: 'p', upper: 'P', audioKey: 'ph_p', phonetic: 'pờ', isVowel: false, kw: 'pin', kwAudio: 'kw_pin', itemId: 'battery' },
    { ch: 'q', upper: 'Q', audioKey: 'ph_q', phonetic: 'quờ', isVowel: false, kw: 'quà', kwAudio: 'kw_qua', itemId: 'gift' },
    { ch: 'r', upper: 'R', audioKey: 'ph_r', phonetic: 'rờ', isVowel: false, kw: 'rổ', kwAudio: 'w_roo_hoi', itemId: 'basket' },
    { ch: 's', upper: 'S', audioKey: 'ph_s', phonetic: 'sờ', isVowel: false, kw: 'sâu', kwAudio: 'kw_sau', itemId: 'caterpillar' },
    { ch: 't', upper: 'T', audioKey: 'ph_t', phonetic: 'tờ', isVowel: false, kw: 'táo', kwAudio: 'kw_tao', itemId: 'apple' },
    { ch: 'u', upper: 'U', audioKey: 'ph_u', phonetic: 'u', isVowel: true, kw: 'đu đủ', kwAudio: 'kw_dudu', itemId: 'papaya' },
    { ch: 'ư', upper: 'Ư', audioKey: 'ph_uw', phonetic: 'ư', isVowel: true, kw: 'sư tử', kwAudio: 'kw_sutu', itemId: 'lion' },
    { ch: 'v', upper: 'V', audioKey: 'ph_v', phonetic: 'vờ', isVowel: false, kw: 'vở', kwAudio: 'w_vow_hoi', itemId: 'notebook' },
    { ch: 'x', upper: 'X', audioKey: 'ph_x', phonetic: 'xờ', isVowel: false, kw: 'xe', kwAudio: 'syl_xe', itemId: 'car' },
    { ch: 'y', upper: 'Y', audioKey: 'ph_y', phonetic: 'i dài', isVowel: true, kw: 'yếm', kwAudio: 'kw_yem', itemId: 'bib' }
  ];

  // Nhóm KHÔNG ĐƯỢC xuất hiện cùng nhau trong bài "Nghe âm đơn chọn chữ" (giọng miền Bắc HoaiMy)
  var HOMOPHONE_GROUPS = [
    ['c', 'k'],
    ['g', 'gh'],
    ['ng', 'ngh'],
    ['i', 'y'],
    ['s', 'x'],
    ['ch', 'tr'],
    ['r', 'd', 'gi']
  ];

  // Các cặp/nhóm chữ cái dễ nhầm về hình dáng cho Khu 1 — Thẻ 2 (Săn chữ)
  var CONFUSABLE_GROUPS = [
    { id: 'bdd', label: 'b • d • đ', letters: ['b', 'd', 'đ'], tip: 'Nhìn kỹ bụng chữ quay phải/trái và nét gạch ngang!' },
    { id: 'pq', label: 'p • q • b • d', letters: ['p', 'q', 'b', 'd'], tip: 'Chữ p bụng quay phải, chữ q bụng quay trái!' },
    { id: 'aaa', label: 'a • ă • â', letters: ['a', 'ă', 'â'], tip: 'ă đội trăng cười, â đội nón chóp nhọn!' },
    { id: 'ooo', label: 'o • ô • ơ', letters: ['o', 'ô', 'ơ'], tip: 'ô đội nón xinh, ơ có thêm chiếc râu nhỏ!' },
    { id: 'uu', label: 'u • ư • n', letters: ['u', 'ư', 'n'], tip: 'ư có thêm râu nhỏ ở góc trên bên phải!' },
    { id: 'ee', label: 'e • ê • c', letters: ['e', 'ê', 'c'], tip: 'ê đội chiếc nón xinh trên đầu!' },
    { id: 'mn', label: 'm • n • u', letters: ['m', 'n', 'u'], tip: 'Chữ m có 3 chân, chữ n có 2 chân!' }
  ];

  // 5 Dấu thanh Tiếng Việt chuẩn
  var TONES = [
    { id: 'sac', name: 'Dấu sắc', shortName: 'Sắc', symbol: '´', audioKey: 'tone_sac', fullAudio: 'tname_sac', color: '#EF4444', bg: '#FEE2E2', arrow: '↗ Đi lên' },
    { id: 'huyen', name: 'Dấu huyền', shortName: 'Huyền', symbol: '`', audioKey: 'tone_huyen', fullAudio: 'tname_huyen', color: '#2563EB', bg: '#DBEAFE', arrow: '↘ Đi xuống' },
    { id: 'hoi', name: 'Dấu hỏi', shortName: 'Hỏi', symbol: '̉', displaySym: '?', audioKey: 'tone_hoi', fullAudio: 'tname_hoi', color: '#16A34A', bg: '#DCFCE7', arrow: '❓ Móc câu' },
    { id: 'nga', name: 'Dấu ngã', shortName: 'Ngã', symbol: '~', audioKey: 'tone_nga', fullAudio: 'tname_nga', color: '#9333EA', bg: '#F3E8FF', arrow: '〰️ Lượn sóng' },
    { id: 'nang', name: 'Dấu nặng', shortName: 'Nặng', symbol: '.', displaySym: '●', audioKey: 'tone_nang', fullAudio: 'tname_nang', color: '#D97706', bg: '#FEF3C7', arrow: '⬇ Chấm dưới' }
  ];

  // 6 Gia đình thanh điệu cho Khu 2 — Thẻ 1 (Khám phá 5 dấu thanh trên 1 tiếng gốc)
  var TONE_FAMILIES = [
    {
      base: 'co', baseAudio: 'syl_co',
      forms: [
        { tone: 'ngang', word: 'co', audioKey: 'syl_co' },
        { tone: 'sac', word: 'có', audioKey: 'w_co_sac' },
        { tone: 'huyen', word: 'cò', audioKey: 'w_co_huyen' },
        { tone: 'hoi', word: 'cỏ', audioKey: 'w_co_hoi' },
        { tone: 'nga', word: 'cõ', audioKey: 'w_co_nga' },
        { tone: 'nang', word: 'cọ', audioKey: 'w_co_nang' }
      ]
    },
    {
      base: 'ba', baseAudio: 'syl_ba',
      forms: [
        { tone: 'ngang', word: 'ba', audioKey: 'syl_ba' },
        { tone: 'sac', word: 'bá', audioKey: 'w_ba_sac' },
        { tone: 'huyen', word: 'bà', audioKey: 'w_ba_huyen' },
        { tone: 'hoi', word: 'bả', audioKey: 'w_ba_hoi' },
        { tone: 'nga', word: 'bã', audioKey: 'w_ba_nga' },
        { tone: 'nang', word: 'bạ', audioKey: 'w_ba_nang' }
      ]
    },
    {
      base: 'ca', baseAudio: 'syl_ca',
      forms: [
        { tone: 'ngang', word: 'ca', audioKey: 'syl_ca' },
        { tone: 'sac', word: 'cá', audioKey: 'w_ca_sac' },
        { tone: 'huyen', word: 'cà', audioKey: 'w_ca_huyen' },
        { tone: 'hoi', word: 'cả', audioKey: 'w_ca_hoi' },
        { tone: 'nga', word: 'cã', audioKey: 'w_ca_nga' },
        { tone: 'nang', word: 'cạ', audioKey: 'w_ca_nang' }
      ]
    },
    {
      base: 'bo', baseAudio: 'syl_bo',
      forms: [
        { tone: 'ngang', word: 'bo', audioKey: 'syl_bo' },
        { tone: 'sac', word: 'bó', audioKey: 'w_bo_sac' },
        { tone: 'huyen', word: 'bò', audioKey: 'w_bo_huyen' },
        { tone: 'hoi', word: 'bỏ', audioKey: 'w_bo_hoi' },
        { tone: 'nga', word: 'bõ', audioKey: 'w_bo_nga' },
        { tone: 'nang', word: 'bọ', audioKey: 'w_bo_nang' }
      ]
    },
    {
      base: 'me', baseAudio: 'syl_me',
      forms: [
        { tone: 'ngang', word: 'me', audioKey: 'syl_me' },
        { tone: 'sac', word: 'mé', audioKey: 'w_me_sac' },
        { tone: 'huyen', word: 'mè', audioKey: 'w_me_huyen' },
        { tone: 'hoi', word: 'mẻ', audioKey: 'w_me_hoi' },
        { tone: 'nga', word: 'mẽ', audioKey: 'w_me_nga' },
        { tone: 'nang', word: 'mẹ', audioKey: 'w_me_nang' }
      ]
    },
    {
      base: 'la', baseAudio: 'syl_la',
      forms: [
        { tone: 'ngang', word: 'la', audioKey: 'syl_la' },
        { tone: 'sac', word: 'lá', audioKey: 'w_la_sac' },
        { tone: 'huyen', word: 'là', audioKey: 'w_la_huyen' },
        { tone: 'hoi', word: 'lả', audioKey: 'w_la_hoi' },
        { tone: 'nga', word: 'lã', audioKey: 'w_la_nga' },
        { tone: 'nang', word: 'lạ', audioKey: 'w_la_nang' }
      ]
    }
  ];

  // Bảng ghép dấu vào nguyên âm đơn (phục vụ hiệu ứng Thả dấu trực tiếp)
  var VOWEL_TONE_MAP = {
    a: { sac: 'á', huyen: 'à', hoi: 'ả', nga: 'ã', nang: 'ạ' },
    e: { sac: 'é', huyen: 'è', hoi: 'ẻ', nga: 'ẽ', nang: 'ẹ' },
    ê: { sac: 'ế', huyen: 'ề', hoi: 'ể', nga: 'ễ', nang: 'ệ' },
    i: { sac: 'í', huyen: 'ì', hoi: 'ỉ', nga: 'ĩ', nang: 'ị' },
    o: { sac: 'ó', huyen: 'ò', hoi: 'ỏ', nga: 'õ', nang: 'ọ' },
    ô: { sac: 'ố', huyen: 'ồ', hoi: 'ổ', nga: 'ỗ', nang: 'ộ' },
    ơ: { sac: 'ớ', huyen: 'ờ', hoi: 'ở', nga: 'ỡ', nang: 'ợ' },
    u: { sac: 'ú', huyen: 'ù', hoi: 'ủ', nga: 'ũ', nang: 'ụ' },
    ư: { sac: 'ứ', huyen: 'ừ', hoi: 'ử', nga: 'ữ', nang: 'ự' }
  };

  function applyToneToOpenSyllable(onset, vowel, toneId) {
    if (!toneId || toneId === 'ngang') return onset + vowel;
    var row = VOWEL_TONE_MAP[vowel];
    if (!row || !row[toneId]) return onset + vowel;
    return onset + row[toneId];
  }

  // Kho 13 từ Âm mở KHÔNG DẤU (Khu 3 — Thẻ 1, 5 tuổi)
  var OPEN_WORDS = [
    { word: 'ba', onset: 'b', onsetAudio: 'ph_b', vowel: 'a', vowelAudio: 'ph_a', audioKey: 'syl_ba', itemId: 'number3', label: 'số ba' },
    { word: 'ca', onset: 'c', onsetAudio: 'ph_c', vowel: 'a', vowelAudio: 'ph_a', audioKey: 'syl_ca', itemId: 'cup', label: 'cái ca' },
    { word: 'xe', onset: 'x', onsetAudio: 'ph_x', vowel: 'e', vowelAudio: 'ph_e', audioKey: 'syl_xe', itemId: 'car', label: 'chiếc xe' },
    { word: 'bi', onset: 'b', onsetAudio: 'ph_b', vowel: 'i', vowelAudio: 'ph_i', audioKey: 'syl_bi', itemId: 'marble', label: 'viên bi' },
    { word: 'lê', onset: 'l', onsetAudio: 'ph_l', vowel: 'ê', vowelAudio: 'ph_ee', audioKey: 'syl_lee', itemId: 'pear', label: 'quả lê' },
    { word: 'na', onset: 'n', onsetAudio: 'ph_n', vowel: 'a', vowelAudio: 'ph_a', audioKey: 'syl_na', itemId: 'custardapple', label: 'quả na' },
    { word: 'nơ', onset: 'n', onsetAudio: 'ph_n', vowel: 'ơ', vowelAudio: 'ph_ow', audioKey: 'syl_now', itemId: 'bow', label: 'cái nơ' },
    { word: 'dê', onset: 'd', onsetAudio: 'ph_d', vowel: 'ê', vowelAudio: 'ph_ee', audioKey: 'syl_dee', itemId: 'goat', label: 'con dê' },
    { word: 'bơ', onset: 'b', onsetAudio: 'ph_b', vowel: 'ơ', vowelAudio: 'ph_ow', audioKey: 'syl_bow', itemId: 'avocado', label: 'quả bơ' },
    { word: 'mơ', onset: 'm', onsetAudio: 'ph_m', vowel: 'ơ', vowelAudio: 'ph_ow', audioKey: 'syl_mow', itemId: 'apricot', label: 'quả mơ' },
    { word: 'xô', onset: 'x', onsetAudio: 'ph_x', vowel: 'ô', vowelAudio: 'ph_oo', audioKey: 'syl_xoo', itemId: 'bucket', label: 'cái xô' },
    { word: 'tô', onset: 't', onsetAudio: 'ph_t', vowel: 'ô', vowelAudio: 'ph_oo', audioKey: 'syl_too', itemId: 'bowl', label: 'cái tô' },
    { word: 've', onset: 'v', onsetAudio: 'ph_v', vowel: 'e', vowelAudio: 'ph_e', audioKey: 'syl_ve', itemId: 'cicada', label: 'con ve' }
  ];

  // Kho 26 từ Âm mở CÓ DẤU THANH (Khu 2 Thẻ 2 + Khu 3 Thẻ 2, 5 tuổi) — Đủ cả 5 dấu sắc/huyền/hỏi/ngã/nặng
  var TONED_WORDS = [
    // Dấu sắc
    { word: 'cá', base: 'ca', baseAudio: 'syl_ca', onset: 'c', onsetAudio: 'ph_c', vowel: 'a', vowelAudio: 'ph_a', tone: 'sac', audioKey: 'w_ca_sac', itemId: 'fish', label: 'con cá' },
    { word: 'bé', base: 'be', baseAudio: 'syl_be', onset: 'b', onsetAudio: 'ph_b', vowel: 'e', vowelAudio: 'ph_e', tone: 'sac', audioKey: 'w_be_sac', itemId: 'baby', label: 'em bé' },
    { word: 'bí', base: 'bi', baseAudio: 'syl_bi', onset: 'b', onsetAudio: 'ph_b', vowel: 'i', vowelAudio: 'ph_i', tone: 'sac', audioKey: 'w_bi_sac', itemId: 'pumpkin', label: 'quả bí' },
    { word: 'bố', base: 'bô', baseAudio: 'syl_boo', onset: 'b', onsetAudio: 'ph_b', vowel: 'ô', vowelAudio: 'ph_oo', tone: 'sac', audioKey: 'w_boo_sac', itemId: 'dad', label: 'bố' },
    { word: 'lá', base: 'la', baseAudio: 'syl_la', onset: 'l', onsetAudio: 'ph_l', vowel: 'a', vowelAudio: 'ph_a', tone: 'sac', audioKey: 'w_la_sac', itemId: 'leaf', label: 'chiếc lá' },
    { word: 'cú', base: 'cu', baseAudio: 'syl_cu', onset: 'c', onsetAudio: 'ph_c', vowel: 'u', vowelAudio: 'ph_u', tone: 'sac', audioKey: 'w_cu_sac', itemId: 'owl', label: 'cú mèo' },
    { word: 'dế', base: 'dê', baseAudio: 'syl_dee', onset: 'd', onsetAudio: 'ph_d', vowel: 'ê', vowelAudio: 'ph_ee', tone: 'sac', audioKey: 'w_dee_sac', itemId: 'cricket', label: 'con dế' },
    { word: 'ví', base: 'vi', baseAudio: 'syl_vi', onset: 'v', onsetAudio: 'ph_v', vowel: 'i', vowelAudio: 'ph_i', tone: 'sac', audioKey: 'w_vi_sac', itemId: 'wallet', label: 'cái ví' },
    // Dấu huyền
    { word: 'bà', base: 'ba', baseAudio: 'syl_ba', onset: 'b', onsetAudio: 'ph_b', vowel: 'a', vowelAudio: 'ph_a', tone: 'huyen', audioKey: 'w_ba_huyen', itemId: 'grandma', label: 'bà' },
    { word: 'bò', base: 'bo', baseAudio: 'syl_bo', onset: 'b', onsetAudio: 'ph_b', vowel: 'o', vowelAudio: 'ph_o', tone: 'huyen', audioKey: 'w_bo_huyen', itemId: 'cow', label: 'con bò' },
    { word: 'gà', base: 'ga', baseAudio: 'syl_ga', onset: 'g', onsetAudio: 'ph_g', vowel: 'a', vowelAudio: 'ph_a', tone: 'huyen', audioKey: 'w_ga_huyen', itemId: 'chicken', label: 'con gà' },
    { word: 'cò', base: 'co', baseAudio: 'syl_co', onset: 'c', onsetAudio: 'ph_c', vowel: 'o', vowelAudio: 'ph_o', tone: 'huyen', audioKey: 'w_co_huyen', itemId: 'stork', label: 'con cò' },
    { word: 'cờ', base: 'cơ', baseAudio: 'syl_cow', onset: 'c', onsetAudio: 'ph_c', vowel: 'ơ', vowelAudio: 'ph_ow', tone: 'huyen', audioKey: 'w_cow_huyen', itemId: 'flag', label: 'lá cờ' },
    { word: 'đò', base: 'đo', baseAudio: 'syl_ddo', onset: 'đ', onsetAudio: 'ph_dd', vowel: 'o', vowelAudio: 'ph_o', tone: 'huyen', audioKey: 'w_ddo_huyen', itemId: 'boat', label: 'con đò' },
    { word: 'cà', base: 'ca', baseAudio: 'syl_ca', onset: 'c', onsetAudio: 'ph_c', vowel: 'a', vowelAudio: 'ph_a', tone: 'huyen', audioKey: 'w_ca_huyen', itemId: 'tomato', label: 'quả cà' },
    // Dấu hỏi
    { word: 'cỏ', base: 'co', baseAudio: 'syl_co', onset: 'c', onsetAudio: 'ph_c', vowel: 'o', vowelAudio: 'ph_o', tone: 'hoi', audioKey: 'w_co_hoi', itemId: 'grass', label: 'bụi cỏ' },
    { word: 'hổ', base: 'hô', baseAudio: 'syl_hoo', onset: 'h', onsetAudio: 'ph_h', vowel: 'ô', vowelAudio: 'ph_oo', tone: 'hoi', audioKey: 'w_hoo_hoi', itemId: 'tiger', label: 'con hổ' },
    { word: 'vở', base: 'vơ', baseAudio: 'syl_vow', onset: 'v', onsetAudio: 'ph_v', vowel: 'ơ', vowelAudio: 'ph_ow', tone: 'hoi', audioKey: 'w_vow_hoi', itemId: 'notebook', label: 'quyển vở' },
    { word: 'rổ', base: 'rô', baseAudio: 'syl_roo', onset: 'r', onsetAudio: 'ph_r', vowel: 'ô', vowelAudio: 'ph_oo', tone: 'hoi', audioKey: 'w_roo_hoi', itemId: 'basket', label: 'cái rổ' },
    { word: 'mỏ', base: 'mo', baseAudio: 'syl_mo', onset: 'm', onsetAudio: 'ph_m', vowel: 'o', vowelAudio: 'ph_o', tone: 'hoi', audioKey: 'w_mo_hoi', itemId: 'beak', label: 'mỏ chim' },
    // Dấu ngã
    { word: 'mũ', base: 'mu', baseAudio: 'syl_mu', onset: 'm', onsetAudio: 'ph_m', vowel: 'u', vowelAudio: 'ph_u', tone: 'nga', audioKey: 'w_mu_nga', itemId: 'hat', label: 'cái mũ' },
    { word: 'gỗ', base: 'gô', baseAudio: 'syl_goo', onset: 'g', onsetAudio: 'ph_g', vowel: 'ô', vowelAudio: 'ph_oo', tone: 'nga', audioKey: 'w_goo_nga', itemId: 'wood', label: 'khúc gỗ' },
    { word: 'vẽ', base: 've', baseAudio: 'syl_ve', onset: 'v', onsetAudio: 'ph_v', vowel: 'e', vowelAudio: 'ph_e', tone: 'nga', audioKey: 'w_ve_nga', itemId: 'paint', label: 'vẽ tranh' },
    { word: 'rễ', base: 'rê', baseAudio: 'syl_ree', onset: 'r', onsetAudio: 'ph_r', vowel: 'ê', vowelAudio: 'ph_ee', tone: 'nga', audioKey: 'w_ree_nga', itemId: 'roots', label: 'rễ cây' },
    // Dấu nặng
    { word: 'mẹ', base: 'me', baseAudio: 'syl_me', onset: 'm', onsetAudio: 'ph_m', vowel: 'e', vowelAudio: 'ph_e', tone: 'nang', audioKey: 'w_me_nang', itemId: 'mom', label: 'mẹ' },
    { word: 'cọ', base: 'co', baseAudio: 'syl_co', onset: 'c', onsetAudio: 'ph_c', vowel: 'o', vowelAudio: 'ph_o', tone: 'nang', audioKey: 'w_co_nang', itemId: 'brush', label: 'cây cọ' },
    { word: 'lọ', base: 'lo', baseAudio: 'syl_lo', onset: 'l', onsetAudio: 'ph_l', vowel: 'o', vowelAudio: 'ph_o', tone: 'nang', audioKey: 'w_lo_nang', itemId: 'vase', label: 'lọ hoa' },
    { word: 'nụ', base: 'nu', baseAudio: 'syl_nu', onset: 'n', onsetAudio: 'ph_n', vowel: 'u', vowelAudio: 'ph_u', tone: 'nang', audioKey: 'w_nu_nang', itemId: 'bud', label: 'nụ hoa' },
    { word: 'bọ', base: 'bo', baseAudio: 'syl_bo', onset: 'b', onsetAudio: 'ph_b', vowel: 'o', vowelAudio: 'ph_o', tone: 'nang', audioKey: 'w_bo_nang', itemId: 'ladybug', label: 'con bọ' },
    { word: 'kệ', base: 'kê', baseAudio: 'syl_kee', onset: 'k', onsetAudio: 'ph_c', vowel: 'ê', vowelAudio: 'ph_ee', tone: 'nang', audioKey: 'w_kee_nang', itemId: 'shelf', label: 'kệ sách' }
  ];

  function getLetter(ch) {
    for (var i = 0; i < ALPHABET.length; i++) {
      if (ALPHABET[i].ch === ch) return ALPHABET[i];
    }
    return ALPHABET[0];
  }

  function getTone(toneId) {
    for (var i = 0; i < TONES.length; i++) {
      if (TONES[i].id === toneId) return TONES[i];
    }
    return TONES[0];
  }

  function isHomophonePair(a, b) {
    if (a === b) return true;
    for (var i = 0; i < HOMOPHONE_GROUPS.length; i++) {
      var g = HOMOPHONE_GROUPS[i];
      if (g.indexOf(a) !== -1 && g.indexOf(b) !== -1) return true;
    }
    return false;
  }

  function getSpellSteps(item) {
    if (!item) return [];
    if (!item.tone || item.tone === 'ngang') {
      return [
        { text: item.onset, audioKey: item.onsetAudio, role: 'onset' },
        { text: item.vowel, audioKey: item.vowelAudio, role: 'vowel' },
        { text: item.word, audioKey: item.audioKey, role: 'result' }
      ];
    }
    var toneObj = getTone(item.tone);
    return [
      { text: item.onset, audioKey: item.onsetAudio, role: 'onset' },
      { text: item.vowel, audioKey: item.vowelAudio, role: 'vowel' },
      { text: item.base, audioKey: item.baseAudio, role: 'base' },
      { text: toneObj.shortName.toLowerCase(), sym: toneObj.displaySym || toneObj.symbol, audioKey: toneObj.audioKey, role: 'tone' },
      { text: item.word, audioKey: item.audioKey, role: 'result' }
    ];
  }

  // Kho 36 từ quen thuộc theo 6 thế giới hình ảnh (Khu 5 — Thẻ 1: Đọc từ)
  var READ_WORDS = [
    { word: 'chú sư tử', display: 'sư tử', world: 'animals', itemId: 'lion', audioKey: 'kw_sutu' },
    { word: 'gấu trúc', display: 'gấu trúc', world: 'animals', itemId: 'panda', audioKey: 'item_panda' },
    { word: 'bạn thỏ', display: 'bạn thỏ', world: 'animals', itemId: 'bunny', audioKey: 'item_bunny' },
    { word: 'mèo con', display: 'mèo con', world: 'animals', itemId: 'cat', audioKey: 'item_cat' },
    { word: 'con bò', display: 'con bò', world: 'animals', itemId: 'cow', audioKey: 'w_bo_huyen' },
    { word: 'con dê', display: 'con dê', world: 'animals', itemId: 'goat', audioKey: 'syl_dee' },
    { word: 'con gà', display: 'con gà', world: 'animals', itemId: 'chicken', audioKey: 'w_ga_huyen' },
    { word: 'con hổ', display: 'con hổ', world: 'animals', itemId: 'tiger', audioKey: 'w_hoo_hoi' },
    { word: 'con ếch', display: 'con ếch', world: 'animals', itemId: 'frog', audioKey: 'kw_ech' },
    { word: 'con ong', display: 'con ong', world: 'animals', itemId: 'bee', audioKey: 'kw_ong' },
    { word: 'con cò', display: 'con cò', world: 'animals', itemId: 'stork', audioKey: 'w_co_huyen' },
    { word: 'con sâu', display: 'con sâu', world: 'animals', itemId: 'caterpillar', audioKey: 'kw_sau' },
    { word: 'quả dâu', display: 'quả dâu', world: 'fruits', itemId: 'strawberry', audioKey: 'item_strawberry' },
    { word: 'quả táo', display: 'quả táo', world: 'fruits', itemId: 'apple', audioKey: 'kw_tao' },
    { word: 'quả lê', display: 'quả lê', world: 'fruits', itemId: 'pear', audioKey: 'syl_lee' },
    { word: 'quả na', display: 'quả na', world: 'fruits', itemId: 'custardapple', audioKey: 'syl_na' },
    { word: 'quả bơ', display: 'quả bơ', world: 'fruits', itemId: 'avocado', audioKey: 'syl_bow' },
    { word: 'quả bí', display: 'quả bí', world: 'fruits', itemId: 'pumpkin', audioKey: 'w_bi_sac' },
    { word: 'đu đủ', display: 'đu đủ', world: 'fruits', itemId: 'papaya', audioKey: 'kw_dudu' },
    { word: 'ô tô', display: 'ô tô', world: 'vehicles', itemId: 'car', audioKey: 'item_car' },
    { word: 'tên lửa', display: 'tên lửa', world: 'vehicles', itemId: 'rocket', audioKey: 'item_rocket' },
    { word: 'con đò', display: 'con đò', world: 'vehicles', itemId: 'boat', audioKey: 'w_ddo_huyen' },
    { word: 'khủng long', display: 'khủng long', world: 'dinosaurs', itemId: 'trex', audioKey: 'item_trex' },
    { word: 'cá voi', display: 'cá voi', world: 'ocean', itemId: 'whale', audioKey: 'item_whale' },
    { word: 'con cá', display: 'con cá', world: 'ocean', itemId: 'fish', audioKey: 'w_ca_sac' },
    { word: 'rùa biển', display: 'rùa biển', world: 'ocean', itemId: 'turtle', audioKey: 'item_turtle' },
    { word: 'bánh kem', display: 'bánh kem', world: 'sweets', itemId: 'cupcake', audioKey: 'item_cupcake' },
    { word: 'cái áo', display: 'cái áo', world: 'home', itemId: 'shirt', audioKey: 'kw_ao' },
    { word: 'cái mũ', display: 'cái mũ', world: 'home', itemId: 'hat', audioKey: 'w_mu_nga' },
    { word: 'cái ô', display: 'cái ô', world: 'home', itemId: 'umbrella', audioKey: 'kw_oo' },
    { word: 'cái nơ', display: 'cái nơ', world: 'home', itemId: 'bow', audioKey: 'syl_now' },
    { word: 'cái xô', display: 'cái xô', world: 'home', itemId: 'bucket', audioKey: 'syl_xoo' },
    { word: 'quyển vở', display: 'quyển vở', world: 'home', itemId: 'notebook', audioKey: 'w_vow_hoi' },
    { word: 'lá cờ', display: 'lá cờ', world: 'home', itemId: 'flag', audioKey: 'w_cow_huyen' },
    { word: 'chiếc lá', display: 'chiếc lá', world: 'home', itemId: 'leaf', audioKey: 'w_la_sac' },
    { word: 'hộp quà', display: 'hộp quà', world: 'home', itemId: 'gift', audioKey: 'kw_qua' }
  ];

  // 10 Bài Đồng dao & Thơ 4 câu Karaoke (Khu 5 — Thẻ 2)
  var POEMS = [
    { id: 'poem_0', title: 'Dung dăng dung dẻ', itemId: 'sun', lines: ['Dung dăng dung dẻ', 'Dắt trẻ đi chơi', 'Đến cổng nhà trời', 'Lạy cậu lạy mợ'] },
    { id: 'poem_1', title: 'Chi chi chành chành', itemId: 'star', lines: ['Chi chi chành chành', 'Cái đanh thổi lửa', 'Con ngựa đứt cương', 'Ba vương ngũ đế'] },
    { id: 'poem_2', title: 'Con cò đi đón cơn mưa', itemId: 'stork', lines: ['Con cò đi đón cơn mưa', 'Tối tăm mù mịt ai đưa cò về', 'Cò về thăm quán cùng quê', 'Thăm cha thăm mẹ cò về thăm anh'] },
    { id: 'poem_3', title: 'Gà gáy le te', itemId: 'chicken', lines: ['Gà gáy le te', 'Sáng rồi bạn ơi', 'Mặt trời thức dậy', 'Cả nhà vui cười'] },
    { id: 'poem_4', title: 'Kéo cưa lừa xẻ', itemId: 'wood', lines: ['Kéo cưa lừa xẻ', 'Ông thợ nào khỏe', 'Về ăn cơm vua', 'Ông thợ nào thua'] },
    { id: 'poem_5', title: 'Con kiến leo cành đa', itemId: 'leaf', lines: ['Con kiến mà leo cành đa', 'Leo phải cành cộc leo ra leo vào', 'Con kiến mà leo cành đào', 'Leo phải cành cộc leo vào leo ra'] },
    { id: 'poem_6', title: 'Nu na nu nống', itemId: 'baby', lines: ['Nu na nu nống', 'Đánh trống phất cờ', 'Mở cuộc thi đua', 'Chân ai sạch sẽ'] },
    { id: 'poem_7', title: 'Trồng nụ trồng hoa', itemId: 'bud', lines: ['Trồng nụ trồng hoa', 'Trồng cà trồng đậu', 'Bé chăm tưới nước', 'Hoa nở đầy sân'] },
    { id: 'poem_8', title: 'Chú mèo con ngoan', itemId: 'cat', lines: ['Meo meo rửa mặt', 'Như mèo xinh ngoan', 'Đôi mắt tròn xoe', 'Chạy chơi khắp nhà'] },
    { id: 'poem_9', title: 'Ong vàng chăm chỉ', itemId: 'bee', lines: ['Ong vàng đi học', 'Bay khắp vườn hoa', 'Tìm mật ngọt thơm', 'Đem về cho mẹ'] }
  ];

  // ==================== HỌC LIỆU LỚP 1 — BỘ GD&ĐT (GDPT 2018 — CHẶNG 3) ====================

  // 11 Phụ âm ghép Lớp 1 (mỗi âm gắn tranh + từ có nghĩa)
  var DIGRAPHS = [
    { ch: 'ch', audioKey: 'dg_ch', phonetic: 'chờ', word: 'chó', rest: 'ó', wordAudio: 'g1_cho', itemId: 'dog' },
    { ch: 'tr', audioKey: 'dg_tr', phonetic: 'trờ', word: 'trăng', rest: 'ăng', wordAudio: 'g1_trang', itemId: 'moon' },
    { ch: 'nh', audioKey: 'dg_nh', phonetic: 'nhờ', word: 'nhà', rest: 'à', wordAudio: 'g1_nha', itemId: 'house' },
    { ch: 'ng', audioKey: 'dg_ng', phonetic: 'ngờ', word: 'ngựa', rest: 'ựa', wordAudio: 'g1_ngua', itemId: 'horse' },
    { ch: 'ngh', audioKey: 'dg_ngh', phonetic: 'ngờ', word: 'nghé', rest: 'é', wordAudio: 'g1_nghe', itemId: 'calf' },
    { ch: 'th', audioKey: 'dg_th', phonetic: 'thờ', word: 'thỏ', rest: 'ỏ', wordAudio: 'g1_tho', itemId: 'bunny' },
    { ch: 'ph', audioKey: 'dg_ph', phonetic: 'phờ', word: 'phố', rest: 'ố', wordAudio: 'g1_pho', itemId: 'street' },
    { ch: 'kh', audioKey: 'dg_kh', phonetic: 'khờ', word: 'khỉ', rest: 'ỉ', wordAudio: 'g1_khi', itemId: 'monkey' },
    { ch: 'gh', audioKey: 'dg_gh', phonetic: 'gờ', word: 'ghế', rest: 'ế', wordAudio: 'g1_ghe', itemId: 'chair' },
    { ch: 'gi', audioKey: 'dg_gi', phonetic: 'di', word: 'giỏ', rest: 'ỏ', wordAudio: 'g1_gio', itemId: 'flowerbasket' },
    { ch: 'qu', audioKey: 'dg_qu', phonetic: 'quờ', word: 'quà', rest: 'à', wordAudio: 'kw_qua', itemId: 'gift' }
  ];

  // Quy tắc chính tả c/k • g/gh • ng/ngh đi với 3 anh em i, e, ê
  var IE_RULE_ITEMS = [
    { word: 'kéo', answer: 'k', rest: 'éo', pair: ['c', 'k'], ruleHint: 'Đứng trước "e" phải chọn k!', audioKey: 'g1_keo', itemId: 'scissors' },
    { word: 'kệ', answer: 'k', rest: 'ệ', pair: ['c', 'k'], ruleHint: 'Đứng trước "ê" phải chọn k!', audioKey: 'w_kee_nang', itemId: 'shelf' },
    { word: 'kiến', answer: 'k', rest: 'iến', pair: ['c', 'k'], ruleHint: 'Đứng trước "i" phải chọn k!', audioKey: 'g1_kien', itemId: 'ant' },
    { word: 'cá', answer: 'c', rest: 'á', pair: ['c', 'k'], ruleHint: 'Đứng trước "a" chọn c!', audioKey: 'w_ca_sac', itemId: 'fish' },
    { word: 'cam', answer: 'c', rest: 'am', pair: ['c', 'k'], ruleHint: 'Đứng trước "a" chọn c!', audioKey: 'g1_cam', itemId: 'orange' },
    { word: 'cò', answer: 'c', rest: 'ò', pair: ['c', 'k'], ruleHint: 'Đứng trước "o" chọn c!', audioKey: 'w_co_huyen', itemId: 'stork' },
    { word: 'ghế', answer: 'gh', rest: 'ế', pair: ['g', 'gh'], ruleHint: 'Đứng trước "ê" phải chọn gh!', audioKey: 'g1_ghe', itemId: 'chair' },
    { word: 'gà', answer: 'g', rest: 'à', pair: ['g', 'gh'], ruleHint: 'Đứng trước "a" chọn g!', audioKey: 'w_ga_huyen', itemId: 'chicken' },
    { word: 'gỗ', answer: 'g', rest: 'ỗ', pair: ['g', 'gh'], ruleHint: 'Đứng trước "ô" chọn g!', audioKey: 'w_goo_nga', itemId: 'wood' },
    { word: 'gấu', answer: 'g', rest: 'ấu', pair: ['g', 'gh'], ruleHint: 'Đứng trước "â" chọn g!', audioKey: 'g1_gau', itemId: 'panda' },
    { word: 'nghé', answer: 'ngh', rest: 'é', pair: ['ng', 'ngh'], ruleHint: 'Đứng trước "e" phải chọn ngh!', audioKey: 'g1_nghe', itemId: 'calf' },
    { word: 'ngô', answer: 'ng', rest: 'ô', pair: ['ng', 'ngh'], ruleHint: 'Đứng trước "ô" chọn ng!', audioKey: 'g1_ngo', itemId: 'corn' },
    { word: 'ngựa', answer: 'ng', rest: 'ựa', pair: ['ng', 'ngh'], ruleHint: 'Đứng trước "ư" chọn ng!', audioKey: 'g1_ngua', itemId: 'horse' }
  ];

  // Cặp dấu khó Lớp 1: Hỏi–Ngã & Sắc–Nặng (tranh rõ nghĩa + giọng HoaiMy chuẩn thanh điệu)
  var HARD_TONE_ITEMS = [
    // Hỏi vs Ngã
    { word: 'cỏ', base: 'co', tone: 'hoi', pair: ['hoi', 'nga'], audioKey: 'w_co_hoi', itemId: 'grass' },
    { word: 'hổ', base: 'hô', tone: 'hoi', pair: ['hoi', 'nga'], audioKey: 'w_hoo_hoi', itemId: 'tiger' },
    { word: 'vở', base: 'vơ', tone: 'hoi', pair: ['hoi', 'nga'], audioKey: 'w_vow_hoi', itemId: 'notebook' },
    { word: 'rổ', base: 'rô', tone: 'hoi', pair: ['hoi', 'nga'], audioKey: 'w_roo_hoi', itemId: 'basket' },
    { word: 'thỏ', base: 'tho', tone: 'hoi', pair: ['hoi', 'nga'], audioKey: 'g1_tho', itemId: 'bunny' },
    { word: 'mũ', base: 'mu', tone: 'nga', pair: ['hoi', 'nga'], audioKey: 'w_mu_nga', itemId: 'hat' },
    { word: 'gỗ', base: 'gô', tone: 'nga', pair: ['hoi', 'nga'], audioKey: 'w_goo_nga', itemId: 'wood' },
    { word: 'vẽ', base: 've', tone: 'nga', pair: ['hoi', 'nga'], audioKey: 'w_ve_nga', itemId: 'paint' },
    { word: 'rễ', base: 'rê', tone: 'nga', pair: ['hoi', 'nga'], audioKey: 'w_ree_nga', itemId: 'roots' },
    // Sắc vs Nặng
    { word: 'cá', base: 'ca', tone: 'sac', pair: ['sac', 'nang'], audioKey: 'w_ca_sac', itemId: 'fish' },
    { word: 'lá', base: 'la', tone: 'sac', pair: ['sac', 'nang'], audioKey: 'w_la_sac', itemId: 'leaf' },
    { word: 'bố', base: 'bô', tone: 'sac', pair: ['sac', 'nang'], audioKey: 'w_boo_sac', itemId: 'dad' },
    { word: 'táo', base: 'tao', tone: 'sac', pair: ['sac', 'nang'], audioKey: 'g1_tao', itemId: 'apple' },
    { word: 'bánh', base: 'banh', tone: 'sac', pair: ['sac', 'nang'], audioKey: 'g1_banh', itemId: 'cupcake' },
    { word: 'mẹ', base: 'me', tone: 'nang', pair: ['sac', 'nang'], audioKey: 'w_me_nang', itemId: 'mom' },
    { word: 'cọ', base: 'co', tone: 'nang', pair: ['sac', 'nang'], audioKey: 'w_co_nang', itemId: 'brush' },
    { word: 'lọ', base: 'lo', tone: 'nang', pair: ['sac', 'nang'], audioKey: 'w_lo_nang', itemId: 'vase' },
    { word: 'nụ', base: 'nu', tone: 'nang', pair: ['sac', 'nang'], audioKey: 'w_nu_nang', itemId: 'bud' },
    { word: 'vịt', base: 'vit', tone: 'nang', pair: ['sac', 'nang'], audioKey: 'g1_vit', itemId: 'duck' }
  ];

  // Vần cơ bản Lớp 1 (16 từ vần đóng/vần đôi chuẩn HK1 + công thức đánh vần Karaoke)
  var BASIC_RHYME_WORDS = [
    { word: 'mèo', onset: 'm', onsetAudio: 'ph_m', rhyme: 'eo', rhymeAudio: 'rh_eo', base: 'meo', baseAudio: 'bs_meo', tone: 'huyen', audioKey: 'g1_meo', itemId: 'cat' },
    { word: 'gấu', onset: 'g', onsetAudio: 'ph_g', rhyme: 'âu', rhymeAudio: 'rh_aau', base: 'gâu', baseAudio: 'bs_gau', tone: 'sac', audioKey: 'g1_gau', itemId: 'panda' },
    { word: 'táo', onset: 't', onsetAudio: 'ph_t', rhyme: 'ao', rhymeAudio: 'rh_ao', base: 'tao', baseAudio: 'bs_tao', tone: 'sac', audioKey: 'g1_tao', itemId: 'apple' },
    { word: 'cam', onset: 'c', onsetAudio: 'ph_c', rhyme: 'am', rhymeAudio: 'rh_am', base: 'cam', baseAudio: 'g1_cam', tone: 'ngang', audioKey: 'g1_cam', itemId: 'orange' },
    { word: 'dâu', onset: 'd', onsetAudio: 'ph_d', rhyme: 'âu', rhymeAudio: 'rh_aau', base: 'dâu', baseAudio: 'g1_dau', tone: 'ngang', audioKey: 'g1_dau', itemId: 'strawberry' },
    { word: 'sâu', onset: 's', onsetAudio: 'ph_s', rhyme: 'âu', rhymeAudio: 'rh_aau', base: 'sâu', baseAudio: 'g1_sau', tone: 'ngang', audioKey: 'g1_sau', itemId: 'caterpillar' },
    { word: 'voi', onset: 'v', onsetAudio: 'ph_v', rhyme: 'oi', rhymeAudio: 'rh_oi', base: 'voi', baseAudio: 'g1_voi', tone: 'ngang', audioKey: 'g1_voi', itemId: 'elephant' },
    { word: 'chim', onset: 'ch', onsetAudio: 'dg_ch', rhyme: 'im', rhymeAudio: 'rh_im', base: 'chim', baseAudio: 'g1_chim', tone: 'ngang', audioKey: 'g1_chim', itemId: 'bird' },
    { word: 'bánh', onset: 'b', onsetAudio: 'ph_b', rhyme: 'anh', rhymeAudio: 'rh_anh', base: 'banh', baseAudio: 'bs_banh', tone: 'sac', audioKey: 'g1_banh', itemId: 'cupcake' },
    { word: 'trăng', onset: 'tr', onsetAudio: 'dg_tr', rhyme: 'ăng', rhymeAudio: 'rh_awng', base: 'trăng', baseAudio: 'g1_trang', tone: 'ngang', audioKey: 'g1_trang', itemId: 'moon' },
    { word: 'chanh', onset: 'ch', onsetAudio: 'dg_ch', rhyme: 'anh', rhymeAudio: 'rh_anh', base: 'chanh', baseAudio: 'g1_chanh', tone: 'ngang', audioKey: 'g1_chanh', itemId: 'lemon' },
    { word: 'vịt', onset: 'v', onsetAudio: 'ph_v', rhyme: 'it', rhymeAudio: 'rh_it', base: 'vít', baseAudio: 'bs_vit', tone: 'nang', audioKey: 'g1_vit', itemId: 'duck' },
    { word: 'bút', onset: 'b', onsetAudio: 'ph_b', rhyme: 'ut', rhymeAudio: 'rh_ut', base: 'bút', baseAudio: 'bs_but', tone: 'sac', audioKey: 'g1_but', itemId: 'pencil' },
    { word: 'kéo', onset: 'k', onsetAudio: 'ph_c', rhyme: 'eo', rhymeAudio: 'rh_eo', base: 'keo', baseAudio: 'bs_keo', tone: 'sac', audioKey: 'g1_keo', itemId: 'scissors' },
    { word: 'nón', onset: 'n', onsetAudio: 'ph_n', rhyme: 'on', rhymeAudio: 'rh_on', base: 'non', baseAudio: 'bs_non', tone: 'sac', audioKey: 'g1_non', itemId: 'conicalhat' },
    { word: 'mây', onset: 'm', onsetAudio: 'ph_m', rhyme: 'ây', rhymeAudio: 'rh_aay', base: 'mây', baseAudio: 'g1_may', tone: 'ngang', audioKey: 'g1_may', itemId: 'cloud' }
  ];

  // Vần nâng cao Lớp 1 (âm đệm & nguyên âm đôi: oa, ua, ưa, uôi, ươm, uyên, ươu, iên, uông)
  var ADV_RHYME_WORDS = [
    { word: 'hoa', onset: 'h', onsetAudio: 'ph_h', rhyme: 'oa', rhymeAudio: 'rh_oa', base: 'hoa', baseAudio: 'g1_hoa', tone: 'ngang', audioKey: 'g1_hoa', itemId: 'flower' },
    { word: 'loa', onset: 'l', onsetAudio: 'ph_l', rhyme: 'oa', rhymeAudio: 'rh_oa', base: 'loa', baseAudio: 'g1_loa', tone: 'ngang', audioKey: 'g1_loa', itemId: 'speaker' },
    { word: 'rùa', onset: 'r', onsetAudio: 'ph_r', rhyme: 'ua', rhymeAudio: 'rh_ua', base: 'rua', baseAudio: 'bs_rua', tone: 'huyen', audioKey: 'g1_rua', itemId: 'turtle' },
    { word: 'cua', onset: 'c', onsetAudio: 'ph_c', rhyme: 'ua', rhymeAudio: 'rh_ua', base: 'cua', baseAudio: 'g1_cua', tone: 'ngang', audioKey: 'g1_cua', itemId: 'crab' },
    { word: 'dừa', onset: 'd', onsetAudio: 'ph_d', rhyme: 'ưa', rhymeAudio: 'rh_uwa', base: 'dưa', baseAudio: 'bs_dua', tone: 'huyen', audioKey: 'g1_dua', itemId: 'coconut' },
    { word: 'lửa', onset: 'l', onsetAudio: 'ph_l', rhyme: 'ưa', rhymeAudio: 'rh_uwa', base: 'lưa', baseAudio: 'bs_lua', tone: 'hoi', audioKey: 'g1_lua', itemId: 'fire' },
    { word: 'chuối', onset: 'ch', onsetAudio: 'dg_ch', rhyme: 'uôi', rhymeAudio: 'rh_uooi', base: 'chuôi', baseAudio: 'bs_chuoi', tone: 'sac', audioKey: 'g1_chuoi', itemId: 'banana' },
    { word: 'bướm', onset: 'b', onsetAudio: 'ph_b', rhyme: 'ươm', rhymeAudio: 'rh_uwowm', base: 'bươm', baseAudio: 'bs_buom', tone: 'sac', audioKey: 'g1_buom', itemId: 'butterfly' },
    { word: 'thuyền', onset: 'th', onsetAudio: 'dg_th', rhyme: 'uyên', rhymeAudio: 'rh_uyeen', base: 'thuyên', baseAudio: 'bs_thuyen', tone: 'huyen', audioKey: 'g1_thuyen', itemId: 'ship' },
    { word: 'hươu', onset: 'h', onsetAudio: 'ph_h', rhyme: 'ươu', rhymeAudio: 'rh_uwowu', base: 'hươu', baseAudio: 'g1_huou', tone: 'ngang', audioKey: 'g1_huou', itemId: 'giraffe' },
    { word: 'kiến', onset: 'k', onsetAudio: 'ph_c', rhyme: 'iên', rhymeAudio: 'rh_ieen', base: 'kiên', baseAudio: 'bs_kien', tone: 'sac', audioKey: 'g1_kien', itemId: 'ant' },
    { word: 'chuông', onset: 'ch', onsetAudio: 'dg_ch', rhyme: 'uông', rhymeAudio: 'rh_uoong', base: 'chuông', baseAudio: 'g1_chuong', tone: 'ngang', audioKey: 'g1_chuong', itemId: 'bell' }
  ];

  // 12 Câu đọc hiểu ngắn 4–7 tiếng (Khu 5 — Thẻ 3, Karaoke sáng màu từng tiếng)
  var SHORT_SENTENCES = [
    { id: 'sent_0', text: 'Bé cho con cá ăn', itemId: 'fish', distractors: ['cat', 'bird'] },
    { id: 'sent_1', text: 'Mèo con nằm ngủ ngoan', itemId: 'cat', distractors: ['dog', 'cow'] },
    { id: 'sent_2', text: 'Mẹ mua quả táo đỏ', itemId: 'apple', distractors: ['banana', 'orange'] },
    { id: 'sent_3', text: 'Con ong bay tìm mật', itemId: 'bee', distractors: ['butterfly', 'ant'] },
    { id: 'sent_4', text: 'Em bé đội cái mũ xinh', itemId: 'hat', distractors: ['umbrella', 'shirt'] },
    { id: 'sent_5', text: 'Con bò ăn bụi cỏ xanh', itemId: 'cow', distractors: ['goat', 'chicken'] },
    { id: 'sent_6', text: 'Cái ô che nắng che mưa', itemId: 'umbrella', distractors: ['bucket', 'vase'] },
    { id: 'sent_7', text: 'Rùa con bơi dưới biển xanh', itemId: 'turtle', distractors: ['crab', 'whale'] },
    { id: 'sent_8', text: 'Bạn thỏ rất thích ăn rau', itemId: 'bunny', distractors: ['tiger', 'monkey'] },
    { id: 'sent_9', text: 'Con gà gáy gọi ông mặt trời', itemId: 'chicken', distractors: ['duck', 'stork'] },
    { id: 'sent_10', text: 'Bố tặng bé hộp quà to', itemId: 'gift', distractors: ['book', 'pencil'] },
    { id: 'sent_11', text: 'Bướm xinh đậu trên bông hoa', itemId: 'butterfly', distractors: ['bee', 'ladybug'] }
  ];

  // Chính tả Lớp 1: s/x • ch/tr • l/n • r/d/gi — LUÔN kèm tranh & từ có nghĩa!
  var ORTHO_ITEMS = [
    { word: 'sâu', answer: 's', rest: 'âu', options: ['s', 'x'], group: 's / x', audioKey: 'g1_sau', itemId: 'caterpillar' },
    { word: 'sao', answer: 's', rest: 'ao', options: ['s', 'x'], group: 's / x', audioKey: 'g1_sao', itemId: 'star' },
    { word: 'sách', answer: 's', rest: 'ách', options: ['s', 'x'], group: 's / x', audioKey: 'g1_sach', itemId: 'book' },
    { word: 'xô', answer: 'x', rest: 'ô', options: ['s', 'x'], group: 's / x', audioKey: 'syl_xoo', itemId: 'bucket' },
    { word: 'xe', answer: 'x', rest: 'e', options: ['s', 'x'], group: 's / x', audioKey: 'syl_xe', itemId: 'car' },
    { word: 'trâu', answer: 'tr', rest: 'âu', options: ['ch', 'tr'], group: 'ch / tr', audioKey: 'g1_trau', itemId: 'buffalo' },
    { word: 'trăng', answer: 'tr', rest: 'ăng', options: ['ch', 'tr'], group: 'ch / tr', audioKey: 'g1_trang', itemId: 'moon' },
    { word: 'chanh', answer: 'ch', rest: 'anh', options: ['ch', 'tr'], group: 'ch / tr', audioKey: 'g1_chanh', itemId: 'lemon' },
    { word: 'chó', answer: 'ch', rest: 'ó', options: ['ch', 'tr'], group: 'ch / tr', audioKey: 'g1_cho', itemId: 'dog' },
    { word: 'chuối', answer: 'ch', rest: 'uối', options: ['ch', 'tr'], group: 'ch / tr', audioKey: 'g1_chuoi', itemId: 'banana' },
    { word: 'lá', answer: 'l', rest: 'á', options: ['l', 'n'], group: 'l / n', audioKey: 'w_la_sac', itemId: 'leaf' },
    { word: 'lê', answer: 'l', rest: 'ê', options: ['l', 'n'], group: 'l / n', audioKey: 'syl_lee', itemId: 'pear' },
    { word: 'loa', answer: 'l', rest: 'oa', options: ['l', 'n'], group: 'l / n', audioKey: 'g1_loa', itemId: 'speaker' },
    { word: 'nón', answer: 'n', rest: 'ón', options: ['l', 'n'], group: 'l / n', audioKey: 'g1_non', itemId: 'conicalhat' },
    { word: 'nơ', answer: 'n', rest: 'ơ', options: ['l', 'n'], group: 'l / n', audioKey: 'syl_now', itemId: 'bow' },
    { word: 'na', answer: 'n', rest: 'a', options: ['l', 'n'], group: 'l / n', audioKey: 'syl_na', itemId: 'custardapple' },
    { word: 'rùa', answer: 'r', rest: 'ùa', options: ['r', 'd', 'gi'], group: 'r / d / gi', audioKey: 'g1_rua', itemId: 'turtle' },
    { word: 'rổ', answer: 'r', rest: 'ổ', options: ['r', 'd', 'gi'], group: 'r / d / gi', audioKey: 'w_roo_hoi', itemId: 'basket' },
    { word: 'dê', answer: 'd', rest: 'ê', options: ['r', 'd', 'gi'], group: 'r / d / gi', audioKey: 'syl_dee', itemId: 'goat' },
    { word: 'dừa', answer: 'd', rest: 'ừa', options: ['r', 'd', 'gi'], group: 'r / d / gi', audioKey: 'g1_dua', itemId: 'coconut' },
    { word: 'giỏ', answer: 'gi', rest: 'ỏ', options: ['r', 'd', 'gi'], group: 'r / d / gi', audioKey: 'g1_gio', itemId: 'flowerbasket' }
  ];

  function getRhymeSpellSteps(item) {
    if (!item) return [];
    if (!item.tone || item.tone === 'ngang') {
      return [
        { text: item.onset, audioKey: item.onsetAudio, role: 'onset' },
        { text: item.rhyme, audioKey: item.rhymeAudio, role: 'vowel' },
        { text: item.word, audioKey: item.audioKey, role: 'result' }
      ];
    }
    var toneObj = getTone(item.tone);
    return [
      { text: item.onset, audioKey: item.onsetAudio, role: 'onset' },
      { text: item.rhyme, audioKey: item.rhymeAudio, role: 'vowel' },
      { text: item.base, audioKey: item.baseAudio, role: 'base' },
      { text: toneObj.shortName.toLowerCase(), sym: toneObj.displaySym || toneObj.symbol, audioKey: toneObj.audioKey, role: 'tone' },
      { text: item.word, audioKey: item.audioKey, role: 'result' }
    ];
  }

  global.VietData = {
    ALPHABET: ALPHABET,
    HOMOPHONE_GROUPS: HOMOPHONE_GROUPS,
    CONFUSABLE_GROUPS: CONFUSABLE_GROUPS,
    TONES: TONES,
    TONE_FAMILIES: TONE_FAMILIES,
    OPEN_WORDS: OPEN_WORDS,
    TONED_WORDS: TONED_WORDS,
    READ_WORDS: READ_WORDS,
    POEMS: POEMS,
    DIGRAPHS: DIGRAPHS,
    IE_RULE_ITEMS: IE_RULE_ITEMS,
    HARD_TONE_ITEMS: HARD_TONE_ITEMS,
    BASIC_RHYME_WORDS: BASIC_RHYME_WORDS,
    ADV_RHYME_WORDS: ADV_RHYME_WORDS,
    SHORT_SENTENCES: SHORT_SENTENCES,
    ORTHO_ITEMS: ORTHO_ITEMS,
    getLetter: getLetter,
    getTone: getTone,
    isHomophonePair: isHomophonePair,
    applyToneToOpenSyllable: applyToneToOpenSyllable,
    getSpellSteps: getSpellSteps,
    getRhymeSpellSteps: getRhymeSpellSteps
  };
})(window);
