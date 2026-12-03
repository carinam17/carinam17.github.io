// Slide viewer for case study pages. Each .viewer holds a .viewer-stage of <img>s.
// Without this script every slide shows, stacked. With it: prev/next, counter, arrow keys.
document.querySelectorAll('.viewer').forEach(function (viewer) {
  var imgs = viewer.querySelectorAll('.viewer-stage img');
  if (imgs.length < 2) return;
  var prev = viewer.querySelector('[data-dir="-1"]');
  var next = viewer.querySelector('[data-dir="1"]');
  var count = viewer.querySelector('.viewer-count');
  var label = viewer.querySelector('.viewer-label');
  var full = viewer.querySelector('.viewer-full');
  var i = 0;
  function show(n) {
    imgs[i].classList.remove('on');
    i = Math.max(0, Math.min(imgs.length - 1, n));
    imgs[i].classList.add('on');
    count.textContent = (i + 1) + ' / ' + imgs.length;
    if (label) label.textContent = imgs[i].dataset.label || '';
    if (full) full.href = imgs[i].getAttribute('src');
    prev.disabled = i === 0;
    next.disabled = i === imgs.length - 1;
  }
  prev.addEventListener('click', function () { show(i - 1); });
  next.addEventListener('click', function () { show(i + 1); });
  viewer.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
  viewer.classList.add('js');
  show(0);
});
