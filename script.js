// Jharkhand Police Constable portal — site behaviour + free mock test engine
// Base: Sahayak Acharya main.js (nav/back-to-top/year) + script.js (quiz engine), adapted.
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? '✕' : '☰';
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') links.classList.remove('open');
    });
  }
  var page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    var href = (a.getAttribute('href') || '').split('#')[0];
    if (href === page) a.classList.add('active');
  });
  var toTop = document.getElementById('toTop');
  if (toTop) {
    window.addEventListener('scroll', function () {
      toTop.style.display = window.scrollY > 500 ? 'block' : 'none';
    }, { passive: true });
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
})();

// Free mock test engine — renders QUESTIONS, tracks progress, scores on submit
(function () {
  var form = document.getElementById('quiz');
  if (!form || typeof QUESTIONS === 'undefined') return;
  var prog = document.getElementById('progress');
  var fill = document.getElementById('progressFill');
  var total = QUESTIONS.length;

  QUESTIONS.forEach(function (q, i) {
    var d = document.createElement('div');
    d.className = 'q';
    d.id = 'q' + i;
    d.innerHTML = '<p>' + (i + 1) + '. ' + q.q + '</p>' +
      q.o.map(function (o, j) {
        return '<label><input type="radio" name="q' + i + '" value="' + j + '">' +
          'ABCD'[j] + ') ' + o + '</label>';
      }).join('');
    form.appendChild(d);
  });

  function updateProgress() {
    var done = form.querySelectorAll('input:checked').length;
    prog.textContent = done + '/' + total + ' हल किए';
    if (fill) fill.style.width = (done / total * 100) + '%';
  }
  form.addEventListener('change', function (e) {
    var qBox = e.target.closest('.q');
    if (qBox) {
      qBox.querySelectorAll('label').forEach(function (l) { l.classList.remove('selected'); });
      e.target.closest('label').classList.add('selected');
    }
    updateProgress();
  });
  updateProgress();

  var sec = 0;
  var tm = document.getElementById('timer');
  var iv = setInterval(function () {
    sec++;
    tm.textContent = '⏱ ' + String(Math.floor(sec / 60)).padStart(2, '0') +
      ':' + String(sec % 60).padStart(2, '0');
  }, 1000);

  document.getElementById('submitBtn').onclick = function () {
    clearInterval(iv);
    var score = 0, attempted = 0;
    QUESTIONS.forEach(function (q, i) {
      var sel = form.querySelector('input[name=q' + i + ']:checked');
      var labels = document.querySelectorAll('#q' + i + ' label');
      labels[q.a].classList.add('correct');
      if (sel) {
        attempted++;
        if (+sel.value === q.a) score++;
        else labels[+sel.value].classList.add('wrong');
      }
      form.querySelectorAll('input[name=q' + i + ']').forEach(function (r) { r.disabled = true; });
      var e = document.createElement('div');
      e.className = 'exp';
      e.innerHTML = '✅ सही जवाब: <strong>' + 'ABCD'[q.a] + ') ' + q.o[q.a] + '</strong><br>' + q.e;
      document.getElementById('q' + i).appendChild(e);
    });
    var pct = Math.round(score / total * 100);
    var msg = pct >= 80 ? 'बहुत बढ़िया! आप सही दिशा में हैं। 🎉'
      : pct >= 50 ? 'अच्छा है, थोड़ी और प्रैक्टिस करें।'
      : 'सिलेबस के विषयों से शुरुआत करें, सुधार ज़रूर होगा।';
    var r = document.getElementById('result');
    r.hidden = false;
    r.innerHTML = '<div class="score">' + score + '/' + total + '</div>' +
      '<p><strong>' + pct + '%</strong> · ' + msg + '</p>' +
      '<p>हल किए: ' + attempted + ' प्रश्न · समय: ' + tm.textContent.replace('⏱ ', '') + '</p>' +
      '<p>नीचे हर प्रश्न का सही जवाब व व्याख्या देखें। और तैयारी के लिए <a href="syllabus.html">सिलेबस</a> व <a href="exam-date.html#running">दौड़ प्लान</a> देखें।</p>';
    r.scrollIntoView({ behavior: 'smooth' });
    document.getElementById('submitBtn').disabled = true;
    var rb = document.getElementById('restartBtn');
    if (rb) rb.hidden = false;
  };

  var restart = document.getElementById('restartBtn');
  if (restart) restart.onclick = function () { location.reload(); };
})();
