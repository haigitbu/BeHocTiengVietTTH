/**
 * audio.js — Bộ phát giọng đọc nữ miền Bắc ấm áp (offline MP3) + Karaoke Step Callback
 * Kế thừa kiến trúc ổn định iPadOS 15 (WKWebView) từ Bé học toán TTH:
 * - Hỗ trợ nhập động Tên ở nhà & Tên đi học (preset ấm áp cho Sâu / Trọng Đức, fallback giọng nữ iPad cho mọi tên khác)
 * - Hỗ trợ đánh vần từng bước chuẩn GDPT 2018 với callback onStepStart(idx) để tô sáng chữ đồng bộ (Karaoke)
 */
(function (global) {
  'use strict';

  var AUDIO_BASE = 'assets/audio/';
  var audioCtx = null;
  var soundEnabled = true;
  var voiceEnabled = true;
  var homeName = '';
  var schoolName = '';
  var nameMode = 'mixed'; // 'mixed' | 'home' | 'school'
  var speechRate = 1.0;
  var nameFlip = 0;

  var voicePlayer = new Audio();
  voicePlayer.preload = 'auto';
  var queueToken = 0;
  var nextTimer = null;
  var safetyTimer = null;
  var rafId = null;

  var PRAISE_TPL = [
    'Giỏi quá {N} ơi!',
    '{N} xuất sắc luôn!',
    'Đúng rồi, {N} thông minh quá!',
    'Hoan hô {N}, tuyệt vời quá!',
    'Chuẩn xác luôn, {N} thật là cừ!',
    'Siêu quá đi thôi, {N} giỏi lắm!'
  ];

  var ENC_TPL = [
    'Suýt đúng rồi, {N} nghe lại cùng cô nhé!',
    'Không sao đâu {N} ơi, mình thử lại nào!',
    'Cố lên {N} ơi, thử đáp án khác nhé!'
  ];

  function cleanStr(s) {
    return (s || '').replace(/\s+/g, ' ').trim();
  }

  function normKey(s) {
    return cleanStr(s).toLowerCase().replace(/^bé\s+/, '').replace(/^bạn\s+/, '');
  }

  function pickCallTarget() {
    var h = cleanStr(homeName);
    var s = cleanStr(schoolName);
    var chosen = '';
    var isHome = true;

    if (!h && !s) {
      return { display: 'bé yêu', preset: 'gen' };
    }
    if (nameMode === 'home') {
      chosen = h || s;
      isHome = !!h;
    } else if (nameMode === 'school') {
      chosen = s || h;
      isHome = !s;
    } else {
      if (h && s) {
        nameFlip = (nameFlip + 1) % 2;
        isHome = nameFlip === 0;
        chosen = isHome ? h : s;
      } else {
        chosen = h || s;
        isHome = !!h;
      }
    }

    var nk = normKey(chosen);
    var preset = null;
    if (nk === 'sâu' || nk === 'sau') preset = 'sau';
    else if (nk === 'trọng đức' || nk === 'trong duc') preset = 'duc';

    var display = chosen;
    if (isHome && !/^bé\s/i.test(display) && display.split(' ').length === 1) {
      display = 'bé ' + display;
    }
    return { display: display, preset: preset };
  }

  function ensureAudioContext() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      var Ctx = global.AudioContext || global.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      try { audioCtx.resume(); } catch (e) {}
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, volume, delay) {
    var ctx = ensureAudioContext();
    if (!ctx) return;
    var now = ctx.currentTime + (delay || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume || 0.22, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playPop(stepIndex) {
    var scale = [523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77, 1046.5];
    playTone(scale[(stepIndex || 0) % scale.length], 0.14, 'triangle', 0.24, 0);
  }

  function playClick() {
    playTone(540, 0.07, 'sine', 0.14, 0);
    haptic('light');
  }

  function playCorrect() {
    playTone(523.25, 0.16, 'triangle', 0.24, 0.00);
    playTone(659.25, 0.16, 'triangle', 0.24, 0.09);
    playTone(783.99, 0.18, 'triangle', 0.25, 0.18);
    playTone(1046.50, 0.36, 'triangle', 0.28, 0.27);
    haptic('success');
  }

  function playWrong() {
    playTone(310, 0.14, 'sine', 0.20, 0.00);
    playTone(255, 0.22, 'sine', 0.18, 0.10);
    haptic('warning');
  }

  function playFanfare() {
    var notes = [
      { f: 523.25, d: 0.14, t: 0.00 },
      { f: 659.25, d: 0.14, t: 0.11 },
      { f: 783.99, d: 0.14, t: 0.22 },
      { f: 1046.50, d: 0.22, t: 0.34 },
      { f: 783.99, d: 0.14, t: 0.54 },
      { f: 1046.50, d: 0.45, t: 0.68 }
    ];
    for (var i = 0; i < notes.length; i++) {
      playTone(notes[i].f, notes[i].d, 'triangle', 0.26, notes[i].t);
    }
    haptic('success');
  }

  function haptic(kind) {
    try {
      if (global.webkit && global.webkit.messageHandlers && global.webkit.messageHandlers.haptic) {
        global.webkit.messageHandlers.haptic.postMessage({ kind: kind || 'light' });
      }
    } catch (e) {}
  }

  function clearTimers() {
    if (nextTimer) { clearTimeout(nextTimer); nextTimer = null; }
    if (safetyTimer) { clearTimeout(safetyTimer); safetyTimer = null; }
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
  }

  function stopSpeak() {
    queueToken += 1;
    clearTimers();
    try {
      voicePlayer.onended = null;
      voicePlayer.onerror = null;
      voicePlayer.pause();
      voicePlayer.currentTime = 0;
    } catch (e) {}
    try {
      if (global.webkit && global.webkit.messageHandlers && global.webkit.messageHandlers.tts) {
        global.webkit.messageHandlers.tts.postMessage({ stop: true });
      }
    } catch (e) {}
    try {
      if ('speechSynthesis' in global) global.speechSynthesis.cancel();
    } catch (e) {}
  }

  function speakFallbackTTS(text, onComplete) {
    if (!voiceEnabled || !text) {
      if (onComplete) setTimeout(onComplete, 700);
      return;
    }
    stopSpeak();
    var myToken = queueToken;

    try {
      if (global.webkit && global.webkit.messageHandlers && global.webkit.messageHandlers.tts) {
        global.webkit.messageHandlers.tts.postMessage({ text: String(text), lang: 'vi-VN' });
        if (onComplete) {
          var estMs = Math.max(1500, Math.round((text.length * 80) / speechRate));
          nextTimer = setTimeout(function () { if (myToken === queueToken) onComplete(); }, estMs);
        }
        return;
      }
    } catch (e) {}

    try {
      if ('speechSynthesis' in global) {
        global.speechSynthesis.cancel();
        var utter = new SpeechSynthesisUtterance(String(text));
        utter.lang = 'vi-VN';
        utter.rate = 1.02 * speechRate;
        utter.pitch = 1.02;
        var voices = global.speechSynthesis.getVoices ? global.speechSynthesis.getVoices() : [];
        var chosen = null;
        for (var i = 0; i < voices.length; i++) {
          var v = voices[i];
          var nm = (v.name || '').toLowerCase();
          var lg = (v.lang || '').toLowerCase();
          if (lg.indexOf('vi') === 0) {
            if (nm.indexOf('hoaimy') !== -1 || nm.indexOf('linh') !== -1 || nm.indexOf('female') !== -1) { chosen = v; break; }
            if (!chosen) chosen = v;
          }
        }
        if (chosen) utter.voice = chosen;
        if (onComplete) {
          var done = false;
          var finish = function () { if (!done && myToken === queueToken) { done = true; clearTimers(); onComplete(); } };
          utter.onend = function () { nextTimer = setTimeout(finish, 120); };
          utter.onerror = finish;
          safetyTimer = setTimeout(finish, Math.max(2400, text.length * 95));
        }
        global.speechSynthesis.speak(utter);
        return;
      }
    } catch (e) {}

    if (onComplete) setTimeout(onComplete, 900);
  }

  /**
   * Phát nối tiếp mảng clip MP3 (có hỗ trợ onStepStart cho Karaoke Highlight)
   * options: { gapMs, onStepStart, onComplete }
   */
  function playClipQueue(keys, fallbackText, onComplete, options) {
    var opts = options || {};
    var gapMs = typeof opts.gapMs === 'number' ? opts.gapMs : 25;
    var onStepStart = typeof opts.onStepStart === 'function' ? opts.onStepStart : null;

    if (!voiceEnabled) {
      if (onStepStart && keys && keys.length) {
        for (var k = 0; k < keys.length; k++) onStepStart(k, keys[k]);
      }
      if (onComplete) setTimeout(onComplete, 700);
      return;
    }
    stopSpeak();
    if (!keys || !keys.length) {
      speakFallbackTTS(fallbackText, onComplete);
      return;
    }

    var myToken = queueToken;
    var index = 0;
    var completed = false;

    function finishQueue() {
      if (completed || myToken !== queueToken) return;
      completed = true;
      clearTimers();
      if (onComplete) onComplete();
    }

    function playNext() {
      if (myToken !== queueToken || !voiceEnabled) return;
      if (index >= keys.length) {
        nextTimer = setTimeout(finishQueue, 120);
        return;
      }

      var stepIdx = index;
      var key = keys[index++];
      if (onStepStart) {
        try { onStepStart(stepIdx, key); } catch (e) {}
      }

      clearTimers();
      safetyTimer = setTimeout(function () {
        if (myToken === queueToken && voicePlayer.paused) finishQueue();
      }, 6500);

      voicePlayer.onended = function () {
        if (myToken !== queueToken) return;
        clearTimers();
        if (index < keys.length) {
          nextTimer = setTimeout(function () { if (myToken === queueToken) playNext(); }, gapMs);
        } else {
          nextTimer = setTimeout(finishQueue, 120);
        }
      };

      voicePlayer.onerror = function () {
        if (myToken !== queueToken) return;
        clearTimers();
        if (fallbackText) speakFallbackTTS(fallbackText, finishQueue);
        else finishQueue();
      };

      voicePlayer.src = AUDIO_BASE + key + '.mp3';
      try { voicePlayer.playbackRate = speechRate; } catch (e) {}

      try {
        var p = voicePlayer.play();
        if (p && typeof p.catch === 'function') {
          p.catch(function () {
            if (myToken !== queueToken) return;
            clearTimers();
            if (fallbackText) speakFallbackTTS(fallbackText, finishQueue);
            else finishQueue();
          });
        }
      } catch (e) {
        clearTimers();
        if (fallbackText) speakFallbackTTS(fallbackText, finishQueue);
        else finishQueue();
      }
    }

    playNext();
  }

  function speakPersonalized(prefixKey, text, onComplete) {
    var target = pickCallTarget();
    var spoken = text.replace(/\{N\}/g, target.display);
    if (target.preset) {
      playClipQueue([prefixKey + '_' + target.preset], spoken, onComplete);
    } else {
      speakFallbackTTS(spoken, onComplete);
    }
    return spoken;
  }

  function speakSpelling(keys, fallbackText, onStepStart, onComplete) {
    playClipQueue(keys, fallbackText, onComplete, {
      gapMs: 135,
      onStepStart: onStepStart
    });
  }

  /**
   * Phát 1 tệp MP3 đồng bộ theo currentTime bằng requestAnimationFrame (dùng cho Karaoke Đồng dao!)
   * Khớp từng phần trăm giây ở mọi tốc độ phát (0.88x / 1.0x / 1.12x).
   */
  function playTimedAudio(audioKey, fallbackText, onTimeUpdate, onComplete) {
    if (!voiceEnabled) {
      if (onComplete) setTimeout(onComplete, 500);
      return;
    }
    stopSpeak();
    var myToken = queueToken;

    function tick() {
      if (myToken !== queueToken) return;
      if (onTimeUpdate && !voicePlayer.paused) {
        try { onTimeUpdate(voicePlayer.currentTime || 0, voicePlayer.duration || 0); } catch (e) {}
      }
      if (!voicePlayer.ended && myToken === queueToken) {
        rafId = requestAnimationFrame(tick);
      }
    }

    voicePlayer.onended = function () {
      if (myToken !== queueToken) return;
      clearTimers();
      if (onComplete) onComplete();
    };
    voicePlayer.onerror = function () {
      if (myToken !== queueToken) return;
      clearTimers();
      if (fallbackText) speakFallbackTTS(fallbackText, onComplete);
      else if (onComplete) onComplete();
    };

    voicePlayer.src = AUDIO_BASE + audioKey + '.mp3';
    try { voicePlayer.playbackRate = speechRate; } catch (e) {}
    try {
      var p = voicePlayer.play();
      if (p && typeof p.then === 'function') {
        p.then(function () {
          if (myToken === queueToken) rafId = requestAnimationFrame(tick);
        }).catch(function () {
          if (myToken !== queueToken) return;
          clearTimers();
          if (fallbackText) speakFallbackTTS(fallbackText, onComplete);
          else if (onComplete) onComplete();
        });
      } else {
        rafId = requestAnimationFrame(tick);
      }
    } catch (e) {
      clearTimers();
      if (fallbackText) speakFallbackTTS(fallbackText, onComplete);
      else if (onComplete) onComplete();
    }
  }

  function speakPraise(onComplete) {
    var idx = Math.floor(Math.random() * PRAISE_TPL.length);
    var target = pickCallTarget();
    var spoken = PRAISE_TPL[idx].replace(/\{N\}/g, target.display);
    if (target.preset) {
      playClipQueue(['praise_' + target.preset + '_' + idx], spoken, onComplete);
    } else {
      speakFallbackTTS(spoken, onComplete);
    }
    return spoken;
  }

  function speakEncourage(onComplete) {
    var idx = Math.floor(Math.random() * ENC_TPL.length);
    var target = pickCallTarget();
    var spoken = ENC_TPL[idx].replace(/\{N\}/g, target.display);
    if (target.preset) {
      playClipQueue(['enc_' + target.preset + '_' + idx], spoken, onComplete);
    } else {
      speakFallbackTTS(spoken, onComplete);
    }
    return spoken;
  }

  global.VietAudio = {
    setSoundEnabled: function (v) { soundEnabled = !!v; },
    setVoiceEnabled: function (v) { voiceEnabled = !!v; if (!voiceEnabled) stopSpeak(); },
    setChildNames: function (h, s) { homeName = cleanStr(h); schoolName = cleanStr(s); },
    setNameMode: function (m) {
      if (m === 'sau') m = 'home';
      if (m === 'duc') m = 'school';
      nameMode = (m === 'home' || m === 'school') ? m : 'mixed';
    },
    setSpeechRate: function (r) { speechRate = r || 1.0; },
    isSoundEnabled: function () { return soundEnabled; },
    isVoiceEnabled: function () { return voiceEnabled; },
    unlock: ensureAudioContext,
    playPop: playPop,
    playClick: playClick,
    playCorrect: playCorrect,
    playWrong: playWrong,
    playFanfare: playFanfare,
    haptic: haptic,
    stopSpeak: stopSpeak,
    speak: speakFallbackTTS,
    playClip: function (key, fallback, cb) { playClipQueue([key], fallback, cb); },
    playQueue: playClipQueue,
    playTimedAudio: playTimedAudio,
    speakSpelling: speakSpelling,
    speakPraise: speakPraise,
    speakEncourage: speakEncourage,
    speakHello: function () {
      return speakPersonalized('hello', 'Xin chào {N}! Hôm nay mình cùng học Tiếng Việt thật vui nhé!');
    },
    speakRoundWin: function () {
      return speakPersonalized('win', 'Hoan hô {N}! Con đã hoàn thành xuất sắc vòng chơi rồi! Hãy chạm vào hộp quà để nhận hình dán mới nhé!');
    },
    speakGiftSticker: function (stickerId, title) {
      playClipQueue(['sys_gift_prefix', 'sticker_' + stickerId], 'Chúc mừng con nhận được hình dán ' + (title || ''));
    },
    speakGiftAll: function () {
      playClipQueue(['sys_gift_all'], 'Tuyệt vời quá! Con đã sưu tập đủ bộ hình dán và được thưởng thêm mười ngôi sao!');
    },
    speakStickerTitle: function (stickerId, title) {
      playClipQueue(['sticker_' + stickerId], title || '');
    },
    speakEyeRest: function () {
      return speakPersonalized('eye_rest', '{N} ơi, đến giờ nghỉ mắt rồi! Con hãy đứng dậy uống nước và nhìn ra xa một chút cho đôi mắt thật khỏe nhé!');
    },
    speakTraceDone: function (onComplete) {
      return speakPersonalized('trace_done', 'Giỏi quá! {N} đã viết chữ rất đẹp rồi!', onComplete);
    }
  };
})(window);
