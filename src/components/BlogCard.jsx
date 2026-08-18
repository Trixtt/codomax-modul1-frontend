import { Link } from 'react-router-dom';

export default function BlogCard({ blog }) {
  return (
    <Link
      to={`/blog/${blog.id}`}
      className="group block overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-white transition-all duration-200 hover:border-[var(--color-apple-blue)]"
    >
      <div className="aspect-video overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          className="card-hover-image h-full w-full object-cover"
          loading="lazy"
          decoding="async"
          width={640}
          height={360}
        />
      </div>
      <div className="p-6">
        <div className="mb-2 flex items-center gap-2">
          <span className="rounded-[8px] bg-[var(--color-surface)] px-2 py-0.5 text-[12px] leading-[16px] text-[var(--color-gray-dark)]">
            {blog.category}
          </span>
          <span className="text-[12px] leading-[16px] text-[var(--color-gray-medium)]">{blog.readTime}</span>
        </div>
        <h3 className="mb-2 font-display text-[22px] font-semibold leading-[26px] text-[var(--color-black-primary)] transition-colors duration-200 group-hover:text-[var(--color-apple-blue)]">
          {blog.title}
        </h3>
        <p className="mb-3 line-clamp-2 text-[15px] leading-[24px] text-[var(--color-gray-medium)]">
          {blog.excerpt}
        </p>
        <div className="flex items-center justify-between text-[12px] leading-[16px] text-[var(--color-gray-medium)]">
          <span>{blog.author}</span>
          <span>{blog.date}</span>
        </div>
      </div>
    </Link>
  );
}
