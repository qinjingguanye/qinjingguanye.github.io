const dialog = document.querySelector('#cs-dialog');
const closeBtn = document.querySelector('#cs-close');
const brief = document.querySelector('#brief');
const copyBriefBtn = document.querySelector('#copy-brief');
const copyStatus = document.querySelector('#copy-status');
const typeButtons = Array.from(document.querySelectorAll('[data-type]'));

let lastTrigger = null;

function setBriefType(typeValue) {
  if (!brief) return;
  for (const btn of typeButtons) {
    btn.setAttribute('aria-pressed', btn.dataset.type === typeValue ? 'true' : 'false');
  }
  if (!typeValue) return;

  const lines = brief.value.split('\n');
  const idx = lines.findIndex((line) => /^需求类型[：:]/.test(line.trim()));
  if (idx !== -1) {
    lines[idx] = `需求类型：${typeValue}`;
  } else {
    lines.unshift(`需求类型：${typeValue}`);
  }
  brief.value = lines.join('\n');
  if (copyStatus) copyStatus.textContent = '';
}

function openCustomerService(preselectedType, triggerEl) {
  if (!dialog) return;
  lastTrigger = triggerEl || document.activeElement;
  if (preselectedType) {
    setBriefType(preselectedType);
  }
  if (copyStatus) copyStatus.textContent = '';
  if (!dialog.open) {
    dialog.showModal();
    document.body.classList.add('modal-open');
  }
  if (brief) {
    brief.focus();
  }
}

function closeCustomerService() {
  if (!dialog || !dialog.open) return;
  dialog.close();
}

if (dialog) {
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      closeCustomerService();
    }
  });
}

if (closeBtn) {
  closeBtn.addEventListener('click', closeCustomerService);
}

for (const trigger of document.querySelectorAll('[data-open-cs]')) {
  trigger.addEventListener('click', () => {
    openCustomerService(trigger.dataset.openCs, trigger);
  });
}

for (const btn of typeButtons) {
  btn.addEventListener('click', () => {
    setBriefType(btn.dataset.type);
  });
}

async function writeClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(temp);
    return ok;
  }
}

if (copyBriefBtn && brief) {
  copyBriefBtn.addEventListener('click', async () => {
    const ok = await writeClipboard(brief.value);
    if (ok) {
      if (copyStatus) copyStatus.textContent = '已复制';
    } else {
      brief.focus();
      brief.select();
      if (copyStatus) copyStatus.textContent = '已全选，请手动复制';
    }
  });
}

for (const inlineBtn of document.querySelectorAll('[data-copy]')) {
  inlineBtn.addEventListener('click', async () => {
    const val = inlineBtn.dataset.copy;
    if (!val) return;
    const orig = inlineBtn.textContent;
    const ok = await writeClipboard(val);
    inlineBtn.textContent = ok ? '已复制' : val;
    setTimeout(() => {
      inlineBtn.textContent = orig;
    }, 1600);
  });
}

/* Retina HiDPI Canvas 首屏自然精灵环绕场（10帧拍翅滑翔飞鸟 + 振翅双蝶 + 秦岭植物叶片与微风尾迹） */
(function initHeroNatureCanvas() {
  const canvas = document.querySelector('#hero-canvas');
  const wrap = document.querySelector('#hero-wrap');
  const content = document.querySelector('#hero-content');
  if (!canvas || !wrap || !content || typeof Path2D === 'undefined') return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const RAW_BIRDS = [{"cx": 185.5, "cy": 272.0, "d": "M51 288.38c13.33-5.34 35.33-9.34 66-12 0 0 18.44-9.95 55-15 1.04-.15 7.5-8 36-13 16 0 21-3.88 30 5 3.53-13.53 19.13-16.58 29-15 6.9 1.1 11.3 5.93 12 8 4 12 21 5 30 12-23 6-23 7-32 11-16 14-31 31-47 31-16 4-32.83 5.33-50.5 4-1 4-3.5 6.66-7.5 8-6 2-1-9-4-12s-3 10-17 18c-1-14-5-10-5-18s4 13-17 18c-14 3.33-31.67 4-53 2 26-8.67 41.33-16.34 46-23-5 0-18-1-21-9-14-4.5-30.67-4.5-50 0z"}, {"cx": 544.5, "cy": 272.0, "d": "M639 273c0 2.07-10 3-16 5-9 1-8 8-14 7s-5 8-19 14c2 11 21 9 36 19 29 30.62 18 19 37 63 14 28 18 30 27 57-1 1-11-1-14-7-1 5-5 1-4 7-5-1-8-8-12-11-4-1 1 7-2 8-4 0-5-8-9-8-4 1 1 6-2 7-33-30-43-21-43-36-8 10-10-2-19 3-4-5-6-10-2-17-1-5-7 5-11 3-1.33-6 1-12.67 7-20-6.67 6.67-14 10-22 10 1-10-1-6.5 5-16-6 7.5-13 8-19 6-4.43-2.1 4-8 2-11.5-8 0-22.76-.3-24-3.5-3.26-8.4 8-19 4-25-3.12-4.67-12 9-15-3 0-12-4.67-17-14-15-8.67-1.33-19.33-1.33-32 0-19 2-27-5-58-5 10-5 9-13 27-13-21-3-10-10-45-13 30-8 32 0 54 7 68-7 22-15 94-22 14-2 36-4 58 2 5-2 6-5 15-6 8 0 12.67 3.67 14 11 10.67.72 16 1.72 16 3z"}, {"cx": 903.5, "cy": 272.0, "d": "M729 299.03c32-14 56-26 90-40 20-6 37-5 56-8 28 0 17-8 55-3 8-1 10.95-7.5 19-7 8.67 0 13.33 2.66 14 8l26 5-24 5c-2.67 5.33-8 8.33-16 9-12 12-11 18-29 21 22 13 23 17 64 38 13 11 13 15 17 31 4 15.98 14.06 25.74 21 35 26 46 23 59 45 80-11-1-23-8-28-13-4-1-3 5-3 8-6-2-8-15-16-13-3.46 0 4 5 0 13-13-5-14-7-16-13-3-4-7-11-3-12-2 8 0 12-6 12-5-10-7-3-11-12-8-14-17-12-17-29-4 0-7 4-10 9-3-4 0-9-1-12-2 .66-4.33 1.66-7 3-2-12.67-2-21.67 0-27-8 2-4 6-15 10-5-6-4-12-2-21-5 6-5-3-12 2-9-9-10-18-25-18-5-12-3-20-11-22-3.23.86-4 10-6 7s-2-10-5-12c-2-3-6 6-9 3 0-5-2-11-6-14-3-4-5 0-10 3-2-5-2-9-1-14-4-1-14 5-12-2 0-7-4-4-8-4-5 0 1-5-1-6-5-2-13 2-21 6-5-2 4-10 0-10-31-1-38 7-76 4z"}, {"cx": 1262.5, "cy": 272.0, "d": "M1367 254.1l-18-3c-2-6-5.33-9.35-10-10-14-1-17 7-22 10-21-3-19-1-35 0-30-5-36 4-50 7-36 5-33 9-48 16-34 18-41 19-75 29 6.67.65 14 0 22-2-14.67 4-21 6.32-19 7 31-5 29.02 4.23 52 0 11-3 10-9 13-12 2 7 1 7 2 13 16-3 21-2 30-2 3 4-3.66 8.6 0 10 4-1.35 9.33-2.68 16-4-4 4.65-5.67 8.32-5 11 15 2 12 4 24 1-11 4-11 4-16 10 16 3 14 1 24 2-4 4-3 8-1 11 6-3 9.53-4.5 12-3-3 3.44-5 7-2 9 10-2 12.4-5.28 15-2-3 8 0 11 1 22 5 0 10-2 15-4 1 8-3 8-3 16 6 3 13-3 17-1-7 4-7 6-8 9 7 3 6 2 14 0-5.33 4-7 7.65-5 11 5.33-3.35 8.33-3.35 9 0-2 6 0 7 1 15 10-5 10 2 21 5 5.97 3.27 6.4 10.54 11 14 9 6.74 20 9 19 9s-9-11-5-10c3.33 4 7.67 8.32 13 13 0-8-.67-13.68-2-17 9 14 12 12 28 23 3-13-6-18-15-28 19 22 19 20 30 24-24-30-20-26-29-53-14-26-24-61-39-75-18-12-19-17-38-26-3.33-4.68-7.33-8-12-10 12-2 21.33-5.68 28-11 2-5 7-5 11-9 6-1.35 9.67-4.35 11-9l18-6z"}, {"cx": 1633.5, "cy": 272.0, "d": "M1751 256c-11-1-12-4-24-6-3-6-4-5-10-7-14 0-21 7-29 12-24-3-31-1-44 2-46 12-43 12-70 23-46 27-39 30-58 40 23 6 31-3 47-7-6.67 2.67-8.67 6-6 10 6.67-2.67 11-3.67 13-3-5 2-9.7 10.57-5 10 27-2 30.7-14.27 46-15-4 5-6 8-4 13 12-3 11-2 18-4-2 6-3 6 0 15 8.5 2 13-5 13-5 4 4 0 11 0 20 11 0 11 2 15 0-2 8 2 8 5 14 4-8 7-5 14-12-2 13 5 12 6 21 10-9 11-11 13-21-4 15 2 17 5 28 4-7 7-7 8-16 1 5 3.98 7.87 5 6 3-10 3.32-8.12 4-6-3 13 2 16 5 27 7-12 5-18 5-19 2 15 15 8 28 33 4-14-16-38-23-73-4-23-3-28-14-43-3-7-10-8-13-7 8-4 7-8 12-15 15-2 11-5 15-10-1 0 5-4 23-5z"}, {"cx": 2003.5, "cy": 272.0, "d": "M2119.66 270.36c0-3-11-6-20-6-1.34-2.67-3.67-5-7-7-5.34-2.67-12.34-2.67-21 0-8 1-16-13-8-26 7-3 10-9 11-14-8-4-11-5-22-4-65 4-85 28-110 50-8 7 10 5 18 5-42 0-78 41-72 37s16 6 35-11c2-1-7 5-15 15 21-3 21-6 39-4-2 7 3.6 7.22 9 8 4.33.62 9.2-.44 15 0 12.53 1.4 13-1 18-1 6 0 5.35.6 9 0 9-2 7-3 10-7-3 8 1 11 6 21 7-6 6-14 6-19 0 13-1 9 2 17 6-5 6-4 8-12-3 10-1 17 3 28 5 0 6.84-4.66 10-3 0 5 0 3 6 13 5-5 2 3 7-8-1 10 4 4 10 18 5-10 3-14-1-23 6 13 8 12 13 19 2-19-1-23-7-36 3-19-6-20-5-33.5 8-10.5 15 2 24-6.5 7-1 4-4 9-7 8-5 19 1 20-3z"}, {"cx": 2374.5, "cy": 272.0, "d": "M2485 278.84c-6-3-7-1-16-3 1-5-4.66-10-11-10-9.16 0-9.5 5.2-21 8-9 2.2-12.7 3.03-18-2-24-15-11-19-32-44-9-7-12-11-4-21 13-14 17-22 17-32-4-7-85-3-113 34 5.06 1.15 16.8-6.7 20.65-6 4.35 1-18.65 13-9.65 11 9-2 15-7 21-7 2.67-.05-2 2-3 7 3.78.9 9.8-1.85 16-3 3.52-.65 7.9.34 10 0-4 3-10 1-20 17 6 5.5 14-1.5 20-1.5-3 5.5-11 2.5-15 20.5 2 4 11-6 9-2 0 4-7 2-9 18 6 0 8-7 9-2-2 3-5 3-5 9 3 3 9-4 11-4-1 2-6 2-6 10-38 9-49 18-68 30 7 4.9 23-5 25-1-1.46 3.22-11 5.9-28 11 17 2 31 2 42.65-5.1 10.35 1.1 18.57-1.9 21.35-1.9 4 6 0 13 7 15 3-5 8-12 9-15 3-2-5 11 3 13 9 0 19 7 36 7 18 0 22-6 42-13 12-1 20-5 25-18 3-8 9-4 18-13 2-2 12-3 16-6z"}, {"cx": 2744.5, "cy": 272.0, "d": "M2859 275.74c-.52-2.35-8-3-20-5-6.62-3.1-7.68-9-14-9-13 0-7.83 6.16-21 9-7.7 1.67-15 2-20 0s-6.32-3.7-10-6c-19.2-11.9-10.17.25-19.17-20-10.54-12-10.6-24.55-6.83-42 .97-4.5 2.27-8.15 4-11 6-9.83 12.67-30.6 11-45-1.4-12.16-11-14-27-17-21-4-33-5-58-2-9 8-21 5-33 21 9-1 7-3 14 3 8-4 15.48-1.3 16-1 7.16 4.13-3.54 3.73 1 6 6 0 2 4 0 9 5-.5 8-1 6 4 4.4 3.22 8.36-3.24 9 1 .86 5.76-11.7 9.4-9 17 18 3 20 5 22 7-4 1 3 2-26 11 3 10 14 6 15 16 0 7-9 4-12 17 12 2 9 6 23 6-5 0-18 4-26 12 9 2 6 6 14 7 7 3 6 3.36 4 7-6.5 11.86-5 15-20 23s-26.3 15.78-35 22c-4.63 3.32-7.48 8.23-11 12 12-2 12-3 15-2 2 4 1-3 0 11 6-5 16-12 22-16 5 0 13-3 17 0 5 0 0-7 0-8.96 0-1.96 3.48 5.8 5 3.96 5-6 4-9 3-14 4 3 1 10.9 6 12 19 6 21 5 42-1 1.2-.07 2.95-.92 4.3-.96 1.2 1.42.7 3 3.7 3.96 1.57-2.35 4.93-3.06 6.83-3.1.52 0-.24-.93 0-.86 10 3 17.17 3.96 32.17.96 13-8 24-5 35-17 14-6 14-10 17-16 4-3 9 0 20-4z"}, {"cx": 3115.5, "cy": 272.0, "d": "M3243 286c-8-3-7-2-17-4-7.6-3.28-5-11-21-13-16.1 1.03-15 14-31 13-10.43-.65-13-7-21-11s-13-5-19-12c-13-42-1.27-9.56-3-59-.27-7.56-6-44-1-54 8-3 4.84-13.8 0-22-32-34-40.22-58.03-60-79-4-1 5 12-2 7-8.8-5.08-7-14-23-22 1 5 4 12 2 15-5-3-14-23-20-23 1 4 8 11 8 23 0 4-14-6-9-1s7 13 9 19c7.25 13.18 22 23 22 22-3-1-17-12-26-11 2 5 8 7 10 17-2 2 0 3-8 0 4 19 14 28 35 41 2.6 4.24-11.1-4.18-14-1-2.6 2.82 1.67 8.6 5 15 9.17 17.6 18.32 18.92 20 30-1 4-9.77-1.26-14 2-2.27 1.74 4.75 5.74 4 10-.75 4.24-9.22 1.68-8 6 2.48 2.98-2 12-1 17s4 6 4 11 7-2 8 6c5 4-1 4-8 12 5 5 10 4 8 14s-7 6-12 12c-5 7-3 11-10 17-9 8-15 4-31 16-13 7-14 2-30 13 18 2 36 12 68 5 5 2-5 5-2 7 14 1 16 3 23 0-4 3-10.62 8.7-7 9 8.53.74 23.38-.95 30 0 8.4 1.2 12.75 5 27 5 7.7 0 16.25-8.18 21-7 7.3 1.8 6 2.93 17 0 19.33-5.15 24-9 39-19 8-12 13-9 20-21 11-2 18-2 18-5z"}, {"cx": 3485.5, "cy": 272.0, "d": "M3595.2 274c0-2.56-5-4-13-7-4.25-3.13 0-8-10-10-17 0-11.03 8.98-21 12-10-1-9-2-21 1-4.15 1.04-3.9-10.8-6-13-2.97-3.06-5-3-10-8-3-11 6-24 3-45-1.34-9.32-4.68-21.56-9-33-2.45-13.1-2-10-13-23-21-28-37-37-47-67-4.96-4.56-.68 12.44-5 11-7.68-2.56-15.4-19-19-19-2.9 0 7.5 17.9 4 23-3 4.4-17-7.67-17-5 0 3.33 8 16 15 19-4 4-9.5-4.6-11-1 7 9 1 11 6 24 5.77 12.05 11 8 16 18-3.62 4.17-24.5-6.8-26-3-1.02 2.53 9.7 2.7 17 10 6 6 1.8 13.48 6 16 5 3 2 6 8 13s10-2 8 8c-.94 4.66-4 4.34-4 9 0 5.34 8-1 6 5 0 2.57-4 4-6 8 0 .72 7.58-1.47 8 1 1.08 6.53-7.23 11.8-4 17 3.27 5.3 12 4 17 3-5 4-13 3.95-13 9 0 9.45 10 13 4 18 2 5-5 9-4 13s5.17 8.47 10 10c3.24 1.03 9 2 6 3-6 2-7-1-12 3-4.25 0-2-6-10-4-24 4-60 20-73 34-2 3 12-3 21-4-8 3-20 7-5 6 11 1 28 0 57-5 21.46-.66 17 7 39 2 11 3 28 6 43-5 14-2 15.58-9.85 33-23 6-2 11-11 14-17 7.8-3.53 12-1 18-4z"}];
  const BIRD_FRAMES = RAW_BIRDS.map((f) => ({
    cx: f.cx,
    cy: f.cy,
    path: new Path2D(f.d)
  }));

  let m = null;
  let dpr = 1;

  function resize() {
    const wr = wrap.getBoundingClientRect();
    const cr = content.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    canvas.width = Math.max(1, Math.round(wr.width * dpr));
    canvas.height = Math.max(1, Math.round(wr.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const textLeft = cr.left - wr.left;
    const textTop = cr.top - wr.top;
    const textW = cr.width;
    const textH = cr.height;

    m = {
      w: wr.width,
      h: wr.height,
      textLeft,
      textRight: textLeft + textW,
      textTop,
      textBottom: textTop + textH,
      tx: textLeft + textW * 0.5,
      ty: textTop + textH * 0.5,
      safeRx: textW * 0.5 * 1.19 + 26,
      safeRy: textH * 0.5 * 1.19 + 22,
      hasLeftLane: textLeft >= 64,
      isCompact: wr.width < 680
    };
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  // 鼠标微风轻拂交互
  const pointer = { x: -9999, y: -9999, active: false };
  wrap.addEventListener('pointermove', (e) => {
    const r = wrap.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
    pointer.active = true;
  }, { passive: true });
  wrap.addEventListener('pointerleave', () => {
    pointer.active = false;
  }, { passive: true });

  const sprites = [
    // 1. 主环绕飞鸟（放大至清晰展翅比例 + 拍翅与展翅滑翔帧 Frame 2 自然衔接）
    { id: 'bird-1', type: 'bird', orbit: 'ring', speed: 0.25, phase: 0.35, rxMul: 0.98, ryMul: 0.98, amp: 7, dir: 1, size: 0.148, color: '#283e33', alpha: 0.76, trail: [], trailMax: 26, trailColor: 'rgba(54, 88, 71, 0.11)', flip: 1, pitch: 0, bx: 0, by: 0 },
    // 2. 右侧开阔空域伴飞林鸟
    { id: 'bird-2', type: 'bird', orbit: 'meadow', speed: 0.33, phase: 2.45, rxMul: 0.86, ryMul: 0.78, amp: 5, dir: 1, size: 0.112, color: '#3f5c4e', alpha: 0.56, trail: [], trailMax: 20, trailColor: 'rgba(72, 104, 88, 0.085)', flip: 1, pitch: 0, bx: 0, by: 0 },
    // 3. 秦岭翠凤蝶（3D 双翼脉络振翅 + 升力起伏）
    { id: 'bf-jade', type: 'butterfly', orbit: 'ring', speed: 0.21, phase: 3.9, rxMul: 0.94, ryMul: 0.95, amp: 10, dir: -1, size: 1.12, c1: '#45785b', c2: '#86b598', vein: '#294736', flapSpeed: 9.2, alpha: 0.88, trail: [], trailMax: 18, trailColor: 'rgba(76, 126, 98, 0.09)', heading: 0, bx: 0, by: 0 },
    // 4. 山野暖金粉蝶
    { id: 'bf-amber', type: 'butterfly', orbit: 'meadow', speed: 0.28, phase: 4.5, rxMul: 0.94, ryMul: 0.86, amp: 9, dir: -1, size: 0.94, c1: '#c29144', c2: '#e4c790', vein: '#6e5023', flapSpeed: 10.6, alpha: 0.84, trail: [], trailMax: 15, trailColor: 'rgba(194, 145, 68, 0.085)', heading: 0, bx: 0, by: 0 },
    // 5. 左上巡游淡青小粉蝶（平衡标题左上方视觉密度）
    { id: 'bf-mist', type: 'butterfly', orbit: 'ring', speed: 0.18, phase: 2.15, rxMul: 0.89, ryMul: 0.92, amp: 8, dir: 1, size: 0.82, c1: '#658f7c', c2: '#a4c4b5', vein: '#3b594b', flapSpeed: 11.2, alpha: 0.74, trail: [], trailMax: 12, trailColor: 'rgba(101, 143, 124, 0.07)', heading: 0, bx: 0, by: 0 },
    // 6. 银杏扇叶
    { id: 'ginkgo', type: 'ginkgo', orbit: 'ring', speed: 0.145, phase: 4.85, rxMul: 1.02, ryMul: 1.01, amp: 8, dir: 1, size: 1.04, spin: 0.48, tumble: 1.15, alpha: 0.78, bx: 0, by: 0 },
    // 7. 秦岭阔叶
    { id: 'leaf-1', type: 'leaf', orbit: 'ring', speed: 0.13, phase: 5.4, rxMul: 0.91, ryMul: 1.02, amp: 7, dir: -1, size: 0.96, spin: -0.42, tumble: 0.95, color: '#5e8a70', vein: '#3d614b', alpha: 0.74, bx: 0, by: 0 },
    // 8. 蒲公英绒羽伞
    { id: 'pappus', type: 'pappus', orbit: 'ring', speed: 0.115, phase: 1.15, rxMul: 0.97, ryMul: 0.94, amp: 9, dir: 1, size: 1.02, sway: 0.9, alpha: 0.78, bx: 0, by: 0 }
  ];

  // 光滑解析轨道采样（导数连续，无硬墙碰撞抖动）
  function sampleOrbit(sp, t) {
    const theta = t * sp.speed * sp.dir + sp.phase;
    let x, y;

    if (sp.orbit === 'meadow') {
      if (!m.isCompact && m.w - m.textRight > 140) {
        const leftBound = m.textRight + 38;
        const rightBound = m.w - 34;
        const cx = (leftBound + rightBound) * 0.5;
        const rx = Math.max(46, (rightBound - leftBound) * 0.46 * sp.rxMul);
        const cy = m.ty - 2;
        const ry = Math.min(72, m.h * 0.34) * sp.ryMul;
        x = cx + rx * Math.cos(theta) + 7 * Math.sin(2 * theta);
        y = cy + ry * Math.sin(theta) + sp.amp * Math.cos(3 * theta) * 0.38;
      } else {
        const cx = m.w * 0.68;
        const cy = Math.max(24, m.textTop - 22);
        x = cx + (m.w * 0.24) * Math.cos(theta);
        y = cy + 11 * Math.sin(2 * theta);
      }
    } else if (m.hasLeftLane) {
      const leftMarginX = Math.max(28, m.textLeft - 38);
      const rightMarginX = Math.min(m.w - 34, m.textRight + 210);
      const ringCx = (leftMarginX + rightMarginX) * 0.5;
      const ringRx = ((rightMarginX - leftMarginX) * 0.5) * sp.rxMul;
      const ringRy = (m.safeRy + 15) * sp.ryMul;
      x = ringCx + ringRx * Math.cos(theta);
      y = m.ty + ringRy * Math.sin(theta) + sp.amp * Math.sin(3 * theta + sp.phase) * 0.36;
    } else {
      const u = (Math.sin(theta) + 1) * 0.5;
      const arc = -Math.PI * 0.76 + u * (Math.PI * 1.52);
      x = m.tx + (m.safeRx * 0.88) * Math.cos(arc);
      y = m.ty + (m.safeRy + 13) * Math.sin(arc);
    }

    // L4 超椭圆外接安全场：完整包裹矩形四角（包括「西」字左上角），C∞ 光滑无切角
    const dx = x - m.tx;
    const dy = y - m.ty;
    const nx = dx / m.safeRx;
    const ny = dy / m.safeRy;
    const norm4 = nx * nx * nx * nx + ny * ny * ny * ny;
    if (norm4 < 1.0 && norm4 > 0.000001) {
      const r4 = Math.pow(norm4, 0.25);
      const scale = 1.03 / r4;
      x = m.tx + dx * scale;
      y = m.ty + dy * scale;
    }

    x = Math.max(20, Math.min(m.w - 20, x));
    y = Math.max(16, Math.min(m.h - 16, y));
    const depth = 0.86 + 0.14 * Math.sin(theta + 0.65);
    return { x, y, theta, depth };
  }

  function drawBreezeLines(t) {
    ctx.save();
    ctx.lineWidth = 0.85;
    for (let i = 0; i < 3; i++) {
      const yBase = m.ty - 52 + i * 54;
      const startX = m.isCompact ? m.w * 0.15 : Math.max(m.textRight - 40, m.w * 0.56);
      const endX = m.w - 24;
      if (endX - startX < 90) continue;
      const wave1 = Math.sin(t * 0.45 + i * 1.4) * 12;
      const wave2 = Math.cos(t * 0.38 + i * 1.9) * 12;

      const grad = ctx.createLinearGradient(startX, yBase, endX, yBase);
      grad.addColorStop(0, 'rgba(115, 134, 123, 0)');
      grad.addColorStop(0.45, 'rgba(115, 134, 123, 0.065)');
      grad.addColorStop(1, 'rgba(115, 134, 123, 0)');
      ctx.strokeStyle = grad;

      ctx.beginPath();
      ctx.moveTo(startX, yBase + wave1 * 0.4);
      ctx.bezierCurveTo(
        startX + (endX - startX) * 0.33, yBase - 18 + wave1,
        startX + (endX - startX) * 0.68, yBase + 18 + wave2,
        endX, yBase - wave2 * 0.4
      );
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawTrail(trail, color, maxWidth) {
    if (trail.length < 3) return;
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 1; i < trail.length; i++) {
      const p0 = trail[i - 1];
      const p1 = trail[i];
      if (Math.hypot(p1.x - p0.x, p1.y - p0.y) > 45) continue;
      const ratio = i / trail.length;
      ctx.strokeStyle = color;
      ctx.globalAlpha = ratio * ratio;
      ctx.lineWidth = maxWidth * ratio;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawBird(sp, x, y, vx, vy, scale, t) {
    if (Math.abs(vx) > 0.08) {
      sp.flip = vx > 0 ? 1 : -1;
    }
    const targetPitch = Math.max(-0.24, Math.min(0.24, Math.atan2(vy, Math.abs(vx) + 0.45)));
    sp.pitch += (targetPitch - sp.pitch) * 0.12;

    // 拍翅与展翅滑翔自然交替：滑翔段停留在宽展翅姿态（Frame 2），其余时段流畅循环 10 帧拍翅
    const glideWave = Math.sin(t * 1.35 + sp.phase * 2.1);
    let frameIdx = 2;
    if (glideWave > -0.42) {
      frameIdx = Math.floor(((t * 13.5 + sp.phase * 4) % 10 + 10) % 10);
    }
    const frame = BIRD_FRAMES[frameIdx];
    const s = sp.size * scale * (m.isCompact ? 0.78 : 1.0);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(sp.pitch * sp.flip);
    ctx.scale(sp.flip * s, s);
    ctx.translate(-frame.cx, -frame.cy);
    ctx.fillStyle = sp.color;
    ctx.globalAlpha = sp.alpha * (0.78 + 0.22 * scale);
    ctx.fill(frame.path);
    ctx.restore();
  }

  function drawButterfly(sp, x, y, vx, vy, scale, t) {
    const flapPhase = t * sp.flapSpeed + sp.phase;
    const wingOpen = 0.20 + 0.80 * Math.pow(Math.abs(Math.sin(flapPhase)), 0.72);
    const liftBob = -2.4 * Math.sin(flapPhase * 2);

    const targetHeading = Math.atan2(vy, vx) + Math.PI * 0.5;
    let diff = ((targetHeading - sp.heading + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    sp.heading += diff * 0.08;

    const s = sp.size * scale * (m.isCompact ? 0.78 : 1.0);

    ctx.save();
    ctx.translate(x, y + liftBob);
    ctx.rotate(sp.heading);
    ctx.scale(s, s);
    ctx.globalAlpha = sp.alpha;

    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side * wingOpen, 1);

      // 前翅（精致弧面凤蝶廓形）
      ctx.fillStyle = sp.c1;
      ctx.beginPath();
      ctx.moveTo(0.6, -1.5);
      ctx.bezierCurveTo(5.5, -10.5, 14.8, -11.2, 14.2, -3.6);
      ctx.bezierCurveTo(13.8, 1.4, 7.4, 2.8, 0.6, 1.2);
      ctx.closePath();
      ctx.fill();

      // 后翅（带燕尾轻盈弧角）
      ctx.fillStyle = sp.c2;
      ctx.beginPath();
      ctx.moveTo(0.6, 1.0);
      ctx.bezierCurveTo(7.2, 2.2, 11.4, 7.2, 8.2, 11.2);
      ctx.bezierCurveTo(6.8, 12.8, 5.8, 14.2, 5.0, 13.4);
      ctx.bezierCurveTo(4.6, 11.4, 2.2, 8.8, 0.5, 4.4);
      ctx.closePath();
      ctx.fill();

      // 翅脉细线
      ctx.strokeStyle = sp.vein;
      ctx.globalAlpha = sp.alpha * 0.36;
      ctx.lineWidth = 0.55;
      ctx.beginPath();
      ctx.moveTo(1.0, -0.5);
      ctx.quadraticCurveTo(7.2, -5.2, 12.2, -4.6);
      ctx.moveTo(1.0, 1.6);
      ctx.quadraticCurveTo(5.6, 5.4, 7.2, 9.6);
      ctx.stroke();

      ctx.restore();
    }

    // 蝶身与触角
    ctx.strokeStyle = sp.vein;
    ctx.globalAlpha = sp.alpha * 0.9;
    ctx.lineWidth = 1.15;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -4.4);
    ctx.lineTo(0, 5.4);
    ctx.stroke();

    ctx.lineWidth = 0.65;
    ctx.beginPath();
    ctx.moveTo(-0.3, -4.4);
    ctx.quadraticCurveTo(-2.2, -7.4, -3.6, -7.8);
    ctx.moveTo(0.3, -4.4);
    ctx.quadraticCurveTo(2.2, -7.4, 3.6, -7.8);
    ctx.stroke();

    ctx.restore();
  }

  function drawGinkgo(sp, x, y, scale, t) {
    const s = sp.size * scale * (m.isCompact ? 0.8 : 1.0);
    const rot = t * sp.spin + Math.sin(t * 1.1 + sp.phase) * 0.35;
    const flip3d = 0.58 + 0.42 * Math.cos(t * sp.tumble + sp.phase);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(s, s * flip3d);
    ctx.globalAlpha = sp.alpha;

    ctx.fillStyle = '#8aa876';
    ctx.beginPath();
    ctx.moveTo(0, 7.5);
    ctx.bezierCurveTo(-1.8, 3.0, -8.5, 0.8, -8.6, -4.2);
    ctx.bezierCurveTo(-6.6, -7.2, -2.6, -7.4, -0.5, -4.6);
    ctx.bezierCurveTo(-0.1, -4.0, 0.1, -4.0, 0.5, -4.6);
    ctx.bezierCurveTo(2.6, -7.4, 6.6, -7.2, 8.6, -4.2);
    ctx.bezierCurveTo(8.5, 0.8, 1.8, 3.0, 0, 7.5);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#627f50';
    ctx.lineWidth = 0.95;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 7.2);
    ctx.quadraticCurveTo(0.3, 9.8, 1.3, 11.2);
    ctx.stroke();

    ctx.lineWidth = 0.45;
    ctx.globalAlpha = sp.alpha * 0.45;
    ctx.beginPath();
    ctx.moveTo(0, 5.6);
    ctx.lineTo(-4.6, -3.6);
    ctx.moveTo(0, 5.6);
    ctx.lineTo(4.6, -3.6);
    ctx.stroke();

    ctx.restore();
  }

  function drawLeaf(sp, x, y, scale, t) {
    const s = sp.size * scale * (m.isCompact ? 0.8 : 1.0);
    const rot = t * sp.spin + Math.cos(t * 1.2 + sp.phase) * 0.4;
    const flip3d = 0.62 + 0.38 * Math.sin(t * sp.tumble + sp.phase);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(s, s * flip3d);
    ctx.globalAlpha = sp.alpha;

    ctx.fillStyle = sp.color;
    ctx.beginPath();
    ctx.moveTo(7.8, -7.2);
    ctx.bezierCurveTo(0.8, -6.5, -5.2, -2.0, -6.4, 5.8);
    ctx.bezierCurveTo(1.0, 5.4, 6.4, 0.4, 7.8, -7.2);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = sp.vein;
    ctx.lineWidth = 0.85;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-7.6, 7.6);
    ctx.quadraticCurveTo(-1.2, 0.8, 5.8, -5.2);
    ctx.stroke();

    ctx.restore();
  }

  function drawPappus(sp, x, y, scale, t) {
    const s = sp.size * scale * (m.isCompact ? 0.82 : 1.0);
    const tilt = Math.sin(t * sp.sway + sp.phase) * 0.28;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.scale(s, s);
    ctx.globalAlpha = sp.alpha;
    ctx.strokeStyle = '#7b8c84';
    ctx.lineCap = 'round';

    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.lineTo(0, 7.4);
    ctx.moveTo(0, 7.4);
    ctx.lineTo(-0.7, 9.1);
    ctx.moveTo(0, 7.4);
    ctx.lineTo(0.7, 9.1);
    ctx.stroke();

    ctx.lineWidth = 0.65;
    const rays = [-1.15, -0.78, -0.42, 0, 0.42, 0.78, 1.15];
    ctx.beginPath();
    for (const a of rays) {
      ctx.moveTo(0, -1);
      ctx.lineTo(Math.sin(a) * 6.8, -1 - Math.cos(a) * 6.4);
    }
    ctx.stroke();

    ctx.fillStyle = '#63736b';
    ctx.beginPath();
    ctx.arc(0, -1, 1.05, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function renderFrame(t, isStatic) {
    if (!m) return;
    ctx.clearRect(0, 0, m.w, m.h);
    drawBreezeLines(t);

    const dtSample = 0.025;
    for (const sp of sprites) {
      const cur = sampleOrbit(sp, t);
      const nxt = sampleOrbit(sp, t + dtSample);
      const vx = (nxt.x - cur.x) / dtSample;
      const vy = (nxt.y - cur.y) / dtSample;

      // 鼠标微风轻柔推开
      let targetBx = 0;
      let targetBy = 0;
      if (pointer.active && !isStatic) {
        const pdx = cur.x - pointer.x;
        const pdy = cur.y - pointer.y;
        const dist = Math.hypot(pdx, pdy);
        if (dist < 95 && dist > 1) {
          const force = (1 - dist / 95) * 18;
          targetBx = (pdx / dist) * force;
          targetBy = (pdy / dist) * force;
        }
      }
      sp.bx += (targetBx - sp.bx) * 0.08;
      sp.by += (targetBy - sp.by) * 0.08;

      const fx = cur.x + sp.bx;
      const fy = cur.y + sp.by;

      if (!isStatic && sp.trail) {
        sp.trail.push({ x: fx, y: fy });
        if (sp.trail.length > sp.trailMax) sp.trail.shift();
        drawTrail(sp.trail, sp.trailColor, sp.type === 'bird' ? 1.35 : 1.05);
      }

      if (sp.type === 'bird') {
        drawBird(sp, fx, fy, vx * 0.016, vy * 0.016, cur.depth, t);
      } else if (sp.type === 'butterfly') {
        drawButterfly(sp, fx, fy, vx, vy, cur.depth, t);
      } else if (sp.type === 'ginkgo') {
        drawGinkgo(sp, fx, fy, cur.depth, t);
      } else if (sp.type === 'leaf') {
        drawLeaf(sp, fx, fy, cur.depth, t);
      } else if (sp.type === 'pappus') {
        drawPappus(sp, fx, fy, cur.depth, t);
      }
    }
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    renderFrame(2.4, true);
    return;
  }

  let t0 = null;
  function loop(ts) {
    if (t0 === null) t0 = ts;
    const t = (ts - t0) * 0.001;
    renderFrame(t, false);
    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
})();
