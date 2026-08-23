import { Link } from 'react-router-dom';

export default function BlogCard({ blog }) {
  const likeCount = blog.likes?.length || 0;
  const commentCount = blog.commentCount || 0;

  return (
    <Link
      to={`/blog/${blog.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-white card-shadow card-lift transition-all duration-200 hover:border-[var(--color-apple-blue)]"
    >
      <div className="aspect-video overflow-hidden bg-[var(--color-surface)]">
        {blog.image ? (
          <img
            src={blog.image}
            alt={blog.title}
            className="card-hover-image h-full w-full object-cover"
            loading="lazy"
            decoding="async"
            width={640}
            height={360}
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
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-center gap-2">
          <span className="rounded-[8px] bg-[var(--color-surface)] px-2 py-0.5 text-[12px] leading-[16px] text-[var(--color-gray-dark)] transition-colors duration-200 group-hover:bg-[rgba(0,113,227,0.08)] group-hover:text-[var(--color-apple-blue)]">
            {blog.category}
          </span>
          <span className="text-[12px] leading-[16px] text-[var(--color-gray-medium)]">{blog.readTime}</span>
        </div>
        <h3 className="mb-2 line-clamp-2 font-display text-[22px] font-semibold leading-[26px] text-[var(--color-black-primary)] transition-colors duration-200 group-hover:text-[var(--color-apple-blue)]">
          {blog.title}
        </h3>
        <p className="mb-3 line-clamp-2 text-[15px] leading-[24px] text-[var(--color-gray-medium)]">
          {blog.excerpt}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-1">
          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-[12px] leading-[16px] text-[var(--color-gray-medium)]">
            <span className="truncate">{blog.author || 'Anonymous'}</span>
            {likeCount > 0 && (
              <span className="inline-flex items-center gap-1">
                <svg className="h-[13px] w-[13px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
                {likeCount}
              </span>
            )}
            {commentCount > 0 && (
              <span className="inline-flex items-center gap-1">
                <svg className="h-[13px] w-[13px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z" />
                </svg>
                {commentCount}
              </span>
            )}
            <span>{blog.date}</span>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--color-apple-blue)] px-3.5 py-1 text-[13px] font-medium leading-[16px] text-[var(--color-apple-blue)] transition-all duration-200 group-hover:bg-[var(--color-apple-blue)] group-hover:text-white">
            Read More
            <svg className="h-[12px] w-[12px] transition-transform duration-200 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
