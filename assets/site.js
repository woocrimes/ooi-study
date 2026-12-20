// Theme toggle + mini-quiz answer reveal. Include with <script src="../assets/site.js" defer></script>
(function () {
  var saved = localStorage.getItem('ooi-theme');
  if (saved) document.documentElement.setAttribute('data-theme', saved);
  document.addEventListener('DOMContentLoaded', function () {
    var b = document.createElement('button');
    b.className = 'theme-btn'; b.textContent = '◐ thema';
    b.onclick = function () {
      var cur = document.documentElement.getAttribute('data-theme') ||
        (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      var next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('ooi-theme', next);
    };
    document.body.appendChild(b);
    // mini-quiz: every .mq list gets a "toon antwoorden" button
    document.querySelectorAll('.mq').forEach(function (mq) {
      var t = document.createElement('button');
      t.textContent = 'Toon antwoorden';
      t.onclick = function () { mq.classList.toggle('show'); t.textContent = mq.classList.contains('show') ? 'Verberg antwoorden' : 'Toon antwoorden'; };
      mq.parentNode.insertBefore(t, mq.nextSibling);
    });
  });
})();
