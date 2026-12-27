
const splash = document.getElementById('introSplash');
const closeIntro = document.getElementById('closeIntro');

function hideSplash() {
  splash?.classList.add('is-done');
}

closeIntro?.addEventListener('click', hideSplash);
// Fecha sozinho após 2.6s se o visitante não clicar
setTimeout(hideSplash, 2600);

