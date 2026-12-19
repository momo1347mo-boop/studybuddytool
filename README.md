# 技术栈

该项目使用以下技术栈
- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS


# 开发流程

1. 参考用户需求，调整 src/index.css 与 tailwind.config.ts 的主题风格
2. 根据用户需求，划分出所需要实现的页面
3. 整理好每个页面需要实现的功能，在 pages 下创建对应的文件夹及其下入口 Index.tsx
4. 在 App.tsx 中创建路由配置，引入刚才的各个入口文件 Index.tsx
5. 根据刚才整理的需求，如果需求简单，可以直接在 Index.tsx 中完成该页面的全部工作
6. 如果需求复杂，可以将 page 拆分为若干个组件来实现，目录结构如下：
    - Index.tsx 入口
    - /components/ 组件
    - /hooks/ 钩子
    - /stores/ 如果有复杂交互通信时，可以使用 zustand 进行通信
7. 在完成需求后，需要进行 pnpm i 安装依赖，并使用 npm run lint & npx tsc --noEmit -p tsconfig.app.json --strict 进行检查，并修复问题

# 接入后端接口
- 当需要新增接口或者操作 supabase 时，需要先在 src/api 新增对应 api 文件，并导出对应的数据类型，可以参考 src/demo.ts 文件，如果是 supabase 还需要做好实现
- 前端与 supabase 做实现时，都需要完全按照数据类型进行实现，尽可能避免修改定好的数据类型，如果出现修改，需要检查所有引用该类型的文件

# 考前重點攻略（2026-12-19）

温習工作台已加入「考前重點攻略」專區，內容與工作區交付的 `PC-SGT_温習寶_考前重點攻略.pptx`／PDF 同步：

- 公開網址：<https://momo1347mo-boop.github.io/studybuddytool/>（GitHub Pages，由 `gh-pages` 分支的 production 建置提供）。
- 導覽位置：`src/App.tsx` 的 `navItems` → `guide`；畫面由 `src/components/RevisionGuideView.tsx` 提供。
- 攻略資料：`src/data/revisionGuide.ts` 儲存 27 頁的標題、章節、摘要及圖片路徑。
- 靜態資產：`public/guides/pc-sgt-2026/` 包含 `slide-01.webp` 至 `slide-27.webp`、原版 PPTX 及 PDF。
- 操作：可用工具列、目錄、快速跳頁選單或鍵盤 ←／→ 翻頁；「原圖」可另開放大；下載按鈕提供實際 PPTX／PDF。
- 更新流程：先在温習攻略交付資料夾替換 PPTX／PDF，再以 `export_web_assets.py` 重新輸出網站資產，最後執行 `npm run build`。
- 發佈流程：`npm run build` 後把 `dist/` 的 production 檔案發佈到 `gh-pages` 分支根目錄（含 `.nojekyll`）；Vite 使用相對路徑 `base: "./"`，網站資源在專案子路徑及本機根路徑均可載入。
- 驗證：以 Playwright Core + 本機 Edge 測試桌面及手機導覽、圖片載入、下載檔完整性與無橫向溢出；驗證結果隨工作區的 `technical` 資料夾保存，不打包進網站 ZIP。
