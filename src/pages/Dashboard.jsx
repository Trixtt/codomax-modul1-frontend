import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import useDocumentTitle from '../hooks/useDocumentTitle';
import Skeleton from '../components/Skeleton';
import Reveal, { StaggerGroup, StaggerItem } from '../components/Reveal';
import { showToast } from '../lib/toast';

export default function Dashboard() {
  useDocumentTitle('Dashboard - BlogApp');
  const { user, getToken } = useAuth();
  const [posts, setPosts] = useState([]);
  const [view, setView] = useState('card');
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetch('/api/blogs')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load');
        return res.json();
      })
      .then((data) => {
        const mine = (data.blogs || []).filter((b) => b.authorId === user?.id);
        setPosts(mine);
      })
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, [user]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    setDeletingId(id);
    try {
      const token = getToken();
      const res = await fetch(`/api/blogs/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setPosts(posts.filter((p) => p.id !== id));
        showToast('Post deleted');
      }
    } catch {
      showToast('Failed to delete post', 'error');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-[52px] md:px-6 lg:px-8 xl:px-10">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-[34px] font-semibold leading-[50px] text-[var(--color-black-primary)]">Dashboard</h1>
          <p className="text-[17px] leading-[41px] text-[var(--color-gray-medium)]">Manage your blog posts</p>
        </div>
        <Link
          to="/create"
          className="btn-primary inline-flex min-h-[44px] items-center justify-center px-5 py-2 text-[14px] leading-[18px]"
        >
          New Blog Post
        </Link>
      </div>

      <div className="mb-10 flex items-center justify-between">
        <h2 className="text-[24px] font-semibold leading-[28px] text-[var(--color-black-primary)]">My Posts ({posts.length})</h2>
        <div className="flex rounded-[8px] border border-[var(--color-border)] bg-white p-[3px]">
          {[
            { key: 'card', label: 'Cards' },
            { key: 'list', label: 'List' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setView(tab.key)}
              aria-pressed={view === tab.key}
              className={`relative min-h-[38px] rounded-[6px] px-4 text-[14px] font-medium leading-[18px] transition-colors duration-200 ${
                view === tab.key ? 'text-white' : 'text-[var(--color-gray-medium)] hover:text-[var(--color-black-primary)]'
              }`}
            >
              {view === tab.key && (
                <motion.span
                  layoutId="dashboard-view-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-[6px] bg-[var(--color-black-primary)]"
                />
              )}
              <span className="relative">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        view === 'card' ? (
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
        ) : (
          <div className="rounded-[8px] border border-[var(--color-border)]">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 border-b border-[var(--color-border)] px-6 py-4 last:border-0">
                <Skeleton className="h-12 w-12 rounded-[8px]! shrink-0" />
                <Skeleton className="h-4 w-48" />
              </div>
            ))}
          </div>
        )
      ) : posts.length === 0 ? (
        <Reveal className="rounded-[8px] border border-dashed border-[var(--color-border-hover)] py-20 text-center">
          <div className="float-slow mx-auto mb-5 flex h-[64px] w-[64px] items-center justify-center rounded-[16px] bg-[var(--color-surface)]">
            <svg className="h-[28px] w-[28px] text-[var(--color-gray-medium)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
            </svg>
          </div>
          <p className="font-display text-[20px] font-semibold leading-[28px] text-[var(--color-gray-dark)]">Nothing here yet.</p>
          <p className="mt-2 text-[15px] leading-[24px] text-[var(--color-gray-medium)]">Start writing to see your posts here.</p>
          <Link to="/create" className="btn-shine mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[8px] bg-[var(--color-black-primary)] px-5 py-2 text-[14px] font-medium leading-[18px] text-white transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 hover:shadow-[0_8px_22px_rgba(29,29,31,0.2)] active:translate-y-0 active:opacity-80">
            Create your first post
          </Link>
        </Reveal>
      ) : view === 'card' ? (
        <StaggerGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <StaggerItem key={post.id}>
              <div className="group overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-white card-shadow card-lift transition-all duration-200 hover:border-[var(--color-apple-blue)]">
              <div className="aspect-video overflow-hidden bg-[var(--color-surface)]">
                {post.image ? (
                  <img src={post.image} alt={post.title} className="card-hover-image h-full w-full object-cover" loading="lazy" width={640} height={360} />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <span className="text-[24px] tracking-[-0.01em] text-[var(--color-border-hover)]">
                      <span className="font-semibold">Blog</span>
                      <span className="font-light">App</span>
                    </span>
                  </div>
                )}
              </div>
              <div className="p-6">
                <span className="mb-2 inline-block rounded-[8px] bg-[var(--color-surface)] px-2 py-0.5 text-[12px] leading-[16px] text-[var(--color-gray-dark)]">
                  {post.category}
                </span>
                <h3 className="font-display text-[22px] font-semibold leading-[26px] text-[var(--color-black-primary)]">{post.title}</h3>
                <p className="mt-1 text-[14px] leading-[18px] text-[var(--color-gray-medium)]">{post.date}</p>
                <div className="mt-4 flex gap-2">
                  <Link
                    to={`/blog/${post.id}`}
                    className="btn-ghost min-h-[44px] flex-1 inline-flex items-center justify-center px-3 py-2.5 text-[14px] leading-[18px] text-[var(--color-apple-blue)]"
                  >
                    View
                  </Link>
                  <Link
                    to={`/edit/${post.id}`}
                    className="btn-ghost min-h-[44px] flex-1 inline-flex items-center justify-center px-3 py-2.5 text-[14px] leading-[18px] text-[var(--color-gray-dark)]"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(post.id)}
                    disabled={deletingId === post.id}
                    className="btn-ghost min-h-[44px] flex-1 px-3 py-2.5 text-[14px] leading-[18px] text-red-500 hover:bg-red-50! hover:border-red-200! disabled:opacity-50"
                  >
                    {deletingId === post.id ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      ) : (
        <div className="overflow-hidden rounded-[8px] border border-[var(--color-border)]">
          <div className="hidden border-b border-[var(--color-border)] bg-[var(--color-surface)] text-left text-[12px] font-semibold uppercase tracking-wide text-[var(--color-gray-dark)] sm:grid sm:grid-cols-[1fr_150px_100px_120px] sm:gap-4 sm:px-6 sm:py-3">
            <span className="px-6 py-3">Title</span>
            <span className="px-6 py-3">Category</span>
            <span className="px-6 py-3">Date</span>
            <span className="px-6 py-3 text-right">Actions</span>
          </div>
          {posts.map((post) => (
            <div key={post.id} className="flex flex-col gap-2 border-b border-[var(--color-border)] p-4 transition-colors duration-200 hover:bg-[var(--color-surface)] last:border-0 sm:grid sm:grid-cols-[1fr_150px_100px_120px] sm:items-center sm:gap-4 sm:px-6 sm:py-4">
              <div className="flex items-center gap-3 sm:gap-4">
                {post.image ? (
                  <img src={post.image} alt={post.title} className="h-10 w-10 rounded-[8px] object-cover sm:h-12 sm:w-12" width={48} height={48} />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[var(--color-surface)] sm:h-12 sm:w-12">
                    <span className="text-[11px] tracking-[-0.01em] text-[var(--color-border-hover)]">
                      <span className="font-semibold">B</span><span className="font-light">A</span>
                    </span>
                  </div>
                )}
                <div>
                  <span className="font-medium text-[var(--color-black-primary)] truncate">{post.title}</span>
                  <div className="mt-0.5 flex gap-2 text-[12px] leading-[16px] text-[var(--color-gray-medium)] sm:hidden">
                    <span>{post.category}</span>
                    <span>&middot;</span>
                    <span>{post.date}</span>
                  </div>
                </div>
              </div>
              <span className="hidden text-[14px] leading-[18px] text-[var(--color-gray-medium)] sm:block">{post.category}</span>
              <span className="hidden text-[14px] leading-[18px] text-[var(--color-gray-medium)] sm:block">{post.date}</span>
              <div className="flex gap-2 sm:justify-end">
                <Link
                  to={`/blog/${post.id}`}
                  className="btn-ghost min-h-[44px] inline-flex items-center justify-center px-3 py-2.5 text-[14px] leading-[18px] text-[var(--color-apple-blue)]"
                >
                  View
                </Link>
                <Link
                  to={`/edit/${post.id}`}
                  className="btn-ghost min-h-[44px] inline-flex items-center justify-center px-3 py-2.5 text-[14px] leading-[18px] text-[var(--color-gray-dark)]"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(post.id)}
                  disabled={deletingId === post.id}
                  className="btn-ghost min-h-[44px] px-3 py-2.5 text-[14px] leading-[18px] text-red-500 hover:bg-red-50! hover:border-red-200! disabled:opacity-50"
                >
                  {deletingId === post.id ? '...' : 'Delete'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
