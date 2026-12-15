/* ══════════════════════════════════════════════════════════════
   零基础阅读指南 —— 这个文件基本不用改，看懂即可
   ══════════════════════════════════════════════════════════════

   【1】这是干嘛的？
   JS 是网页的「电器开关」：让时钟每秒走字、让按钮能复制邮箱。
   你改名字、改简介、改项目、改邮箱、改链接，都用不到它。

   【2】为什么看不懂没关系？
   你 99% 的修改都在 index.html（文字/链接），颜色在 style.css。
   这个文件只有两个小功能（时钟 + 复制邮箱），几乎不用碰。

   【3】唯一可能想改的一行：时区
   往下搜 timeZone，把 'Asia/Shanghai' 换成你的城市（保持单引号别删）。

   【4】不想要这两个功能怎么办？
   打开 index.html，把最后一行
       <script src="assets/js/site.js" defer></script>
   整行删掉即可。时钟会停在页面里写死的 02:13:45，复制按钮会失效，
   其余一切正常。
   ══════════════════════════════════════════════════════════════ */

/* ============================================================
   LIN / 林 个人网站 · 全站唯一脚本
   只做两件事：
     1. 把页面里所有 [data-clock] 元素更新成当前上海时间
     2. 点击“复制邮箱”按钮时，把 data-copy 的值复制到剪贴板
   没有依赖、没有统计、没有追踪。

   个性化：
     - 改时区：改下面第一段里的 timeZone（例如 'Asia/Shanghai'）
     - 改邮箱：不用改这里；去 index.html 改 3 处（mailto / data-copy / 显示文字）
     - 改复制后的提示：改下面第二段里的 'COPIED / 已复制'
   不想用 JS：可以删掉 index.html 里的 script 标签，
   页面其余部分照常工作，时钟会停在 HTML 里写的默认时间。
   ============================================================ */

(() => {
  'use strict';

  /* ---------- 1. 实时时钟 ----------
     找页面上所有带 data-clock 属性的元素（出发板和页脚各一个），
     每秒把它们的文字换成当前时间。 */
  const clocks = Array.from(document.querySelectorAll('[data-clock]'));

  /* 想改时区就改这一行的 timeZone；格式固定为两位小时 / 分钟 / 秒、24 小时制 */
  const timeFormat = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Shanghai',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  function paintClock() {
    const now = timeFormat.format(new Date());
    for (const el of clocks) el.textContent = now;
  }

  /* 页面上有 data-clock 才启动定时器；从别的标签页切回来时立即刷新一次 */
  if (clocks.length) {
    paintClock();
    window.setInterval(paintClock, 1000);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) paintClock();
    });
  }

  /* ---------- 2. 复制邮箱 ----------
     按钮在 index.html 的联系区，带 data-copy 属性；
     要复制的地址写在那里的 data-copy 里。 */
  const copyButton = document.querySelector('[data-copy]');
  const copyStatus = document.getElementById('copy-status');

  if (copyButton) {
    const originalLabel = copyButton.textContent;
    let resetTimer = 0;

    /* 复制结果提示：成功显示“已复制”，失败显示邮箱地址方便手动复制；
       按钮文字 2.6 秒后自动恢复。想改提示文字改这里和下面的 'COPIED / 已复制'。 */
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

    /* 兜底方案：旧浏览器或非 https 环境下 navigator.clipboard 不可用时，
       临时创建一个看不见的 textarea 再用 execCommand 复制 */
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

    /* 点击时先试现代剪贴板 API，失败再用上面的兜底方案 */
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
