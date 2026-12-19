import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Download,
  FileText,
  GraduationCap,
  Lightbulb,
  List,
  Maximize2,
  Play,
  Sparkles,
  Target,
} from "lucide-react";
import {
  revisionGuideHighlights,
  revisionGuideMeta,
  revisionGuideSections,
  revisionGuideSlides,
  type RevisionGuideTone,
} from "../data/revisionGuide";

type RevisionGuideViewProps = {
  onPractice: () => void;
};

const toneStyles: Record<
  RevisionGuideTone,
  { badge: string; dot: string; bar: string; soft: string; icon: string }
> = {
  gold: {
    badge: "border-chart-4/50 bg-chart-4/15 text-foreground",
    dot: "bg-chart-4",
    bar: "bg-chart-4",
    soft: "bg-chart-4/10",
    icon: "text-chart-4",
  },
  orange: {
    badge: "border-chart-5/35 bg-chart-5/10 text-foreground",
    dot: "bg-chart-5",
    bar: "bg-chart-5",
    soft: "bg-chart-5/10",
    icon: "text-chart-5",
  },
  teal: {
    badge: "border-chart-2/40 bg-chart-2/10 text-foreground",
    dot: "bg-chart-2",
    bar: "bg-chart-2",
    soft: "bg-chart-2/10",
    icon: "text-chart-2",
  },
  blue: {
    badge: "border-chart-1/30 bg-chart-1/10 text-foreground",
    dot: "bg-chart-1",
    bar: "bg-chart-1",
    soft: "bg-chart-1/10",
    icon: "text-chart-1",
  },
};

const sectionIcons = {
  navigation: Sparkles,
  law: BookOpen,
  operations: Target,
  revision: Clock3,
} as const;

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function RevisionGuideView({ onPractice }: RevisionGuideViewProps) {
  const [current, setCurrent] = useState(0);
  const total = revisionGuideSlides.length;
  const selected = revisionGuideSlides[current];
  const section = revisionGuideSections.find((item) => item.id === selected.sectionId) ?? revisionGuideSections[0];
  const tone = toneStyles[section.tone];
  const progress = ((current + 1) / total) * 100;

  const groupedSlides = useMemo(
    () =>
      revisionGuideSections.map((item) => ({
        ...item,
        slides: revisionGuideSlides.filter((slide) => slide.sectionId === item.id),
      })),
    [],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, select, textarea, [contenteditable='true']")) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setCurrent((page) => Math.max(0, page - 1));
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setCurrent((page) => Math.min(total - 1, page + 1));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [total]);

  useEffect(() => {
    const next = revisionGuideSlides[current + 1];
    if (!next) return;
    const preload = new window.Image();
    preload.src = next.image;
  }, [current]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const goToPage = (page: number) => {
    setCurrent(Math.min(total - 1, Math.max(0, page)));
  };

  const SectionIcon = sectionIcons[section.id as keyof typeof sectionIcons] ?? Sparkles;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="eyebrow">EXAM INTELLIGENCE · PC–SGT</div>
          <h1 className="page-title">考前重點攻略</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
            把網站的四大範疇題庫與你上載的中英文資料，整理成 27 頁可按章閱讀、可下載的温習攻略。
          </p>
        </div>
        <span className="status-pill self-start sm:self-auto">
          <span className="status-dot" />
          {revisionGuideMeta.edition} · {total} 頁
        </span>
      </div>

      <section className="relative overflow-hidden rounded-[28px] bg-primary p-6 text-primary-foreground shadow-xl sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 hidden h-80 w-80 rounded-full bg-chart-2/25 sm:block" />
        <div aria-hidden="true" className="pointer-events-none absolute right-8 top-5 hidden h-40 w-40 rounded-full bg-chart-4/80 sm:block" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-36 left-1/3 hidden h-72 w-72 rounded-full bg-chart-2/15 sm:block" />
        <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1fr)_390px] lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.16em] text-chart-4">
              <GraduationCap className="h-4 w-4" />
              REVISION PLAYBOOK · {revisionGuideMeta.edition}
            </div>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-[-0.035em] sm:text-4xl">
              由 1,208 題，
              <br className="hidden sm:block" />
              到真正會考的判斷力。
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-primary-foreground/70">
              {revisionGuideMeta.sourceLine}。先看資料洞察與高頻交集，再攻法例、警權、程序、督導及誠信，最後用温習路線、錯題本與考前卡收尾。
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={revisionGuideMeta.pptx}
                download="PC-SGT_温習寶_考前重點攻略.pptx"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-chart-4 px-4 py-2.5 text-sm font-bold text-primary shadow-lg transition hover:bg-white"
              >
                <Download className="h-4 w-4" />
                下載 PPTX
              </a>
              <a
                href={revisionGuideMeta.pdf}
                download="PC-SGT_温習寶_考前重點攻略.pdf"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-2.5 text-sm font-bold text-primary-foreground transition hover:bg-primary-foreground/15"
              >
                <FileText className="h-4 w-4" />
                下載 PDF
              </a>
              <button
                type="button"
                onClick={onPractice}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-primary-foreground/20 px-4 py-2.5 text-sm font-semibold text-primary-foreground/85 transition hover:bg-primary-foreground/10 hover:text-white"
              >
                <Play className="h-4 w-4 fill-current" />
                立即開始操題
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-primary-foreground">
            {revisionGuideHighlights.map((item) => (
              <div key={item.label} className="rounded-2xl border border-primary-foreground/15 bg-primary p-4 shadow-lg">
                <div className="font-mono text-2xl font-bold text-chart-4">{item.value}</div>
                <div className="mt-1 text-xs font-semibold">{item.label}</div>
                <div className="mt-1 text-[10px] leading-4 text-primary-foreground/55">{item.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_330px]">
        <section className="min-w-0 space-y-4" aria-label="攻略頁面閱讀器">
          <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold", tone.badge)}>
                  <SectionIcon className="h-3.5 w-3.5" />
                  {section.label}
                </span>
                <span className="font-mono text-[11px] font-semibold text-muted-foreground">
                  {String(selected.page).padStart(2, "0")} / {total}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={selected.image}
                  target="_blank"
                  rel="noreferrer"
                  className="secondary-button !min-h-11 !px-3"
                  aria-label="開啟原圖放大"
                  title="開啟原圖放大"
                >
                  <Maximize2 className="h-4 w-4" />
                  <span className="hidden lg:inline">原圖</span>
                </a>
                <button
                  type="button"
                  className="secondary-button !min-h-11 !px-3"
                  onClick={() => goToPage(current - 1)}
                  disabled={current === 0}
                  aria-label="上一頁"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">上一頁</span>
                </button>
                <select
                  aria-label="快速跳至攻略頁面"
                  className="hidden h-11 max-w-[220px] rounded-lg border border-border bg-card px-3 text-xs font-medium text-foreground outline-none focus:border-primary sm:block"
                  value={current}
                  onChange={(event) => goToPage(Number(event.target.value))}
                >
                  {revisionGuideSlides.map((slide, index) => (
                    <option key={slide.page} value={index}>
                      {String(slide.page).padStart(2, "0")} · {slide.title}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="primary-button !min-h-11 !px-3 disabled:cursor-not-allowed disabled:opacity-40"
                  onClick={() => goToPage(current + 1)}
                  disabled={current === total - 1}
                  aria-label="下一頁"
                >
                  <span className="hidden sm:inline">下一頁</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="bg-primary p-2 sm:p-3">
              <img
                key={selected.page}
                src={selected.image}
                alt={`第 ${selected.page} 頁：${selected.title}。${selected.summary}`}
                className="guide-slide-image mx-auto block aspect-video w-full rounded-xl bg-primary object-contain shadow-2xl"
                width={1600}
                height={900}
                decoding="async"
              />
            </div>

            <div className="border-t border-border p-5 sm:p-6" aria-live="polite">
              <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                <div className="min-w-0 max-w-3xl">
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                    <Lightbulb className={cn("h-3.5 w-3.5", tone.icon)} />
                    本頁温習重點
                  </div>
                  <h2 className="mt-2 text-xl font-bold leading-8 tracking-tight sm:text-2xl">{selected.title}</h2>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{selected.summary}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <div className="text-right">
                    <div className="font-mono text-[10px] font-semibold text-muted-foreground">READING PROGRESS</div>
                    <div className="mt-0.5 font-mono text-lg font-bold text-primary">{Math.round(progress)}%</div>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-muted text-primary">
                    <span className="font-mono text-xs font-bold">{String(selected.page).padStart(2, "0")}</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                <div className={cn("h-full rounded-full transition-[width] duration-300", tone.bar)} style={{ width: `${progress}%` }} />
              </div>
              <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] leading-5 text-muted-foreground">
                  小貼士：可用鍵盤 ← → 翻頁；每頁圖片均為完整投影片，文字內容亦列於下方摘要。
                </p>
                <div className="flex items-center gap-2 sm:hidden">
                  <button type="button" className="secondary-button flex-1 justify-center" onClick={() => goToPage(current - 1)} disabled={current === 0}>
                    <ArrowLeft className="h-4 w-4" /> 上一頁
                  </button>
                  <button type="button" className="primary-button flex-1 justify-center disabled:cursor-not-allowed disabled:opacity-40" onClick={() => goToPage(current + 1)} disabled={current === total - 1}>
                    下一頁 <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </article>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="panel flex gap-3 !p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-chart-4/20 text-chart-5"><Sparkles className="h-5 w-5" /></div>
              <div><h3 className="text-sm font-bold">第一次讀</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">先看第 2–7 頁：建立資料全景、八大考點交集與舊資料風險意識。</p></div>
            </div>
            <div className="panel flex gap-3 !p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-chart-2/15 text-chart-2"><Target className="h-5 w-5" /></div>
              <div><h3 className="text-sm font-bold">弱項急救</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">按做題錯因跳讀第 8–19 頁，再回章節練習只用該範疇題庫測試。</p></div>
            </div>
            <div className="panel flex gap-3 !p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-chart-1/10 text-chart-1"><Clock3 className="h-5 w-5" /></div>
              <div><h3 className="text-sm font-bold">考前收尾</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">用第 24–26 頁排 14 日路線、建立錯題卡，考前最後 20 分鐘只看速記卡。</p></div>
            </div>
          </div>
        </section>

        <aside className="space-y-5 xl:sticky xl:top-24 xl:self-start" aria-label="攻略目錄及下載">
          <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-md">
            <div className="flex items-center justify-between border-b border-border px-4 py-3.5">
              <div className="flex items-center gap-2">
                <List className="h-4 w-4 text-primary" />
                <h2 className="text-sm font-bold">攻略目錄</h2>
              </div>
              <span className="font-mono text-[10px] text-muted-foreground">27 PAGES</span>
            </div>
            <div className="guide-directory max-h-[430px] space-y-4 overflow-y-auto p-3 xl:max-h-[560px]">
              {groupedSlides.map((group) => {
                const groupTone = toneStyles[group.tone];
                return (
                  <div key={group.id}>
                    <div className="mb-1.5 flex items-center justify-between px-2 pt-1">
                      <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.10em] text-muted-foreground">
                        <span className={cn("h-1.5 w-1.5 rounded-full", groupTone.dot)} />
                        {group.label}
                      </div>
                      <span className="font-mono text-[9px] text-muted-foreground/75">{group.range}</span>
                    </div>
                    <div className="space-y-0.5">
                      {group.slides.map((slide) => {
                        const isActive = slide.page === selected.page;
                        return (
                          <button
                            key={slide.page}
                            type="button"
                            onClick={() => goToPage(slide.page - 1)}
                            aria-current={isActive ? "page" : undefined}
                            className={cn(
                              "flex min-h-10 w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left text-[11.5px] leading-5 transition-colors",
                              isActive
                                ? "bg-primary font-semibold text-primary-foreground shadow-sm"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground",
                            )}
                          >
                            <span className={cn("w-5 shrink-0 font-mono text-[10px] font-bold", isActive ? "text-chart-4" : groupTone.icon)}>
                              {String(slide.page).padStart(2, "0")}
                            </span>
                            <span className="min-w-0">{slide.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="panel !p-4">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              <h2 className="text-sm font-bold">離線温習</h2>
            </div>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">同一份 27 頁攻略，可下載原版 PowerPoint 或 PDF，每頁 PowerPoint 均附講者備註與來源。</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <a href={revisionGuideMeta.pptx} download="PC-SGT_温習寶_考前重點攻略.pptx" className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-primary px-2 text-xs font-bold text-primary-foreground transition hover:opacity-90">
                <Download className="h-3.5 w-3.5" /> PPTX
              </a>
              <a href={revisionGuideMeta.pdf} download="PC-SGT_温習寶_考前重點攻略.pdf" className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-2 text-xs font-bold text-foreground transition hover:border-primary hover:bg-accent">
                <Download className="h-3.5 w-3.5" /> PDF
              </a>
            </div>
          </section>
        </aside>
      </div>

      <div className="notice-banner items-start">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-chart-4/20 text-chart-5">
          <GraduationCap className="h-5 w-5" />
        </div>
        <div>
          <div className="text-sm font-semibold">資料及版本說明</div>
          <p className="mt-1 text-xs leading-6 text-muted-foreground">
            攻略整合温習寶 1,208 題與用户提供的 1997–2008 年中文試後檢討、2000–2008 年英文 Inspectorate 評析及兩份濃縮筆記。歷史資料有參考價值，但金額、罰則、期限、職級授權及表格編號可能已更新；實考及執勤須以最新官方考試範圍、法例及《警察通例》／《程序手冊》為準。本攻略並非官方教材或考試預測。
          </p>
        </div>
      </div>
    </div>
  );
}
