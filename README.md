# RestockIQ — Web 验证漏斗（Now 阶段）

> 用途：在开发 Shopify App 之前，先用静态站 + 中立对比 SEO 文验证「搜索 → 安装意图」漏斗。
> 主打角度：**1 分钟无代码接入**。公开内容（落地页 / 文章）为英文，面向 Shopify 英文商家。

## 目录结构
```
web/
├── index.html          # 落地页（hero + 用法 + 洞察 + 透明定价 + waitlist）
├── styles.css          # 极简暗色样式（零依赖）
├── app.js              # waitlist 表单逻辑（Formspree 接入点）
└── blog/
    └── kbite-vs-stoq-vs-restockiq.html  # 中立对比 SEO 文（1 分钟角度）
```

## 1. 本地预览
直接用浏览器打开 `index.html` 即可；或起个静态服务：
```bash
cd web
python3 -m http.server 8080
# 访问 http://localhost:8080
```

## 2. 让 waitlist 真正收邮件（Formspree）
默认 `app.js` 里 `FORMSPREE_ENDPOINT` 是占位符，提交只会本地提示（Demo 模式）。
要真正收集邮箱：
1. 去 https://formspree.io 免费建一个 form，拿到形如 `https://formspree.io/f/abcdwxyz` 的地址。
2. 把 `app.js` 第一行 `YOUR_FORM_ID` 换成你的真实 ID。
3. 重新部署即可。提交会进 Formspree 后台 / 可转发到邮箱。

> 替代方案：部署到 Netlify 时可用 `data-netlify="true"` 原生表单（无需 Formspree）；或后续接 Vercel Serverless 函数写 Google Sheet。MVP 验证用 Formspree 最省事。

## 3. 部署（Vercel / Netlify）
- **Vercel**：导入仓库 → Framework 选 `Other` → Build 留空 / Output 为 `web` 目录 → Deploy。
- **Netlify**：拖 `web/` 文件夹到 Netlify Drop，或连仓库设 publish 目录为 `web`。
- 部署后建议绑自定义域名（SEO 更友好），并在 Search Console 提交 sitemap。

## 4. 推送到 GitHub
本目录即一个可独立部署的静态站点。推送方式：
```bash
cd "Shopify Product Factory/Products/RestockIQ/web"
git init
git add .
git commit -m "RestockIQ web validation funnel (landing + SEO compare)"
git remote add origin git@github.com:<你的用户名>/restockiq-web.git
git branch -M main
git push -u origin main
```
推完在 Vercel/Netlify 连这个仓库即可自动部署。

## 5. 验证指标（Now 阶段决策门）
- Waitlist 邮箱收集 ≥ 50（2 周内）
- 核心词（"back in stock shopify 1 minute" / "shopify restock app no code"）有自然搜索流量
- 落地页 → 邮箱转化率 ≥ 3%
达标 → 进入 Next 阶段开发 Shopify App MVP；不达标 → 先调内容/词，不进开发。
