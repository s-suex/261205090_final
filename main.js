const scene = document.getElementById('scene');
const button = document.getElementById('button');

if (button) {
  button.addEventListener('click', () => {
    scene.classList.toggle('sunrise');
    button.textContent = scene.classList.contains('sunrise') ? '戻す' : '日の出を見る';
  });
}