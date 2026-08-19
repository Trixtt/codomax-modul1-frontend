const express = require('express');
const { blogs, getNextBlogId } = require('../data.cjs');
const { authMiddleware } = require('../middleware/auth.cjs');

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ blogs });
});

router.get('/:id', (req, res) => {
  const blog = blogs.find((b) => b.id === Number(req.params.id));
  if (!blog) {
    return res.status(404).json({ message: 'Blog not found' });
  }
  res.json({ blog });
});

router.post('/', authMiddleware, (req, res) => {
  const { title, excerpt, content, category, image, readTime } = req.body;

  if (!title || !content || !category) {
    return res.status(400).json({ message: 'Title, content, and category are required' });
  }

  const blog = {
    id: getNextBlogId(),
    title,
    excerpt: excerpt || title,
    content,
    category,
    author: req.user.name,
    authorId: req.user.id,
    date: new Date().toISOString().split('T')[0],
    image: image || `https://picsum.photos/seed/blog${Date.now()}/640/360`,
    readTime: readTime || '3 min read',
  };

  blogs.push(blog);
  res.status(201).json({ blog });
});

router.delete('/:id', authMiddleware, (req, res) => {
  const index = blogs.findIndex((b) => b.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: 'Blog not found' });
  }

  if (blogs[index].authorId !== req.user.id) {
    return res.status(403).json({ message: 'You can only delete your own posts' });
  }

  blogs.splice(index, 1);
  res.json({ message: 'Blog deleted' });
});

module.exports = router;
