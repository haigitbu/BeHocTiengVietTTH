/**
 * themes.js — 6 Thế giới hình ảnh + Kho SVG minh họa Tiếng Việt siêu nét + 18 Hình dán Tiếng Việt
 * Tái sử dụng 6 thế giới từ Bé học toán TTH và bổ sung ~52 hình vẽ vector trực quan cho 29 chữ cái, dấu thanh & ghép vần.
 */
(function (global) {
  'use strict';

  function svgWrap(inner) {
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="item-svg" aria-hidden="true">' + inner + '</svg>';
  }

  function cuteFace(cx, cy, r) {
    var ex = r * 0.45;
    var ey = cy - r * 0.08;
    return (
      '<circle cx="' + (cx - ex) + '" cy="' + ey + '" r="' + (r * 0.14) + '" fill="#2D2A32"/>' +
      '<circle cx="' + (cx - ex + r * 0.04) + '" cy="' + (ey - r * 0.04) + '" r="' + (r * 0.05) + '" fill="#FFF"/>' +
      '<circle cx="' + (cx + ex) + '" cy="' + ey + '" r="' + (r * 0.14) + '" fill="#2D2A32"/>' +
      '<circle cx="' + (cx + ex + r * 0.04) + '" cy="' + (ey - r * 0.04) + '" r="' + (r * 0.05) + '" fill="#FFF"/>' +
      '<ellipse cx="' + (cx - ex - r * 0.12) + '" cy="' + (ey + r * 0.22) + '" rx="' + (r * 0.16) + '" ry="' + (r * 0.1) + '" fill="#FF8FA3" opacity="0.65"/>' +
      '<ellipse cx="' + (cx + ex + r * 0.12) + '" cy="' + (ey + r * 0.22) + '" rx="' + (r * 0.16) + '" ry="' + (r * 0.1) + '" fill="#FF8FA3" opacity="0.65"/>' +
      '<path d="M ' + (cx - r * 0.22) + ' ' + (ey + r * 0.22) + ' Q ' + cx + ' ' + (ey + r * 0.48) + ' ' + (cx + r * 0.22) + ' ' + (ey + r * 0.22) + '" fill="none" stroke="#2D2A32" stroke-width="3.2" stroke-linecap="round"/>'
    );
  }

  var ITEMS = {
    // ===== NHÓM 6 THẾ GIỚI HÌNH ẢNH =====
    lion: {
      name: 'chú sư tử',
      svg: svgWrap(
        '<circle cx="50" cy="52" r="38" fill="#E67E22"/>' +
        '<circle cx="24" cy="28" r="11" fill="#F5B041"/><circle cx="76" cy="28" r="11" fill="#F5B041"/>' +
        '<circle cx="50" cy="54" r="28" fill="#F8C471"/>' +
        '<ellipse cx="50" cy="60" rx="11" ry="8" fill="#FEF5E7"/>' +
        '<polygon points="45,56 55,56 50,62" fill="#935116"/>' +
        cuteFace(50, 52, 24)
      )
    },
    panda: {
      name: 'gấu trúc',
      svg: svgWrap(
        '<circle cx="26" cy="26" r="13" fill="#2C3E50"/><circle cx="74" cy="26" r="13" fill="#2C3E50"/>' +
        '<circle cx="50" cy="54" r="34" fill="#FFFFFF" stroke="#D5DBDB" stroke-width="3"/>' +
        '<ellipse cx="36" cy="50" rx="10" ry="12" transform="rotate(-15 36 50)" fill="#2C3E50"/>' +
        '<ellipse cx="64" cy="50" rx="10" ry="12" transform="rotate(15 64 50)" fill="#2C3E50"/>' +
        '<circle cx="37" cy="49" r="4" fill="#FFF"/><circle cx="63" cy="49" r="4" fill="#FFF"/>' +
        '<circle cx="38" cy="49" r="2" fill="#2C3E50"/><circle cx="62" cy="49" r="2" fill="#2C3E50"/>' +
        '<ellipse cx="50" cy="60" rx="5.5" ry="3.8" fill="#2C3E50"/>' +
        '<path d="M 44 66 Q 50 72 56 66" fill="none" stroke="#2C3E50" stroke-width="3" stroke-linecap="round"/>'
      )
    },
    bunny: {
      name: 'bạn thỏ',
      svg: svgWrap(
        '<ellipse cx="36" cy="26" rx="9" ry="22" transform="rotate(-10 36 26)" fill="#FFF5F7" stroke="#F5B7B1" stroke-width="2.5"/>' +
        '<ellipse cx="36" cy="27" rx="4.5" ry="14" transform="rotate(-10 36 27)" fill="#FFB3C1"/>' +
        '<ellipse cx="64" cy="26" rx="9" ry="22" transform="rotate(10 64 26)" fill="#FFF5F7" stroke="#F5B7B1" stroke-width="2.5"/>' +
        '<ellipse cx="64" cy="27" rx="4.5" ry="14" transform="rotate(10 64 27)" fill="#FFB3C1"/>' +
        '<circle cx="50" cy="60" r="29" fill="#FFFFFF" stroke="#F5B7B1" stroke-width="2.5"/>' +
        '<polygon points="46,60 54,60 50,65" fill="#FF758F"/>' +
        cuteFace(50, 58, 23)
      )
    },
    cat: {
      name: 'mèo con',
      svg: svgWrap(
        '<polygon points="20,46 25,18 46,34" fill="#FF9F43"/><polygon points="80,46 75,18 54,34" fill="#FF9F43"/>' +
        '<polygon points="25,40 28,24 41,34" fill="#FFD1DC"/><polygon points="75,40 72,24 59,34" fill="#FFD1DC"/>' +
        '<circle cx="50" cy="56" r="32" fill="#FFB142"/>' +
        '<path d="M 18 56 L 30 58 M 18 64 L 30 63 M 82 56 L 70 58 M 82 64 L 70 63" stroke="#935116" stroke-width="2.2" stroke-linecap="round"/>' +
        '<polygon points="46,58 54,58 50,63" fill="#FF6B81"/>' +
        cuteFace(50, 56, 24)
      )
    },
    strawberry: {
      name: 'quả dâu',
      svg: svgWrap(
        '<path d="M 50 88 C 26 84 18 54 24 36 C 30 22 70 22 76 36 C 82 54 74 84 50 88 Z" fill="#FF4757"/>' +
        '<path d="M 30 28 Q 50 14 70 28 Q 60 36 50 30 Q 40 36 30 28 Z" fill="#2ED573"/>' +
        '<circle cx="33" cy="44" r="2.2" fill="#FFEAA7"/><circle cx="67" cy="44" r="2.2" fill="#FFEAA7"/>' +
        cuteFace(50, 55, 22)
      )
    },
    apple: {
      name: 'quả táo',
      svg: svgWrap(
        '<path d="M 50 24 Q 54 12 60 12" fill="none" stroke="#8D5524" stroke-width="5" stroke-linecap="round"/>' +
        '<ellipse cx="64" cy="20" rx="11" ry="6" transform="rotate(-25 64 20)" fill="#2ECC71"/>' +
        '<path d="M 50 30 C 34 22 16 34 18 58 C 20 80 38 90 50 85 C 62 90 80 80 82 58 C 84 34 66 22 50 30 Z" fill="#E74C3C"/>' +
        cuteFace(50, 58, 24)
      )
    },
    car: {
      name: 'chiếc xe',
      svg: svgWrap(
        '<path d="M 22 52 L 32 30 Q 36 24 44 24 L 58 24 Q 66 24 70 30 L 80 52 Z" fill="#FF5252"/>' +
        '<rect x="12" y="48" width="76" height="26" rx="12" fill="#FF5252"/>' +
        '<path d="M 35 32 L 46 32 L 46 48 L 28 48 Z" fill="#D6EAF8"/>' +
        '<path d="M 52 32 L 64 32 L 72 48 L 52 48 Z" fill="#D6EAF8"/>' +
        '<circle cx="30" cy="76" r="11" fill="#2C3E50"/><circle cx="30" cy="76" r="5" fill="#BDC3C7"/>' +
        '<circle cx="70" cy="76" r="11" fill="#2C3E50"/><circle cx="70" cy="76" r="5" fill="#BDC3C7"/>' +
        cuteFace(50, 59, 14)
      )
    },
    rocket: {
      name: 'tên lửa',
      svg: svgWrap(
        '<polygon points="30,64 16,80 34,76" fill="#FF6B6B"/><polygon points="70,64 84,80 66,76" fill="#FF6B6B"/>' +
        '<path d="M 42 78 Q 50 96 58 78 Z" fill="#FFA502"/>' +
        '<path d="M 50 12 C 34 26 30 50 32 76 L 68 76 C 70 50 66 26 50 12 Z" fill="#ECF0F1" stroke="#BDC3C7" stroke-width="2.5"/>' +
        '<path d="M 50 12 C 42 20 38 28 36 34 L 64 34 C 62 28 58 20 50 12 Z" fill="#FF4757"/>' +
        '<circle cx="50" cy="52" r="13" fill="#70A1FF" stroke="#3742FA" stroke-width="3"/>' +
        cuteFace(50, 52, 12)
      )
    },
    trex: {
      name: 'khủng long',
      svg: svgWrap(
        '<path d="M 24 72 Q 12 68 18 58 Q 26 60 32 64 Z" fill="#2ECC71"/>' +
        '<rect x="30" y="44" width="38" height="38" rx="16" fill="#2ECC71"/>' +
        '<rect x="36" y="18" width="44" height="34" rx="15" fill="#2ECC71"/>' +
        '<ellipse cx="44" cy="66" rx="11" ry="12" fill="#A9DFBF"/>' +
        '<rect x="36" y="76" width="11" height="12" rx="5" fill="#27AE60"/><rect x="54" y="76" width="11" height="12" rx="5" fill="#27AE60"/>' +
        cuteFace(60, 35, 16)
      )
    },
    whale: {
      name: 'cá voi',
      svg: svgWrap(
        '<path d="M 46 28 Q 42 14 34 18 M 50 28 Q 54 14 62 18" fill="none" stroke="#74B9FF" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M 80 56 L 94 42 Q 92 56 84 62 L 94 72 Q 82 70 76 62 Z" fill="#0984E3"/>' +
        '<ellipse cx="48" cy="56" rx="34" ry="26" fill="#0984E3"/>' +
        '<path d="M 20 64 Q 48 84 74 64 Q 50 70 20 64 Z" fill="#D6EAF8"/>' +
        cuteFace(44, 54, 21)
      )
    },
    fish: {
      name: 'con cá',
      svg: svgWrap(
        '<polygon points="74,50 92,32 92,68" fill="#FF9F1A"/>' +
        '<ellipse cx="46" cy="50" rx="32" ry="24" fill="#FF7F50"/>' +
        '<path d="M 52 28 Q 58 50 52 72" fill="none" stroke="#FFFFFF" stroke-width="8"/>' +
        '<path d="M 68 34 Q 72 50 68 66" fill="none" stroke="#FFFFFF" stroke-width="6"/>' +
        cuteFace(34, 50, 17)
      )
    },
    turtle: {
      name: 'rùa con',
      svg: svgWrap(
        '<ellipse cx="26" cy="40" rx="10" ry="7" transform="rotate(-30 26 40)" fill="#58D68D"/>' +
        '<ellipse cx="74" cy="40" rx="10" ry="7" transform="rotate(30 74 40)" fill="#58D68D"/>' +
        '<ellipse cx="30" cy="76" rx="9" ry="7" transform="rotate(30 30 76)" fill="#58D68D"/>' +
        '<ellipse cx="70" cy="76" rx="9" ry="7" transform="rotate(-30 70 76)" fill="#58D68D"/>' +
        '<circle cx="50" cy="24" r="13" fill="#58D68D"/>' +
        '<ellipse cx="50" cy="58" rx="28" ry="26" fill="#27AE60"/>' +
        cuteFace(50, 24, 11)
      )
    },
    cupcake: {
      name: 'bánh kem',
      svg: svgWrap(
        '<polygon points="24,54 76,54 68,86 32,86" fill="#F8C471"/>' +
        '<path d="M 20 56 C 18 32 34 24 50 24 C 66 24 82 32 80 56 Z" fill="#FF9FF3"/>' +
        '<circle cx="50" cy="18" r="8" fill="#FF4757"/>' +
        cuteFace(50, 44, 18)
      )
    },

    // ===== KHO SVG CHUYÊN BIỆT TIẾNG VIỆT (29 CHỮ CÁI + DẤU THANH + GHÉP VẦN) =====
    shirt: {
      name: 'cái áo',
      svg: svgWrap(
        '<path d="M 30 20 L 10 38 L 22 52 L 30 44 L 30 86 L 70 86 L 70 44 L 78 52 L 90 38 L 70 20 Q 50 32 30 20 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<path d="M 38 22 Q 50 34 62 22" fill="none" stroke="#DBEAFE" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="50" cy="48" r="4" fill="#FDE047"/><circle cx="50" cy="64" r="4" fill="#FDE047"/>'
      )
    },
    moon: {
      name: 'mặt trăng',
      svg: svgWrap(
        '<path d="M 64 16 A 36 36 0 1 0 82 68 A 28 28 0 1 1 64 16 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<polygon points="74,22 77,30 85,30 79,35 81,43 74,38 67,43 69,35 63,30 71,30" fill="#FEF08A" stroke="#EAB308" stroke-width="1.5"/>'
      )
    },
    teapot: {
      name: 'ấm trà',
      svg: svgWrap(
        '<path d="M 22 46 Q 10 38 14 28" fill="none" stroke="#D97706" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M 74 42 C 92 42 92 70 74 70" fill="none" stroke="#D97706" stroke-width="7" stroke-linecap="round"/>' +
        '<ellipse cx="48" cy="58" rx="30" ry="24" fill="#F59E0B" stroke="#B45309" stroke-width="3"/>' +
        '<ellipse cx="48" cy="34" rx="18" ry="6" fill="#FCD34D" stroke="#B45309" stroke-width="3"/>' +
        '<circle cx="48" cy="25" r="5" fill="#B45309"/>' +
        cuteFace(48, 60, 17)
      )
    },
    cow: {
      name: 'con bò',
      svg: svgWrap(
        '<path d="M 26 24 Q 20 12 32 18" fill="#FDE68A" stroke="#B45309" stroke-width="3"/>' +
        '<path d="M 74 24 Q 80 12 68 18" fill="#FDE68A" stroke="#B45309" stroke-width="3"/>' +
        '<ellipse cx="20" cy="36" rx="11" ry="6" transform="rotate(-20 20 36)" fill="#F8FAFC" stroke="#475569" stroke-width="2.5"/>' +
        '<ellipse cx="80" cy="36" rx="11" ry="6" transform="rotate(20 80 36)" fill="#F8FAFC" stroke="#475569" stroke-width="2.5"/>' +
        '<rect x="24" y="24" width="52" height="58" rx="22" fill="#FFFFFF" stroke="#475569" stroke-width="3"/>' +
        '<circle cx="36" cy="36" r="10" fill="#334155"/><circle cx="68" cy="46" r="7" fill="#334155"/>' +
        '<ellipse cx="50" cy="68" rx="22" ry="14" fill="#FBCFE8" stroke="#F472B6" stroke-width="2.5"/>' +
        '<circle cx="42" cy="66" r="3" fill="#9D174D"/><circle cx="58" cy="66" r="3" fill="#9D174D"/>' +
        '<circle cx="38" cy="48" r="3.8" fill="#1E293B"/><circle cx="62" cy="48" r="3.8" fill="#1E293B"/>'
      )
    },
    goat: {
      name: 'con dê',
      svg: svgWrap(
        '<path d="M 34 26 Q 28 10 38 14" fill="none" stroke="#92400E" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M 66 26 Q 72 10 62 14" fill="none" stroke="#92400E" stroke-width="5" stroke-linecap="round"/>' +
        '<ellipse cx="22" cy="40" rx="11" ry="5" transform="rotate(-15 22 40)" fill="#E2E8F0"/>' +
        '<ellipse cx="78" cy="40" rx="11" ry="5" transform="rotate(15 78 40)" fill="#E2E8F0"/>' +
        '<ellipse cx="50" cy="54" rx="26" ry="28" fill="#F8FAFC" stroke="#94A3B8" stroke-width="3"/>' +
        '<polygon points="44,80 56,80 50,94" fill="#CBD5E1"/>' +
        cuteFace(50, 54, 19)
      )
    },
    boat: {
      name: 'con đò',
      svg: svgWrap(
        '<path d="M 10 74 Q 30 66 50 74 Q 70 82 90 74 L 90 92 L 10 92 Z" fill="#38BDF8"/>' +
        '<path d="M 12 52 Q 50 76 88 52 L 76 72 L 24 72 Z" fill="#B45309" stroke="#78350F" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M 32 56 Q 50 32 68 56 Z" fill="#FDE68A" stroke="#D97706" stroke-width="3"/>' +
        '<line x1="62" y1="48" x2="84" y2="76" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>'
      )
    },
    baby: {
      name: 'em bé',
      svg: svgWrap(
        '<circle cx="50" cy="52" r="32" fill="#FDE6D2" stroke="#F59E0B" stroke-width="3"/>' +
        '<path d="M 46 20 Q 54 10 58 22 Q 48 24 46 20 Z" fill="#451A03"/>' +
        '<circle cx="18" cy="52" r="7" fill="#FDE6D2"/><circle cx="82" cy="52" r="7" fill="#FDE6D2"/>' +
        cuteFace(50, 52, 23) +
        '<circle cx="50" cy="70" r="7" fill="#FB7185"/><circle cx="50" cy="70" r="3" fill="#FFF"/>'
      )
    },
    frog: {
      name: 'con ếch',
      svg: svgWrap(
        '<circle cx="32" cy="30" r="14" fill="#22C55E" stroke="#15803D" stroke-width="3"/>' +
        '<circle cx="68" cy="30" r="14" fill="#22C55E" stroke="#15803D" stroke-width="3"/>' +
        '<circle cx="32" cy="29" r="7" fill="#FFF"/><circle cx="68" cy="29" r="7" fill="#FFF"/>' +
        '<circle cx="33" cy="29" r="3.5" fill="#1E293B"/><circle cx="67" cy="29" r="3.5" fill="#1E293B"/>' +
        '<ellipse cx="50" cy="60" rx="34" ry="24" fill="#22C55E" stroke="#15803D" stroke-width="3"/>' +
        '<ellipse cx="50" cy="68" rx="22" ry="12" fill="#BBF7D0"/>' +
        '<path d="M 32 58 Q 50 72 68 58" fill="none" stroke="#14532D" stroke-width="3.5" stroke-linecap="round"/>'
      )
    },
    chicken: {
      name: 'con gà',
      svg: svgWrap(
        '<path d="M 42 18 Q 48 8 54 18 Q 60 10 62 22 L 40 24 Z" fill="#EF4444"/>' +
        '<ellipse cx="50" cy="56" rx="30" ry="28" fill="#FDE047" stroke="#EAB308" stroke-width="3"/>' +
        '<polygon points="44,54 56,54 50,64" fill="#F97316"/>' +
        '<circle cx="38" cy="46" r="4" fill="#1E293B"/><circle cx="62" cy="46" r="4" fill="#1E293B"/>' +
        '<ellipse cx="22" cy="58" rx="8" ry="12" fill="#FACC15"/><ellipse cx="78" cy="58" rx="8" ry="12" fill="#FACC15"/>'
      )
    },
    tiger: {
      name: 'con hổ',
      svg: svgWrap(
        '<circle cx="24" cy="26" r="11" fill="#F97316"/><circle cx="76" cy="26" r="11" fill="#F97316"/>' +
        '<circle cx="50" cy="54" r="33" fill="#FB923C" stroke="#EA580C" stroke-width="3"/>' +
        '<path d="M 44 22 L 44 33 M 50 20 L 50 35 M 56 22 L 56 33" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M 18 52 L 29 52 M 18 60 L 28 60 M 82 52 L 71 52 M 82 60 L 72 60" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>' +
        '<ellipse cx="50" cy="64" rx="14" ry="10" fill="#FFF7ED"/>' +
        '<polygon points="45,58 55,58 50,64" fill="#1E293B"/>' +
        cuteFace(50, 52, 22)
      )
    },
    marble: {
      name: 'viên bi',
      svg: svgWrap(
        '<circle cx="50" cy="50" r="35" fill="#06B6D4" stroke="#0E7490" stroke-width="3.5"/>' +
        '<path d="M 28 32 Q 52 50 74 36 Q 56 68 34 74 Q 44 48 28 32 Z" fill="#FDE047" opacity="0.85"/>' +
        '<ellipse cx="36" cy="30" rx="9" ry="5" transform="rotate(-30 36 30)" fill="#FFFFFF" opacity="0.8"/>'
      )
    },
    scissors: {
      name: 'cái kéo',
      svg: svgWrap(
        '<line x1="34" y1="68" x2="72" y2="18" stroke="#94A3B8" stroke-width="8" stroke-linecap="round"/>' +
        '<line x1="66" y1="68" x2="28" y2="18" stroke="#CBD5E1" stroke-width="8" stroke-linecap="round"/>' +
        '<circle cx="50" cy="47" r="4.5" fill="#475569"/>' +
        '<circle cx="30" cy="74" r="13" fill="none" stroke="#EF4444" stroke-width="7"/>' +
        '<circle cx="70" cy="74" r="13" fill="none" stroke="#EF4444" stroke-width="7"/>'
      )
    },
    leaf: {
      name: 'chiếc lá',
      svg: svgWrap(
        '<path d="M 22 82 C 16 40 46 14 82 18 C 84 56 58 84 22 82 Z" fill="#22C55E" stroke="#15803D" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<path d="M 16 86 Q 48 52 76 24" fill="none" stroke="#166534" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M 42 58 L 38 42 M 56 44 L 68 46" stroke="#166534" stroke-width="3" stroke-linecap="round"/>'
      )
    },
    hat: {
      name: 'cái mũ',
      svg: svgWrap(
        '<path d="M 22 62 C 22 26 78 26 78 62 Z" fill="#F43F5E" stroke="#BE123C" stroke-width="3.5"/>' +
        '<path d="M 22 56 L 78 56 L 78 64 L 22 64 Z" fill="#FDE047"/>' +
        '<ellipse cx="50" cy="68" rx="40" ry="11" fill="#FB7185" stroke="#BE123C" stroke-width="3.5"/>' +
        '<circle cx="50" cy="24" r="7" fill="#FDE047"/>'
      )
    },
    bow: {
      name: 'cái nơ',
      svg: svgWrap(
        '<path d="M 48 50 L 14 26 Q 8 50 14 74 Z" fill="#EC4899" stroke="#BE185D" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<path d="M 52 50 L 86 26 Q 92 50 86 74 Z" fill="#EC4899" stroke="#BE185D" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<circle cx="50" cy="50" r="12" fill="#F472B6" stroke="#BE185D" stroke-width="3.5"/>'
      )
    },
    bee: {
      name: 'con ong',
      svg: svgWrap(
        '<ellipse cx="38" cy="26" rx="14" ry="10" transform="rotate(-20 38 26)" fill="#E0F2FE" stroke="#38BDF8" stroke-width="2.5"/>' +
        '<ellipse cx="62" cy="26" rx="14" ry="10" transform="rotate(20 62 26)" fill="#E0F2FE" stroke="#38BDF8" stroke-width="2.5"/>' +
        '<ellipse cx="50" cy="56" rx="30" ry="22" fill="#FACC15" stroke="#A16207" stroke-width="3"/>' +
        '<rect x="42" y="35" width="8" height="42" fill="#1E293B"/><rect x="58" y="36" width="8" height="40" fill="#1E293B"/>' +
        cuteFace(30, 56, 13)
      )
    },
    umbrella: {
      name: 'cái ô',
      svg: svgWrap(
        '<path d="M 50 18 L 50 76 Q 50 88 38 86" fill="none" stroke="#92400E" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M 12 52 C 14 18 86 18 88 52 Q 75 44 63 52 Q 50 44 37 52 Q 25 44 12 52 Z" fill="#8B5CF6" stroke="#6D28D9" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<path d="M 50 18 C 36 22 32 38 37 52 Q 50 44 63 52 C 68 38 64 22 50 18 Z" fill="#F472B6"/>'
      )
    },
    avocado: {
      name: 'quả bơ',
      svg: svgWrap(
        '<path d="M 50 14 C 34 14 22 46 22 64 C 22 82 36 90 50 90 C 64 90 78 82 78 64 C 78 46 66 14 50 14 Z" fill="#15803D"/>' +
        '<path d="M 50 20 C 38 20 28 48 28 63 C 28 77 38 84 50 84 C 62 84 72 77 72 63 C 72 48 62 20 50 20 Z" fill="#BEF264"/>' +
        '<circle cx="50" cy="64" r="14" fill="#92400E"/>' +
        cuteFace(50, 42, 13)
      )
    },
    battery: {
      name: 'cục pin',
      svg: svgWrap(
        '<rect x="40" y="12" width="20" height="9" rx="3" fill="#94A3B8"/>' +
        '<rect x="28" y="20" width="44" height="68" rx="10" fill="#22C55E" stroke="#15803D" stroke-width="3.5"/>' +
        '<rect x="28" y="20" width="44" height="22" rx="8" fill="#F59E0B"/>' +
        '<polygon points="52,46 40,62 50,62 46,78 60,58 50,58" fill="#FEF08A"/>'
      )
    },
    gift: {
      name: 'hộp quà',
      svg: svgWrap(
        '<rect x="18" y="38" width="64" height="48" rx="8" fill="#F43F5E" stroke="#BE123C" stroke-width="3"/>' +
        '<rect x="14" y="28" width="72" height="16" rx="6" fill="#FB7185" stroke="#BE123C" stroke-width="3"/>' +
        '<rect x="44" y="28" width="12" height="58" fill="#FDE047"/>' +
        '<ellipse cx="40" cy="22" rx="11" ry="7" transform="rotate(-20 40 22)" fill="#FACC15" stroke="#CA8A04" stroke-width="2.5"/>' +
        '<ellipse cx="60" cy="22" rx="11" ry="7" transform="rotate(20 60 22)" fill="#FACC15" stroke="#CA8A04" stroke-width="2.5"/>'
      )
    },
    basket: {
      name: 'cái rổ',
      svg: svgWrap(
        '<path d="M 16 42 L 84 42 L 74 82 Q 50 88 26 82 Z" fill="#F59E0B" stroke="#B45309" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<line x1="20" y1="56" x2="80" y2="56" stroke="#B45309" stroke-width="3"/>' +
        '<line x1="24" y1="70" x2="76" y2="70" stroke="#B45309" stroke-width="3"/>' +
        '<line x1="38" y1="42" x2="41" y2="83" stroke="#B45309" stroke-width="3"/>' +
        '<line x1="62" y1="42" x2="59" y2="83" stroke="#B45309" stroke-width="3"/>' +
        '<rect x="12" y="34" width="76" height="10" rx="5" fill="#FCD34D" stroke="#B45309" stroke-width="3"/>'
      )
    },
    caterpillar: {
      name: 'con sâu',
      svg: svgWrap(
        '<circle cx="76" cy="64" r="13" fill="#4ADE80" stroke="#16A34A" stroke-width="3"/>' +
        '<circle cx="58" cy="58" r="14" fill="#22C55E" stroke="#16A34A" stroke-width="3"/>' +
        '<circle cx="42" cy="64" r="14" fill="#4ADE80" stroke="#16A34A" stroke-width="3"/>' +
        '<circle cx="28" cy="50" r="17" fill="#22C55E" stroke="#15803D" stroke-width="3"/>' +
        '<line x1="22" y1="34" x2="16" y2="20" stroke="#15803D" stroke-width="3" stroke-linecap="round"/>' +
        '<line x1="34" y1="34" x2="40" y2="20" stroke="#15803D" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="16" cy="20" r="3.5" fill="#FACC15"/><circle cx="40" cy="20" r="3.5" fill="#FACC15"/>' +
        cuteFace(28, 50, 14)
      )
    },
    papaya: {
      name: 'đu đủ',
      svg: svgWrap(
        '<ellipse cx="50" cy="54" rx="26" ry="34" fill="#F97316" stroke="#C2410C" stroke-width="3"/>' +
        '<ellipse cx="50" cy="56" rx="18" ry="25" fill="#FDBA74"/>' +
        '<ellipse cx="50" cy="58" rx="9" ry="15" fill="#FFF7ED"/>' +
        '<circle cx="47" cy="52" r="2.5" fill="#1E293B"/><circle cx="53" cy="56" r="2.5" fill="#1E293B"/>' +
        '<circle cx="48" cy="62" r="2.5" fill="#1E293B"/><circle cx="52" cy="66" r="2.5" fill="#1E293B"/>'
      )
    },
    notebook: {
      name: 'quyển vở',
      svg: svgWrap(
        '<rect x="20" y="14" width="62" height="74" rx="8" fill="#38BDF8" stroke="#0284C7" stroke-width="3.5"/>' +
        '<rect x="20" y="14" width="12" height="74" rx="4" fill="#0369A1"/>' +
        '<rect x="38" y="28" width="34" height="22" rx="5" fill="#FFFFFF"/>' +
        '<line x1="43" y1="36" x2="67" y2="36" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>' +
        '<line x1="43" y1="44" x2="62" y2="44" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>'
      )
    },
    bib: {
      name: 'cái yếm',
      svg: svgWrap(
        '<path d="M 32 16 Q 50 38 68 16 C 84 28 84 82 50 86 C 16 82 16 28 32 16 Z" fill="#F472B6" stroke="#DB2777" stroke-width="3.5"/>' +
        '<circle cx="50" cy="58" r="14" fill="#FCE7F3"/>' +
        cuteFace(50, 58, 12)
      )
    },
    cup: {
      name: 'cái ca',
      svg: svgWrap(
        '<path d="M 68 38 C 86 38 86 68 68 68" fill="none" stroke="#0284C7" stroke-width="7" stroke-linecap="round"/>' +
        '<rect x="22" y="28" width="48" height="56" rx="10" fill="#38BDF8" stroke="#0284C7" stroke-width="3.5"/>' +
        '<ellipse cx="46" cy="28" rx="24" ry="7" fill="#BAE6FD" stroke="#0284C7" stroke-width="3"/>' +
        cuteFace(46, 58, 16)
      )
    },
    pear: {
      name: 'quả lê',
      svg: svgWrap(
        '<path d="M 50 18 L 54 10" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>' +
        '<ellipse cx="62" cy="18" rx="9" ry="5" transform="rotate(-20 62 18)" fill="#22C55E"/>' +
        '<path d="M 50 20 C 38 20 35 38 28 52 C 20 68 28 88 50 88 C 72 88 80 68 72 52 C 65 38 62 20 50 20 Z" fill="#A3E635" stroke="#65A30D" stroke-width="3.5"/>' +
        cuteFace(50, 62, 18)
      )
    },
    custardapple: {
      name: 'quả na',
      svg: svgWrap(
        '<path d="M 50 18 L 50 10" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>' +
        '<circle cx="50" cy="54" r="32" fill="#4ADE80" stroke="#15803D" stroke-width="3.5"/>' +
        '<circle cx="36" cy="40" r="7" fill="#86EFAC" stroke="#16A34A" stroke-width="2"/>' +
        '<circle cx="54" cy="36" r="7" fill="#86EFAC" stroke="#16A34A" stroke-width="2"/>' +
        '<circle cx="68" cy="48" r="7" fill="#86EFAC" stroke="#16A34A" stroke-width="2"/>' +
        '<circle cx="34" cy="60" r="7" fill="#86EFAC" stroke="#16A34A" stroke-width="2"/>' +
        '<circle cx="52" cy="68" r="7" fill="#86EFAC" stroke="#16A34A" stroke-width="2"/>' +
        cuteFace(50, 54, 17)
      )
    },
    apricot: {
      name: 'quả mơ',
      svg: svgWrap(
        '<ellipse cx="62" cy="20" rx="10" ry="5" transform="rotate(-20 62 20)" fill="#22C55E"/>' +
        '<circle cx="50" cy="56" r="30" fill="#FDBA74" stroke="#EA580C" stroke-width="3.5"/>' +
        '<circle cx="38" cy="44" r="8" fill="#FED7AA" opacity="0.7"/>' +
        cuteFace(50, 58, 19)
      )
    },
    bucket: {
      name: 'cái xô',
      svg: svgWrap(
        '<path d="M 24 34 Q 50 8 76 34" fill="none" stroke="#64748B" stroke-width="4.5" stroke-linecap="round"/>' +
        '<polygon points="20,34 80,34 72,84 28,84" fill="#3B82F6" stroke="#1D4ED8" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<ellipse cx="50" cy="34" rx="30" ry="7" fill="#93C5FD" stroke="#1D4ED8" stroke-width="3"/>' +
        cuteFace(50, 60, 16)
      )
    },
    bowl: {
      name: 'cái tô',
      svg: svgWrap(
        '<path d="M 14 42 L 86 42 C 84 74 68 82 50 82 C 32 82 16 74 14 42 Z" fill="#F43F5E" stroke="#BE123C" stroke-width="3.5"/>' +
        '<rect x="34" y="80" width="32" height="8" rx="4" fill="#BE123C"/>' +
        '<ellipse cx="50" cy="42" rx="36" ry="9" fill="#FFF1F2" stroke="#BE123C" stroke-width="3"/>' +
        '<path d="M 26 58 Q 50 66 74 58" fill="none" stroke="#FDE047" stroke-width="4" stroke-linecap="round"/>'
      )
    },
    cicada: {
      name: 'con ve',
      svg: svgWrap(
        '<ellipse cx="32" cy="56" rx="14" ry="26" transform="rotate(15 32 56)" fill="#BAE6FD" stroke="#0284C7" stroke-width="2.5" opacity="0.85"/>' +
        '<ellipse cx="68" cy="56" rx="14" ry="26" transform="rotate(-15 68 56)" fill="#BAE6FD" stroke="#0284C7" stroke-width="2.5" opacity="0.85"/>' +
        '<ellipse cx="50" cy="52" rx="16" ry="28" fill="#84CC16" stroke="#4D7C0F" stroke-width="3"/>' +
        '<circle cx="38" cy="30" r="6" fill="#EF4444"/><circle cx="62" cy="30" r="6" fill="#EF4444"/>'
      )
    },
    number3: {
      name: 'số ba',
      svg: svgWrap(
        '<circle cx="50" cy="50" r="40" fill="#FEF3C7" stroke="#F59E0B" stroke-width="4"/>' +
        '<text x="50" y="69" text-anchor="middle" font-family="Andika, sans-serif" font-size="56" font-weight="700" fill="#EA580C">3</text>'
      )
    },
    pumpkin: {
      name: 'quả bí',
      svg: svgWrap(
        '<path d="M 50 24 Q 54 12 62 14" fill="none" stroke="#15803D" stroke-width="6" stroke-linecap="round"/>' +
        '<ellipse cx="32" cy="56" rx="18" ry="28" fill="#F97316" stroke="#C2410C" stroke-width="3"/>' +
        '<ellipse cx="68" cy="56" rx="18" ry="28" fill="#F97316" stroke="#C2410C" stroke-width="3"/>' +
        '<ellipse cx="50" cy="56" rx="20" ry="30" fill="#FB923C" stroke="#C2410C" stroke-width="3"/>' +
        cuteFace(50, 58, 17)
      )
    },
    dad: {
      name: 'bố',
      svg: svgWrap(
        '<circle cx="50" cy="50" r="32" fill="#FDE6D2" stroke="#D97706" stroke-width="3"/>' +
        '<path d="M 20 44 C 20 14 80 14 80 44 Q 65 28 50 32 Q 35 28 20 44 Z" fill="#334155"/>' +
        '<rect x="31" y="45" width="15" height="10" rx="3" fill="none" stroke="#1E293B" stroke-width="3"/>' +
        '<rect x="54" y="45" width="15" height="10" rx="3" fill="none" stroke="#1E293B" stroke-width="3"/>' +
        '<line x1="46" y1="50" x2="54" y2="50" stroke="#1E293B" stroke-width="3"/>' +
        '<path d="M 40 68 Q 50 76 60 68" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>'
      )
    },
    mom: {
      name: 'mẹ',
      svg: svgWrap(
        '<path d="M 16 64 C 14 14 86 14 84 64 L 80 86 L 20 86 Z" fill="#451A03"/>' +
        '<circle cx="50" cy="52" r="28" fill="#FDE6D2"/>' +
        '<path d="M 24 44 Q 50 24 76 44" fill="#451A03"/>' +
        '<circle cx="72" cy="30" r="8" fill="#EC4899"/>' +
        cuteFace(50, 54, 20)
      )
    },
    grandma: {
      name: 'bà',
      svg: svgWrap(
        '<circle cx="50" cy="18" r="12" fill="#CBD5E1" stroke="#64748B" stroke-width="2.5"/>' +
        '<circle cx="50" cy="54" r="30" fill="#FDE6D2" stroke="#94A3B8" stroke-width="3"/>' +
        '<path d="M 20 48 C 22 22 78 22 80 48 Q 62 34 50 36 Q 38 34 20 48 Z" fill="#E2E8F0"/>' +
        '<circle cx="38" cy="52" r="8" fill="none" stroke="#475569" stroke-width="2.5"/>' +
        '<circle cx="62" cy="52" r="8" fill="none" stroke="#475569" stroke-width="2.5"/>' +
        '<path d="M 40 70 Q 50 77 60 70" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/>'
      )
    },
    owl: {
      name: 'cú mèo',
      svg: svgWrap(
        '<ellipse cx="50" cy="56" rx="32" ry="34" fill="#92400E" stroke="#78350F" stroke-width="3"/>' +
        '<ellipse cx="50" cy="66" rx="20" ry="20" fill="#FEF3C7"/>' +
        '<circle cx="36" cy="44" r="13" fill="#FFF" stroke="#78350F" stroke-width="2.5"/>' +
        '<circle cx="64" cy="44" r="13" fill="#FFF" stroke="#78350F" stroke-width="2.5"/>' +
        '<circle cx="37" cy="44" r="6" fill="#1E293B"/><circle cx="63" cy="44" r="6" fill="#1E293B"/>' +
        '<polygon points="45,52 55,52 50,62" fill="#F59E0B"/>'
      )
    },
    cricket: {
      name: 'con dế',
      svg: svgWrap(
        '<ellipse cx="52" cy="58" rx="28" ry="16" fill="#92400E" stroke="#451A03" stroke-width="3"/>' +
        '<circle cx="26" cy="52" r="12" fill="#B45309" stroke="#451A03" stroke-width="3"/>' +
        '<path d="M 20 42 Q 10 22 4 28 M 26 40 Q 22 18 14 22" fill="none" stroke="#451A03" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M 56 54 L 74 34 L 84 68" fill="none" stroke="#78350F" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="22" cy="50" r="3" fill="#FFF"/>'
      )
    },
    wallet: {
      name: 'cái ví',
      svg: svgWrap(
        '<rect x="14" y="28" width="72" height="50" rx="12" fill="#B45309" stroke="#78350F" stroke-width="3.5"/>' +
        '<rect x="54" y="44" width="34" height="18" rx="6" fill="#D97706" stroke="#78350F" stroke-width="3"/>' +
        '<circle cx="64" cy="53" r="4" fill="#FDE047"/>'
      )
    },
    flag: {
      name: 'lá cờ',
      svg: svgWrap(
        '<line x1="20" y1="14" x2="20" y2="90" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>' +
        '<rect x="23" y="18" width="64" height="42" rx="4" fill="#EF4444" stroke="#B91C1C" stroke-width="2.5"/>' +
        '<polygon points="55,26 58,36 69,36 60,42 63,52 55,46 47,52 50,42 41,36 52,36" fill="#FDE047"/>'
      )
    },
    tomato: {
      name: 'quả cà',
      svg: svgWrap(
        '<circle cx="50" cy="58" r="30" fill="#EF4444" stroke="#B91C1C" stroke-width="3"/>' +
        '<path d="M 36 30 Q 50 20 64 30 L 50 38 Z" fill="#22C55E"/>' +
        '<line x1="50" y1="20" x2="50" y2="32" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>' +
        cuteFace(50, 60, 19)
      )
    },
    stork: {
      name: 'con cò',
      svg: svgWrap(
        '<line x1="46" y1="66" x2="46" y2="90" stroke="#F97316" stroke-width="3.5"/>' +
        '<line x1="56" y1="66" x2="62" y2="90" stroke="#F97316" stroke-width="3.5"/>' +
        '<ellipse cx="52" cy="56" rx="22" ry="16" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3"/>' +
        '<path d="M 38 48 Q 30 30 40 22" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round"/>' +
        '<circle cx="40" cy="22" r="9" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2.5"/>' +
        '<polygon points="32,22 14,26 32,28" fill="#F97316"/>' +
        '<circle cx="38" cy="21" r="2.5" fill="#1E293B"/>'
      )
    },
    grass: {
      name: 'bụi cỏ',
      svg: svgWrap(
        '<path d="M 18 82 Q 20 42 32 34 Q 32 60 40 76 Q 44 26 52 18 Q 56 46 60 76 Q 70 42 80 34 Q 82 62 84 82 Z" fill="#22C55E" stroke="#15803D" stroke-width="3" stroke-linejoin="round"/>' +
        '<circle cx="34" cy="68" r="5" fill="#F472B6"/><circle cx="68" cy="66" r="5" fill="#FDE047"/>'
      )
    },
    beak: {
      name: 'mỏ chim',
      svg: svgWrap(
        '<circle cx="58" cy="52" r="26" fill="#38BDF8" stroke="#0284C7" stroke-width="3"/>' +
        '<polygon points="34,46 10,54 34,62" fill="#F59E0B" stroke="#B45309" stroke-width="3" stroke-linejoin="round"/>' +
        '<circle cx="48" cy="46" r="4.5" fill="#1E293B"/><circle cx="47" cy="44.5" r="1.5" fill="#FFF"/>'
      )
    },
    wood: {
      name: 'khúc gỗ',
      svg: svgWrap(
        '<rect x="14" y="34" width="66" height="36" rx="10" fill="#92400E" stroke="#451A03" stroke-width="3.5"/>' +
        '<ellipse cx="78" cy="52" rx="10" ry="18" fill="#FDE68A" stroke="#78350F" stroke-width="3"/>' +
        '<ellipse cx="78" cy="52" rx="4" ry="8" fill="none" stroke="#B45309" stroke-width="2"/>' +
        '<line x1="24" y1="46" x2="58" y2="46" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>' +
        '<line x1="30" y1="58" x2="62" y2="58" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>'
      )
    },
    roots: {
      name: 'rễ cây',
      svg: svgWrap(
        '<rect x="40" y="14" width="20" height="36" rx="4" fill="#92400E"/>' +
        '<path d="M 44 48 Q 34 68 16 82 M 50 48 Q 48 70 46 88 M 56 48 Q 66 68 84 82 M 48 56 Q 36 74 30 86 M 54 56 Q 64 74 70 86" fill="none" stroke="#78350F" stroke-width="5.5" stroke-linecap="round"/>'
      )
    },
    paint: {
      name: 'vẽ tranh',
      svg: svgWrap(
        '<rect x="16" y="18" width="68" height="58" rx="10" fill="#FFFFFF" stroke="#64748B" stroke-width="3.5"/>' +
        '<circle cx="36" cy="36" r="8" fill="#FACC15"/>' +
        '<polygon points="22,68 44,44 64,68" fill="#22C55E"/>' +
        '<polygon points="48,68 66,48 80,68" fill="#16A34A"/>' +
        '<line x1="62" y1="86" x2="86" y2="56" stroke="#EC4899" stroke-width="7" stroke-linecap="round"/>'
      )
    },
    shelf: {
      name: 'kệ sách',
      svg: svgWrap(
        '<rect x="16" y="20" width="68" height="66" rx="6" fill="#FDE68A" stroke="#B45309" stroke-width="4"/>' +
        '<line x1="16" y1="52" x2="84" y2="52" stroke="#B45309" stroke-width="4"/>' +
        '<rect x="24" y="28" width="12" height="22" fill="#EF4444"/><rect x="38" y="26" width="12" height="24" fill="#3B82F6"/><rect x="52" y="30" width="12" height="20" fill="#22C55E"/>' +
        '<rect x="28" y="58" width="14" height="24" fill="#A855F7"/><rect x="46" y="60" width="14" height="22" fill="#F97316"/>'
      )
    },
    vase: {
      name: 'lọ hoa',
      svg: svgWrap(
        '<path d="M 38 26 L 62 26 L 56 42 C 74 52 72 86 50 86 C 28 86 26 52 44 42 Z" fill="#38BDF8" stroke="#0284C7" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<circle cx="50" cy="18" r="7" fill="#F43F5E"/><circle cx="38" cy="20" r="6" fill="#FACC15"/><circle cx="62" cy="20" r="6" fill="#EC4899"/>'
      )
    },
    bud: {
      name: 'nụ hoa',
      svg: svgWrap(
        '<line x1="50" y1="56" x2="50" y2="88" stroke="#16A34A" stroke-width="6" stroke-linecap="round"/>' +
        '<ellipse cx="36" cy="72" rx="12" ry="6" transform="rotate(-25 36 72)" fill="#22C55E"/>' +
        '<path d="M 50 18 C 32 30 34 58 50 62 C 66 58 68 30 50 18 Z" fill="#FB7185" stroke="#E11D48" stroke-width="3"/>' +
        '<path d="M 36 52 Q 50 68 64 52" fill="#22C55E"/>'
      )
    },
    brush: {
      name: 'cây cọ',
      svg: svgWrap(
        '<line x1="22" y1="82" x2="64" y2="40" stroke="#F59E0B" stroke-width="9" stroke-linecap="round"/>' +
        '<rect x="57" y="31" width="14" height="10" transform="rotate(-45 64 36)" fill="#94A3B8"/>' +
        '<path d="M 64 30 C 72 14 86 14 86 26 C 84 36 74 38 64 30 Z" fill="#EF4444"/>'
      )
    },
    ladybug: {
      name: 'con bọ',
      svg: svgWrap(
        '<circle cx="50" cy="28" r="14" fill="#1E293B"/>' +
        '<ellipse cx="50" cy="58" rx="28" ry="26" fill="#EF4444" stroke="#991B1B" stroke-width="3"/>' +
        '<line x1="50" y1="34" x2="50" y2="84" stroke="#1E293B" stroke-width="3.5"/>' +
        '<circle cx="36" cy="50" r="5" fill="#1E293B"/><circle cx="64" cy="50" r="5" fill="#1E293B"/>' +
        '<circle cx="38" cy="68" r="4.5" fill="#1E293B"/><circle cx="62" cy="68" r="4.5" fill="#1E293B"/>'
      )
    },
    // Sticker extras
    pencil: {
      name: 'bút chì',
      svg: svgWrap(
        '<g transform="rotate(35 50 50)">' +
        '  <rect x="40" y="16" width="20" height="56" rx="4" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>' +
        '  <rect x="40" y="14" width="20" height="12" rx="4" fill="#FB7185"/>' +
        '  <polygon points="40,72 60,72 50,90" fill="#FDE68A" stroke="#CA8A04" stroke-width="2.5"/>' +
        '  <polygon points="46,83 54,83 50,90" fill="#1E293B"/>' +
        '</g>'
      )
    },
    star: {
      name: 'ngôi sao',
      svg: svgWrap(
        '<polygon points="50,10 61,36 90,38 68,57 74,86 50,71 26,86 32,57 10,38 39,36" fill="#FACC15" stroke="#EA580C" stroke-width="3.5" stroke-linejoin="round"/>' +
        cuteFace(50, 52, 17)
      )
    },
    giraffe: {
      name: 'hươu cao cổ',
      svg: svgWrap(
        '<rect x="40" y="34" width="20" height="54" rx="8" fill="#FACC15" stroke="#CA8A04" stroke-width="2.5"/>' +
        '<circle cx="50" cy="30" r="18" fill="#FDE047" stroke="#CA8A04" stroke-width="2.5"/>' +
        '<line x1="42" y1="14" x2="40" y2="6" stroke="#92400E" stroke-width="4" stroke-linecap="round"/>' +
        '<line x1="58" y1="14" x2="60" y2="6" stroke="#92400E" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="48" cy="58" r="5" fill="#B45309"/><circle cx="54" cy="74" r="4.5" fill="#B45309"/>' +
        cuteFace(50, 31, 14)
      )
    },
    bird: {
      name: 'chim sẻ',
      svg: svgWrap(
        '<ellipse cx="52" cy="56" rx="28" ry="22" fill="#38BDF8" stroke="#0284C7" stroke-width="3"/>' +
        '<ellipse cx="56" cy="60" rx="14" ry="10" fill="#7DD3FC"/>' +
        '<polygon points="24,52 12,56 24,62" fill="#F59E0B"/>' +
        cuteFace(42, 50, 14)
      )
    },
    butterfly: {
      name: 'bướm xinh',
      svg: svgWrap(
        '<ellipse cx="30" cy="40" rx="20" ry="16" fill="#F472B6" stroke="#DB2777" stroke-width="3"/>' +
        '<ellipse cx="70" cy="40" rx="20" ry="16" fill="#F472B6" stroke="#DB2777" stroke-width="3"/>' +
        '<ellipse cx="34" cy="64" rx="15" ry="13" fill="#C084FC" stroke="#9333EA" stroke-width="3"/>' +
        '<ellipse cx="66" cy="64" rx="15" ry="13" fill="#C084FC" stroke="#9333EA" stroke-width="3"/>' +
        '<rect x="45" y="28" width="10" height="48" rx="5" fill="#1E293B"/>'
      )
    },
    elephant: {
      name: 'voi con',
      svg: svgWrap(
        '<ellipse cx="20" cy="50" rx="14" ry="20" fill="#93C5FD" stroke="#3B82F6" stroke-width="3"/>' +
        '<ellipse cx="80" cy="50" rx="14" ry="20" fill="#93C5FD" stroke="#3B82F6" stroke-width="3"/>' +
        '<circle cx="50" cy="50" r="28" fill="#60A5FA" stroke="#2563EB" stroke-width="3"/>' +
        '<path d="M 50 56 Q 50 82 64 78" fill="none" stroke="#60A5FA" stroke-width="11" stroke-linecap="round"/>' +
        cuteFace(50, 48, 19)
      )
    },
    sun: {
      name: 'mặt trời',
      svg: svgWrap(
        '<circle cx="50" cy="50" r="26" fill="#FACC15" stroke="#F59E0B" stroke-width="4"/>' +
        '<path d="M 50 10 L 50 18 M 50 82 L 50 90 M 10 50 L 18 50 M 82 50 L 90 50 M 22 22 L 28 28 M 72 72 L 78 78 M 78 22 L 72 28 M 28 72 L 22 78" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>' +
        cuteFace(50, 50, 18)
      )
    },
    rainbow: {
      name: 'cầu vồng',
      svg: svgWrap(
        '<path d="M 14 70 A 36 36 0 0 1 86 70" fill="none" stroke="#EF4444" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M 22 70 A 28 28 0 0 1 78 70" fill="none" stroke="#FACC15" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M 30 70 A 20 20 0 0 1 70 70" fill="none" stroke="#22C55E" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M 38 70 A 12 12 0 0 1 62 70" fill="none" stroke="#3B82F6" stroke-width="8" stroke-linecap="round"/>' +
        '<circle cx="20" cy="74" r="10" fill="#FFF"/><circle cx="80" cy="74" r="10" fill="#FFF"/>'
      )
    },
    crown: {
      name: 'vương miện',
      svg: svgWrap(
        '<polygon points="14,72 18,32 38,52 50,24 62,52 82,32 86,72" fill="#FACC15" stroke="#CA8A04" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<rect x="14" y="68" width="72" height="12" rx="4" fill="#F59E0B" stroke="#CA8A04" stroke-width="3"/>' +
        '<circle cx="50" cy="54" r="5.5" fill="#EF4444"/><circle cx="30" cy="58" r="4" fill="#3B82F6"/><circle cx="70" cy="58" r="4" fill="#22C55E"/>'
      )
    },

    // ===== BỔ SUNG KHO SVG LỚP 1 (CHẶNG 3) =====
    dog: {
      name: 'con chó',
      svg: svgWrap(
        '<ellipse cx="21" cy="52" rx="11" ry="20" transform="rotate(14 21 52)" fill="#A0522D"/>' +
        '<ellipse cx="79" cy="52" rx="11" ry="20" transform="rotate(-14 79 52)" fill="#A0522D"/>' +
        '<circle cx="50" cy="54" r="31" fill="#F0C27B" stroke="#B45309" stroke-width="2.5"/>' +
        '<ellipse cx="50" cy="64" rx="13" ry="10" fill="#FFF3E0"/>' +
        '<ellipse cx="50" cy="60" rx="6" ry="4.2" fill="#3E2723"/>' +
        cuteFace(50, 54, 23)
      )
    },
    house: {
      name: 'ngôi nhà',
      svg: svgWrap(
        '<polygon points="12,50 50,16 88,50" fill="#EF4444" stroke="#B91C1C" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<rect x="20" y="48" width="60" height="40" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="3"/>' +
        '<rect x="42" y="60" width="16" height="28" rx="3" fill="#B45309"/>' +
        '<rect x="26" y="58" width="12" height="12" rx="2" fill="#7DD3FC" stroke="#0284C7" stroke-width="2"/>' +
        '<rect x="62" y="58" width="12" height="12" rx="2" fill="#7DD3FC" stroke="#0284C7" stroke-width="2"/>'
      )
    },
    horse: {
      name: 'con ngựa',
      svg: svgWrap(
        '<polygon points="28,28 24,10 40,22" fill="#92400E"/><polygon points="72,28 76,10 60,22" fill="#92400E"/>' +
        '<path d="M 38 16 Q 50 6 62 18" fill="none" stroke="#451A03" stroke-width="8" stroke-linecap="round"/>' +
        '<rect x="28" y="24" width="44" height="58" rx="20" fill="#B45309" stroke="#78350F" stroke-width="3"/>' +
        '<ellipse cx="50" cy="70" rx="20" ry="14" fill="#FDE68A"/>' +
        '<circle cx="42" cy="68" r="3" fill="#78350F"/><circle cx="58" cy="68" r="3" fill="#78350F"/>' +
        '<circle cx="38" cy="46" r="4" fill="#1E293B"/><circle cx="62" cy="46" r="4" fill="#1E293B"/>'
      )
    },
    calf: {
      name: 'con nghé',
      svg: svgWrap(
        '<ellipse cx="20" cy="42" rx="12" ry="6" transform="rotate(-15 20 42)" fill="#64748B"/>' +
        '<ellipse cx="80" cy="42" rx="12" ry="6" transform="rotate(15 80 42)" fill="#64748B"/>' +
        '<rect x="26" y="28" width="48" height="54" rx="22" fill="#64748B" stroke="#334155" stroke-width="3"/>' +
        '<ellipse cx="50" cy="68" rx="20" ry="13" fill="#CBD5E1"/>' +
        '<circle cx="43" cy="67" r="3" fill="#334155"/><circle cx="57" cy="67" r="3" fill="#334155"/>' +
        cuteFace(50, 48, 20)
      )
    },
    street: {
      name: 'con phố',
      svg: svgWrap(
        '<rect x="10" y="34" width="26" height="40" rx="4" fill="#FB923C" stroke="#C2410C" stroke-width="2.5"/>' +
        '<rect x="37" y="18" width="26" height="56" rx="4" fill="#38BDF8" stroke="#0284C7" stroke-width="2.5"/>' +
        '<rect x="64" y="28" width="26" height="46" rx="4" fill="#F472B6" stroke="#BE185D" stroke-width="2.5"/>' +
        '<rect x="16" y="42" width="14" height="10" fill="#FEF08A"/><rect x="43" y="28" width="14" height="10" fill="#FEF08A"/><rect x="70" y="38" width="14" height="10" fill="#FEF08A"/>' +
        '<rect x="6" y="72" width="88" height="16" rx="4" fill="#475569"/>' +
        '<line x1="16" y1="80" x2="84" y2="80" stroke="#FDE047" stroke-width="3" stroke-dasharray="10,8"/>'
      )
    },
    monkey: {
      name: 'con khỉ',
      svg: svgWrap(
        '<circle cx="18" cy="52" r="11" fill="#92400E"/><circle cx="82" cy="52" r="11" fill="#92400E"/>' +
        '<circle cx="18" cy="52" r="6" fill="#FDE68A"/><circle cx="82" cy="52" r="6" fill="#FDE68A"/>' +
        '<circle cx="50" cy="52" r="31" fill="#92400E"/>' +
        '<ellipse cx="50" cy="62" rx="24" ry="18" fill="#FDE68A"/>' +
        '<circle cx="38" cy="44" r="12" fill="#FDE68A"/><circle cx="62" cy="44" r="12" fill="#FDE68A"/>' +
        cuteFace(50, 50, 22)
      )
    },
    chair: {
      name: 'cái ghế',
      svg: svgWrap(
        '<rect x="26" y="16" width="48" height="34" rx="6" fill="#D97706" stroke="#78350F" stroke-width="3.5"/>' +
        '<rect x="20" y="48" width="60" height="12" rx="5" fill="#F59E0B" stroke="#78350F" stroke-width="3.5"/>' +
        '<line x1="28" y1="60" x2="28" y2="88" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>' +
        '<line x1="72" y1="60" x2="72" y2="88" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>'
      )
    },
    flowerbasket: {
      name: 'giỏ hoa',
      svg: svgWrap(
        '<path d="M 28 46 Q 50 10 72 46" fill="none" stroke="#B45309" stroke-width="5"/>' +
        '<circle cx="38" cy="40" r="10" fill="#F43F5E"/><circle cx="50" cy="34" r="11" fill="#FACC15"/><circle cx="62" cy="40" r="10" fill="#EC4899"/>' +
        '<polygon points="18,46 82,46 72,84 28,84" fill="#F59E0B" stroke="#B45309" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<line x1="24" y1="64" x2="76" y2="64" stroke="#B45309" stroke-width="3"/>'
      )
    },
    corn: {
      name: 'bắp ngô',
      svg: svgWrap(
        '<ellipse cx="50" cy="48" rx="20" ry="34" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>' +
        '<line x1="36" y1="32" x2="64" y2="32" stroke="#EAB308" stroke-width="2.5"/>' +
        '<line x1="32" y1="46" x2="68" y2="46" stroke="#EAB308" stroke-width="2.5"/>' +
        '<line x1="34" y1="60" x2="66" y2="60" stroke="#EAB308" stroke-width="2.5"/>' +
        '<path d="M 24 48 Q 30 82 50 88 Q 34 72 24 48 Z" fill="#22C55E" stroke="#15803D" stroke-width="2.5"/>' +
        '<path d="M 76 48 Q 70 82 50 88 Q 66 72 76 48 Z" fill="#22C55E" stroke="#15803D" stroke-width="2.5"/>'
      )
    },
    orange: {
      name: 'quả cam',
      svg: svgWrap(
        '<ellipse cx="60" cy="18" rx="11" ry="6" transform="rotate(-20 60 18)" fill="#22C55E"/>' +
        '<circle cx="50" cy="56" r="32" fill="#FF9F1A" stroke="#EA580C" stroke-width="3"/>' +
        cuteFace(50, 58, 22)
      )
    },
    lemon: {
      name: 'quả chanh',
      svg: svgWrap(
        '<ellipse cx="62" cy="22" rx="10" ry="5" transform="rotate(-20 62 22)" fill="#16A34A"/>' +
        '<ellipse cx="50" cy="56" rx="34" ry="26" fill="#A3E635" stroke="#4D7C0F" stroke-width="3.5"/>' +
        cuteFace(50, 56, 20)
      )
    },
    duck: {
      name: 'con vịt',
      svg: svgWrap(
        '<ellipse cx="52" cy="64" rx="28" ry="20" fill="#FDE047" stroke="#CA8A04" stroke-width="3"/>' +
        '<circle cx="38" cy="36" r="18" fill="#FDE047" stroke="#CA8A04" stroke-width="3"/>' +
        '<polygon points="22,36 8,42 22,46" fill="#F97316"/>' +
        '<circle cx="34" cy="33" r="3.5" fill="#1E293B"/>'
      )
    },
    conicalhat: {
      name: 'cái nón',
      svg: svgWrap(
        '<polygon points="50,18 10,74 90,74" fill="#FDE68A" stroke="#B45309" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<path d="M 32 74 Q 50 92 68 74" fill="none" stroke="#EC4899" stroke-width="4" stroke-linecap="round"/>' +
        '<line x1="28" y1="50" x2="72" y2="50" stroke="#D97706" stroke-width="2"/>' +
        '<line x1="18" y1="64" x2="82" y2="64" stroke="#D97706" stroke-width="2"/>'
      )
    },
    cloud: {
      name: 'đám mây',
      svg: svgWrap(
        '<circle cx="32" cy="56" r="18" fill="#E0F2FE" stroke="#38BDF8" stroke-width="3"/>' +
        '<circle cx="52" cy="44" r="22" fill="#E0F2FE" stroke="#38BDF8" stroke-width="3"/>' +
        '<circle cx="70" cy="56" r="16" fill="#E0F2FE" stroke="#38BDF8" stroke-width="3"/>' +
        '<rect x="30" y="54" width="42" height="20" fill="#E0F2FE"/>' +
        cuteFace(50, 56, 17)
      )
    },
    flower: {
      name: 'bông hoa',
      svg: svgWrap(
        '<circle cx="50" cy="24" r="15" fill="#F472B6"/><circle cx="74" cy="42" r="15" fill="#F472B6"/>' +
        '<circle cx="65" cy="70" r="15" fill="#F472B6"/><circle cx="35" cy="70" r="15" fill="#F472B6"/>' +
        '<circle cx="26" cy="42" r="15" fill="#F472B6"/>' +
        '<circle cx="50" cy="50" r="18" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>' +
        cuteFace(50, 50, 14)
      )
    },
    speaker: {
      name: 'cái loa',
      svg: svgWrap(
        '<polygon points="18,40 42,40 68,20 68,80 42,60 18,60" fill="#3B82F6" stroke="#1D4ED8" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<path d="M 76 36 Q 88 50 76 64 M 82 26 Q 98 50 82 74" fill="none" stroke="#F59E0B" stroke-width="4.5" stroke-linecap="round"/>'
      )
    },
    crab: {
      name: 'con cua',
      svg: svgWrap(
        '<circle cx="22" cy="28" r="11" fill="#EF4444"/><circle cx="78" cy="28" r="11" fill="#EF4444"/>' +
        '<line x1="28" y1="36" x2="34" y2="48" stroke="#EF4444" stroke-width="6"/>' +
        '<line x1="72" y1="36" x2="66" y2="48" stroke="#EF4444" stroke-width="6"/>' +
        '<ellipse cx="50" cy="60" rx="32" ry="24" fill="#FF4757" stroke="#B91C1C" stroke-width="2.5"/>' +
        cuteFace(50, 60, 21)
      )
    },
    coconut: {
      name: 'quả dừa',
      svg: svgWrap(
        '<circle cx="50" cy="54" r="32" fill="#22C55E" stroke="#15803D" stroke-width="3.5"/>' +
        '<ellipse cx="50" cy="30" rx="18" ry="8" fill="#FEFCE8" stroke="#15803D" stroke-width="3"/>' +
        '<line x1="54" y1="30" x2="68" y2="10" stroke="#EF4444" stroke-width="5" stroke-linecap="round"/>' +
        cuteFace(50, 60, 20)
      )
    },
    fire: {
      name: 'ngọn lửa',
      svg: svgWrap(
        '<path d="M 50 12 C 74 34 82 60 72 78 C 62 90 38 90 28 78 C 18 60 28 38 50 12 Z" fill="#F97316" stroke="#EA580C" stroke-width="3"/>' +
        '<path d="M 50 38 C 64 52 66 72 50 82 C 34 72 36 52 50 38 Z" fill="#FACC15"/>'
      )
    },
    banana: {
      name: 'quả chuối',
      svg: svgWrap(
        '<path d="M 24 72 C 36 86 72 80 82 44 C 86 30 78 18 72 18 C 68 18 68 26 64 38 C 56 58 38 66 24 66 C 18 66 18 68 24 72 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="3"/>' +
        cuteFace(58, 56, 16)
      )
    },
    ship: {
      name: 'thuyền buồm',
      svg: svgWrap(
        '<line x1="48" y1="16" x2="48" y2="58" stroke="#8D5524" stroke-width="5" stroke-linecap="round"/>' +
        '<polygon points="50,18 80,52 50,52" fill="#FF6B81"/>' +
        '<polygon points="46,24 22,52 46,52" fill="#FFD32A"/>' +
        '<path d="M 14 58 L 86 58 L 74 82 L 26 82 Z" fill="#3498DB"/>' +
        cuteFace(50, 72, 13)
      )
    },
    ant: {
      name: 'con kiến',
      svg: svgWrap(
        '<circle cx="28" cy="54" r="14" fill="#991B1B"/>' +
        '<circle cx="52" cy="58" r="12" fill="#B91C1C"/>' +
        '<ellipse cx="74" cy="56" rx="16" ry="13" fill="#991B1B"/>' +
        '<line x1="22" y1="42" x2="14" y2="28" stroke="#7F1D1D" stroke-width="3" stroke-linecap="round"/>' +
        '<line x1="30" y1="40" x2="26" y2="26" stroke="#7F1D1D" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="24" cy="52" r="3" fill="#FFF"/>'
      )
    },
    bell: {
      name: 'cái chuông',
      svg: svgWrap(
        '<circle cx="50" cy="80" r="9" fill="#B45309"/>' +
        '<path d="M 50 18 C 30 18 24 44 18 70 L 82 70 C 76 44 70 18 50 18 Z" fill="#FACC15" stroke="#CA8A04" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<rect x="14" y="68" width="72" height="9" rx="4.5" fill="#F59E0B" stroke="#CA8A04" stroke-width="3"/>'
      )
    },
    buffalo: {
      name: 'con trâu',
      svg: svgWrap(
        '<path d="M 28 32 Q 6 24 14 10 Q 22 22 36 26" fill="#1E293B"/>' +
        '<path d="M 72 32 Q 94 24 86 10 Q 78 22 64 26" fill="#1E293B"/>' +
        '<rect x="24" y="26" width="52" height="56" rx="22" fill="#475569" stroke="#1E293B" stroke-width="3"/>' +
        '<ellipse cx="50" cy="68" rx="22" ry="13" fill="#94A3B8"/>' +
        '<circle cx="42" cy="67" r="3.2" fill="#1E293B"/><circle cx="58" cy="67" r="3.2" fill="#1E293B"/>' +
        '<circle cx="38" cy="48" r="4" fill="#FFF"/><circle cx="62" cy="48" r="4" fill="#FFF"/>' +
        '<circle cx="38" cy="48" r="2" fill="#1E293B"/><circle cx="62" cy="48" r="2" fill="#1E293B"/>'
      )
    },
    book: {
      name: 'quyển sách',
      svg: svgWrap(
        '<path d="M 14 26 Q 32 18 50 28 Q 68 18 86 26 L 86 78 Q 68 70 50 80 Q 32 70 14 78 Z" fill="#FFFFFF" stroke="#3B82F6" stroke-width="4" stroke-linejoin="round"/>' +
        '<line x1="50" y1="28" x2="50" y2="80" stroke="#3B82F6" stroke-width="3.5"/>' +
        '<line x1="22" y1="42" x2="42" y2="42" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>' +
        '<line x1="22" y1="54" x2="42" y2="54" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>' +
        '<line x1="58" y1="42" x2="78" y2="42" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>' +
        '<line x1="58" y1="54" x2="78" y2="54" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>'
      )
    }
  };

  var THEMES = [
    { id: 'animals', name: 'Rừng Động Vật', shortName: 'Động vật', bgImage: 'assets/images/bg_animals.jpg', iconId: 'lion' },
    { id: 'fruits', name: 'Vườn Hoa Quả', shortName: 'Hoa quả', bgImage: 'assets/images/bg_fruits.jpg', iconId: 'strawberry' },
    { id: 'vehicles', name: 'Thành Phố Xe Cộ', shortName: 'Xe cộ', bgImage: 'assets/images/bg_vehicles.jpg', iconId: 'car' },
    { id: 'dinosaurs', name: 'Công Viên Khủng Long', shortName: 'Khủng long', bgImage: 'assets/images/bg_dinosaurs.jpg', iconId: 'trex' },
    { id: 'ocean', name: 'Đại Dương Kỳ Diệu', shortName: 'Đại dương', bgImage: 'assets/images/bg_ocean.jpg', iconId: 'whale' },
    { id: 'sweets', name: 'Tiệm Bánh Kẹo', shortName: 'Bánh kẹo', bgImage: 'assets/images/bg_sweets.jpg', iconId: 'cupcake' }
  ];

  // 18 Hình dán hoàn toàn mới theo chủ đề Tiếng Việt
  var STICKERS = [
    { id: 'vst_owl', title: 'Cú Mèo Đọc Sách', itemId: 'owl', color: '#FEF3C7' },
    { id: 'vst_pencil', title: 'Bút Chì Thần Kỳ', itemId: 'pencil', color: '#FFEAA7' },
    { id: 'vst_star', title: 'Ngôi Sao Chăm Chỉ', itemId: 'star', color: '#FEF9C3' },
    { id: 'vst_bee', title: 'Ong Vàng Chăm Học', itemId: 'bee', color: '#FEF08A' },
    { id: 'vst_bunny', title: 'Thỏ Ngọc Kể Chuyện', itemId: 'bunny', color: '#FCE7F3' },
    { id: 'vst_giraffe', title: 'Hươu Cao Cổ Thuộc Thơ', itemId: 'giraffe', color: '#FFEDD5' },
    { id: 'vst_bird', title: 'Chim Sẻ Hát Hay', itemId: 'bird', color: '#E0F2FE' },
    { id: 'vst_butterfly', title: 'Bướm Xinh Ghép Vần', itemId: 'butterfly', color: '#F3E8FF' },
    { id: 'vst_elephant', title: 'Voi Con Viết Đẹp', itemId: 'elephant', color: '#DBEAFE' },
    { id: 'vst_bear', title: 'Gấu Con Đánh Vần', itemId: 'panda', color: '#E0F7FA' },
    { id: 'vst_cat', title: 'Mèo Mướp Yêu Chữ', itemId: 'cat', color: '#FFEDD5' },
    { id: 'vst_turtle', title: 'Rùa Con Kiên Trì', itemId: 'turtle', color: '#DCFCE7' },
    { id: 'vst_whale', title: 'Cá Voi Thông Thái', itemId: 'whale', color: '#DBEAFE' },
    { id: 'vst_dino', title: 'Khủng Long Đọc Giỏi', itemId: 'trex', color: '#D1FAE5' },
    { id: 'vst_rocket', title: 'Tên Lửa Chữ Cái', itemId: 'rocket', color: '#E0E7FF' },
    { id: 'vst_sun', title: 'Mặt Trời Tỏa Sáng', itemId: 'sun', color: '#FEF3C7' },
    { id: 'vst_rainbow', title: 'Cầu Vồng Dấu Thanh', itemId: 'rainbow', color: '#FCE7F3' },
    { id: 'vst_crown', title: 'Vương Miện Trạng Nguyên Nhí', itemId: 'crown', color: '#FEF08A' }
  ];

  function getThemeById(id) {
    for (var i = 0; i < THEMES.length; i++) {
      if (THEMES[i].id === id) return THEMES[i];
    }
    return THEMES[0];
  }

  function getItem(itemId) {
    return ITEMS[itemId] || ITEMS.owl;
  }

  global.VietThemes = {
    THEMES: THEMES,
    ITEMS: ITEMS,
    STICKERS: STICKERS,
    getThemeById: getThemeById,
    getItem: getItem
  };
})(window);
