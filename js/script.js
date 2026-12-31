const button = document.getElementById('next');
const statusText = document.getElementById('status');
let count = 0, timer;

button.addEventListener('click', () => {
  // restart the animation on rapid clicks
  button.classList.remove('active');
  void button.offsetWidth;
  button.classList.add('active');
  clearTimeout(timer);
  timer = setTimeout(() => button.classList.remove('active'), 900);

  count += 1;
  statusText.textContent = `Next clicked ${count} ${count === 1 ? 'time' : 'times'}`;

  // Add your own action here, e.g. window.location.href = 'page2.html';
});

// show the pressed state for keyboard users too
button.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') button.classList.add('pressed');
});
['keyup', 'blur'].forEach(type =>
  button.addEventListener(type, () => button.classList.remove('pressed')));
