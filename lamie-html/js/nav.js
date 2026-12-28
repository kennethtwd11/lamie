// Navigatie: inline als alles past, anders een menuknop met popover (zie Modern Web Guidance "navbar").
(() => {
  const header = document.querySelector('.site-header');
  const inner = header.querySelector('.header-inner');
  const menu = document.getElementById('site-menu');
  if (!header || !inner || !menu) return;
  let lastWidth = 0;

  function layout() {
    const grown = inner.clientWidth > lastWidth;
    lastWidth = inner.clientWidth;
    if (!header.classList.contains('is-wide') && !grown) return;

    const wasOpen = menu.matches(':popover-open');
    header.classList.add('is-measuring', 'is-wide');
    const fits = inner.scrollWidth <= inner.clientWidth;
    header.classList.toggle('is-wide', fits);
    const stopMeasuring = () => header.classList.remove('is-measuring');
    requestAnimationFrame(stopMeasuring);
    setTimeout(stopMeasuring, 100);

    if (fits) {
      if (menu.hasAttribute('popover')) menu.removeAttribute('popover');
    } else if (!menu.hasAttribute('popover')) {
      menu.setAttribute('popover', 'auto');
      if (wasOpen) menu.showPopover();
    }
  }

  const ro = new ResizeObserver(layout);
  ro.observe(header);
  ro.observe(menu);
  layout();
  if (document.fonts) document.fonts.ready.then(() => { lastWidth = 0; layout(); });

  // Sluit het mobiele menu na een klik op een link
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a') && menu.hasAttribute('popover')) menu.hidePopover();
  });
})();
