# MIAO / 苗 — Personal Departure Board

一个参考 [departuremono.com](https://departuremono.com/) 的个人网站

纯静态：`index.html` + 一个 CSS + 一个很小的 JS，没有框架、没有构建步骤、没有追踪脚本。

## 文件结构

```
departure-site/
├─ index.html                     # 全部页面结构与文案
├─ favicon.svg
├─ README.md
└─ assets/
   ├─ css/style.css               # 设计变量、排版、响应式、动效
   ├─ js/site.js                  # 上海时间 + 复制邮箱
   ├─ og.png                      # 1200×630 社交分享图（可选）
   └─ fonts/
      ├─ DepartureMono-1.500.woff2          # 拉丁/符号像素字体
      ├─ FusionPixel-12px-zh_hans.woff2     # 中文像素字体
      ├─ OFL-DepartureMono.txt
      └─ OFL-FusionPixel.txt
```

---

## 视觉系统

- 字体：`Departure Mono`（11px 网格，适合 11 / 22 / 33 / 44 / 55 / 66 / 88px 等倍数）与 `Fusion Pixel 12px`（中文，12 / 24 / 36 / 48px 等倍数）。两者都是像素字体，混排时中文走第二顺位回退。
- 颜色变量在 `assets/css/style.css` 的 `:root`：

```css
--enamel: #eeeeee;   /* 页面底色 */
--paper: #f9f9f5;    /* 信纸/收据 */
--aluminum: #cccccc; /* 标题灰块 */
--foam: #bccabb;     /* 荧光笔绿 */
--amber: #ffa133;    /* 唯一暖色强调 */
--tan: #d3bd99;      /* 剪报 */
--sage: #93a28b;     /* 行李牌 */
--carbon: #222222;   /* 深色票根/结尾 */
```

- 首屏的信纸、剪报、员工通行证、回形针、轨道线、条码、点阵都是用 HTML / CSS / 内联 SVG 画的，没有引用原站素材。
- 交互：
  - 首屏拼贴鼠标悬停时会轻微散开（`.dossier:hover`）。
  - `DEPARTURES` 出发板每一行就是锚点导航，悬停反色。
  - 项目的 `CASE FILE` 与 `LOGBOOK` 使用原生 `<details>`，无 JS 也能展开。
  - 联系区的复制邮箱按钮（JS 仅做这一件事和时钟）。
  - 所有动效在 `prefers-reduced-motion` 下会被关闭。
- 时钟固定为 `Asia/Shanghai`。改时区在 `assets/js/site.js` 的 `timeZone`。

---

## 想换一种风格

- 改 `:root` 里的 `--foam` / `--amber` / `--tan` / `--sage` 就能整体换气质。
- 把 `.hero__stage` 的首屏拼贴换成一张你的图片或一个项目截图也可以，但注意保持 `overflow: clip`，避免横向滚动。
- 如果你不想要中文像素字，把 `assets/css/style.css` 中的 `--zh` 改为系统字体、并删掉 Fusion Pixel 的 `@font-face` 即可；但中英混排效果会变。

---

## 字体授权

- **Departure Mono** — Helena Zhang，SIL Open Font License 1.1。来源：<https://departuremono.com/> / <https://github.com/rektdeckard/departure-mono>。许可文件：`assets/fonts/OFL-DepartureMono.txt`。
- **Fusion Pixel（缝合像素字体）** — TakWolf，SIL Open Font License 1.1。来源：<https://github.com/TakWolf/fusion-pixel-font>。许可文件：`assets/fonts/OFL-FusionPixel.txt`。

    两者都允许免费用于个人和商业项目；请保留许可文件。本站只是用了这两款字体来排版，与 departuremono.com / 字体作者没有关联，也不是原站模板的复制。
