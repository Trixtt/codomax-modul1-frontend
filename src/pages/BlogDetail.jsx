import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { useAuth } from '../context/AuthContext';
import { showToast } from '../lib/toast';
import Skeleton from '../components/Skeleton';
import { sanitizeRichText } from '../utils/richText';

export default function BlogDetail() {
  const { id } = useParams();
  const { user, getToken } = useAuth();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [commentLoading, setCommentLoading] = useState(false);
  const articleRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: articleRef,
    offset: ['start 120px', 'end end'],
  });
  const progressX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  useDocumentTitle(blog ? `${blog.title} - BlogApp` : 'Post not found - BlogApp');

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/blogs/${id}`)
      .then((res) => {
        if (!res.ok) return null;
        return res.json();
      })
      .then((data) => {
        if (!cancelled) {
          setBlog(data?.blog || null);
          if (data?.blog) {
            setLikeCount(data.blog.likes?.length || 0);
            setLiked(data.blog.likes?.some((uid) => uid === user?.id) || false);
          }
        }
      })
      .catch(() => { if (!cancelled) setBlog(null); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [id, user]);

  useEffect(() => {
    fetch(`/api/blogs/${id}/comments`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load');
        return res.json();
      })
      .then((data) => setComments(data.comments || []))
      .catch(() => setComments([]));
  }, [id]);

  const handleLike = async () => {
    if (!user) {
      showToast('Sign in to like posts', 'info');
      return;
    }
    try {
      const token = getToken();
      const res = await fetch(`/api/blogs/${id}/like`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        setLiked(data.liked);
        setLikeCount(data.likeCount);
      }
    } catch {
      // silent
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim() || commentLoading) return;
    setCommentLoading(true);
    try {
      const token = getToken();
      const res = await fetch(`/api/blogs/${id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ content: commentText }),
      });
      const data = await res.json();
      if (res.ok && data.comment) {
        setComments([data.comment, ...comments]);
        setCommentText('');
        showToast('Comment posted');
      }
    } catch {
      showToast('Failed to post comment', 'error');
    } finally {
      setCommentLoading(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;
    try {
      const token = getToken();
      const res = await fetch(`/api/blogs/${id}/comments/${commentId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setComments(comments.filter((c) => c.id !== commentId));
        showToast('Comment deleted');
      }
    } catch {
      showToast('Failed to delete comment', 'error');
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-[720px] px-4 py-[40px] md:px-6 lg:px-8 xl:px-10">
        <Skeleton className="h-[420px] w-full -mx-4 md:-mx-6 lg:-mx-8 xl:-mx-10 rounded-none!" />
        <div className="mt-8 space-y-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-4 w-48" />
          <div className="mt-8 space-y-4">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-2/3" />
          </div>
        </div>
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

  const contentBlocks = Array.isArray(blog.content)
    ? blog.content
    : [{ type: 'text', content: blog.content || '' }];

  return (
    <article ref={articleRef}>
      <motion.div
        initial={{ scale: 1.04, opacity: 0.8 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="aspect-[2/1] w-full max-h-[420px] overflow-hidden bg-[var(--color-surface)]"
      >
        {blog.image ? (
          <img
            src={blog.image}
            alt={blog.title}
            className="h-full w-full object-cover"
            decoding="async"
            width={1200}
            height={600}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-[36px] tracking-[-0.01em] text-[var(--color-border-hover)]">
              <span className="font-semibold">Blog</span>
              <span className="font-light">App</span>
            </span>
          </div>
        )}
      </motion.div>

      <div className="mx-auto max-w-[720px] px-4 py-[40px] md:px-6 lg:px-8 xl:px-10">
        <div className="sticky top-[54px] z-30 -mx-4 mb-6 h-[3px] md:-mx-6 lg:-mx-8 xl:-mx-10" aria-hidden="true">
          <motion.div
            style={{ scaleX: progressX }}
            className="h-full origin-left rounded-r-full bg-gradient-to-r from-[var(--color-apple-blue)] to-[#6E40C9]"
          />
        </div>

        <Link to="/" className="mb-8 inline-block text-[14px] leading-[18px] text-[var(--color-apple-blue)] transition-colors duration-200 hover:text-[var(--color-apple-blue-hover)]">
          Back to all articles
        </Link>

        {blog.image && (
          <p className="mb-3 text-[12px] leading-[16px] text-[var(--color-gray-medium)] italic">
            Cover image
          </p>
        )}

        <div className="mb-4 flex items-center gap-2">
          <span className="rounded-[8px] bg-[var(--color-surface)] px-2 py-0.5 text-[12px] leading-[16px] text-[var(--color-gray-dark)]">
            {blog.category}
          </span>
          <span className="text-[12px] leading-[16px] text-[var(--color-gray-medium)]">{blog.readTime || ''}</span>
        </div>

        <h1 className="mb-5 font-display text-[36px] font-semibold leading-[42px] tracking-[-0.01em] text-[var(--color-black-primary)] md:text-[40px] md:leading-[46px]">
          {blog.title}
        </h1>

        <div className="mb-10 flex items-center gap-3 rounded-[8px] bg-[var(--color-surface)] px-4 py-3 text-[14px] leading-[18px] text-[var(--color-gray-medium)]">
          <div className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-[var(--color-black-primary)] text-[11px] font-semibold text-white">
            {(blog.author || 'A').split(' ').filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase()}
          </div>
          <span className="font-medium text-[var(--color-black-primary)]">{blog.author || 'Anonymous'}</span>
          <span>&middot;</span>
          <span>{blog.date || ''}</span>
        </div>

        <div className="space-y-5 text-[17px] leading-[1.75] text-[var(--color-black-primary)]" style={{ overflowWrap: 'break-word', wordBreak: 'break-word' }}>
          {contentBlocks.map((block, i) => {
            if (block.type === 'image' && block.url) {
              return (
                <figure key={i} className="my-8 overflow-hidden rounded-[12px] transition-transform duration-500 hover:scale-[1.01]">
                  <img
                    src={block.url}
                    alt={block.caption || ''}
                    className="w-full object-cover"
                    decoding="async"
                    width={720}
                    height={400}
                    loading="lazy"
                  />
                  {block.caption && (
                    <figcaption className="mt-2 text-center text-[14px] leading-[20px] text-[var(--color-gray-medium)]">
                      {block.caption}
                    </figcaption>
                  )}
                </figure>
              );
            }
            return (
              <div
                key={i}
                className="rich-text-content"
                dangerouslySetInnerHTML={{ __html: sanitizeRichText(block.content) }}
              />
            );
          })}
        </div>

        <div className="mt-14 border-t border-[var(--color-border)] pt-6">
          <div className="flex items-center gap-4">
            <motion.button
              onClick={handleLike}
              disabled={!user}
              whileTap={user ? { scale: 0.88 } : undefined}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border px-4 py-2 text-[14px] font-medium leading-[18px] transition-all duration-200 ${
                liked
                  ? 'border-red-200 bg-red-50 text-red-500'
                  : 'border-[var(--color-border)] bg-white text-[var(--color-gray-dark)] hover:bg-[var(--color-surface)]'
              } ${!user ? 'cursor-not-allowed opacity-50' : ''}`}
            >
              <motion.span
                key={liked ? 'liked' : 'unliked'}
                initial={{ scale: liked ? 0.4 : 1 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 600, damping: 15 }}
                className="inline-flex"
              >
                <svg className="h-[18px] w-[18px]" fill={liked ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </motion.span>
              {likeCount > 0 ? `${likeCount} ` : ''}{likeCount === 1 ? 'Like' : 'Like'}
            </motion.button>
            <span className="text-[14px] leading-[18px] text-[var(--color-gray-medium)]">
              {comments.length} {comments.length === 1 ? 'comment' : 'comments'}
            </span>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--color-border)] pt-8">
          <h2 className="mb-6 font-display text-[22px] font-semibold leading-[28px] text-[var(--color-black-primary)]">
            Comments
          </h2>

          {user ? (
            <form onSubmit={handleComment} className="mb-8">
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write a comment..."
                rows={3}
                className="w-full rounded-[8px] border border-[var(--color-input-border)] bg-white px-3 py-2.5 text-[15px] leading-[24px] text-[var(--color-black-primary)] outline-none transition-all duration-200 focus:border-[var(--color-apple-blue)] focus:shadow-[0_0_0_3px_var(--color-focus-ring)] placeholder:text-[var(--color-placeholder)]"
              />
              <div className="mt-3 flex justify-end">
                <button
                  type="submit"
                  disabled={!commentText.trim() || commentLoading}
                  className="btn-primary inline-flex min-h-[44px] items-center justify-center px-4 py-2 text-[14px] leading-[18px]"
                >
                  {commentLoading ? 'Posting...' : 'Post Comment'}
                </button>
              </div>
            </form>
          ) : (
            <div className="mb-8 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-center">
              <p className="text-[15px] leading-[24px] text-[var(--color-gray-medium)]">
                <Link to="/login" className="font-medium text-[var(--color-apple-blue)] transition-colors duration-200 hover:text-[var(--color-apple-blue-hover)]">Sign in</Link>
                {' '}to leave a comment.
              </p>
            </div>
          )}

          <div className="space-y-4">
            {comments.length === 0 ? (
              <p className="text-[15px] leading-[24px] text-[var(--color-gray-medium)]">No comments yet. Be the first to share your thoughts.</p>
            ) : (
              comments.map((comment, i) => (
                <motion.div
                  key={comment.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.3), ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="rounded-[8px] border border-[var(--color-border)] bg-white p-4 card-shadow"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-[var(--color-surface)] text-[11px] font-semibold text-[var(--color-gray-dark)]">
                        {comment.userName?.split(' ').filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase()}
                      </div>
                      <span className="text-[14px] font-medium text-[var(--color-black-primary)]">{comment.userName}</span>
                    </div>
                    {user && user.id === comment.userId && (
                      <button
                        onClick={() => handleDeleteComment(comment.id)}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 py-1 text-[12px] text-[var(--color-gray-medium)] transition-colors hover:text-red-500"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                  <p className="text-[15px] leading-[24px] text-[var(--color-gray-dark)]">{comment.content}</p>
                </motion.div>
              ))
            )}
          </div>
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
