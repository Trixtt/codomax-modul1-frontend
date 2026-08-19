import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useDocumentTitle(blog ? `${blog.title} - BlogApp` : 'Post not found - BlogApp');

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/blogs/${id}`)
      .then((res) => {
        if (!res.ok) return null;
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setBlog(data?.blog || null);
      })
      .catch(() => {
        if (!cancelled) setBlog(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-[52px] md:px-6 lg:px-8 xl:px-10">
        <p className="text-[17px] leading-[41px] text-[var(--color-gray-medium)]">Loading...</p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-[52px] md:px-6 lg:px-8 xl:px-10">
        <h1 className="font-display text-[34px] font-semibold leading-[50px] text-[var(--color-black-primary)]">Post not found</h1>
        <p className="mt-2 text-[17px] leading-[41px] text-[var(--color-gray-medium)]">
          The article you are looking for does not exist.
        </p>
        <Link to="/" className="mt-4 inline-block text-[var(--color-apple-blue)] transition-colors duration-200 hover:text-[var(--color-apple-blue-hover)]">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <article>
      <div className="aspect-[2/1] w-full max-h-[420px] overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          className="h-full w-full object-cover"
          decoding="async"
          width={1200}
          height={600}
        />
      </div>

      <div className="mx-auto max-w-[720px] px-4 py-[40px] md:px-6 lg:px-8 xl:px-10">
        <Link to="/" className="mb-8 inline-block text-[14px] leading-[18px] text-[var(--color-apple-blue)] transition-colors duration-200 hover:text-[var(--color-apple-blue-hover)]">
          Back to all articles
        </Link>

        <div className="mb-4 flex items-center gap-2">
          <span className="rounded-[8px] bg-[var(--color-surface)] px-2 py-0.5 text-[12px] leading-[16px] text-[var(--color-gray-dark)]">
            {blog.category}
          </span>
          <span className="text-[12px] leading-[16px] text-[var(--color-gray-medium)]">{blog.readTime}</span>
        </div>

        <h1 className="mb-5 font-display text-[36px] font-semibold leading-[42px] tracking-[-0.01em] text-[var(--color-black-primary)] md:text-[40px] md:leading-[46px]">
          {blog.title}
        </h1>

        <div className="mb-10 flex items-center gap-3 rounded-[8px] bg-[var(--color-surface)] px-4 py-3 text-[14px] leading-[18px] text-[var(--color-gray-medium)]">
          <span className="font-medium text-[var(--color-black-primary)]">{blog.author}</span>
          <span>&middot;</span>
          <span>{blog.date}</span>
        </div>

        <div className="text-[17px] leading-[1.75] text-[var(--color-black-primary)]">
          <p>{blog.content}</p>
          <p className="mt-5">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <p className="mt-5">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
        </div>

        <div className="mt-14 border-t border-[var(--color-border)] pt-8">
          <Link to="/" className="text-[var(--color-apple-blue)] transition-colors duration-200 hover:text-[var(--color-apple-blue-hover)]">
            Back to all articles
          </Link>
        </div>
      </div>
    </article>
  );
}
