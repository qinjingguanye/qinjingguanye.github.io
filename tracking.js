const playTrigger = document.querySelector('#play-trigger');
const viewerTabs = Array.from(document.querySelectorAll('.viewer-tab'));
const viewerPanels = Array.from(document.querySelectorAll('.viewer-panel'));
let activeVideo = null;

for (const tab of viewerTabs) {
  tab.addEventListener('click', () => {
    const targetId = tab.getAttribute('aria-controls');
    for (const item of viewerTabs) {
      item.setAttribute('aria-selected', item === tab ? 'true' : 'false');
    }
    for (const panel of viewerPanels) {
      panel.hidden = panel.id !== targetId;
    }
    if (activeVideo && targetId !== 'panel-video' && !activeVideo.paused) {
      activeVideo.pause();
    }
  });
}

if (playTrigger) {
  playTrigger.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    const player = document.createElement('video');
    player.src = playTrigger.href;
    const posterImg = playTrigger.querySelector('img');
    if (posterImg) player.poster = posterImg.src;
    player.controls = true;
    player.playsInline = true;
    player.muted = true;
    player.setAttribute('aria-label', '项圈无声实拍视频');

    playTrigger.replaceWith(player);
    activeVideo = player;
    player.focus();
    player.play().catch(() => {});
  });
}
