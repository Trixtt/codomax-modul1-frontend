const express = require('express');
const fs = require('fs');
const path = require('path');
const Blog = require('../models/Blog.cjs');
const { authMiddleware } = require('../middleware/auth.cjs');

const router = express.Router();

function deleteUploadedFile(url) {
  if (!url || !url.startsWith('/uploads/')) return;
  const filePath = path.join(__dirname, '..', '..', 'public', url);
  fs.unlink(filePath, () => {});
}

router.get('/', async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json({ blogs });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }
    res.json({ blog });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

function htmlToPlainText(value) {
  return String(value || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, excerpt, content, category, image, readTime } = req.body;

    if (!title || !category) {
      return res.status(400).json({ message: 'Title and category are required' });
    }

    const blocks = Array.isArray(content) ? content : [{ type: 'text', content: content || '' }];
    const firstText = blocks.find((b) => b.type === 'text');
    const autoExcerpt = excerpt || (firstText ? htmlToPlainText(firstText.content).slice(0, 120) : title);

    const blog = await Blog.create({
      title,
      excerpt: autoExcerpt,
      content: blocks,
      category,
      author: req.user.name,
      authorId: req.user.id,
      image: image || '',
      readTime: readTime || '3 min read',
    });

    res.status(201).json({ blog });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { title, excerpt, content, category, image, readTime } = req.body;

    if (!title || !category) {
      return res.status(400).json({ message: 'Title and category are required' });
    }

    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    if (blog.authorId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'You can only edit your own posts' });
    }

    if (image !== undefined && image !== blog.image) {
      deleteUploadedFile(blog.image);
    }

    if (Array.isArray(content)) {
      const oldImages = (blog.content || []).filter((b) => b.type === 'image').map((b) => b.url);
      const newImages = content.filter((b) => b.type === 'image').map((b) => b.url);
      oldImages.forEach((url) => {
        if (!newImages.includes(url)) deleteUploadedFile(url);
      });
    }

    blog.title = title;
    blog.category = category;
    if (Array.isArray(content)) {
      blog.content = content;
      const firstText = content.find((b) => b.type === 'text');
      blog.excerpt = excerpt || (firstText ? htmlToPlainText(firstText.content).slice(0, 120) : title);
    }
    if (image !== undefined) blog.image = image;
    if (readTime) blog.readTime = readTime;

    await blog.save();
    res.json({ blog });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    if (blog.authorId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'You can only delete your own posts' });
    }

    deleteUploadedFile(blog.image);
    if (Array.isArray(blog.content)) {
      blog.content.forEach((block) => {
        if (block.type === 'image') deleteUploadedFile(block.url);
      });
    }

    await blog.deleteOne();
    res.json({ message: 'Blog deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/:id/like', authMiddleware, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    const userId = req.user.id;
    const index = blog.likes.findIndex((id) => id.toString() === userId);

    if (index === -1) {
      blog.likes.push(userId);
    } else {
      blog.likes.splice(index, 1);
    }

    await blog.save();
    res.json({ liked: index === -1, likeCount: blog.likes.length });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id/like-status', authMiddleware, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    const liked = blog.likes.some((id) => id.toString() === req.user.id);
    res.json({ liked, likeCount: blog.likes.length });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
