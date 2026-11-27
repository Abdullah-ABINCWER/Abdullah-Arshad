import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/journal';
import { Reveal } from '../components/MotionPrimitives';

interface JournalPageProps {
  selectedSlug?: string;
  onNavigate: (path: string) => void;
}

export function JournalPage({ selectedSlug, onNavigate }: JournalPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(JOURNAL_ARTICLES.map((a) => a.category)));
    return ['All', ...unique];
  }, []);

  const currentArticle = useMemo(
    () => (selectedSlug ? JOURNAL_ARTICLES.find((a) => a.slug === selectedSlug) : undefined),
    [selectedSlug]
  );

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return JOURNAL_ARTICLES;
    return JOURNAL_ARTICLES.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  // Individual Article Page
  if (currentArticle) {
    const currentIndex = JOURNAL_ARTICLES.findIndex((a) => a.id === currentArticle.id);
    const nextArticle = JOURNAL_ARTICLES[(currentIndex + 1) % JOURNAL_ARTICLES.length];

    return (
      <div className="pt-28 pb-24 bg-[#F4F1E8] text-[#242923]">
        <article className="max-w-3xl mx-auto px-6 sm:px-8 space-y-10">
          <button
            type="button"
            onClick={() => onNavigate('/journal')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#173D32] hover:text-[#102820] transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back to Journal</span>
          </button>

          <header className="space-y-4 pb-8 border-b border-[#DEDCCF]">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#525A4E]">
              <span className="font-medium text-[#486B56]">{currentArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{currentArticle.date}</span>
              <span aria-hidden="true">·</span>
              <span>{currentArticle.readingTime}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.14] tracking-tight text-[#102820]">
              {currentArticle.title}
            </h1>

            <p className="text-xs font-mono text-[#525A4E]">
              {currentArticle.editableNote}
            </p>
          </header>

          <blockquote className="py-6 border-y border-[#DEDCCF] font-serif italic text-xl sm:text-2xl leading-relaxed text-[#173D32]">
            “{currentArticle.pullQuote}”
          </blockquote>

          <div className="space-y-6 text-base sm:text-[17px] leading-[1.82] text-[#242923] max-w-prose">
            {currentArticle.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:leading-[0.9] first-letter:text-[#173D32]'
                    : undefined
                }
              >
                {para}
              </p>
            ))}
          </div>

          {nextArticle && nextArticle.id !== currentArticle.id && (
            <footer className="pt-10 border-t border-[#DEDCCF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#525A4E]">Next Essay</p>
                <p className="font-serif text-xl font-medium text-[#102820]">
                  {nextArticle.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(`/journal/${nextArticle.slug}`)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#173D32] text-[#F4F1E8] rounded-md hover:bg-[#102820] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                <span>Read Next</span>
                <ArrowRight size={15} />
              </button>
            </footer>
          )}
        </article>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 bg-[#F4F1E8] text-[#242923]">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DEDCCF]">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs font-medium text-[#486B56]">
              Writing & Reflections
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#102820]">
              Journal
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-[#525A4E]">
              Minimal essays and field notes on technology, nature-inspired craft, and deliberate software architecture. Starter entries are editable in src/data/journal.ts.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter articles by category"
            className="inline-flex items-center gap-1 p-1 bg-[#EAE6DA] border border-[#DEDCCF] rounded-lg self-start md:self-auto overflow-x-auto max-w-full"
          >
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#173D32] text-[#F4F1E8]'
                      : 'text-[#525A4E] hover:text-[#102820]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="divide-y divide-[#DEDCCF]">
          {filteredArticles.map((article, idx) => (
            <Reveal key={article.id} delay={idx * 0.05}>
              <article className="py-9">
                <button
                  type="button"
                  onClick={() => onNavigate(`/journal/${article.slug}`)}
                  className="w-full text-left group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
                >
                  <div className="md:col-span-3 space-y-1 pt-1 text-xs text-[#525A4E]">
                    <p className="font-medium text-[#486B56]">{article.category}</p>
                    <p>{article.date}</p>
                    <p>{article.readingTime}</p>
                  </div>

                  <div className="md:col-span-7 space-y-2.5">
                    <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#102820] group-hover:text-[#173D32] transition-colors">
                      {article.title}
                    </h2>
                    <p className="text-[15px] leading-relaxed text-[#3F463D]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="md:col-span-2 md:text-right flex md:justify-end items-center gap-1.5 text-sm font-medium text-[#173D32] pt-1">
                    <span>Read Essay</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </div>
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
