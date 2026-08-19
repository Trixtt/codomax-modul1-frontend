const bcrypt = require('bcryptjs');

let users = [
  {
    id: 1,
    name: 'Trio',
    email: 'trio@example.com',
    password: bcrypt.hashSync('password123', 10),
  },
];

let blogs = [
  {
    id: 1,
    title: 'Getting Started with React 19',
    excerpt: 'Explore the latest features in React 19 including Actions, use() hook, and improved Server Components.',
    content: 'React 19 brings a host of new features that simplify modern web development. From the new use() hook to built-in form handling with Actions, this release focuses on reducing boilerplate and improving developer experience.',
    category: 'Technology',
    author: 'Trio',
    authorId: 1,
    date: '2026-08-15',
    image: 'https://picsum.photos/seed/react19/640/360',
    readTime: '5 min read',
  },
  {
    id: 2,
    title: '10 Tips for Healthy Living',
    excerpt: 'Simple daily habits that can significantly improve your physical and mental well-being.',
    content: 'Living healthy doesn\'t have to be complicated. Start with these 10 simple habits that can transform your daily routine and boost your overall wellness.',
    category: 'Health',
    author: 'Jane Smith',
    authorId: null,
    date: '2026-08-12',
    image: 'https://picsum.photos/seed/health/640/360',
    readTime: '4 min read',
  },
  {
    id: 3,
    title: 'Hidden Gems of Southeast Asia',
    excerpt: 'Discover breathtaking destinations off the beaten path that most tourists never find.',
    content: 'Southeast Asia is full of wonders beyond the usual tourist spots. From secluded islands to ancient temples hidden in jungles, these destinations offer authentic experiences.',
    category: 'Travel',
    author: 'Alex Johnson',
    authorId: null,
    date: '2026-08-10',
    image: 'https://picsum.photos/seed/travel/640/360',
    readTime: '6 min read',
  },
  {
    id: 4,
    title: 'Mastering Tailwind CSS v4',
    excerpt: 'A deep dive into the new features of Tailwind CSS v4 and how to use them effectively.',
    content: 'Tailwind CSS v4 introduces a new engine and configuration system that changes how we write utility-first CSS. This guide covers everything you need to know.',
    category: 'Technology',
    author: 'John Doe',
    authorId: 1,
    date: '2026-08-08',
    image: 'https://picsum.photos/seed/tailwind/640/360',
    readTime: '7 min read',
  },
  {
    id: 5,
    title: 'Simple Recipes for Busy People',
    excerpt: 'Quick and delicious meals you can prepare in under 30 minutes with minimal ingredients.',
    content: 'Cooking at home doesn\'t need to take hours. These recipes prove it with quick, nutritious meals that fit into any schedule.',
    category: 'Food',
    author: 'Maria Garcia',
    authorId: null,
    date: '2026-08-05',
    image: 'https://picsum.photos/seed/food/640/360',
    readTime: '3 min read',
  },
  {
    id: 6,
    title: 'Building a Productive Morning Routine',
    excerpt: 'How structuring your morning can boost productivity and set the tone for a successful day.',
    content: 'The first hours of your day set the foundation for everything that follows. Learn how to design a morning routine that works for your lifestyle.',
    category: 'Lifestyle',
    author: 'Jane Smith',
    authorId: null,
    date: '2026-08-02',
    image: 'https://picsum.photos/seed/morning/640/360',
    readTime: '4 min read',
  },
];

let nextUserId = 2;
let nextBlogId = 7;

function getNextUserId() {
  return nextUserId++;
}

function getNextBlogId() {
  return nextBlogId++;
}

module.exports = { users, blogs, getNextUserId, getNextBlogId };
