import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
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
  CASE_STUDY_FOCUS_AREAS,
  CASE_STUDY_INDUSTRIES,
  CASE_STUDY_OUTCOMES,
  CASE_STUDY_STACKS,
  type CaseStudyFocusArea,
  type CaseStudyIndustrySector,
  type CaseStudyOutcomeFilter,
  type CaseStudyStackFilter,
  type CatalogCaseStudyItem,
} from "@/data/caseStudiesCatalog";
import { useCMS } from "@/lib/cmsStore";

interface CaseStudiesCatalogSectionProps {
  id?: string;
}

export const CaseStudiesCatalogSection: React.FC<
  CaseStudiesCatalogSectionProps
> = ({ id = "caseStudiesContent" }) => {
  const navigate = useNavigate();
  const cms = useCMS();
  const CATALOG_CASE_STUDIES = cms.caseStudiesCatalog;
  const csp = cms.caseStudiesPage;

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFocusArea, setSelectedFocusArea] = useState<
    CaseStudyFocusArea | "All"
  >("All");
  const [showAllFocusAreas, setShowAllFocusAreas] = useState(false);

  const [selectedIndustries, setSelectedIndustries] = useState<
    CaseStudyIndustrySector[]
  >([]);
  const [selectedStacks, setSelectedStacks] = useState<CaseStudyStackFilter[]>(
    []
  );
  const [selectedOutcomes, setSelectedOutcomes] = useState<
    CaseStudyOutcomeFilter[]
  >([]);

  const [openGroups, setOpenGroups] = useState({
    industry: true,
    stack: true,
    outcome: false,
  });

  const [expandedRow, setExpandedRow] = useState<CaseStudyFocusArea | null>(
    null
  );
  const [rowOffsets, setRowOffsets] = useState<Record<string, number>>({});
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const featuredStudy = useMemo(
    () =>
      CATALOG_CASE_STUDIES.find((c) => c.slug === csp.featuredSlug) ??
      CATALOG_CASE_STUDIES[0],
    [CATALOG_CASE_STUDIES, csp.featuredSlug]
  );

  const allExpanded =
    openGroups.industry && openGroups.stack && openGroups.outcome;

  const toggleAllGroups = () => {
    const target = !allExpanded;
    setOpenGroups({
      industry: target,
      stack: target,
      outcome: target,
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
    selectedFocusArea !== "All" ||
    selectedIndustries.length > 0 ||
    selectedStacks.length > 0 ||
    selectedOutcomes.length > 0;

  const resetAllFilters = () => {
    setSearchQuery("");
    setSelectedFocusArea("All");
    setSelectedIndustries([]);
    setSelectedStacks([]);
    setSelectedOutcomes([]);
    setExpandedRow(null);
  };

  const filteredStudies = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return CATALOG_CASE_STUDIES.filter((item) => {
      if (
        selectedFocusArea !== "All" &&
        item.focusArea !== selectedFocusArea
      ) {
        return false;
      }
      if (
        selectedIndustries.length > 0 &&
        !selectedIndustries.includes(item.industrySector)
      ) {
        return false;
      }
      if (
        selectedStacks.length > 0 &&
        !selectedStacks.some((st) => item.stacks.includes(st))
      ) {
        return false;
      }
      if (
        selectedOutcomes.length > 0 &&
        !selectedOutcomes.some((out) => item.outcomes.includes(out))
      ) {
        return false;
      }
      if (q) {
        const hay = `${item.title} ${item.shortDescription} ${item.industrySector} ${item.liveIndustryLabel} ${item.focusArea} ${item.stacks.join(" ")} ${item.caseStudy.technologies.join(" ")} ${item.headlineMetric} ${item.headlineMetricLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    searchQuery,
    selectedFocusArea,
    selectedIndustries,
    selectedStacks,
    selectedOutcomes,
    CATALOG_CASE_STUDIES,
  ]);

  const handleShare = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}/case-studies/${slug}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopiedSlug(slug);
    window.setTimeout(() => {
      setCopiedSlug((prev) => (prev === slug ? null : prev));
    }, 1500);
  };

  const visibleFocusAreas = showAllFocusAreas
    ? CASE_STUDY_FOCUS_AREAS
    : CASE_STUDY_FOCUS_AREAS;

  const renderCard = (item: CatalogCaseStudyItem) => (
    <article
      key={item.slug}
      className="group flex flex-col overflow-hidden rounded-lg border border-slate-200/90 bg-[#F4F6FA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#66758A]/55 hover:bg-white hover:shadow-[0_12px_30px_rgba(13,19,40,0.08)]"
    >
      {/* Top Thumbnail + Industry & Metric Pills + Share Icon */}
      <Link
        to={`/case-studies/${item.slug}`}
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
            {item.headlineMetric}
          </span>
          <span className="rounded-[4px] border border-[#A9BDD4]/30 bg-[#0D1328]/90 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#A9BDD4]">
            {item.industrySector}
          </span>
        </div>

        {/* Top Right Share Button */}
        <button
          type="button"
          onClick={(e) => handleShare(e, item.slug)}
          aria-label={`Copy link to ${item.title}`}
          title={
            copiedSlug === item.slug ? "Link copied!" : "Copy case study link"
          }
          className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#0D1328] shadow-xs transition-colors hover:bg-[#0D1328] hover:text-white"
        >
          <Share2 className="h-3.5 w-3.5" />
        </button>
      </Link>

      {/* Card Body */}
      <Link
        to={`/case-studies/${item.slug}`}
        className="flex flex-1 flex-col justify-between p-5"
      >
        <div>
          <p className="text-[11.5px] font-medium text-[#66758A]">
            Axia Kairos®{" "}
            <span className="font-semibold text-[#0D1328]">
              {item.liveIndustryLabel}
            </span>
          </p>

          <div className="mt-1 flex items-center gap-1.5 text-[11.5px] text-[#66758A]">
            <Building2 className="h-3.5 w-3.5 shrink-0 text-[#66758A]" />
            <span>{item.headlineMetricLabel}</span>
          </div>

          <h3 className="mt-2.5 line-clamp-2 text-[16px] font-bold leading-[1.35] tracking-[-0.015em] text-[#0D1328] transition-colors group-hover:text-[#17223B]">
            {item.title}
          </h3>

          <p className="mt-2 line-clamp-3 text-[12.5px] leading-[1.55] text-slate-600">
            {item.shortDescription}
          </p>
        </div>

        {/* Card Footer */}
        <div className="mt-5 flex items-center justify-between border-t border-slate-200/80 pt-3 text-[12px] font-medium text-[#66758A]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#66758A]" />
            <span>{item.publishedOn}</span>
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#0D1328] group-hover:text-[#66758A]">
            <span>Read Story</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </Link>
    </article>
  );

  return (
    <section
      id={id}
      aria-label="Axia Kairos Case Studies Catalog"
      className="w-full bg-white py-12 text-[#0D1328] sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Top Breadcrumb + Title + Search Bar */}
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
              <span className="font-medium text-[#0D1328]">
                Case Studies Catalog
              </span>
            </nav>

            <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-[#0D1328] sm:text-3xl">
              {csp.catalogTitle}
            </h2>
            <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-[#66758A]">
              {csp.catalogIntro}
            </p>
          </div>

          <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center lg:w-auto">
            <div className="relative flex h-11 w-full items-center rounded-lg border border-slate-200 bg-[#F4F6FA] px-3.5 transition-colors focus-within:border-[#66758A] focus-within:bg-white sm:w-[320px]">
              <Search className="mr-2.5 h-4 w-4 shrink-0 text-[#66758A]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={csp.searchPlaceholder || "Search SAP, Datasphere, Retail, BFSI..."}
                aria-label="Search Axia Kairos case studies"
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

            <span className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#66758A]">
              {filteredStudies.length} / {CATALOG_CASE_STUDIES.length} Stories
            </span>
          </div>
        </div>

        {/* Main 2-Column Catalog Body: Fixed Sticky Left Filters Sidebar | Scrollable Right Content */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT SIDEBAR: Fixed (Sticky) Focus Areas + Filters — zero inner scrollbar */}
          <aside
            className="select-none lg:sticky lg:top-[94px] lg:col-span-3 lg:self-start"
            aria-label="Case Study Filters"
          >
            {/* Focus Areas */}
            <div>
              <div className="flex items-center gap-2 text-[16px] font-semibold text-[#0D1328]">
                <LayoutGrid className="h-4 w-4 text-[#66758A]" />
                <span>Transformation Focus</span>
              </div>

              <ul className="mt-3 space-y-1.5 text-[13px]">
                <li>
                  <button
                    type="button"
                    onClick={() => setSelectedFocusArea("All")}
                    className={`flex w-full items-center justify-between text-left transition-colors ${
                      selectedFocusArea === "All"
                        ? "font-semibold text-[#0D1328]"
                        : "text-[#66758A] hover:text-[#0D1328]"
                    }`}
                  >
                    <span>All Case Studies</span>
                    <span className="font-mono text-[11px]">
                      {CATALOG_CASE_STUDIES.length}
                    </span>
                  </button>
                </li>

                {visibleFocusAreas.map((area) => {
                  const count = CATALOG_CASE_STUDIES.filter(
                    (c) => c.focusArea === area
                  ).length;
                  const active = selectedFocusArea === area;
                  return (
                    <li key={area}>
                      <button
                        type="button"
                        onClick={() => setSelectedFocusArea(area)}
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

              {CASE_STUDY_FOCUS_AREAS.length > 4 && (
                <button
                  type="button"
                  onClick={() => setShowAllFocusAreas((p) => !p)}
                  className="mt-2.5 text-[12px] font-semibold text-[#66758A] hover:text-[#0D1328]"
                >
                  {showAllFocusAreas ? "Show Less" : "Show More"}
                </button>
              )}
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

            {/* Accordion Filter 1: Industry Sector */}
            <div className="mt-3 border-b border-slate-200 pb-3">
              <button
                type="button"
                onClick={() =>
                  setOpenGroups((g) => ({ ...g, industry: !g.industry }))
                }
                className="flex w-full items-center gap-2.5 py-1 text-left text-[13px] font-semibold text-[#0D1328]"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#66758A]/50 text-[#0D1328]">
                  {openGroups.industry ? (
                    <Minus className="h-2.5 w-2.5" />
                  ) : (
                    <Plus className="h-2.5 w-2.5" />
                  )}
                </span>
                <span>Industry Sector</span>
              </button>

              {openGroups.industry && (
                <div className="mt-2 space-y-1.5 pl-1">
                  {CASE_STUDY_INDUSTRIES.map((ind) => (
                    <label
                      key={ind}
                      className="flex cursor-pointer items-center gap-2 text-[12.5px] text-[#475569] hover:text-[#0D1328]"
                    >
                      <input
                        type="checkbox"
                        checked={selectedIndustries.includes(ind)}
                        onChange={() =>
                          toggleFilter(
                            ind,
                            selectedIndustries,
                            setSelectedIndustries
                          )
                        }
                        className="h-3.5 w-3.5 rounded border-slate-300 text-[#0D1328] accent-[#0D1328]"
                      />
                      <span>{ind}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Accordion Filter 2: Technology Stack */}
            <div className="mt-3 border-b border-slate-200 pb-3">
              <button
                type="button"
                onClick={() =>
                  setOpenGroups((g) => ({ ...g, stack: !g.stack }))
                }
                className="flex w-full items-center gap-2.5 py-1 text-left text-[13px] font-semibold text-[#0D1328]"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#66758A]/50 text-[#0D1328]">
                  {openGroups.stack ? (
                    <Minus className="h-2.5 w-2.5" />
                  ) : (
                    <Plus className="h-2.5 w-2.5" />
                  )}
                </span>
                <span>Technology Stack</span>
              </button>

              {openGroups.stack && (
                <div className="mt-2 space-y-1.5 pl-1">
                  {CASE_STUDY_STACKS.map((stack) => (
                    <label
                      key={stack}
                      className="flex cursor-pointer items-center gap-2 text-[12.5px] text-[#475569] hover:text-[#0D1328]"
                    >
                      <input
                        type="checkbox"
                        checked={selectedStacks.includes(stack)}
                        onChange={() =>
                          toggleFilter(stack, selectedStacks, setSelectedStacks)
                        }
                        className="h-3.5 w-3.5 rounded border-slate-300 text-[#0D1328] accent-[#0D1328]"
                      />
                      <span>{stack}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Accordion Filter 3: Business Impact */}
            <div className="mt-3 pb-1">
              <button
                type="button"
                onClick={() =>
                  setOpenGroups((g) => ({ ...g, outcome: !g.outcome }))
                }
                className="flex w-full items-center gap-2.5 py-1 text-left text-[13px] font-semibold text-[#0D1328]"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#66758A]/50 text-[#0D1328]">
                  {openGroups.outcome ? (
                    <Minus className="h-2.5 w-2.5" />
                  ) : (
                    <Plus className="h-2.5 w-2.5" />
                  )}
                </span>
                <span>Verified Impact</span>
              </button>

              {openGroups.outcome && (
                <div className="mt-2 space-y-1.5 pl-1">
                  {CASE_STUDY_OUTCOMES.map((out) => (
                    <label
                      key={out}
                      className="flex cursor-pointer items-center gap-2 text-[12.5px] text-[#475569] hover:text-[#0D1328]"
                    >
                      <input
                        type="checkbox"
                        checked={selectedOutcomes.includes(out)}
                        onChange={() =>
                          toggleFilter(
                            out,
                            selectedOutcomes,
                            setSelectedOutcomes
                          )
                        }
                        className="h-3.5 w-3.5 rounded border-slate-300 text-[#0D1328] accent-[#0D1328]"
                      />
                      <span>{out}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          </aside>

          {/* RIGHT MAIN AREA: Featured Highlight Card + Explore Case Studies Rows */}
          <div className="lg:col-span-9">
            {/* Featured Section */}
            <div>
              <h3 className="text-[19px] font-normal tracking-tight text-[#0D1328]">
                Featured
              </h3>

              <div className="mt-3 flex flex-col overflow-hidden rounded-lg border border-slate-200/90 bg-[#F4F6FA] sm:flex-row">
                <Link
                  to={`/case-studies/${featuredStudy.slug}`}
                  className="block w-full shrink-0 overflow-hidden bg-[#17223B] sm:w-[290px] md:w-[320px]"
                >
                  <img
                    src={featuredStudy.image}
                    alt={featuredStudy.title}
                    className="h-48 w-full object-cover object-center transition-transform duration-500 hover:scale-105 sm:h-full"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-center p-5 sm:p-6">
                  <div className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#66758A]">
                    <FileText className="h-3.5 w-3.5 text-[#66758A]" />
                    <span>
                      Featured Transformation &middot;{" "}
                      {featuredStudy.liveIndustryLabel}
                    </span>
                  </div>

                  <h4 className="mt-1.5 text-[18px] font-bold tracking-tight text-[#0D1328]">
                    {featuredStudy.title}
                  </h4>

                  <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-[#475569]">
                    {featuredStudy.shortDescription}
                  </p>

                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/case-studies/${featuredStudy.slug}`)
                      }
                      className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0D1328] transition-colors hover:text-[#66758A]"
                    >
                      <span>Read Case Study</span>
                      <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#66758A]/40 bg-white text-[#0D1328]">
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Explore the Case Studies Catalog */}
            <div className="mt-10">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-[19px] font-normal tracking-tight text-[#0D1328]">
                  Explore client transformations
                </h3>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="text-[12.5px] font-semibold text-[#66758A] hover:text-[#0D1328]"
                  >
                    View all {CATALOG_CASE_STUDIES.length} case studies
                  </button>
                )}
              </div>

              {filteredStudies.length === 0 ? (
                <div className="mt-6 rounded-xl border border-slate-200 bg-[#F4F6FA] px-6 py-16 text-center">
                  <p className="text-base font-medium text-[#0D1328]">
                    No Axia Kairos® case studies match your current search or
                    filter selection.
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
                  {filteredStudies.map(renderCard)}
                </div>
              ) : (
                <div className="mt-6 space-y-10">
                  {CASE_STUDY_FOCUS_AREAS.map((area) => {
                    const groupItems = CATALOG_CASE_STUDIES.filter(
                      (c) => c.focusArea === area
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

export default CaseStudiesCatalogSection;
