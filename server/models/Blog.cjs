const mongoose = require('mongoose');

const blockSchema = new mongoose.Schema({
  type: { type: String, required: true, enum: ['text', 'image'] },
  content: { type: String, default: '' },
  url: { type: String, default: '' },
  caption: { type: String, default: '' },
}, { _id: false });

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  excerpt: { type: String, default: '' },
  content: { type: [blockSchema], default: [] },
  category: { type: String, required: true },
  author: { type: String, required: true },
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: String, default: () => new Date().toISOString().split('T')[0] },
  image: { type: String, default: '' },
  readTime: { type: String, default: '3 min read' },
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  commentCount: { type: Number, default: 0 },
}, { timestamps: true });

blogSchema.set('toJSON', {
  transform(doc, ret) {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
    delete ret.createdAt;
    delete ret.updatedAt;
  },
});

module.exports = mongoose.model('Blog', blogSchema);
