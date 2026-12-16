/**
 * 全站唯一脚本：实时时钟 + 复制邮箱。
 * 无依赖、无统计、无追踪。可安全被多个页面共用。
 */

(() => {
  'use strict';

  /* 实时时钟：更新所有 [data-clock] 元素 */
  const clocks = Array.from(document.querySelectorAll('[data-clock]'));

  const timeFormat = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Shanghai',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  const paintClock = () => {
    const now = timeFormat.format(new Date());
    clocks.forEach((el) => { el.textContent = now; });
  };

  if (clocks.length) {
    paintClock();
    window.setInterval(paintClock, 1000);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) paintClock();
    });
  }

  /* 复制邮箱：优先剪贴板 API，失败时回退 execCommand */
  const copyButton = document.querySelector('[data-copy]');
  const copyStatus = document.getElementById('copy-status');

  if (copyButton) {
    const originalLabel = copyButton.textContent;
    let resetTimer = 0;

    const announce = (ok) => {
      const address = copyButton.getAttribute('data-copy') || '';
      if (copyStatus) {
        copyStatus.textContent = ok ? 'COPIED / 已复制' : `PRESS CTRL+C: ${address}`;
      }
      copyButton.textContent = ok ? 'COPIED / 已复制' : originalLabel;

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyButton.textContent = originalLabel;
        if (copyStatus) copyStatus.textContent = '';
      }, 2600);
    };

    const legacyCopy = (text) => {
      const field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.top = '-1000px';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();

      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (error) {
        ok = false;
      }
      field.remove();
      return ok;
    };

    copyButton.addEventListener('click', async () => {
      const text = copyButton.getAttribute('data-copy') || '';
      let ok = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(text);
          ok = true;
        } catch (error) {
          ok = legacyCopy(text);
        }
      } else {
        ok = legacyCopy(text);
      }

      announce(ok);
    });
  }
})();
