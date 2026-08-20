import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/blogs';
import BlogCard from '../components/BlogCard';
import Skeleton from '../components/Skeleton';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function Home() {
  useDocumentTitle('BlogApp - Share Your Stories');
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/blogs')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load');
        return res.json();
      })
      .then((data) => setBlogs(data.blogs || []))
      .catch(() => setBlogs([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = blogs.filter((blog) => {
    const matchSearch =
      (blog.title || '').toLowerCase().includes(search.toLowerCase()) ||
      (blog.excerpt || '').toLowerCase().includes(search.toLowerCase());
    const matchCategory = activeCategory === 'All' || blog.category === activeCategory;
    return matchSearch && matchCategory;
  });

  const showFeatured = activeCategory === 'All' && !search;
  const featured = showFeatured ? filtered[0] : null;
  const rest = featured ? filtered.filter((b) => b.id !== featured.id) : filtered;
  const heroImages = blogs.slice(0, 3).filter(Boolean);

  return (
    <div>
      <section className="px-4 pt-[80px] pb-[64px] md:px-6 md:pt-[100px] lg:px-8 lg:pt-[120px] xl:px-10">
        <div className="mx-auto max-w-[1440px] md:grid md:grid-cols-[1fr_1fr] md:items-center md:gap-12 lg:gap-16">
          <div>
            <h1 className="mb-6 font-display text-[36px] font-semibold leading-[42px] tracking-[-0.025em] text-[var(--color-black-primary)] sm:text-[44px] sm:leading-[48px] md:text-[60px] md:leading-[64px]">
              Share your journey with the world
            </h1>
            <p className="mb-10 text-[18px] leading-[30px] text-[var(--color-gray-medium)] md:text-[19px] md:leading-[32px]">
              Write about what matters to you. Publish instantly. Reach readers who care about the same things.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                to="/register"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-[var(--color-black-primary)] px-6 py-2.5 text-[15px] font-medium leading-[20px] text-white transition-opacity duration-200 hover:opacity-80 active:opacity-70"
              >
                Start Writing
              </Link>
              <a
                href="#stories"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] border border-[var(--color-border)] bg-white px-6 py-2.5 text-[15px] font-medium leading-[20px] text-[var(--color-black-primary)] transition-all duration-200 hover:border-[var(--color-border-hover)]"
              >
                Browse Stories
              </a>
            </div>
          </div>

          <div className="mt-10 flex h-[200px] gap-3 sm:h-[260px] md:mt-0 md:h-[400px] lg:h-[440px]">
            {heroImages.length >= 3 && (
              <>
                <div className="flex-[3] overflow-hidden rounded-[8px] hero-image-enter bg-[var(--color-surface)]" style={{ animationDelay: '0ms' }}>
                  {heroImages[0].image ? (
                    <img
                      src={heroImages[0].image}
                      alt={heroImages[0].title}
                      className="h-full w-full object-cover"
                      width={480}
                      height={440}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <span className="text-[36px] tracking-[-0.01em] text-[var(--color-border-hover)]">
                        <span className="font-semibold">Blog</span>
                        <span className="font-light">App</span>
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex-[2] flex flex-col gap-3">
                  <div className="flex-1 overflow-hidden rounded-[8px] hero-image-enter bg-[var(--color-surface)]" style={{ animationDelay: '120ms' }}>
                    {heroImages[1].image ? (
                      <img
                        src={heroImages[1].image}
                        alt={heroImages[1].title}
                        className="h-full w-full object-cover"
                        width={320}
                        height={210}
                        loading="eager"
                        decoding="async"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <span className="text-[24px] tracking-[-0.01em] text-[var(--color-border-hover)]">
                          <span className="font-semibold">Blog</span>
                          <span className="font-light">App</span>
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 overflow-hidden rounded-[8px] hero-image-enter bg-[var(--color-surface)]" style={{ animationDelay: '240ms' }}>
                    {heroImages[2].image ? (
                      <img
                        src={heroImages[2].image}
                        alt={heroImages[2].title}
                        className="h-full w-full object-cover"
                        width={320}
                        height={210}
                        loading="eager"
                        decoding="async"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <span className="text-[24px] tracking-[-0.01em] text-[var(--color-border-hover)]">
                          <span className="font-semibold">Blog</span>
                          <span className="font-light">App</span>
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      <section id="stories" className="bg-[var(--color-surface)] content-visibility-auto">
        <div className="mx-auto max-w-[1440px] px-4 py-[52px] md:px-6 lg:px-8 xl:px-10">
          <div className="mb-8 flex flex-wrap items-center gap-4 border-b border-[var(--color-border)] pb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
                className={`relative min-h-[44px] px-1 pb-1 text-[15px] font-medium leading-[20px] transition-colors duration-200 ${
                  activeCategory === cat
                    ? 'text-[var(--color-black-primary)]'
                    : 'text-[var(--color-gray-medium)] hover:text-[var(--color-gray-dark)]'
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <span className="absolute -bottom-[17px] left-0 h-[2px] w-full bg-[var(--color-black-primary)]" />
                )}
              </button>
            ))}
          </div>

          <div className="relative mb-6">
            <label htmlFor="home-search" className="sr-only">Search articles</label>
            <div className="relative">
              <input
                id="home-search"
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-[8px] border border-[var(--color-input-border)] bg-white py-2.5 pl-10 pr-10 text-[15px] leading-[22px] text-[var(--color-black-primary)] outline-none transition-all duration-200 focus:border-[var(--color-apple-blue)] focus:shadow-[0_0_0_3px_var(--color-focus-ring)]"
              />
              <svg className="pointer-events-none absolute left-3.5 top-1/2 h-[16px] w-[16px] -translate-y-1/2 text-[var(--color-placeholder)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-2 top-1/2 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center text-[var(--color-gray-medium)] transition-opacity duration-200 hover:opacity-60"
                  aria-label="Clear search"
                >
                  <svg className="h-[16px] w-[16px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-white">
                  <Skeleton className="aspect-video rounded-none" />
                  <div className="p-6 space-y-3">
                    <Skeleton className="h-4 w-16" />
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : featured && (
            <Link to={`/blog/${featured.id}`} className="group mb-6 block overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-white transition-all duration-200 hover:border-[var(--color-apple-blue)] md:grid md:grid-cols-[1fr_1fr]">
              <div className="aspect-video overflow-hidden md:aspect-auto md:h-full md:min-h-[320px] bg-[var(--color-surface)]">
                {featured.image ? (
                  <img src={featured.image} alt={featured.title} className="card-hover-image h-full w-full object-cover" loading="eager" fetchPriority="high" decoding="async" width={720} height={480} />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <span className="text-[36px] tracking-[-0.01em] text-[var(--color-border-hover)]">
                      <span className="font-semibold">Blog</span>
                      <span className="font-light">App</span>
                    </span>
                  </div>
                )}
              </div>
              <div className="flex flex-col justify-center p-6 md:p-8">
                <div className="mb-3 flex items-center gap-2">
                  <span className="rounded-[8px] bg-[var(--color-surface)] px-2 py-0.5 text-[12px] leading-[16px] text-[var(--color-gray-dark)]">{featured.category}</span>
                  <span className="text-[12px] leading-[16px] text-[var(--color-gray-medium)]">{featured.readTime}</span>
                </div>
                <h2 className="mb-2 font-display text-[26px] font-semibold leading-[30px] text-[var(--color-black-primary)] transition-colors duration-200 group-hover:text-[var(--color-apple-blue)] sm:text-[30px] sm:leading-[34px]">
                  {featured.title}
                </h2>
                <p className="mb-4 text-[15px] leading-[24px] text-[var(--color-gray-medium)]">
                  {featured.excerpt}
                </p>
                <div className="flex items-center gap-2 text-[13px] leading-[16px] text-[var(--color-gray-medium)]">
                  <span>{featured.author}</span>
                  <span>&middot;</span>
                  <span>{featured.date}</span>
                </div>
              </div>
            </Link>
          )}

          {rest.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          ) : (
            <div className="py-16 text-center">
              <p className="text-[17px] leading-[41px] text-[var(--color-gray-medium)]">
                No articles match your search. Try a different term or browse all categories.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="bg-white px-4 py-[64px] md:px-6 lg:px-8 xl:px-10 content-visibility-auto">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <p className="mb-3 text-[13px] font-medium uppercase tracking-[0.06em] text-[var(--color-apple-blue)]">For writers</p>
              <h2 className="mb-4 font-display text-[32px] font-semibold leading-[38px] tracking-[-0.01em] text-[var(--color-black-primary)] md:text-[36px] md:leading-[42px]">
                Your space to write freely
              </h2>
              <p className="mb-6 text-[17px] leading-[28px] text-[var(--color-gray-medium)]">
                No gatekeepers, no algorithms deciding who sees your work. You write, you publish, readers find you through search and categories. Your content, your terms.
              </p>
              <div className="flex flex-col gap-3 text-[15px] leading-[24px] text-[var(--color-gray-dark)]">
                <div className="flex items-start gap-3">
                  <svg className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[var(--color-apple-blue)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                  </svg>
                  <span>Write with a clean, distraction-free editor</span>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[var(--color-apple-blue)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
                  </svg>
                  <span>Upload images directly, no external hosting needed</span>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[var(--color-apple-blue)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
                  </svg>
                  <span>Organize by categories that readers actually browse</span>
                </div>
              </div>
            </div>
            <div className="overflow-hidden rounded-[8px]">
              <img
                src="https://picsum.photos/seed/writer-workspace/720/520"
                alt="Writer at work"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
                width={720}
                height={520}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-surface)] px-4 py-[52px] md:px-6 lg:px-8 xl:px-10 content-visibility-auto">
        <div className="mx-auto max-w-[1440px] md:flex md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-[28px] font-semibold leading-[34px] tracking-[-0.01em] text-[var(--color-black-primary)] md:text-[32px] md:leading-[38px]">
              Ready to share your story?
            </h2>
            <p className="mt-2 text-[17px] leading-[28px] text-[var(--color-gray-medium)]">
              Join and start writing your first post in under a minute. No setup required.
            </p>
          </div>
          <Link
            to="/register"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-[var(--color-black-primary)] px-6 py-2.5 text-[15px] font-medium leading-[20px] text-white transition-opacity duration-200 hover:opacity-80 active:opacity-70 md:mt-0"
          >
            Create your account
          </Link>
        </div>
      </section>
    </div>
  );
}
