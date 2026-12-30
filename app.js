/* =========================================================
   PTM수학 · 청라 수학전문학원 — landing interactions
   ========================================================= */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- Header scroll state ---------- */
  var header = $('#siteHeader');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var menuBtn = $('#menuBtn');
  var mobileMenu = $('#mobileMenu');
  function setMenu(open) {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? '전체 메뉴 닫기' : '전체 메뉴 열기');
    mobileMenu.hidden = !open;
  }
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () { setMenu(mobileMenu.hidden); });
    $$('#mobileMenu a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !mobileMenu.hidden) { setMenu(false); menuBtn.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (!mobileMenu.hidden && !mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 960 && !mobileMenu.hidden) setMenu(false);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); revealIO.unobserve(en.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Learning curve draw ---------- */
  var graphCard = $('#graphCard');
  if (graphCard) {
    if ('IntersectionObserver' in window) {
      var graphIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { graphCard.classList.add('is-in'); graphIO.unobserve(graphCard); }
        });
      }, { threshold: 0.25 });
      graphIO.observe(graphCard);
    } else {
      graphCard.classList.add('is-in');
    }
  }

  /* ---------- Scroll spy for the pill nav ---------- */
  var navLinks = $$('#navLinks a');
  var spyMap = {};
  navLinks.forEach(function (a) { spyMap[a.dataset.nav] = a; });
  function setActive(id) {
    navLinks.forEach(function (a) { a.classList.toggle('is-active', a.dataset.nav === id); });
  }
  if ('IntersectionObserver' in window && navLinks.length) {
    var spyIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) setActive(en.target.id);
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
    Object.keys(spyMap).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) spyIO.observe(sec);
    });
  }

  /* =========================================================
     3-MINUTE MINI DIAGNOSTIC
     ========================================================= */
  var DIAG = {
    mid: {
      label: '예비중1~중3',
      questions: [
        {
          unit: '일차방정식 · 식 세우기',
          text: '어떤 수 x의 3배에서 4를 뺀 값은 x에 6을 더한 값과 같습니다. x의 값은?',
          options: ['4', '5', '6', '7'],
          answer: 1,
          explain: '3x − 4 = x + 6 → 2x = 10 → x = 5'
        },
        {
          unit: '일차함수 · 기울기',
          text: '두 점 (1, 3)과 (3, 7)을 지나는 직선의 기울기는?',
          options: ['1', '2', '3', '4'],
          answer: 1,
          explain: '(7 − 3) ÷ (3 − 1) = 4 ÷ 2 = 2'
        },
        {
          unit: '피타고라스 정리',
          text: '직각삼각형에서 빗변이 아닌 두 변의 길이가 6과 8일 때, 빗변의 길이는?',
          options: ['9', '10', '12', '14'],
          answer: 1,
          explain: '6² + 8² = 36 + 64 = 100 = 10² → 10'
        }
      ]
    },
    high: {
      label: '고1~고3',
      questions: [
        {
          unit: '이차방정식 · 근과 계수',
          text: '이차방정식 x² − 5x + 6 = 0의 두 근의 합은?',
          options: ['3', '5', '6', '11'],
          answer: 1,
          explain: '근의 합 = −(−5) ÷ 1 = 5 (두 근은 2, 3)'
        },
        {
          unit: '함수 · 함숫값',
          text: '일차함수 f(x) = 2x + 3에 대하여 f(2)의 값은?',
          options: ['5', '6', '7', '9'],
          answer: 2,
          explain: 'f(2) = 2 × 2 + 3 = 7'
        },
        {
          unit: '원의 방정식',
          text: '중심이 (1, 2)이고 반지름의 길이가 3인 원의 방정식은?',
          options: [
            '(x−1)² + (y−2)² = 3',
            '(x−1)² + (y−2)² = 9',
            '(x+1)² + (y+2)² = 9',
            '(x−1)² + (y−2)² = 6'
          ],
          answer: 1,
          wide: true,
          explain: '(x − a)² + (y − b)² = r²에 대입 → (x−1)² + (y−2)² = 9'
        }
      ]
    }
  };

  var diagGrade = 'mid';
  var diagAnswers = [null, null, null];
  var qWrap = $('#diagQuestions');
  var scoreEl = $('#diagScore');
  var doneEl = $('#diagDone');
  var fbEl = $('#diagFeedback');
  var routineBox = $('#diagRoutine');
  var routineText = $('#diagRoutineText');
  var resultTitle = $('#diagResultTitle');
  var tabMid = $('#tabMid');
  var tabHigh = $('#tabHigh');

  function routineMessage(score) {
    if (score === 3) return '개념과 유형이 안정적입니다. 일품·수능특강 같은 응용·심화 유형과 서술형 풀이로 확장해 보세요.';
    if (score === 2) return '기본기는 잡혀 있습니다. 틀린 단원의 유형 문제를 한 번 더 정리하고, 정규반 주 3일 루틴으로 이어가 보세요.';
    if (score === 1) return '한두 단원에 빈틈이 보입니다. 개념원리·RPM으로 해당 단원 개념을 다시 확인한 뒤, 정규반 주 3일 루틴으로 점검해 보세요.';
    return '기초 개념부터 차근차근 점검이 필요합니다. 진단 결과를 들고 무료 상담에서 학습 계획을 함께 세워 보세요.';
  }

  function renderDiag() {
    if (!qWrap) return;
    var qs = DIAG[diagGrade].questions;
    diagAnswers = [null, null, null];
    qWrap.innerHTML = qs.map(function (q, i) {
      return (
        '<div class="q-item" data-q="' + i + '">' +
          '<p class="q-meta mono">Q0' + (i + 1) + ' · ' + q.unit + '</p>' +
          '<p class="q-text">' + q.text + '</p>' +
          '<div class="q-opts' + (q.wide ? ' opts-wide' : '') + '" role="group" aria-label="문항 ' + (i + 1) + ' 보기">' +
            q.options.map(function (o, oi) {
              return '<button type="button" class="opt" data-q="' + i + '" data-o="' + oi + '">' + o + '</button>';
            }).join('') +
          '</div>' +
          '<p class="q-feedback" id="qfb' + i + '" aria-live="polite"></p>' +
        '</div>'
      );
    }).join('');
    updateDiagResult();
  }

  function updateDiagResult() {
    var qs = DIAG[diagGrade].questions;
    var answered = 0;
    var score = 0;
    for (var i = 0; i < qs.length; i++) {
      if (diagAnswers[i] !== null) {
        answered++;
        if (diagAnswers[i] === qs[i].answer) score++;
      }
    }
    if (scoreEl) scoreEl.textContent = score + ' / ' + qs.length;
    if (doneEl) doneEl.textContent = answered + ' / ' + qs.length + ' 완료';

    if (resultTitle) {
      resultTitle.textContent = answered === 0
        ? '문항에 답하면 결과가 여기에 표시됩니다'
        : DIAG[diagGrade].label + ' · ' + qs.length + '문항 중 ' + score + '문항 정답';
    }

    if (fbEl) {
      if (answered === 0) {
        fbEl.innerHTML = '<li class="fb-empty">왼쪽 ' + qs.length + '문항의 보기를 선택하면 문항별 단원 피드백이 즉시 표시됩니다.</li>';
      } else {
        var items = [];
        for (var j = 0; j < qs.length; j++) {
          if (diagAnswers[j] === null) {
            items.push('<li class="fb-empty">Q0' + (j + 1) + ' · ' + qs[j].unit + ' — 아직 답하지 않았습니다.</li>');
          } else if (diagAnswers[j] === qs[j].answer) {
            items.push('<li class="fb-ok"><strong>Q0' + (j + 1) + ' ' + qs[j].unit + ' · 정답</strong><br>' + qs[j].explain + '</li>');
          } else {
            items.push('<li class="fb-bad"><strong>Q0' + (j + 1) + ' ' + qs[j].unit + ' · 오답</strong> — 정답은 ' + qs[j].options[qs[j].answer] + '<br>' + qs[j].explain + '</li>');
          }
        }
        fbEl.innerHTML = items.join('');
      }
    }

    if (routineBox && routineText) {
      if (answered === qs.length) {
        routineText.textContent = routineMessage(score) + ' PTM수학은 정규반 주 3일(회당 2시간), 겨울방학에는 정규반 주 3일(6시간)·매일반 주 5일(10시간)으로 운영합니다.';
        routineBox.hidden = false;
      } else {
        routineBox.hidden = true;
      }
    }
  }

  if (qWrap) {
    qWrap.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.opt') : null;
      if (!btn) return;
      var qi = parseInt(btn.dataset.q, 10);
      var oi = parseInt(btn.dataset.o, 10);
      if (isNaN(qi) || isNaN(oi) || diagAnswers[qi] !== null) return;

      var q = DIAG[diagGrade].questions[qi];
      diagAnswers[qi] = oi;

      var group = qWrap.querySelector('.q-item[data-q="' + qi + '"]');
      var opts = $$('.opt', group);
      opts.forEach(function (o) {
        o.disabled = true;
        var oIdx = parseInt(o.dataset.o, 10);
        if (oIdx === q.answer) o.classList.add('correct');
        if (oIdx === oi && oi !== q.answer) o.classList.add('wrong');
      });

      var fb = group.querySelector('.q-feedback');
      if (fb) {
        fb.classList.add('show');
        if (oi === q.answer) {
          fb.classList.add('ok');
          fb.innerHTML = '✓ 정답입니다. <span class="fb-explain">' + q.explain + '</span>';
        } else {
          fb.classList.add('bad');
          fb.innerHTML = '✗ 정답은 <strong>' + q.options[q.answer] + '</strong>입니다. <span class="fb-explain">' + q.explain + '</span>';
        }
      }
      updateDiagResult();
    });
  }

  function selectGrade(grade) {
    diagGrade = grade;
    if (tabMid && tabHigh) {
      var mid = grade === 'mid';
      tabMid.setAttribute('aria-selected', String(mid));
      tabHigh.setAttribute('aria-selected', String(!mid));
      qWrap.setAttribute('aria-labelledby', mid ? 'tabMid' : 'tabHigh');
    }
    renderDiag();
  }
  if (tabMid) tabMid.addEventListener('click', function () { selectGrade('mid'); });
  if (tabHigh) tabHigh.addEventListener('click', function () { selectGrade('high'); });

  var diagReset = $('#diagReset');
  if (diagReset) diagReset.addEventListener('click', function () { renderDiag(); });

  var diagToConsult = $('#diagToConsult');
  if (diagToConsult) {
    diagToConsult.addEventListener('click', function () {
      var qs = DIAG[diagGrade].questions;
      var score = 0;
      var lines = [];
      for (var i = 0; i < qs.length; i++) {
        var ans = diagAnswers[i];
        var ok = ans === qs[i].answer;
        if (ok) score++;
        lines.push('Q0' + (i + 1) + ' ' + qs[i].unit + ' — ' + (ans === null ? '미응답' : (ok ? '정답' : '오답')));
      }
      var summary = '[3분 미니 진단 결과] ' + DIAG[diagGrade].label + ' · ' + score + '/' + qs.length + ' 정답\n' + lines.join('\n') + '\n→ 이 결과를 바탕으로 상담을 신청합니다.';
      var concern = $('#fConcern');
      if (concern) concern.value = summary;
      var result = $('#consultResult');
      var form = $('#consultForm');
      if (result) result.hidden = true;
      if (form) form.hidden = false;
      var consult = $('#consult');
      if (consult) consult.scrollIntoView({ behavior: 'smooth', block: 'start' });
      var grade = $('#fGrade');
      if (grade) setTimeout(function () { try { grade.focus({ preventScroll: true }); } catch (err) { grade.focus(); } }, 500);
    });
  }
  renderDiag();

  /* =========================================================
     SCHOOL ARCHIVE FILTER
     ========================================================= */
  var chips = $$('.chip');
  var archiveCards = $$('#archiveGrid .archive-card');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
      var filter = chip.dataset.filter;
      archiveCards.forEach(function (card) {
        var match = filter === 'all' || card.dataset.school === filter;
        if (match) card.removeAttribute('hidden');
        else card.setAttribute('hidden', '');
      });
    });
  });

  /* =========================================================
     REFUND CALCULATOR (학원법 기준)
     ========================================================= */
  var calcCourse = $('#calcCourse');
  var calcTotal = $('#calcTotal');
  var calcAttended = $('#calcAttended');
  var calcAmount = $('#calcAmount');
  var calcBadge = $('#calcZoneBadge');
  var calcDesc = $('#calcDesc');
  var zoneMarker = $('#zoneMarker');
  var zones = { z1: $('.zone.z1'), z2: $('.zone.z2'), z3: $('.zone.z3') };

  function calcRefund() {
    if (!calcCourse || !calcTotal || !calcAttended) return;
    var fee = parseInt(calcCourse.value, 10) || 0;
    var total = parseInt(calcTotal.value, 10);
    var att = parseInt(calcAttended.value, 10);
    if (!isFinite(total) || total < 1) total = 1;
    if (total > 60) total = 60;
    if (!isFinite(att) || att < 0) att = 0;
    if (att > total) att = total;

    var ratio = att / total;
    var rate, label, zoneId, desc;

    if (att === 0) {
      rate = 1; label = '수업 시작 전 · 전액 반환'; zoneId = 'z1';
      desc = '아직 수업을 시작하지 않아 전액을 반환합니다.';
    } else if (ratio < 1 / 3) {
      rate = 2 / 3; label = '1/3 경과 전 · 2/3 반환'; zoneId = 'z1';
      desc = '총 교습시간의 1/3 경과 전이므로 수강료의 2/3를 반환합니다.';
    } else if (ratio < 1 / 2) {
      rate = 1 / 2; label = '1/2 경과 전 · 1/2 반환'; zoneId = 'z2';
      desc = '총 교습시간의 1/3은 지났고 1/2 경과 전이므로 수강료의 1/2을 반환합니다.';
    } else {
      rate = 0; label = '1/2 경과 후 · 반환 불가'; zoneId = 'z3';
      desc = '총 교습시간의 1/2이 지나 환불 대상 금액이 없습니다.';
    }

    var amount = Math.round((fee * rate) / 10) * 10;
    if (calcAmount) calcAmount.textContent = amount.toLocaleString('ko-KR') + '원';
    if (calcBadge) calcBadge.textContent = label;
    if (calcDesc) calcDesc.textContent = '총 ' + total + '회 중 ' + att + '회 수강(' + Math.round(ratio * 100) + '%) — ' + desc;
    if (zoneMarker) zoneMarker.style.left = Math.min(100, Math.max(0, ratio * 100)) + '%';
    if (zones.z1 && zones.z2 && zones.z3) {
      [zones.z1, zones.z2, zones.z3].forEach(function (z) { z.classList.remove('is-active'); });
      zones[zoneId].classList.add('is-active');
    }
  }
  if (calcCourse) {
    calcCourse.addEventListener('change', calcRefund);
    calcTotal.addEventListener('input', calcRefund);
    calcAttended.addEventListener('input', calcRefund);
    calcTotal.addEventListener('change', function () {
      var v = parseInt(calcTotal.value, 10);
      if (!isFinite(v) || v < 1) v = 1;
      if (v > 60) v = 60;
      calcTotal.value = String(v);
      calcRefund();
    });
    calcAttended.addEventListener('change', function () {
      var t = parseInt(calcTotal.value, 10) || 1;
      var v = parseInt(calcAttended.value, 10);
      if (!isFinite(v) || v < 0) v = 0;
      if (v > t) v = t;
      calcAttended.value = String(v);
      calcRefund();
    });
    calcRefund();
  }

  /* =========================================================
     CONSULTATION FORM (demo, local only)
     ========================================================= */
  var consultForm = $('#consultForm');
  var consultResult = $('#consultResult');
  var crList = $('#crList');
  var crSms = $('#crSms');
  var crCall = $('#crCall');
  var crAgain = $('#crAgain');
  var fGrade = $('#fGrade');
  var fName = $('#fName');
  var fPhone = $('#fPhone');
  var fConcern = $('#fConcern');

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function setFieldError(input, errId, message) {
    var errEl = document.getElementById(errId);
    if (errEl) errEl.textContent = message || '';
    if (input) {
      if (message) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
  }
  function validPhone(raw) {
    var digits = raw.replace(/\s+/g, '');
    return /^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(digits);
  }

  if (consultForm) {
    consultForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var grade = fGrade.value.trim();
      var name = fName.value.trim();
      var phone = fPhone.value.trim();
      var concern = fConcern.value.trim();
      var firstInvalid = null;

      if (!grade) { setFieldError(fGrade, 'errGrade', '학년을 선택해 주세요.'); firstInvalid = firstInvalid || fGrade; }
      else setFieldError(fGrade, 'errGrade', '');

      if (!name) { setFieldError(fName, 'errName', '학생 이름을 입력해 주세요.'); firstInvalid = firstInvalid || fName; }
      else setFieldError(fName, 'errName', '');

      if (!phone) { setFieldError(fPhone, 'errPhone', '연락처를 입력해 주세요.'); firstInvalid = firstInvalid || fPhone; }
      else if (!validPhone(phone)) { setFieldError(fPhone, 'errPhone', '010-0000-0000 형식으로 입력해 주세요.'); firstInvalid = firstInvalid || fPhone; }
      else setFieldError(fPhone, 'errPhone', '');

      if (firstInvalid) { firstInvalid.focus(); return; }

      var record = { grade: grade, name: name, phone: phone, concern: concern, at: new Date().toISOString() };
      try { localStorage.setItem('ptm-consult-demo-v1', JSON.stringify(record)); } catch (err) { /* file:// or private mode */ }

      if (crList) {
        crList.innerHTML =
          '<dt>학년</dt><dd>' + esc(grade) + '</dd>' +
          '<dt>학생 이름</dt><dd>' + esc(name) + '</dd>' +
          '<dt>연락처</dt><dd class="mono">' + esc(phone) + '</dd>' +
          '<dt>상담 희망</dt><dd>' + (concern ? esc(concern).replace(/\n/g, '<br>') : '—') + '</dd>';
      }

      var smsBody = '[PTM수학 상담 신청]\n학년: ' + grade + '\n학생 이름: ' + name + '\n연락처: ' + phone + '\n상담 희망: ' + (concern || '-');
      if (crSms) crSms.setAttribute('href', 'sms:01053314794?body=' + encodeURIComponent(smsBody));
      if (crCall) crCall.setAttribute('href', 'tel:01053314794');

      consultForm.hidden = true;
      if (consultResult) {
        consultResult.hidden = false;
        consultResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    [fGrade, fName, fPhone].forEach(function (input) {
      if (!input) return;
      input.addEventListener('input', function () {
        if (input.getAttribute('aria-invalid') === 'true') {
          if (input === fGrade) setFieldError(fGrade, 'errGrade', '');
          if (input === fName) setFieldError(fName, 'errName', '');
          if (input === fPhone) setFieldError(fPhone, 'errPhone', '');
        }
      });
      input.addEventListener('change', function () {
        if (input === fGrade) setFieldError(fGrade, 'errGrade', '');
      });
    });
  }

  if (crAgain) {
    crAgain.addEventListener('click', function () {
      if (consultResult) consultResult.hidden = true;
      if (consultForm) consultForm.hidden = false;
      if (fName) fName.focus();
    });
  }
})();
