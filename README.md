# Personal Departure Board

一个参考 [departuremono.com](https://departuremono.com/) 的个人网站。纯静态：一个 HTML + 一个 CSS + 一个很小的 JS，没有框架、没有构建步骤、没有追踪脚本。

## 文件结构

```
my-site/
├─ index.html                 # 全部页面：作品票根（三个项目）
├─ favicon.svg
├─ README.md
└─ assets/
   ├─ css/style.css           # 设计变量、排版、响应式、动效
   ├─ js/site.js              # 上海时间 + 复制邮箱
   ├─ og.png                  # 1200×630 社交分享图
   └─ fonts/
      ├─ DepartureMono-1.500.woff2          # 拉丁/符号像素字体
      ├─ FusionPixel-12px-zh_hans.woff2     # 中文像素字体
      ├─ OFL-DepartureMono.txt
      └─ OFL-FusionPixel.txt
```

## 页面结构

单页：顶部字标 + 三个项目票根（登机牌 / 收据 / 行李牌），各带折叠案卷。

## 视觉系统

- 字体：`Departure Mono`（11px 网格）负责拉丁/符号，`Fusion Pixel 12px`（12px 网格）负责中文。两者均为像素字体，中文走第二顺位回退。
- 颜色变量集中在 `assets/css/style.css` 的 `:root`，分中性色与强调色两组，注释标明用途。
- 票根、条码、柱状图均由 HTML / CSS / 内联 SVG 绘制，未引用原站素材。
- 交互：票根悬停抬起、项目案卷用原生 `<details>` 展开；所有动效在 `prefers-reduced-motion` 下关闭。
- 时钟固定 `Asia/Shanghai`，改时区在 `assets/js/site.js` 的 `timeZone`。

## 字体授权

- **Departure Mono** — Helena Zhang，SIL Open Font License 1.1。来源：<https://departuremono.com/> / <https://github.com/rektdeckard/departure-mono>。
- **Fusion Pixel（缝合像素字体）** — TakWolf，SIL Open Font License 1.1。来源：<https://github.com/TakWolf/fusion-pixel-font>。

两者均允许免费用于个人和商业项目，请保留许可文件。本站仅使用这两款字体排版，与 departuremono.com / 字体作者无关联，也非原站模板的复制。
