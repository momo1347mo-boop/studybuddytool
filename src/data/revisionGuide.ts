export type RevisionGuideTone = "gold" | "orange" | "teal" | "blue";

export type RevisionGuideSlide = {
  page: number;
  title: string;
  sectionId: string;
  summary: string;
  image: string;
};

export type RevisionGuideSection = {
  id: string;
  label: string;
  range: string;
  tone: RevisionGuideTone;
};

export const revisionGuideMeta = {
  title: "PC–SGT 考前重點攻略",
  edition: "2026-12-19 版",
  pageCount: 27,
  basePath: "./guides/pc-sgt-2026",
  pptx: "./guides/pc-sgt-2026/PC-SGT-revision-guide.pptx",
  pdf: "./guides/pc-sgt-2026/PC-SGT-revision-guide.pdf",
  sourceLine: "温習寶 1,208 題 · 19 份中文試後檢討 · 34 份英文 Inspectorate 評析 · 29 頁濃縮筆記",
} as const;

export const revisionGuideHighlights = [
  { value: "27", label: "頁可逐頁閱讀", note: "由資料洞察到考前速記" },
  { value: "八大", label: "高回報交集", note: "以歷史高頻詞彙導航" },
  { value: "14日", label: "衝刺路線", note: "可壓縮成 7 日" },
  { value: "IRAC", label: "英文長題骨架", note: "中英概念對照" },
] as const;

export const revisionGuideSections: RevisionGuideSection[] = [
  { id: "navigation", label: "導航與資料洞察", range: "01–07", tone: "gold" },
  { id: "law", label: "法例・警權・證據", range: "08–15", tone: "orange" },
  { id: "operations", label: "行動・督導・誠信", range: "16–19", tone: "teal" },
  { id: "revision", label: "應試與温習工具", range: "20–27", tone: "blue" },
];

export const revisionGuideSlides: RevisionGuideSlide[] = [
  { page: 1, title: "封面｜PC–SGT 四大範疇温習藍圖", sectionId: "navigation", summary: "由 1,208 道網站題、19 份中文試後檢討、34 份英文評析與 29 頁濃縮筆記，抽取真正會考的重點。", image: "./guides/pc-sgt-2026/slide-01.webp" },
  { page: 2, title: "先看結論：你要贏的是「分辨力」", sectionId: "navigation", summary: "補習式死背不夠；真正的分數來自情境、元素、條件與程序先後。", image: "./guides/pc-sgt-2026/slide-02.webp" },
  { page: 3, title: "四層資料，各有角色", sectionId: "navigation", summary: "網站題庫供操練、中文檢討看失分、英文評析練推理、濃縮筆記助回憶。", image: "./guides/pc-sgt-2026/slide-03.webp" },
  { page: 4, title: "網站題庫：1,208 題的作戰地圖", sectionId: "navigation", summary: "四範疇題量：法例 409、管理 201、行動 215、督導 383；新 PDF 題答案比舊題均衡。", image: "./guides/pc-sgt-2026/slide-04.webp" },
  { page: 5, title: "考點雷達：先攻八大交集", sectionId: "navigation", summary: "交通、羈留財物、誠信投訴、督導、財產犯罪、拘捕搜查、家庭弱勢、武器藥物。", image: "./guides/pc-sgt-2026/slide-05.webp" },
  { page: 6, title: "四大範疇地圖：互相扣連，不要分家", sectionId: "navigation", summary: "同一個現場題，可能同時問法律權力、行動優先、督導決定及程序記錄。", image: "./guides/pc-sgt-2026/slide-06.webp" },
  { page: 7, title: "舊資料怎麼用才安全？三色標籤", sectionId: "navigation", summary: "綠色背穩定原則、黃色連條件背、紅色舊數字不要盲信；以最新官方版本為準。", image: "./guides/pc-sgt-2026/slide-07.webp" },
  { page: 8, title: "財產犯罪：先問四件事，再叫罪名", sectionId: "law", summary: "盜竊、搶劫、入屋犯法、欺騙、勒索、外出時備有偷竊用物品的關鍵分界。", image: "./guides/pc-sgt-2026/slide-08.webp" },
  { page: 9, title: "人身與性罪行：先分意圖，再分結果", sectionId: "law", summary: "由普通襲擊到意圖嚴重傷害、誤殺、謀殺、殺嬰；再看年齡、同意與行為方式。", image: "./guides/pc-sgt-2026/slide-09.webp" },
  { page: 10, title: "公眾秩序：相似罪名，差在行為＋意圖", sectionId: "law", summary: "破壞安寧、公眾地方擾亂秩序、遊蕩、打鬥、集會示威、襲警的界線。", image: "./guides/pc-sgt-2026/slide-10.webp" },
  { page: 11, title: "交通題：先跑完這五連問", sectionId: "law", summary: "地點、角色、車輛、權力或罪行、條件與例外；輔以歷史高錯位的提醒。", image: "./guides/pc-sgt-2026/slide-11.webp" },
  { page: 12, title: "警權：每一步都要有法律依據", sectionId: "law", summary: "截停、查身分、現場有限查問、安全搜身與拘捕的條件和先後。", image: "./guides/pc-sgt-2026/slide-12.webp" },
  { page: 13, title: "武力題：六步口訣＋工具護理", sectionId: "law", summary: "合法、必要、最低、合理、即停、照顧紀錄；胡椒噴劑、警棍、手銬與槍械。", image: "./guides/pc-sgt-2026/slide-13.webp" },
  { page: 14, title: "警誡與會面：程序做早、做遲都失分", sectionId: "law", summary: "警誡時機、自願性、法律代表、弱勢保障與口供紀錄。", image: "./guides/pc-sgt-2026/slide-14.webp" },
  { page: 15, title: "證據法：四個不能混淆的概念", sectionId: "law", summary: "證人資格與可強迫作證、佐證、傳聞、意見證據的分別。", image: "./guides/pc-sgt-2026/slide-15.webp" },
  { page: 16, title: "羈留、財物、證物：一條龍的責任", sectionId: "operations", summary: "人的安全尊嚴、財物點收封存歸還、記事冊與文件紀錄的可追溯性。", image: "./guides/pc-sgt-2026/slide-16.webp" },
  { page: 17, title: "SG 的五個鏡頭：把術語變成判斷", sectionId: "operations", summary: "生命安全、簡報、調配授權、覆核文件、關懷紀律與團隊。", image: "./guides/pc-sgt-2026/slide-17.webp" },
  { page: 18, title: "投訴、紀律與內部調查：先保程序", sectionId: "operations", summary: "針對自己的投訴四步、紀律三條護欄、督導者的紅線。", image: "./guides/pc-sgt-2026/slide-18.webp" },
  { page: 19, title: "誠信與利益衝突：四問＋一條罪", sectionId: "operations", summary: "利益、批准申報、利益衝突、保密風險；公職失當五要素。", image: "./guides/pc-sgt-2026/slide-19.webp" },
  { page: 20, title: "英文 Inspectorate 題：把情境拆成 IRAC", sectionId: "revision", summary: "Issue、Rule、Application、Conclusion；以偽鈔題示範法律權威與事實應用。", image: "./guides/pc-sgt-2026/slide-20.webp" },
  { page: 21, title: "中英法律術語：讀英文題不再卡住", sectionId: "revision", summary: "18 組中英對照，涵蓋財產罪行、警權、證據、誠信與公職失當。", image: "./guides/pc-sgt-2026/slide-21.webp" },
  { page: 22, title: "歷史失分榜：不是冷門，是易混淆", sectionId: "revision", summary: "當年考生答對率最低的經典陷阱，幫你安排自測優先次序。", image: "./guides/pc-sgt-2026/slide-22.webp" },
  { page: 23, title: "八個「咦，原來唔係咁？」高分提醒", sectionId: "revision", summary: "盜竊、搶劫、入屋、欺騙、截查、證人、公職失當的反直覺界線。", image: "./guides/pc-sgt-2026/slide-23.webp" },
  { page: 24, title: "14 日衝刺：交錯、輸出、回頭再做", sectionId: "revision", summary: "每日 60–90 分鐘的温習路線，可壓縮成 7 日；主動回憶勝過重讀。", image: "./guides/pc-sgt-2026/slide-24.webp" },
  { page: 25, title: "錯題本要記「錯因」，不是抄答案", sectionId: "revision", summary: "用 K／C／Q／P／V／A 六種錯因分類，配合 1–3–7 日間隔回顧。", image: "./guides/pc-sgt-2026/slide-25.webp" },
  { page: 26, title: "最後 20 分鐘：只看這張卡", sectionId: "revision", summary: "十個口訣速記：武力、盜竊、搶劫、入屋、欺騙、勒索、警誡、截查、證據、誠信。", image: "./guides/pc-sgt-2026/slide-26.webp" },
  { page: 27, title: "帶走三件事", sectionId: "revision", summary: "用現行官方條文校正舊筆記、每個錯題說出為何錯、把英文資料當思維訓練。", image: "./guides/pc-sgt-2026/slide-27.webp" },
];
