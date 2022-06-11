const form = document.querySelector('form');
const fun = document.querySelector('#fun');
const study = document.querySelector('#study');
const ratio = document.querySelector('output');
const summary = document.querySelector('#summary');
const bar = document.querySelector('.bar');

function gcd(a, b) {
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
}

function update() {
  const learning = Number(study.value);
  const entertainment = Number(fun.value);
  const total = learning + entertainment;
  let message = '';

  if (!study.validity.valid || !fun.validity.valid) {
    message = 'Use whole minutes between 0 and 1,440.';
  } else if (total > 1440) {
    message = 'That adds up to more than 24 hours. Check your minutes.';
  } else if (!total) {
    message = 'Your daily split will appear here.';
  }

  bar.classList.toggle('active', !message);
  if (message) {
    ratio.value = '— : —';
    summary.textContent = message;
    bar.firstElementChild.style.width = '0';
    return;
  }

  const divisor = gcd(learning, entertainment);
  ratio.value = learning / divisor + ' : ' + entertainment / divisor;
  const percent = Math.round(100 * learning / total);
  summary.textContent = total + ' min total · ' + percent + '% education · ' +
    (100 - percent) + '% entertainment';
  bar.firstElementChild.style.width = (100 * entertainment / total) + '%';
}

form.addEventListener('input', update);
form.addEventListener('reset', () => requestAnimationFrame(update));
form.querySelector('button[type="button"]').addEventListener('click', () => {
  fun.value = 60;
  study.value = 30;
  update();
});
update();
