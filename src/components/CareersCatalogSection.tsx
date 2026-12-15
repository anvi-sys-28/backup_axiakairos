import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileText,
  Filter,
  GraduationCap,
  LayoutGrid,
  Lightbulb,
  MapPin,
  Minus,
  Plus,
  Search,
  Share2,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import {
  CAREER_DEPARTMENT_FILTERS,
  CAREER_EXPERIENCE_FILTERS,
  CAREER_LOCATION_FILTERS,
  CAREER_TRACKS,
  type CareerDepartmentFilter,
  type CareerExperienceFilter,
  type CareerLocationFilter,
  type CareerTrack,
  type CatalogJobItem,
} from "@/data/careersCatalog";
import { useCMS } from "@/lib/cmsStore";

interface CareersCatalogSectionProps {
  id?: string;
}

const VALUE_ICONS = {
  excellence: Compass,
  collaboration: Users,
  innovation: Lightbulb,
  growth: TrendingUp,
} as const;

export const CareersCatalogSection: React.FC<CareersCatalogSectionProps> = ({
  id = "careersContent",
}) => {
  const navigate = useNavigate();
  const cms = useCMS();
  const CATALOG_JOBS = cms.careersCatalog;
  const cp = cms.careersPage;
  const CAREER_VALUES = cp.values;
  const CAMPUS_ENGAGEMENT = cp.campusEngagement;

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTrack, setSelectedTrack] = useState<CareerTrack | "All">(
    "All"
  );

  const [selectedDepartments, setSelectedDepartments] = useState<
    CareerDepartmentFilter[]
  >([]);
  const [selectedLocations, setSelectedLocations] = useState<
    CareerLocationFilter[]
  >([]);
  const [selectedExperiences, setSelectedExperiences] = useState<
    CareerExperienceFilter[]
  >([]);

  const [openGroups, setOpenGroups] = useState({
    department: true,
    location: true,
    experience: false,
  });

  const [expandedRow, setExpandedRow] = useState<CareerTrack | null>(null);
  const [rowOffsets, setRowOffsets] = useState<Record<string, number>>({});
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const featuredRole = useMemo(
    () =>
      CATALOG_JOBS.find((j) => j.slug === cp.featuredSlug) ?? CATALOG_JOBS[0],
    [CATALOG_JOBS, cp.featuredSlug]
  );

  const allExpanded =
    openGroups.department && openGroups.location && openGroups.experience;

  const toggleAllGroups = () => {
    const target = !allExpanded;
    setOpenGroups({
      department: target,
      location: target,
      experience: target,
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
    selectedTrack !== "All" ||
    selectedDepartments.length > 0 ||
    selectedLocations.length > 0 ||
    selectedExperiences.length > 0;

  const resetAllFilters = () => {
    setSearchQuery("");
    setSelectedTrack("All");
    setSelectedDepartments([]);
    setSelectedLocations([]);
    setSelectedExperiences([]);
    setExpandedRow(null);
  };

  const filteredJobs = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return CATALOG_JOBS.filter((item) => {
      if (selectedTrack !== "All" && item.track !== selectedTrack) {
        return false;
      }
      if (
        selectedDepartments.length > 0 &&
        !selectedDepartments.includes(item.departmentFilter)
      ) {
        return false;
      }
      if (
        selectedLocations.length > 0 &&
        !selectedLocations.some((loc) => item.locations.includes(loc))
      ) {
        return false;
      }
      if (
        selectedExperiences.length > 0 &&
        !selectedExperiences.includes(item.experienceFilter)
      ) {
        return false;
      }
      if (q) {
        const hay = `${item.title} ${item.shortDescription} ${item.departmentFilter} ${item.track} ${item.locationLabel} ${item.experienceBadge} ${item.job.employmentType}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    searchQuery,
    selectedTrack,
    selectedDepartments,
    selectedLocations,
    selectedExperiences,
    CATALOG_JOBS,
  ]);

  const handleShare = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}/careers/${slug}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopiedSlug(slug);
    window.setTimeout(() => {
      setCopiedSlug((prev) => (prev === slug ? null : prev));
    }, 1500);
  };

  const renderCard = (item: CatalogJobItem) => (
    <article
      key={item.slug}
      className="group flex flex-col overflow-hidden rounded-lg border border-slate-200/90 bg-[#F4F6FA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#66758A]/55 hover:bg-white hover:shadow-[0_12px_30px_rgba(13,19,40,0.08)]"
    >
      {/* Top Visual Thumbnail + Badges + Copy Share */}
      <Link
        to={`/careers/${item.slug}`}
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
            {item.experienceBadge}
          </span>
          <span className="rounded-[4px] border border-[#A9BDD4]/30 bg-[#0D1328]/90 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#A9BDD4]">
            {item.locationLabel}
          </span>
        </div>

        {/* Top Right Share Button */}
        <button
          type="button"
          onClick={(e) => handleShare(e, item.slug)}
          aria-label={`Copy link to ${item.title}`}
          title={copiedSlug === item.slug ? "Link copied!" : "Copy job link"}
          className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#0D1328] shadow-xs transition-colors hover:bg-[#0D1328] hover:text-white"
        >
          <Share2 className="h-3.5 w-3.5" />
        </button>
      </Link>

      {/* Card Body */}
      <Link
        to={`/careers/${item.slug}`}
        className="flex flex-1 flex-col justify-between p-5"
      >
        <div>
          <p className="text-[11.5px] font-medium text-[#66758A]">
            Axia Kairos®{" "}
            <span className="font-semibold text-[#0D1328]">
              {item.departmentFilter}
            </span>
          </p>

          <div className="mt-1 flex items-center gap-3 text-[11.5px] text-[#66758A]">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#66758A]" />
              <span>{item.locationLabel}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Briefcase className="h-3.5 w-3.5 shrink-0 text-[#66758A]" />
              <span>{item.job.employmentType}</span>
            </span>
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
            <span>{item.publishedLabel}</span>
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#0D1328] group-hover:text-[#66758A]">
            <span>Apply Now</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </Link>
    </article>
  );

  return (
    <section
      id={id}
      aria-label="Axia Kairos Open Positions and Culture"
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
                Careers Catalog
              </span>
            </nav>

            <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-[#0D1328] sm:text-3xl">
              {cp.catalogTitle}
            </h2>
            <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-[#66758A]">
              {cp.catalogIntro}
            </p>
          </div>

          <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center lg:w-auto">
            <div className="relative flex h-11 w-full items-center rounded-lg border border-slate-200 bg-[#F4F6FA] px-3.5 transition-colors focus-within:border-[#66758A] focus-within:bg-white sm:w-[320px]">
              <Search className="mr-2.5 h-4 w-4 shrink-0 text-[#66758A]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={cp.searchPlaceholder || "Search SAP, SAC, India, Canada..."}
                aria-label="Search Axia Kairos open roles"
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
              {filteredJobs.length} / {CATALOG_JOBS.length} Roles
            </span>
          </div>
        </div>

        {/* Main 2-Column Catalog Body: Sticky Left Filters Sidebar | Right Roles + Values */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT SIDEBAR: Fixed (Sticky) Tracks + Filters — zero inner scrollbar */}
          <aside
            className="select-none lg:sticky lg:top-[94px] lg:col-span-3 lg:self-start"
            aria-label="Career Filters"
          >
            {/* Practice Tracks */}
            <div>
              <div className="flex items-center gap-2 text-[16px] font-semibold text-[#0D1328]">
                <LayoutGrid className="h-4 w-4 text-[#66758A]" />
                <span>Career Tracks</span>
              </div>

              <ul className="mt-3 space-y-1.5 text-[13px]">
                <li>
                  <button
                    type="button"
                    onClick={() => setSelectedTrack("All")}
                    className={`flex w-full items-center justify-between text-left transition-colors ${
                      selectedTrack === "All"
                        ? "font-semibold text-[#0D1328]"
                        : "text-[#66758A] hover:text-[#0D1328]"
                    }`}
                  >
                    <span>All Open Roles</span>
                    <span className="font-mono text-[11px]">
                      {CATALOG_JOBS.length}
                    </span>
                  </button>
                </li>

                {CAREER_TRACKS.map((track) => {
                  const count = CATALOG_JOBS.filter(
                    (j) => j.track === track
                  ).length;
                  const active = selectedTrack === track;
                  return (
                    <li key={track}>
                      <button
                        type="button"
                        onClick={() => setSelectedTrack(track)}
                        className={`flex w-full items-center justify-between text-left transition-colors ${
                          active
                            ? "font-semibold text-[#0D1328]"
                            : "text-[#66758A] hover:text-[#0D1328]"
                        }`}
                      >
                        <span>{track}</span>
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

            {/* Accordion Filter 1: Department */}
            <div className="mt-3 border-b border-slate-200 pb-3">
              <button
                type="button"
                onClick={() =>
                  setOpenGroups((g) => ({ ...g, department: !g.department }))
                }
                className="flex w-full items-center gap-2.5 py-1 text-left text-[13px] font-semibold text-[#0D1328]"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#66758A]/50 text-[#0D1328]">
                  {openGroups.department ? (
                    <Minus className="h-2.5 w-2.5" />
                  ) : (
                    <Plus className="h-2.5 w-2.5" />
                  )}
                </span>
                <span>Department</span>
              </button>

              {openGroups.department && (
                <div className="mt-2 space-y-1.5 pl-1">
                  {CAREER_DEPARTMENT_FILTERS.map((dept) => (
                    <label
                      key={dept}
                      className="flex cursor-pointer items-center gap-2 text-[12.5px] text-[#475569] hover:text-[#0D1328]"
                    >
                      <input
                        type="checkbox"
                        checked={selectedDepartments.includes(dept)}
                        onChange={() =>
                          toggleFilter(
                            dept,
                            selectedDepartments,
                            setSelectedDepartments
                          )
                        }
                        className="h-3.5 w-3.5 rounded border-slate-300 text-[#0D1328] accent-[#0D1328]"
                      />
                      <span>{dept}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Accordion Filter 2: Location */}
            <div className="mt-3 border-b border-slate-200 pb-3">
              <button
                type="button"
                onClick={() =>
                  setOpenGroups((g) => ({ ...g, location: !g.location }))
                }
                className="flex w-full items-center gap-2.5 py-1 text-left text-[13px] font-semibold text-[#0D1328]"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#66758A]/50 text-[#0D1328]">
                  {openGroups.location ? (
                    <Minus className="h-2.5 w-2.5" />
                  ) : (
                    <Plus className="h-2.5 w-2.5" />
                  )}
                </span>
                <span>Location</span>
              </button>

              {openGroups.location && (
                <div className="mt-2 space-y-1.5 pl-1">
                  {CAREER_LOCATION_FILTERS.map((loc) => (
                    <label
                      key={loc}
                      className="flex cursor-pointer items-center gap-2 text-[12.5px] text-[#475569] hover:text-[#0D1328]"
                    >
                      <input
                        type="checkbox"
                        checked={selectedLocations.includes(loc)}
                        onChange={() =>
                          toggleFilter(
                            loc,
                            selectedLocations,
                            setSelectedLocations
                          )
                        }
                        className="h-3.5 w-3.5 rounded border-slate-300 text-[#0D1328] accent-[#0D1328]"
                      />
                      <span>{loc}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Accordion Filter 3: Experience Level */}
            <div className="mt-3 pb-1">
              <button
                type="button"
                onClick={() =>
                  setOpenGroups((g) => ({ ...g, experience: !g.experience }))
                }
                className="flex w-full items-center gap-2.5 py-1 text-left text-[13px] font-semibold text-[#0D1328]"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#66758A]/50 text-[#0D1328]">
                  {openGroups.experience ? (
                    <Minus className="h-2.5 w-2.5" />
                  ) : (
                    <Plus className="h-2.5 w-2.5" />
                  )}
                </span>
                <span>Experience Level</span>
              </button>

              {openGroups.experience && (
                <div className="mt-2 space-y-1.5 pl-1">
                  {CAREER_EXPERIENCE_FILTERS.map((exp) => (
                    <label
                      key={exp}
                      className="flex cursor-pointer items-center gap-2 text-[12.5px] text-[#475569] hover:text-[#0D1328]"
                    >
                      <input
                        type="checkbox"
                        checked={selectedExperiences.includes(exp)}
                        onChange={() =>
                          toggleFilter(
                            exp,
                            selectedExperiences,
                            setSelectedExperiences
                          )
                        }
                        className="h-3.5 w-3.5 rounded border-slate-300 text-[#0D1328] accent-[#0D1328]"
                      />
                      <span>{exp}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          </aside>

          {/* RIGHT MAIN AREA: Featured Role + Open Positions + Core Values + Campus Engagement */}
          <div className="lg:col-span-9">
            {/* Featured Hiring Priority */}
            <div>
              <h3 className="text-[19px] font-normal tracking-tight text-[#0D1328]">
                Featured Role
              </h3>

              <div className="mt-3 flex flex-col overflow-hidden rounded-lg border border-slate-200/90 bg-[#F4F6FA] sm:flex-row">
                <Link
                  to={`/careers/${featuredRole.slug}`}
                  className="block w-full shrink-0 overflow-hidden bg-[#17223B] sm:w-[290px] md:w-[320px]"
                >
                  <img
                    src={featuredRole.image}
                    alt={featuredRole.title}
                    className="h-48 w-full object-cover object-center transition-transform duration-500 hover:scale-105 sm:h-full"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-center p-5 sm:p-6">
                  <div className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#66758A]">
                    <FileText className="h-3.5 w-3.5 text-[#66758A]" />
                    <span>
                      Priority Hiring &middot; {featuredRole.departmentFilter}{" "}
                      &middot; {featuredRole.locationLabel}
                    </span>
                  </div>

                  <h4 className="mt-1.5 text-[18px] font-bold tracking-tight text-[#0D1328]">
                    {featuredRole.title}
                  </h4>

                  <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-[#475569]">
                    {featuredRole.shortDescription}
                  </p>

                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => navigate(`/careers/${featuredRole.slug}`)}
                      className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0D1328] transition-colors hover:text-[#66758A]"
                    >
                      <span>View Role &amp; Apply</span>
                      <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#66758A]/40 bg-white text-[#0D1328]">
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Explore Open Positions */}
            <div className="mt-10">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-[19px] font-normal tracking-tight text-[#0D1328]">
                  Explore open roles
                </h3>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="text-[12.5px] font-semibold text-[#66758A] hover:text-[#0D1328]"
                  >
                    View all {CATALOG_JOBS.length} roles
                  </button>
                )}
              </div>

              {filteredJobs.length === 0 ? (
                <div className="mt-6 rounded-xl border border-slate-200 bg-[#F4F6FA] px-6 py-16 text-center">
                  <p className="text-base font-medium text-[#0D1328]">
                    No Axia Kairos® openings match your current search or filter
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
                  {filteredJobs.map(renderCard)}
                </div>
              ) : (
                <div className="mt-6 space-y-10">
                  {CAREER_TRACKS.map((track) => {
                    const groupItems = CATALOG_JOBS.filter(
                      (j) => j.track === track
                    );
                    const isRowExpanded = expandedRow === track;
                    const offset = rowOffsets[track] ?? 0;
                    const visibleCards = isRowExpanded
                      ? groupItems
                      : groupItems.slice(offset, offset + 3);
                    const canPrev = offset > 0;
                    const canNext = offset + 3 < groupItems.length;

                    return (
                      <div key={track}>
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-baseline gap-3">
                            <h4 className="text-[16px] font-medium text-[#475569]">
                              {track}
                            </h4>
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedRow(isRowExpanded ? null : track)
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
                                  [track]: Math.max(0, (prev[track] ?? 0) - 1),
                                }))
                              }
                              aria-label={`Previous ${track}`}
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
                                  [track]: Math.min(
                                    Math.max(0, groupItems.length - 3),
                                    (prev[track] ?? 0) + 1
                                  ),
                                }))
                              }
                              aria-label={`Next ${track}`}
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

            {/* Our Core Values & Culture from axiakairos.com/careers */}
            <div className="mt-14 border-t border-slate-200 pt-10">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#66758A]">
                    {cp.valuesEyebrow}
                  </p>
                  <h3 className="mt-1 text-xl font-bold tracking-tight text-[#0D1328] sm:text-2xl">
                    {cp.valuesTitle}
                  </h3>
                </div>
                <p className="max-w-lg text-[13px] text-[#66758A]">
                  {cp.valuesSubtitle}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {CAREER_VALUES.map((val) => {
                  const Icon =
                    VALUE_ICONS[val.id as keyof typeof VALUE_ICONS] ?? Compass;
                  return (
                    <div
                      key={val.id}
                      className="rounded-xl border border-slate-200/90 bg-[#F4F6FA] p-5 transition-colors hover:bg-white hover:shadow-xs"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0D1328] text-[#A9BDD4]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <h4 className="text-[15.5px] font-bold text-[#0D1328]">
                          {val.title}
                        </h4>
                      </div>
                      <p className="mt-3 text-[13px] leading-relaxed text-slate-600">
                        {val.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Academic Partnerships / Campus Engagement from axiakairos.com/careers */}
            <div className="mt-8 overflow-hidden rounded-xl border border-[#17223B]/15 bg-[#0D1328] text-white">
              <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                <div className="p-6 sm:p-8 md:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#A9BDD4]/25 bg-[#17223B] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#A9BDD4]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    <span>{CAMPUS_ENGAGEMENT.badge}</span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {CAMPUS_ENGAGEMENT.title}
                  </h3>

                  <div className="mt-3 space-y-2.5 text-[13.5px] leading-relaxed text-[#A9BDD4]/90">
                    {CAMPUS_ENGAGEMENT.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      to="/careers/early-talent"
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-[13px] font-semibold text-[#0D1328] transition-colors hover:bg-[#A9BDD4]/25 hover:text-white"
                    >
                      <span>{CAMPUS_ENGAGEMENT.primaryCtaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#A9BDD4]/35 px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#17223B]"
                    >
                      <span>{CAMPUS_ENGAGEMENT.secondaryCtaLabel}</span>
                    </Link>
                  </div>
                </div>

                <div className="h-full min-h-[240px] bg-[#17223B] md:col-span-5">
                  <img
                    src={CAMPUS_ENGAGEMENT.image}
                    alt="Axia Kairos Campus Engagement Team"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareersCatalogSection;
