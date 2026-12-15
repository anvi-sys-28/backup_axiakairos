import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Cloud,
  Cpu,
  Share2,
  ShieldCheck,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { GetInTouchSection } from "@/components/ui/book-a-demo-1";
import { Footer } from "@/components/Footer";
import { type BlogTopicArea } from "@/data/blogsCatalog";
import { useCMS } from "@/lib/cmsStore";
import type { Block } from "@/data/blogs";

function getTopicIcon(area: BlogTopicArea) {
  switch (area) {
    case "AI, Data & Emerging Tech":
      return Cpu;
    case "Cloud, SAP & Infrastructure":
      return Cloud;
    case "Digital Strategy, Commerce & Security":
      return ShieldCheck;
    default:
      return BookOpen;
  }
}

function renderFormattedText(text: string): React.ReactNode {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-[#0D1328]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function RenderArticleBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="mt-8 mb-3 text-xl font-bold tracking-tight text-[#0D1328] first:mt-0 sm:text-[22px]">
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 className="mt-6 mb-2.5 text-lg font-bold tracking-tight text-[#0D1328]">
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p className="mb-4 text-[14.5px] leading-[1.75] text-slate-600 sm:text-[15px]">
          {renderFormattedText(block.text)}
        </p>
      );
    case "ul":
      return (
        <ul className="mb-6 space-y-2">
          {block.items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 rounded-lg border border-slate-200/75 bg-[#F4F6FA] px-4 py-2.5 text-[13.5px] leading-relaxed text-[#0D1328]/90"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#66758A]" />
              <span>{renderFormattedText(item)}</span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mb-5 space-y-2">
          {block.items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 rounded-lg border border-slate-200/80 bg-[#F4F6FA]/85 px-4 py-3 text-[13.5px] leading-relaxed text-[#0D1328]/90"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#0D1328] font-mono text-[10px] font-bold text-white">
                {idx + 1}
              </span>
              <span>{renderFormattedText(item)}</span>
            </li>
          ))}
        </ol>
      );
    case "quote":
      return (
        <blockquote className="my-6 rounded-r-lg border-l-4 border-[#0D1328] bg-[#F4F6FA] px-5 py-4 text-[14.5px] font-medium italic leading-relaxed text-[#0D1328]">
          &ldquo;{block.text}&rdquo;
        </blockquote>
      );
    case "image":
      return (
        <figure className="my-6 overflow-hidden rounded-xl border border-slate-200 bg-[#F4F6FA]">
          <img
            src={block.src}
            alt={block.alt || ""}
            className="w-full object-cover"
          />
          {block.caption && (
            <figcaption className="px-4 py-2.5 text-center text-xs text-[#66758A]">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
    default:
      return null;
  }
}

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const cms = useCMS();
  const CATALOG_BLOGS = cms.blogsCatalog;
  const [copied, setCopied] = useState(false);

  const catalogItem =
    CATALOG_BLOGS.find((item) => item.slug === slug) ?? CATALOG_BLOGS[0];
  const { post } = catalogItem;
  const Icon = getTopicIcon(catalogItem.topicArea);

  const relatedArticles = CATALOG_BLOGS.filter(
    (b) => b.slug !== catalogItem.slug
  ).slice(0, 3);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    setCopied(false);
  }, [slug]);

  const scrollToGetInTouch = () => {
    const el = document.getElementById("getInTouch");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top, behavior: "smooth" });
      return;
    }
    navigate("/contact");
  };

  const handleCopyLink = () => {
    const url = window.location.href;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F4F6FA] text-[#0D1328]">
      <Navbar />

      {/* Top Solid Navy Banner matching ServiceDetailPage, CaseStudyDetailPage & CareerDetailPage */}
      <section className="w-full bg-[#0D1328] pt-[78px] text-white">
        <div className="mx-auto max-w-[1320px] px-6 py-8 sm:px-10 sm:py-11">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#A9BDD4] transition-colors hover:text-white"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Back to Blogs</span>
          </Link>

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#A9BDD4]/25 bg-[#17223B] text-[#A9BDD4]">
              <Icon className="h-6 w-6" />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-[#66758A]/50 bg-[#17223B] px-3 py-0.5 text-[11px] font-medium text-[#A9BDD4]">
                  {catalogItem.category}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#66758A]/35 bg-[#17223B]/60 px-3 py-0.5 text-[11px] font-medium text-[#A9BDD4]/90">
                  <Clock className="h-3 w-3" />
                  <span>{catalogItem.readingTimeLabel}</span>
                </span>
                <span className="inline-flex items-center rounded-full border border-[#66758A]/35 bg-[#17223B]/60 px-3 py-0.5 text-[11px] font-medium text-[#A9BDD4]/90">
                  {post.formattedDate}
                </span>
              </div>

              <h1 className="mt-2.5 text-2xl font-bold tracking-[-0.025em] text-white sm:text-3xl lg:text-[32px]">
                {post.title}
              </h1>

              <p className="mt-2 text-[13.5px] leading-relaxed text-[#A9BDD4]/90 sm:text-[14.5px]">
                {post.excerpt}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Content Area: Left Structured Article + Related Insights | Right Sticky Reading Brief Box */}
      <main className="w-full flex-1">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-start gap-7 px-6 py-10 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:py-12">
          {/* LEFT COLUMN (8 cols): Cover Image + Full Article Narrative */}
          <div className="space-y-6 lg:col-span-8">
            <article className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_14px_rgba(13,19,40,0.03)] sm:p-8">
              <div className="mb-8 overflow-hidden rounded-xl border border-slate-200/80 bg-[#F4F6FA]">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="aspect-[16/8.2] w-full object-cover object-center"
                />
              </div>

              <div>
                {post.body.map((block, idx) => (
                  <RenderArticleBlock key={idx} block={block} />
                ))}
              </div>
            </article>

            {/* Related Articles Bottom Card */}
            <section className="rounded-xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_14px_rgba(13,19,40,0.03)] sm:p-8">
              <h2 className="text-xl font-bold tracking-tight text-[#0D1328] sm:text-[22px]">
                More Perspectives from Axia Kairos®
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/blogs/${rel.slug}`}
                    className="group flex flex-col justify-between rounded-lg border border-slate-200/85 bg-[#F4F6FA] p-4 transition-all hover:border-[#66758A]/55 hover:bg-white"
                  >
                    <div>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#66758A]">
                        {rel.category}
                      </span>
                      <h3 className="mt-1.5 line-clamp-2 text-[14px] font-bold leading-snug text-[#0D1328] group-hover:text-[#17223B]">
                        {rel.title}
                      </h3>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1 text-[12px] font-semibold text-[#0D1328]">
                      <span>Read Article</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN (4 cols): Sticky Reading Overview & Share Box */}
          <aside className="lg:sticky lg:top-[96px] lg:col-span-4 lg:self-start">
            <div className="rounded-2xl border-2 border-[#0D1328]/85 bg-white p-6 shadow-[0_10px_30px_rgba(13,19,40,0.06)] sm:p-7">
              <span className="text-[12px] font-medium text-[#66758A]">
                Article Brief &middot; {catalogItem.readingTimeLabel}
              </span>

              <div className="mt-1 text-2xl font-bold tracking-tight text-[#0D1328] sm:text-[25px]">
                {catalogItem.category}
              </div>

              <p className="mt-1 text-[12.5px] text-[#66758A]">
                By {catalogItem.author} &middot; {post.formattedDate}
              </p>

              <button
                type="button"
                onClick={scrollToGetInTouch}
                className="mt-6 flex h-11 w-full items-center justify-center rounded-lg bg-[#0D1328] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#17223B]"
              >
                Discuss This Topic
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="mt-2.5 flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-[13.5px] font-semibold text-[#0D1328] transition-colors hover:bg-[#F4F6FA]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span>Article Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5 text-[#66758A]" />
                    <span>Share Article</span>
                  </>
                )}
              </button>

              <div className="mt-6 border-t border-slate-200 pt-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#66758A]">
                  Key Topics Covered
                </p>
                <ul className="mt-3 space-y-2.5 text-[13px] text-[#0D1328]/85">
                  {catalogItem.keywords.map((kw) => (
                    <li key={kw} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#66758A]" />
                      <span>{kw}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>

        <GetInTouchSection />
      </main>

      <Footer />
    </div>
  );
};

export default BlogDetailPage;
