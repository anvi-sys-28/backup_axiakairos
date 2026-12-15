import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Filter,
  LayoutGrid,
  Minus,
  Plus,
  Search,
  Share2,
  X,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import {
  BLOG_CATEGORY_FILTERS,
  BLOG_PUBLISHED_WINDOWS,
  BLOG_READING_TIME_FILTERS,
  BLOG_TOPIC_AREAS,
  type BlogCategoryFilter,
  type BlogPublishedWindowFilter,
  type BlogReadingTimeFilter,
  type BlogTopicArea,
  type CatalogBlogItem,
} from "@/data/blogsCatalog";
import { useCMS } from "@/lib/cmsStore";

interface BlogsCatalogSectionProps {
  id?: string;
}

export const BlogsCatalogSection: React.FC<BlogsCatalogSectionProps> = ({
  id = "blogsContent",
}) => {
  const navigate = useNavigate();
  const cms = useCMS();
  const CATALOG_BLOGS = cms.blogsCatalog;
  const bp = cms.blogsPage;

  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<"latest" | "oldest">("latest");
  const [selectedTopic, setSelectedTopic] = useState<BlogTopicArea | "All">(
    "All"
  );

  const [selectedCategories, setSelectedCategories] = useState<
    BlogCategoryFilter[]
  >([]);
  const [selectedReadingTimes, setSelectedReadingTimes] = useState<
    BlogReadingTimeFilter[]
  >([]);
  const [selectedWindows, setSelectedWindows] = useState<
    BlogPublishedWindowFilter[]
  >([]);

  const [openGroups, setOpenGroups] = useState({
    category: true,
    readingTime: true,
    window: false,
  });

  const [expandedRow, setExpandedRow] = useState<BlogTopicArea | null>(null);
  const [rowOffsets, setRowOffsets] = useState<Record<string, number>>({});
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const featuredArticle = useMemo(
    () =>
      CATALOG_BLOGS.find((b) => b.slug === bp.featuredSlug) ?? CATALOG_BLOGS[0],
    [CATALOG_BLOGS, bp.featuredSlug]
  );

  const allExpanded =
    openGroups.category && openGroups.readingTime && openGroups.window;

  const toggleAllGroups = () => {
    const target = !allExpanded;
    setOpenGroups({
      category: target,
      readingTime: target,
      window: target,
    });
  };

  const toggleFilter = <T extends string>(
    value: T,
    list: T[],
    setter: React.Dispatch<React.SetStateAction<T[]>>
  ) => {
    setter(
      list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value]
    );
  };

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedTopic !== "All" ||
    selectedCategories.length > 0 ||
    selectedReadingTimes.length > 0 ||
    selectedWindows.length > 0 ||
    sortOrder === "oldest";

  const resetAllFilters = () => {
    setSearchQuery("");
    setSortOrder("latest");
    setSelectedTopic("All");
    setSelectedCategories([]);
    setSelectedReadingTimes([]);
    setSelectedWindows([]);
    setExpandedRow(null);
  };

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const list = CATALOG_BLOGS.filter((item) => {
      if (selectedTopic !== "All" && item.topicArea !== selectedTopic) {
        return false;
      }
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(item.category)
      ) {
        return false;
      }
      if (
        selectedReadingTimes.length > 0 &&
        !selectedReadingTimes.includes(item.readingTimeLabel)
      ) {
        return false;
      }
      if (
        selectedWindows.length > 0 &&
        !selectedWindows.includes(item.publishedWindow)
      ) {
        return false;
      }
      if (q) {
        const hay = `${item.title} ${item.excerpt} ${item.category} ${item.topicArea} ${item.author} ${item.keywords.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortOrder === "oldest") {
      return [...list].sort((a, b) => a.dateTimestamp - b.dateTimestamp);
    }
    return [...list].sort((a, b) => b.dateTimestamp - a.dateTimestamp);
  }, [
    searchQuery,
    sortOrder,
    selectedTopic,
    selectedCategories,
    selectedReadingTimes,
    selectedWindows,
    CATALOG_BLOGS,
  ]);

  const handleShare = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}/blogs/${slug}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopiedSlug(slug);
    window.setTimeout(() => {
      setCopiedSlug((prev) => (prev === slug ? null : prev));
    }, 1500);
  };

  const renderCard = (item: CatalogBlogItem) => (
    <article
      key={item.slug}
      className="group flex flex-col overflow-hidden rounded-lg border border-slate-200/90 bg-[#F4F6FA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#66758A]/55 hover:bg-white hover:shadow-[0_12px_30px_rgba(13,19,40,0.08)]"
    >
      {/* Top Thumbnail + Category & Reading Time Pills + Share Icon */}
      <Link
        to={`/blogs/${item.slug}`}
        className="relative block aspect-[16/9.5] w-full overflow-hidden bg-[#17223B]"
      >
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1328]/50 via-transparent to-[#0D1328]/25"
        />

        {/* Top Left Pills */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          <span className="rounded-[4px] bg-[#66758A] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white shadow-xs">
            {item.category}
          </span>
          <span className="rounded-[4px] border border-[#A9BDD4]/30 bg-[#0D1328]/90 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#A9BDD4]">
            {item.readingTimeLabel}
          </span>
        </div>

        {/* Top Right Share Button */}
        <button
          type="button"
          onClick={(e) => handleShare(e, item.slug)}
          aria-label={`Copy link to ${item.title}`}
          title={copiedSlug === item.slug ? "Link copied!" : "Copy article link"}
          className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#0D1328] shadow-xs transition-colors hover:bg-[#0D1328] hover:text-white"
        >
          <Share2 className="h-3.5 w-3.5" />
        </button>
      </Link>

      {/* Card Body */}
      <Link
        to={`/blogs/${item.slug}`}
        className="flex flex-1 flex-col justify-between p-5"
      >
        <div>
          <p className="text-[11.5px] font-medium text-[#66758A]">
            Axia Kairos®{" "}
            <span className="font-semibold text-[#0D1328]">{item.author}</span>
          </p>

          <div className="mt-1 flex items-center gap-1.5 text-[11.5px] text-[#66758A]">
            <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#66758A]" />
            <span>{item.topicArea}</span>
          </div>

          <h3 className="mt-2.5 line-clamp-2 text-[16px] font-bold leading-[1.35] tracking-[-0.015em] text-[#0D1328] transition-colors group-hover:text-[#17223B]">
            {item.title}
          </h3>

          <p className="mt-2 line-clamp-3 text-[12.5px] leading-[1.55] text-slate-600">
            {item.excerpt}
          </p>
        </div>

        {/* Card Footer Metadata */}
        <div className="mt-5 flex items-center justify-between border-t border-slate-200/80 pt-3 text-[12px] font-medium text-[#66758A]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#66758A]" />
            <span>{item.formattedDate}</span>
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#0D1328] group-hover:text-[#66758A]">
            <span>Read Article</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </Link>
    </article>
  );

  return (
    <section
      id={id}
      aria-label="Axia Kairos Insights and Blogs Catalog"
      className="w-full bg-white py-12 text-[#0D1328] sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Top Breadcrumb + Title + Live Search & Sort Bar */}
        <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-[12px] text-[#66758A]"
            >
              <Link to="/" className="hover:text-[#0D1328]">
                Home
              </Link>
              <span aria-hidden="true">&gt;</span>
              <span className="font-medium text-[#0D1328]">Blogs Catalog</span>
            </nav>

            <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-[#0D1328] sm:text-3xl">
              {bp.catalogTitle}
            </h2>
            <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-[#66758A]">
              {bp.catalogIntro}
            </p>
          </div>

          <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center lg:w-auto">
            <div className="relative flex h-11 w-full items-center rounded-lg border border-slate-200 bg-[#F4F6FA] px-3.5 transition-colors focus-within:border-[#66758A] focus-within:bg-white sm:w-[270px]">
              <Search className="mr-2.5 h-4 w-4 shrink-0 text-[#66758A]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={bp.searchPlaceholder || "Search AI, SAP, Cloud, Security..."}
                aria-label="Search Axia Kairos blogs"
                className="w-full bg-transparent text-[13px] text-[#0D1328] placeholder:text-[#66758A]/75 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search query"
                  className="ml-1.5 rounded-full p-1 text-[#66758A] hover:bg-slate-200 hover:text-[#0D1328]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <select
              aria-label="Sort articles by date"
              value={sortOrder}
              onChange={(e) =>
                setSortOrder(e.target.value as "latest" | "oldest")
              }
              className="h-11 rounded-lg border border-slate-200 bg-[#F4F6FA] px-3 text-[12.5px] font-semibold text-[#0D1328] focus:border-[#66758A] focus:bg-white focus:outline-none"
            >
              <option value="latest">Sort: Latest</option>
              <option value="oldest">Sort: Oldest</option>
            </select>

            <span className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#66758A]">
              {filteredBlogs.length} / {CATALOG_BLOGS.length} Articles
            </span>
          </div>
        </div>

        {/* Main 2-Column Catalog Body: Fixed Sticky Left Filters Sidebar | Scrollable Right Content */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT SIDEBAR: Fixed (Sticky) Editorial Tracks + Filters — zero inner scrollbar */}
          <aside
            className="select-none lg:sticky lg:top-[94px] lg:col-span-3 lg:self-start"
            aria-label="Blog Filters"
          >
            {/* Topic Tracks */}
            <div>
              <div className="flex items-center gap-2 text-[16px] font-semibold text-[#0D1328]">
                <LayoutGrid className="h-4 w-4 text-[#66758A]" />
                <span>Editorial Tracks</span>
              </div>

              <ul className="mt-3 space-y-1.5 text-[13px]">
                <li>
                  <button
                    type="button"
                    onClick={() => setSelectedTopic("All")}
                    className={`flex w-full items-center justify-between text-left transition-colors ${
                      selectedTopic === "All"
                        ? "font-semibold text-[#0D1328]"
                        : "text-[#66758A] hover:text-[#0D1328]"
                    }`}
                  >
                    <span>All Articles</span>
                    <span className="font-mono text-[11px]">
                      {CATALOG_BLOGS.length}
                    </span>
                  </button>
                </li>

                {BLOG_TOPIC_AREAS.map((area) => {
                  const count = CATALOG_BLOGS.filter(
                    (b) => b.topicArea === area
                  ).length;
                  const active = selectedTopic === area;
                  return (
                    <li key={area}>
                      <button
                        type="button"
                        onClick={() => setSelectedTopic(area)}
                        className={`flex w-full items-center justify-between text-left transition-colors ${
                          active
                            ? "font-semibold text-[#0D1328]"
                            : "text-[#66758A] hover:text-[#0D1328]"
                        }`}
                      >
                        <span>{area}</span>
                        <span className="font-mono text-[11px]">{count}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Filters Header + Expand All */}
            <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
              <div className="flex items-center gap-2 text-[16px] font-semibold text-[#0D1328]">
                <Filter className="h-4 w-4 text-[#66758A]" />
                <span>Filters</span>
              </div>

              <button
                type="button"
                onClick={toggleAllGroups}
                className="text-[12px] font-semibold text-[#66758A] hover:text-[#0D1328]"
              >
                {allExpanded ? "Collapse All" : "Expand All"}
              </button>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-md bg-[#F4F6FA] px-3 py-1.5 text-[12px] font-semibold text-[#0D1328] hover:bg-[#A9BDD4]/25"
              >
                <X className="h-3.5 w-3.5" />
                <span>Clear active filters</span>
              </button>
            )}

            {/* Accordion Filter 1: Category */}
            <div className="mt-3 border-b border-slate-200 pb-3">
              <button
                type="button"
                onClick={() =>
                  setOpenGroups((g) => ({ ...g, category: !g.category }))
                }
                className="flex w-full items-center gap-2.5 py-1 text-left text-[13px] font-semibold text-[#0D1328]"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#66758A]/50 text-[#0D1328]">
                  {openGroups.category ? (
                    <Minus className="h-2.5 w-2.5" />
                  ) : (
                    <Plus className="h-2.5 w-2.5" />
                  )}
                </span>
                <span>Category</span>
              </button>

              {openGroups.category && (
                <div className="mt-2 space-y-1.5 pl-1">
                  {BLOG_CATEGORY_FILTERS.map((cat) => (
                    <label
                      key={cat}
                      className="flex cursor-pointer items-center gap-2 text-[12.5px] text-[#475569] hover:text-[#0D1328]"
                    >
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat)}
                        onChange={() =>
                          toggleFilter(
                            cat,
                            selectedCategories,
                            setSelectedCategories
                          )
                        }
                        className="h-3.5 w-3.5 rounded border-slate-300 text-[#0D1328] accent-[#0D1328]"
                      />
                      <span>{cat}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Accordion Filter 2: Reading Time */}
            <div className="mt-3 border-b border-slate-200 pb-3">
              <button
                type="button"
                onClick={() =>
                  setOpenGroups((g) => ({
                    ...g,
                    readingTime: !g.readingTime,
                  }))
                }
                className="flex w-full items-center gap-2.5 py-1 text-left text-[13px] font-semibold text-[#0D1328]"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#66758A]/50 text-[#0D1328]">
                  {openGroups.readingTime ? (
                    <Minus className="h-2.5 w-2.5" />
                  ) : (
                    <Plus className="h-2.5 w-2.5" />
                  )}
                </span>
                <span>Reading Time</span>
              </button>

              {openGroups.readingTime && (
                <div className="mt-2 space-y-1.5 pl-1">
                  {BLOG_READING_TIME_FILTERS.map((rt) => (
                    <label
                      key={rt}
                      className="flex cursor-pointer items-center gap-2 text-[12.5px] text-[#475569] hover:text-[#0D1328]"
                    >
                      <input
                        type="checkbox"
                        checked={selectedReadingTimes.includes(rt)}
                        onChange={() =>
                          toggleFilter(
                            rt,
                            selectedReadingTimes,
                            setSelectedReadingTimes
                          )
                        }
                        className="h-3.5 w-3.5 rounded border-slate-300 text-[#0D1328] accent-[#0D1328]"
                      />
                      <span>{rt}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Accordion Filter 3: Published Date */}
            <div className="mt-3 pb-1">
              <button
                type="button"
                onClick={() =>
                  setOpenGroups((g) => ({ ...g, window: !g.window }))
                }
                className="flex w-full items-center gap-2.5 py-1 text-left text-[13px] font-semibold text-[#0D1328]"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#66758A]/50 text-[#0D1328]">
                  {openGroups.window ? (
                    <Minus className="h-2.5 w-2.5" />
                  ) : (
                    <Plus className="h-2.5 w-2.5" />
                  )}
                </span>
                <span>Published Month</span>
              </button>

              {openGroups.window && (
                <div className="mt-2 space-y-1.5 pl-1">
                  {BLOG_PUBLISHED_WINDOWS.map((win) => (
                    <label
                      key={win}
                      className="flex cursor-pointer items-center gap-2 text-[12.5px] text-[#475569] hover:text-[#0D1328]"
                    >
                      <input
                        type="checkbox"
                        checked={selectedWindows.includes(win)}
                        onChange={() =>
                          toggleFilter(win, selectedWindows, setSelectedWindows)
                        }
                        className="h-3.5 w-3.5 rounded border-slate-300 text-[#0D1328] accent-[#0D1328]"
                      />
                      <span>{win}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          </aside>

          {/* RIGHT MAIN AREA: Featured Insight Banner + Categorized Blog Rows */}
          <div className="lg:col-span-9">
            {/* Featured Section */}
            <div>
              <h3 className="text-[19px] font-normal tracking-tight text-[#0D1328]">
                Featured
              </h3>

              <div className="mt-3 flex flex-col overflow-hidden rounded-lg border border-slate-200/90 bg-[#F4F6FA] sm:flex-row">
                <Link
                  to={`/blogs/${featuredArticle.slug}`}
                  className="block w-full shrink-0 overflow-hidden bg-[#17223B] sm:w-[290px] md:w-[320px]"
                >
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="h-48 w-full object-cover object-center transition-transform duration-500 hover:scale-105 sm:h-full"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-center p-5 sm:p-6">
                  <div className="inline-flex items-center gap-2 text-[12px] font-medium text-[#66758A]">
                    <FileText className="h-3.5 w-3.5 text-[#66758A]" />
                    <span>
                      Featured Article &middot; {featuredArticle.category} &middot;{" "}
                      {featuredArticle.readingTimeLabel}
                    </span>
                  </div>

                  <h4 className="mt-1.5 text-[18px] font-bold tracking-tight text-[#0D1328]">
                    {featuredArticle.title}
                  </h4>

                  <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-[#475569]">
                    {featuredArticle.excerpt}
                  </p>

                  <div className="mt-4 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => navigate(`/blogs/${featuredArticle.slug}`)}
                      className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0D1328] transition-colors hover:text-[#66758A]"
                    >
                      <span>Read Full Article</span>
                      <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#66758A]/40 bg-white text-[#0D1328]">
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </button>
                    <span className="inline-flex items-center gap-1 text-[12px] text-[#66758A]">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{featuredArticle.formattedDate}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Explore the Articles Catalog */}
            <div className="mt-10">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-[19px] font-normal tracking-tight text-[#0D1328]">
                  Explore perspectives
                </h3>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="text-[12.5px] font-semibold text-[#66758A] hover:text-[#0D1328]"
                  >
                    View all {CATALOG_BLOGS.length} articles
                  </button>
                )}
              </div>

              {filteredBlogs.length === 0 ? (
                <div className="mt-6 rounded-xl border border-slate-200 bg-[#F4F6FA] px-6 py-16 text-center">
                  <p className="text-base font-medium text-[#0D1328]">
                    No Axia Kairos® articles match your current search or filter
                    selection.
                  </p>
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0D1328] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#17223B]"
                  >
                    Reset Filters &amp; Search
                  </button>
                </div>
              ) : hasActiveFilters ? (
                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredBlogs.map(renderCard)}
                </div>
              ) : (
                <div className="mt-6 space-y-10">
                  {BLOG_TOPIC_AREAS.map((area) => {
                    const groupItems = CATALOG_BLOGS.filter(
                      (b) => b.topicArea === area
                    );
                    const isRowExpanded = expandedRow === area;
                    const offset = rowOffsets[area] ?? 0;
                    const visibleCards = isRowExpanded
                      ? groupItems
                      : groupItems.slice(offset, offset + 3);
                    const canPrev = offset > 0;
                    const canNext = offset + 3 < groupItems.length;

                    return (
                      <div key={area}>
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-baseline gap-3">
                            <h4 className="text-[16px] font-medium text-[#475569]">
                              {area}
                            </h4>
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedRow(isRowExpanded ? null : area)
                              }
                              className="text-[12.5px] font-semibold text-[#66758A] hover:text-[#0D1328]"
                            >
                              {isRowExpanded
                                ? "Show 3"
                                : `View all (${groupItems.length})`}
                            </button>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={!canPrev || isRowExpanded}
                              onClick={() =>
                                setRowOffsets((prev) => ({
                                  ...prev,
                                  [area]: Math.max(0, (prev[area] ?? 0) - 1),
                                }))
                              }
                              aria-label={`Previous ${area}`}
                              className="flex h-7 w-7 items-center justify-center rounded border border-slate-200 bg-white text-[#0D1328] transition-colors hover:border-[#66758A] disabled:opacity-35"
                            >
                              <ChevronLeft className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={!canNext || isRowExpanded}
                              onClick={() =>
                                setRowOffsets((prev) => ({
                                  ...prev,
                                  [area]: Math.min(
                                    Math.max(0, groupItems.length - 3),
                                    (prev[area] ?? 0) + 1
                                  ),
                                }))
                              }
                              aria-label={`Next ${area}`}
                              className="flex h-7 w-7 items-center justify-center rounded border border-slate-200 bg-white text-[#0D1328] transition-colors hover:border-[#66758A] disabled:opacity-35"
                            >
                              <ChevronRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                          {visibleCards.map(renderCard)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogsCatalogSection;
