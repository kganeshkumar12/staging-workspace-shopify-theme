document.querySelectorAll('[data-tours-toggle]').forEach(function (button) {
  if (button.dataset.toursBound) return;
  button.dataset.toursBound = 'true';
  button.addEventListener('click', function () {
    var list = document.getElementById(button.getAttribute('aria-controls'));
    if (!list) return;
    var extras = list.querySelectorAll('[data-tours-extra]');
    extras.forEach(function (item) { item.hidden = false; });
    button.setAttribute('aria-expanded', 'true');
    var first = extras[0];
    if (first) {
      first.setAttribute('tabindex', '-1');
      first.focus();
    }
    button.hidden = true;
  });
});
