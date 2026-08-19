const express = require('express');
const Comment = require('../models/Comment.cjs');
const Blog = require('../models/Blog.cjs');
const { authMiddleware } = require('../middleware/auth.cjs');

const router = express.Router({ mergeParams: true });

router.get('/', async (req, res) => {
  try {
    const comments = await Comment.find({ blogId: req.params.id }).sort({ createdAt: -1 });
    res.json({ comments });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { content } = req.body;

    if (!content || !content.trim()) {
      return res.status(400).json({ message: 'Comment content is required' });
    }

    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    const comment = await Comment.create({
      blogId: req.params.id,
      userId: req.user.id,
      userName: req.user.name,
      content: content.trim(),
    });

    await Blog.findByIdAndUpdate(req.params.id, { $inc: { commentCount: 1 } });

    res.status(201).json({ comment });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/:commentId', authMiddleware, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.commentId);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    if (comment.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'You can only delete your own comments' });
    }

    await comment.deleteOne();
    await Blog.findByIdAndUpdate(req.params.id, { $inc: { commentCount: -1 } });

    res.json({ message: 'Comment deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
