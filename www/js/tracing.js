/**
 * tracing.js — Bảng tập tô 10 Nét Cơ Bản & 29 Chữ Cái Thường chuẩn Tiểu học (Font Andika đứng)
 * - 4 tầm ô ly chuẩn: Trần (0.16) • Thân chữ (0.42) • Mặt đất đậm (0.68) • Đáy chữ thòng (0.90)
 * - 3 loại nét thông minh: 'path' (nét chính), 'short_mark' (mũ/râu/gạch ngang), 'dot' (dấu chấm chữ i chạm nổ)
 * - Khóa cuộn hoàn toàn trên iPadOS 15 ({ passive: false } + touch-action: none) + Chấm đỏ chạy mẫu tự động
 */
(function (global) {
  'use strict';

  var Y_TOP = 0.16;
  var Y_MID = 0.42;
  var Y_BASE = 0.68;
  var Y_DESC = 0.90;

  function linePts(x1, y1, x2, y2, steps) {
    var pts = [];
    for (var i = 0; i <= steps; i++) {
      var t = i / steps;
      pts.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t]);
    }
    return pts;
  }

  function arcPts(cx, cy, rx, ry, startDeg, endDeg, steps) {
    var pts = [];
    for (var i = 0; i <= steps; i++) {
      var a = (startDeg + (endDeg - startDeg) * (i / steps)) * Math.PI / 180;
      pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    return pts;
  }

  function quadPts(x0, y0, cx, cy, x1, y1, steps) {
    var pts = [];
    for (var i = 0; i <= steps; i++) {
      var t = i / steps;
      var u = 1 - t;
      pts.push([
        u * u * x0 + 2 * u * t * cx + t * t * x1,
        u * u * y0 + 2 * u * t * cy + t * t * y1
      ]);
    }
    return pts;
  }

  function S(pts, type) {
    return { type: type || 'path', pts: pts };
  }

  // ==================== 10 NÉT CƠ BẢN TIỀN TIỂU HỌC ====================
  var BASIC_STROKES = [
    {
      id: 'net_thang', label: 'Nét sổ thẳng', glyph: '|', audioKey: 'tb_thang',
      strokes: [S(linePts(0.50, 0.22, 0.50, 0.78, 18))]
    },
    {
      id: 'net_ngang', label: 'Nét nằm ngang', glyph: '—', audioKey: 'tb_ngang',
      strokes: [S(linePts(0.20, 0.50, 0.80, 0.50, 18))]
    },
    {
      id: 'net_xien_phai', label: 'Nét xiên phải', glyph: '/', audioKey: 'tb_xien_phai',
      strokes: [S(linePts(0.66, 0.22, 0.34, 0.78, 18))]
    },
    {
      id: 'net_xien_trai', label: 'Nét xiên trái', glyph: '\\', audioKey: 'tb_xien_trai',
      strokes: [S(linePts(0.34, 0.22, 0.66, 0.78, 18))]
    },
    {
      id: 'net_cong_hp', label: 'Cong hở phải', glyph: 'c', audioKey: 'tb_cong_hp',
      strokes: [S(arcPts(0.54, 0.50, 0.24, 0.26, -45, -315, 22))]
    },
    {
      id: 'net_cong_ht', label: 'Cong hở trái', glyph: 'ɔ', audioKey: 'tb_cong_ht',
      strokes: [S(arcPts(0.46, 0.50, 0.24, 0.26, -135, 135, 22))]
    },
    {
      id: 'net_cong_kin', label: 'Nét cong kín', glyph: 'o', audioKey: 'tb_cong_kin',
      strokes: [S(arcPts(0.50, 0.50, 0.24, 0.26, -60, -420, 28))]
    },
    {
      id: 'net_moc_xuoi', label: 'Nét móc xuôi', glyph: '∩', audioKey: 'tb_moc_xuoi',
      strokes: [
        S(arcPts(0.46, 0.42, 0.16, 0.16, 180, 360, 12).concat(linePts(0.62, 0.42, 0.62, 0.78, 14).slice(1)))
      ]
    },
    {
      id: 'net_moc_nguoc', label: 'Nét móc ngược', glyph: '∪', audioKey: 'tb_moc_nguoc',
      strokes: [
        S(linePts(0.38, 0.24, 0.38, 0.62, 14).concat(arcPts(0.52, 0.62, 0.14, 0.15, 180, 25, 12).slice(1)))
      ]
    },
    {
      id: 'net_moc_2dau', label: 'Móc hai đầu', glyph: '∿', audioKey: 'tb_moc_2dau',
      strokes: [
        S(
          arcPts(0.38, 0.40, 0.14, 0.14, 180, 360, 10)
            .concat(linePts(0.52, 0.40, 0.52, 0.62, 10).slice(1))
            .concat(arcPts(0.64, 0.62, 0.12, 0.14, 180, 20, 10).slice(1))
        )
      ]
    }
  ];

  // ==================== DẤU PHỤ TÁI SỬ DỤNG ====================
  function hatMark(cx, topY) {
    return S(
      linePts(cx - 0.11, topY + 0.08, cx, topY, 6)
        .concat(linePts(cx, topY, cx + 0.11, topY + 0.08, 6).slice(1)),
      'short_mark'
    );
  }
  function breveMark(cx, cy) {
    return S(arcPts(cx, cy, 0.11, 0.075, 15, 165, 10).reverse(), 'short_mark');
  }
  function hornMark(cx, cy) {
    return S(arcPts(cx, cy, 0.075, 0.075, -120, 80, 10), 'short_mark');
  }

  // ==================== 29 CHỮ CÁI IN THƯỜNG TRÒN NÉT ĐỨNG (ANDIKA) ====================
  var STEM_A = [
    S(arcPts(0.47, 0.55, 0.17, 0.13, -35, -325, 22)),
    S(linePts(0.62, Y_MID, 0.62, Y_BASE, 14))
  ];
  var STEM_D = [
    S(arcPts(0.46, 0.55, 0.17, 0.13, -35, -325, 22)),
    S(linePts(0.62, Y_TOP, 0.62, Y_BASE, 18))
  ];
  var STEM_E = [
    S(linePts(0.34, 0.55, 0.66, 0.55, 10).concat(arcPts(0.50, 0.55, 0.17, 0.13, 0, -320, 22).slice(1)))
  ];
  var STEM_O = [
    S(arcPts(0.50, 0.55, 0.18, 0.13, -60, -420, 26))
  ];
  var STEM_U = [
    S(linePts(0.34, Y_MID, 0.34, 0.57, 10).concat(arcPts(0.48, 0.57, 0.14, 0.11, 180, 0, 12).slice(1))),
    S(linePts(0.62, Y_MID, 0.62, Y_BASE, 14))
  ];

  var LOWER_LETTERS = {
    a: STEM_A,
    'ă': STEM_A.concat([breveMark(0.50, 0.27)]),
    'â': STEM_A.concat([hatMark(0.50, 0.24)]),
    b: [
      S(linePts(0.36, Y_TOP, 0.36, Y_BASE, 18)),
      S(arcPts(0.50, 0.55, 0.16, 0.13, 180, -180, 22))
    ],
    c: [
      S(arcPts(0.52, 0.55, 0.18, 0.13, -40, -320, 22))
    ],
    d: STEM_D,
    'đ': STEM_D.concat([S(linePts(0.49, 0.27, 0.74, 0.27, 10), 'short_mark')]),
    e: STEM_E,
    'ê': STEM_E.concat([hatMark(0.50, 0.24)]),
    g: [
      S(arcPts(0.46, 0.55, 0.16, 0.13, -35, -325, 22)),
      S(linePts(0.62, Y_MID, 0.62, 0.78, 14).concat(arcPts(0.47, 0.78, 0.15, 0.11, 0, 155, 14).slice(1)))
    ],
    h: [
      S(linePts(0.34, Y_TOP, 0.34, Y_BASE, 18)),
      S(arcPts(0.49, 0.54, 0.15, 0.12, 180, 360, 12).concat(linePts(0.64, 0.54, 0.64, Y_BASE, 10).slice(1)))
    ],
    i: [
      S(linePts(0.50, Y_MID, 0.50, Y_BASE, 14)),
      S([[0.50, 0.29]], 'dot')
    ],
    k: [
      S(linePts(0.36, Y_TOP, 0.36, Y_BASE, 18)),
      S(linePts(0.64, Y_MID, 0.38, 0.56, 12)),
      S(linePts(0.44, 0.53, 0.65, Y_BASE, 12))
    ],
    l: [
      S(linePts(0.50, Y_TOP, 0.50, Y_BASE, 18))
    ],
    m: [
      S(linePts(0.24, Y_MID, 0.24, Y_BASE, 14)),
      S(arcPts(0.37, 0.53, 0.13, 0.11, 180, 360, 10).concat(linePts(0.50, 0.53, 0.50, Y_BASE, 10).slice(1))),
      S(arcPts(0.63, 0.53, 0.13, 0.11, 180, 360, 10).concat(linePts(0.76, 0.53, 0.76, Y_BASE, 10).slice(1)))
    ],
    n: [
      S(linePts(0.34, Y_MID, 0.34, Y_BASE, 14)),
      S(arcPts(0.49, 0.53, 0.15, 0.11, 180, 360, 12).concat(linePts(0.64, 0.53, 0.64, Y_BASE, 10).slice(1)))
    ],
    o: STEM_O,
    'ô': STEM_O.concat([hatMark(0.50, 0.24)]),
    'ơ': STEM_O.concat([hornMark(0.69, 0.43)]),
    p: [
      S(linePts(0.36, Y_MID, 0.36, Y_DESC, 18)),
      S(arcPts(0.50, 0.55, 0.16, 0.13, 180, -180, 22))
    ],
    q: [
      S(arcPts(0.46, 0.55, 0.16, 0.13, -35, -325, 22)),
      S(linePts(0.62, Y_MID, 0.62, Y_DESC, 18))
    ],
    r: [
      S(linePts(0.38, Y_MID, 0.38, Y_BASE, 14)),
      S(arcPts(0.52, 0.53, 0.14, 0.11, 180, 320, 10))
    ],
    s: [
      S(
        arcPts(0.50, 0.49, 0.15, 0.07, -30, -260, 14)
          .concat(arcPts(0.50, 0.61, 0.16, 0.07, -90, 150, 14).slice(1))
      )
    ],
    t: [
      S(linePts(0.46, 0.27, 0.46, 0.60, 14).concat(arcPts(0.55, 0.60, 0.09, 0.08, 180, 35, 8).slice(1))),
      S(linePts(0.34, Y_MID, 0.62, Y_MID, 10), 'short_mark')
    ],
    u: STEM_U,
    'ư': STEM_U.concat([hornMark(0.69, 0.42)]),
    v: [
      S(linePts(0.32, Y_MID, 0.50, Y_BASE, 12).concat(linePts(0.50, Y_BASE, 0.68, Y_MID, 12).slice(1)))
    ],
    x: [
      S(linePts(0.34, Y_MID, 0.66, Y_BASE, 14)),
      S(linePts(0.66, Y_MID, 0.34, Y_BASE, 14))
    ],
    y: [
      S(linePts(0.34, Y_MID, 0.50, Y_BASE, 12)),
      S(linePts(0.66, Y_MID, 0.42, Y_DESC, 18))
    ]
  };

  // ==================== 29 CHỮ CÁI IN HOA (LỚP 1 — CAO 2 Ô LY TỪ Y_TOP ĐẾN Y_BASE) ====================
  var U_TOP = 0.24; // Đỉnh thân chữ hoa (chừa khoảng trên 0.08..0.22 cho dấu mũ Ă, Â, Ê, Ô)
  var U_MID = 0.46;
  var U_BASE = Y_BASE; // 0.68

  var USTEM_A = [
    S(linePts(0.50, U_TOP, 0.26, U_BASE, 18)),
    S(linePts(0.50, U_TOP, 0.74, U_BASE, 18)),
    S(linePts(0.35, 0.54, 0.65, 0.54, 10), 'short_mark')
  ];
  var USTEM_D = [
    S(linePts(0.32, U_TOP, 0.32, U_BASE, 18)),
    S(arcPts(0.36, 0.46, 0.32, 0.22, -90, 90, 22))
  ];
  var USTEM_E = [
    S(linePts(0.32, U_TOP, 0.32, U_BASE, 18)),
    S(linePts(0.32, U_TOP, 0.68, U_TOP, 12)),
    S(linePts(0.32, U_MID, 0.62, U_MID, 10), 'short_mark'),
    S(linePts(0.32, U_BASE, 0.68, U_BASE, 12))
  ];
  var USTEM_O = [
    S(arcPts(0.50, 0.46, 0.23, 0.22, -60, -420, 28))
  ];
  var USTEM_U = [
    S(linePts(0.30, U_TOP, 0.30, 0.52, 14).concat(arcPts(0.50, 0.52, 0.20, 0.16, 180, 0, 14).slice(1)).concat(linePts(0.70, 0.52, 0.70, U_TOP, 14).slice(1)))
  ];

  var UPPER_LETTERS = {
    A: USTEM_A,
    'Ă': USTEM_A.concat([breveMark(0.50, 0.12)]),
    'Â': USTEM_A.concat([hatMark(0.50, 0.10)]),
    B: [
      S(linePts(0.32, U_TOP, 0.32, U_BASE, 18)),
      S(arcPts(0.40, 0.35, 0.22, 0.11, -90, 90, 16)),
      S(arcPts(0.40, 0.57, 0.25, 0.11, -90, 90, 16))
    ],
    C: [
      S(arcPts(0.54, 0.46, 0.24, 0.22, -40, -320, 24))
    ],
    D: USTEM_D,
    'Đ': USTEM_D.concat([S(linePts(0.20, U_MID, 0.48, U_MID, 10), 'short_mark')]),
    E: USTEM_E,
    'Ê': USTEM_E.concat([hatMark(0.50, 0.10)]),
    G: [
      S(arcPts(0.52, 0.46, 0.24, 0.22, -35, -355, 26)),
      S(linePts(0.52, 0.48, 0.75, 0.48, 10), 'short_mark')
    ],
    H: [
      S(linePts(0.30, U_TOP, 0.30, U_BASE, 18)),
      S(linePts(0.70, U_TOP, 0.70, U_BASE, 18)),
      S(linePts(0.30, U_MID, 0.70, U_MID, 12), 'short_mark')
    ],
    I: [
      S(linePts(0.50, U_TOP, 0.50, U_BASE, 18)),
      S(linePts(0.36, U_TOP, 0.64, U_TOP, 8), 'short_mark'),
      S(linePts(0.36, U_BASE, 0.64, U_BASE, 8), 'short_mark')
    ],
    K: [
      S(linePts(0.32, U_TOP, 0.32, U_BASE, 18)),
      S(linePts(0.68, U_TOP, 0.34, U_MID, 14)),
      S(linePts(0.42, 0.42, 0.70, U_BASE, 14))
    ],
    L: [
      S(linePts(0.32, U_TOP, 0.32, U_BASE, 18).concat(linePts(0.32, U_BASE, 0.70, U_BASE, 12).slice(1)))
    ],
    M: [
      S(linePts(0.22, U_BASE, 0.22, U_TOP, 16)),
      S(linePts(0.22, U_TOP, 0.50, 0.54, 14).concat(linePts(0.50, 0.54, 0.78, U_TOP, 14).slice(1))),
      S(linePts(0.78, U_TOP, 0.78, U_BASE, 16))
    ],
    N: [
      S(linePts(0.28, U_BASE, 0.28, U_TOP, 16)),
      S(linePts(0.28, U_TOP, 0.72, U_BASE, 18)),
      S(linePts(0.72, U_BASE, 0.72, U_TOP, 16))
    ],
    O: USTEM_O,
    'Ô': USTEM_O.concat([hatMark(0.50, 0.10)]),
    'Ơ': USTEM_O.concat([hornMark(0.74, 0.27)]),
    P: [
      S(linePts(0.32, U_TOP, 0.32, U_BASE, 18)),
      S(arcPts(0.42, 0.36, 0.24, 0.12, -90, 90, 18))
    ],
    Q: USTEM_O.concat([S(linePts(0.56, 0.58, 0.74, 0.72, 10), 'short_mark')]),
    R: [
      S(linePts(0.32, U_TOP, 0.32, U_BASE, 18)),
      S(arcPts(0.42, 0.36, 0.22, 0.12, -90, 90, 16)),
      S(linePts(0.46, 0.48, 0.68, U_BASE, 14))
    ],
    S: [
      S(arcPts(0.50, 0.35, 0.19, 0.11, -30, -260, 16).concat(arcPts(0.50, 0.57, 0.20, 0.11, -90, 150, 16).slice(1)))
    ],
    T: [
      S(linePts(0.24, U_TOP, 0.76, U_TOP, 14)),
      S(linePts(0.50, U_TOP, 0.50, U_BASE, 18))
    ],
    U: USTEM_U,
    'Ư': USTEM_U.concat([hornMark(0.74, 0.26)]),
    V: [
      S(linePts(0.26, U_TOP, 0.50, U_BASE, 16).concat(linePts(0.50, U_BASE, 0.74, U_TOP, 16).slice(1)))
    ],
    X: [
      S(linePts(0.28, U_TOP, 0.72, U_BASE, 18)),
      S(linePts(0.72, U_TOP, 0.28, U_BASE, 18))
    ],
    Y: [
      S(linePts(0.26, U_TOP, 0.50, U_MID, 14)),
      S(linePts(0.74, U_TOP, 0.50, U_MID, 14)),
      S(linePts(0.50, U_MID, 0.50, U_BASE, 14))
    ]
  };

  function getBasicById(id) {
    for (var i = 0; i < BASIC_STROKES.length; i++) {
      if (BASIC_STROKES[i].id === id) return BASIC_STROKES[i];
    }
    return BASIC_STROKES[0];
  }

  function createTracer(canvas, mode, targetKey, onCompleted) {
    var ctx = canvas.getContext('2d');
    var strokes = mode === 'basic'
      ? getBasicById(targetKey).strokes
      : (mode === 'upper'
        ? (UPPER_LETTERS[targetKey] || UPPER_LETTERS.A)
        : (LOWER_LETTERS[targetKey] || LOWER_LETTERS.a));

    var activeStrokeIdx = 0;
    var hitFlags = strokes.map(function (st) { return new Array(st.pts.length).fill(false); });
    var userPaths = [];
    var currentPath = null;
    var drawing = false;
    var finished = false;
    var demoAnimId = null;
    var demoPos = null;
    var pulseTick = 0;
    var pulseAnimId = null;
    var destroyed = false;

    function getMetrics() {
      var rect = canvas.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.max(220, Math.round(rect.width || 300));
      var h = Math.max(220, Math.round(rect.height || 300));
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w: w, h: h };
    }

    function toPx(pt, m) {
      return [pt[0] * m.w, pt[1] * m.h];
    }

    function drawPrimaryGrid(m) {
      ctx.save();
      var lines = [
        { y: Y_TOP, color: '#E2E8F0', dash: [6, 6], width: 1.5 },
        { y: Y_MID, color: '#CBD5E1', dash: [6, 6], width: 1.5 },
        { y: Y_BASE, color: '#14B8A6', dash: [], width: 2.6 }, // Đường mặt đất chuẩn tiểu học
        { y: Y_DESC, color: '#E2E8F0', dash: [6, 6], width: 1.5 }
      ];
      for (var i = 0; i < lines.length; i++) {
        ctx.beginPath();
        ctx.strokeStyle = lines[i].color;
        ctx.lineWidth = lines[i].width;
        ctx.setLineDash(lines[i].dash);
        ctx.moveTo(14, lines[i].y * m.h);
        ctx.lineTo(m.w - 14, lines[i].y * m.h);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawArrow(p1, p2, color) {
      var angle = Math.atan2(p2[1] - p1[1], p2[0] - p1[0]);
      var len = 12;
      ctx.save();
      ctx.translate(p2[0], p2[1]);
      ctx.rotate(angle);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(5, 0);
      ctx.lineTo(-len, -6.5);
      ctx.lineTo(-len, 6.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function render() {
      if (destroyed) return;
      var m = getMetrics();
      ctx.clearRect(0, 0, m.w, m.h);
      drawPrimaryGrid(m);

      // 1. Vẽ nền nét mờ + nét đứt hướng dẫn từng nét
      for (var s = 0; s < strokes.length; s++) {
        var stObj = strokes[s];
        var pts = stObj.pts;
        var isDone = s < activeStrokeIdx || finished;
        var isCur = s === activeStrokeIdx && !finished;

        if (stObj.type === 'dot') {
          var dp0 = toPx(pts[0], m);
          ctx.save();
          if (isCur) {
            var pr = 18 + Math.sin(pulseTick * 0.14) * 4;
            ctx.beginPath();
            ctx.arc(dp0[0], dp0[1], pr, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 159, 26, 0.28)';
            ctx.fill();
          }
          ctx.beginPath();
          ctx.arc(dp0[0], dp0[1], 13, 0, Math.PI * 2);
          ctx.fillStyle = isDone ? '#2ECC71' : (isCur ? '#FF9F1A' : '#CBD5E1');
          ctx.fill();
          if (isCur) {
            ctx.fillStyle = '#FFF';
            ctx.font = 'bold 12px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(s + 1), dp0[0], dp0[1] + 0.5);
          }
          ctx.restore();
          continue;
        }

        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        for (var i = 0; i < pts.length; i++) {
          var p = toPx(pts[i], m);
          if (i === 0) ctx.moveTo(p[0], p[1]);
          else ctx.lineTo(p[0], p[1]);
        }
        ctx.strokeStyle = isDone ? 'rgba(46, 204, 113, 0.25)' : (isCur ? 'rgba(59, 130, 246, 0.17)' : 'rgba(148, 163, 184, 0.15)');
        ctx.lineWidth = Math.max(24, m.w * 0.095);
        ctx.stroke();

        if (isDone) {
          ctx.strokeStyle = '#2ECC71';
          ctx.lineWidth = Math.max(13, m.w * 0.048);
          ctx.setLineDash([]);
        } else {
          ctx.strokeStyle = isCur ? '#3B82F6' : '#CBD5E1';
          ctx.lineWidth = 3.5;
          ctx.setLineDash([8, 8]);
        }
        ctx.stroke();
        ctx.restore();

        // Mũi tên, ngôi sao đích & chấm cam số thứ tự nét
        if (isCur && pts.length >= 2) {
          var startPx = toPx(pts[0], m);
          var endPx = toPx(pts[pts.length - 1], m);
          var dirIdx = Math.min(3, pts.length - 1);
          drawArrow(toPx(pts[dirIdx - 1], m), toPx(pts[dirIdx], m), '#2563EB');

          var distSE = Math.hypot(endPx[0] - startPx[0], endPx[1] - startPx[1]);
          if (distSE > 22) {
            ctx.save();
            ctx.font = 'bold 20px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('⭐', endPx[0], endPx[1]);
            ctx.restore();
          }

          var pulseR = 12 + Math.sin(pulseTick * 0.12) * 3.5;
          ctx.save();
          ctx.beginPath();
          ctx.arc(startPx[0], startPx[1], pulseR + 5, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 159, 26, 0.30)';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(startPx[0], startPx[1], 11.5, 0, Math.PI * 2);
          ctx.fillStyle = '#FF9F1A';
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 12.5px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(s + 1), startPx[0], startPx[1] + 0.5);
          ctx.restore();
        }
      }

      // 2. Vẽ nét ngón tay bé tô
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = finished ? '#22C55E' : '#FF6B6B';
      ctx.lineWidth = Math.max(14, m.w * 0.052);
      for (var u = 0; u < userPaths.length; u++) {
        var path = userPaths[u];
        if (path.length < 2) continue;
        ctx.beginPath();
        ctx.moveTo(path[0][0] * m.w, path[0][1] * m.h);
        for (var k = 1; k < path.length; k++) {
          ctx.lineTo(path[k][0] * m.w, path[k][1] * m.h);
        }
        ctx.stroke();
      }
      ctx.restore();

      // 3. Chấm đỏ chạy mẫu tự động
      if (demoPos) {
        var dp = toPx(demoPos, m);
        ctx.save();
        ctx.beginPath();
        ctx.arc(dp[0], dp[1], 17, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 195, 18, 0.45)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(dp[0], dp[1], 10, 0, Math.PI * 2);
        ctx.fillStyle = '#FF4757';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 3;
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    function advanceStroke() {
      if (activeStrokeIdx + 1 < strokes.length) {
        activeStrokeIdx += 1;
        drawing = false;
        currentPath = null;
        if (global.VietAudio) global.VietAudio.playPop(activeStrokeIdx * 3);
      } else {
        finished = true;
        drawing = false;
        currentPath = null;
        stopDemo();
        render();
        if (onCompleted) onCompleted(targetKey);
      }
    }

    function checkHit(nx, ny, isLift) {
      if (finished) return;
      var stObj = strokes[activeStrokeIdx];
      var pts = stObj.pts;
      var flags = hitFlags[activeStrokeIdx];

      // 1. Nét chấm tròn (dấu chấm chữ i) — chạm 1 cái trúng tâm là nổ "bốp!"
      if (stObj.type === 'dot') {
        if (nx !== null && ny !== null) {
          var ddx = nx - pts[0][0];
          var ddy = ny - pts[0][1];
          if (ddx * ddx + ddy * ddy <= 0.14 * 0.14) {
            flags[0] = true;
            if (global.VietAudio) global.VietAudio.playPop(6);
            advanceStroke();
          }
        }
        return;
      }

      var tol = stObj.type === 'short_mark' ? 0.13 : 0.105;
      if (nx !== null && ny !== null) {
        for (var i = 0; i < pts.length; i++) {
          var dx = nx - pts[i][0];
          var dy = ny - pts[i][1];
          if (dx * dx + dy * dy <= tol * tol) flags[i] = true;
        }
      }

      var hitCount = 0;
      for (var j = 0; j < flags.length; j++) if (flags[j]) hitCount++;
      var coverage = hitCount / flags.length;

      var ready = false;
      if (stObj.type === 'short_mark') {
        ready = isLift ? coverage >= 0.62 : coverage >= 0.72;
      } else {
        var reachedStart = flags[0] || flags[1];
        var reachedEnd = flags[flags.length - 1] || flags[flags.length - 2];
        ready = reachedStart && reachedEnd && (isLift ? coverage >= 0.76 : coverage >= 0.86);
      }

      if (ready) {
        if (activeStrokeIdx + 1 < strokes.length || isLift || coverage >= 0.90) {
          advanceStroke();
        }
      }
    }

    function getNormPoint(e) {
      var rect = canvas.getBoundingClientRect();
      var clientX = (e.touches && e.touches.length) ? e.touches[0].clientX : e.clientX;
      var clientY = (e.touches && e.touches.length) ? e.touches[0].clientY : e.clientY;
      return [
        Math.max(0, Math.min(1, (clientX - rect.left) / (rect.width || 1))),
        Math.max(0, Math.min(1, (clientY - rect.top) / (rect.height || 1)))
      ];
    }

    function onStart(e) {
      if (e.cancelable) e.preventDefault();
      if (finished) return;
      stopDemo();
      drawing = true;
      var pt = getNormPoint(e);
      currentPath = [pt];
      userPaths.push(currentPath);
      checkHit(pt[0], pt[1], false);
      render();
    }

    function onMove(e) {
      if (e.cancelable) e.preventDefault();
      if (!drawing || finished || !currentPath) return;
      var pt = getNormPoint(e);
      currentPath.push(pt);
      checkHit(pt[0], pt[1], false);
      render();
    }

    function onEnd(e) {
      if (e.cancelable) e.preventDefault();
      if (drawing && !finished) {
        drawing = false;
        currentPath = null;
        checkHit(null, null, true);
        render();
      } else {
        drawing = false;
        currentPath = null;
      }
    }

    function stopDemo() {
      if (demoAnimId) { cancelAnimationFrame(demoAnimId); demoAnimId = null; }
      demoPos = null;
    }

    function playDemo() {
      stopDemo();
      var allPts = [];
      for (var s = 0; s < strokes.length; s++) {
        for (var i = 0; i < strokes[s].pts.length; i++) allPts.push(strokes[s].pts[i]);
      }
      var startTime = Date.now();
      var totalMs = Math.min(2400, 1000 + strokes.length * 420);

      function tickDemo() {
        if (destroyed || finished) { stopDemo(); return; }
        var ratio = Math.min(1, (Date.now() - startTime) / totalMs);
        var idx = Math.min(allPts.length - 1, Math.floor(ratio * (allPts.length - 1)));
        demoPos = allPts[idx];
        render();
        if (ratio < 1) demoAnimId = requestAnimationFrame(tickDemo);
        else { demoPos = null; demoAnimId = null; render(); }
      }
      demoAnimId = requestAnimationFrame(tickDemo);
    }

    function reset() {
      stopDemo();
      activeStrokeIdx = 0;
      finished = false;
      drawing = false;
      currentPath = null;
      userPaths = [];
      hitFlags = strokes.map(function (st) { return new Array(st.pts.length).fill(false); });
      render();
    }

    function tickPulse() {
      if (destroyed) return;
      pulseTick += 1;
      if (!finished) render();
      pulseAnimId = requestAnimationFrame(tickPulse);
    }

    canvas.addEventListener('touchstart', onStart, { passive: false });
    canvas.addEventListener('touchmove', onMove, { passive: false });
    canvas.addEventListener('touchend', onEnd, { passive: false });
    canvas.addEventListener('touchcancel', onEnd, { passive: false });
    canvas.addEventListener('mousedown', onStart);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onEnd);

    render();
    pulseAnimId = requestAnimationFrame(tickPulse);
    setTimeout(playDemo, 260);

    return {
      reset: reset,
      playDemo: playDemo,
      destroy: function () {
        destroyed = true;
        stopDemo();
        if (pulseAnimId) cancelAnimationFrame(pulseAnimId);
        canvas.removeEventListener('touchstart', onStart);
        canvas.removeEventListener('touchmove', onMove);
        canvas.removeEventListener('touchend', onEnd);
        canvas.removeEventListener('touchcancel', onEnd);
        canvas.removeEventListener('mousedown', onStart);
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onEnd);
      }
    };
  }

  global.VietTracer = {
    BASIC_STROKES: BASIC_STROKES,
    LOWER_LETTERS: LOWER_LETTERS,
    UPPER_LETTERS: UPPER_LETTERS,
    getBasicById: getBasicById,
    create: createTracer
  };
})(window);
