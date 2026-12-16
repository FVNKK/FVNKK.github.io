# MIAO / 苗 — Personal Departure Board

一个参考 [departuremono.com](https://departuremono.com/) 气质的个人网站：浅灰底、11px 像素网格、机场登机牌/档案/收据拼贴、大字号宣言，以及深色收尾。

纯静态：`index.html` + 一个 CSS + 一个很小的 JS，没有框架、没有构建步骤、没有追踪脚本。

> 目前网站上的名字 **林 / LIN**、项目、经历、社交链接和邮箱都是演示用占位内容。换成你自己的信息只需要改文字和链接。

---

## 先看代码里的注释

现在每个文件顶部和关键区块都写了中文注释，专门用来做个性化修改：

- `index.html`：文件最上面有「个性化修改速查」；首屏、出发板、宣言、项目、档案、日志、联系、页脚每一块前面都注释了用途和要改的字段。改名字 / 简介 / 项目 / 邮箱 / 链接都在这个文件。
- `assets/css/style.css`：最上面有目录；`:root` 里每个颜色变量都标了用途；字号、列宽、票根位置和每个响应式断点旁边都有说明。改配色、字号、间距看这里。
- `assets/js/site.js`：顶部写明它只做两件事（时钟 + 复制邮箱）；改时区找 `timeZone`。

推荐顺序：先改 `index.html` 里的文字和链接 → 再改 `style.css` 里的颜色和字号 → 最后按需改 `site.js` 的时区。注释全部删掉也不影响运行。

---

## 预览

字体通过 `@font-face` 加载。Chrome 会拦截 `file://` 页面加载本地字体，所以**不要直接双击 `index.html`**，请起一个本地静态服务器：

```bash
cd departure-site
python -m http.server 8787
```

然后打开 <http://127.0.0.1:8787/>。

部署时把整个 `departure-site/` 文件夹直接传到 GitHub Pages、Cloudflare Pages、Netlify、Vercel 等任意静态托管即可（不需要构建命令）。

---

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

## 换成你自己的内容

### 1. 名字 / 身份

站内的展示名是 **LIN / 林**，出现在：

- `<title>`、`meta description`、`og:title` / `og:description`
- 首屏的大字 `LIN / 林`（`.wordmark`）与 `v.2026`
- 首屏信纸（`.brief`）、英文自我介绍、ID 卡（`.idcard`）
- 底部 `LIN / 林` 与 `© 2026`

最省事的办法：全局搜索 `LIN`、`林`、`hello@example.com`，逐处替换。

### 2. 邮箱

搜索 `hello@example.com`，一共要改这几处：

- `mailto:hello@example.com`
- `data-copy="hello@example.com"`（复制按钮用）
- 页面上显示的大写 `HELLO@EXAMPLE.COM`
- 底部版权/其它文案里如果也出现了，同样替换

### 3. 社交链接

`#contact` 里的 `.socials` 目前指向各平台首页（占位）。把 `href` 换成你的主页地址，例如：

```html
<li><a href="https://github.com/yourname" target="_blank" rel="noopener noreferrer">GITHUB <span aria-hidden="true">↗</span></a></li>
```

### 4. 项目（SELECTED WORK）

每个项目是一个 `.item`，里面有 `ticket__body`（登机牌/收据/行李牌三种视觉）和 `<details class="case">`（展开的案卷）。

- 直接改文字：`.pass-ticket__title`、`.receipt__brand`、`.bagtag__title`、各 `__desc` 与 `case__body`。
- 增删项目：复制/删掉整个 `<div class="item ...">...</div>` 块。复制后请保证每个 `aria-labelledby` 对应的 `id` 仍然唯一。
- 想调整视觉宽窄/停靠位置，看 `style.css` 中的 `.tickets`、`.item--pass`、`.item--receipt`、`.item--tag`。

### 5. 文章（LOGBOOK）

每条是一段 `<details class="log-row">`。标题、日期、时长在 `summary` 里，正文在 `.log-row__body` 里。可以直接复制一条改字。

### 6. 年份 / 版本

搜索 `2026`：标题旁 `v.2026`、版权 `© 2026`、预约状态里的 `available / open` 也可以一起改。注意 `EST. 2003` 是演示人设，不是必须保留。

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

### 想换一种性格

- 改 `:root` 里的 `--foam` / `--amber` / `--tan` / `--sage` 就能整体换气质。
- 把 `.hero__stage` 的首屏拼贴换成一张你的图片或一个项目截图也可以，但注意保持 `overflow: clip`，避免横向滚动。
- 如果你不想要中文像素字，把 `assets/css/style.css` 中的 `--zh` 改为系统字体、并删掉 Fusion Pixel 的 `@font-face` 即可；但中英混排效果会变。

---

## 字体授权

- **Departure Mono** — Helena Zhang，SIL Open Font License 1.1。来源：<https://departuremono.com/> / <https://github.com/rektdeckard/departure-mono>。许可文件：`assets/fonts/OFL-DepartureMono.txt`。
- **Fusion Pixel（缝合像素字体）** — TakWolf，SIL Open Font License 1.1。来源：<https://github.com/TakWolf/fusion-pixel-font>。许可文件：`assets/fonts/OFL-FusionPixel.txt`。

两者都允许免费用于个人和商业项目；请保留许可文件。本站只是用了这两款字体来排版，与 departuremono.com / 字体作者没有关联，也不是原站模板的复制。

---

## 部署小贴士

- 纯静态，没有服务端。直接把文件夹拖到 Netlify Drop 或 GitHub Pages 即可。
- 已经附带一张 1200×630 的分享图 `assets/og.png`。部署到自己的域名后，取消 `index.html` `<head>` 里的注释，并把 `your-domain.com` 换成你的域名（`canonical` / `og:url` / `og:image` 一起改）。
- 如果换了名字/主题色，可以重新截一张首屏图替换 `assets/og.png`。

- 如果部署在子路径（例如 `username.github.io/site/`），请把 CSS 里的 `url("../fonts/...")` 和 HTML 里的资源路径改成相对路径（目前已经是相对路径，通常不需要改）。

---

## 本地服务器排查

- 端口被占用：`python -m http.server 8788`，然后打开对应端口。
- 页面没字体：确认是通过 `http://` 打开，不是 `file://`。
- 中文框框：确认 `assets/fonts/FusionPixel-12px-zh_hans.woff2` 与 `index.html` 在同一层目录结构下，并且 DevTools → Network 里能看到字形文件 200。
