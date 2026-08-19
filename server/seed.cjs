require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const dns = require('dns');

dns.setServers(['8.8.8.8', '8.8.4.4']);
const User = require('./models/User.cjs');
const Blog = require('./models/Blog.cjs');
const Comment = require('./models/Comment.cjs');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/blogapp';

const users = [
  { name: 'Trio', email: 'trio@example.com', password: 'password123' },
];

const blogs = [
  {
    title: 'Getting Started with React 19',
    content: [
      { type: 'text', content: 'React 19 brings a host of new features that simplify modern web development. From the new use() hook to built-in form handling with Actions, this release focuses on reducing boilerplate and improving developer experience.' },
      { type: 'image', url: 'https://picsum.photos/seed/react19code/640/360', caption: 'React 19 introduces powerful new hooks' },
      { type: 'text', content: 'The new use() hook allows you to read resources like promises and context directly in your components. This eliminates the need for useEffect in many common patterns, making your code cleaner and more predictable.' },
      { type: 'text', content: 'Actions simplify form handling by providing built-in pending states, error handling, and optimistic updates. Combined with useTransition, you can create responsive UIs without loading spinners.' },
    ],
    category: 'Technology',
    author: 'Trio',
    date: '2026-08-15',
    image: 'https://picsum.photos/seed/react19/640/360',
    readTime: '5 min read',
  },
  {
    title: '10 Tips for Healthy Living',
    content: [
      { type: 'text', content: 'Living healthy doesn\'t have to be complicated. Start with these 10 simple habits that can transform your daily routine and boost your overall wellness.' },
      { type: 'image', url: 'https://picsum.photos/seed/healthtips/640/360', caption: 'Small changes lead to big results' },
      { type: 'text', content: 'Stay hydrated throughout the day. Most people underestimate how much water they need. Keep a bottle at your desk and sip regularly. Your body and mind will thank you for it.' },
      { type: 'text', content: 'Prioritize sleep over late-night scrolling. A consistent sleep schedule of 7 to 8 hours improves focus, mood, and immune function more than any supplement ever could.' },
    ],
    category: 'Health',
    author: 'Jane Smith',
    date: '2026-08-12',
    image: 'https://picsum.photos/seed/health/640/360',
    readTime: '4 min read',
  },
  {
    title: 'Hidden Gems of Southeast Asia',
    content: [
      { type: 'text', content: 'Southeast Asia is full of wonders beyond the usual tourist spots. From secluded islands to ancient temples hidden in jungles, these destinations offer authentic experiences.' },
      { type: 'image', url: 'https://picsum.photos/seed/asiaisland/640/360', caption: 'A secluded beach in the Philippines' },
      { type: 'text', content: 'Raja Ampat in Indonesia offers some of the most pristine coral reefs on the planet. The marine biodiversity here is unmatched, making it a paradise for divers and snorkelers alike.' },
      { type: 'text', content: 'In Myanmar, the plains of Bagan stretch endlessly with over two thousand temples. Visit at sunrise for a view that will stay with you forever.' },
    ],
    category: 'Travel',
    author: 'Alex Johnson',
    date: '2026-08-10',
    image: 'https://picsum.photos/seed/travel/640/360',
    readTime: '6 min read',
  },
  {
    title: 'Mastering Tailwind CSS v4',
    content: [
      { type: 'text', content: 'Tailwind CSS v4 introduces a new engine and configuration system that changes how we write utility-first CSS. This guide covers everything you need to know.' },
      { type: 'image', url: 'https://picsum.photos/seed/tailwindv4/640/360', caption: 'The new Tailwind v4 config approach' },
      { type: 'text', content: 'The biggest change is the move from a JavaScript config file to a CSS-first configuration. All custom properties, theme extensions, and plugin configurations now live directly in your CSS using the @theme directive.' },
      { type: 'text', content: 'Performance has improved dramatically. The new Oxide engine compiles styles up to ten times faster than v3, making large-scale projects feel snappy during development.' },
    ],
    category: 'Technology',
    author: 'Trio',
    date: '2026-08-08',
    image: 'https://picsum.photos/seed/tailwind/640/360',
    readTime: '7 min read',
  },
  {
    title: 'Simple Recipes for Busy People',
    content: [
      { type: 'text', content: 'Cooking at home doesn\'t need to take hours. These recipes prove it with quick, nutritious meals that fit into any schedule.' },
      { type: 'image', url: 'https://picsum.photos/seed/quickmeal/640/360', caption: 'A balanced meal in under 20 minutes' },
      { type: 'text', content: 'Start with a solid base of pantry staples: rice, pasta, canned beans, and frozen vegetables. With these on hand, you can throw together a satisfying meal without a trip to the store.' },
    ],
    category: 'Food',
    author: 'Maria Garcia',
    date: '2026-08-05',
    image: 'https://picsum.photos/seed/food/640/360',
    readTime: '3 min read',
  },
  {
    title: 'Building a Productive Morning Routine',
    content: [
      { type: 'text', content: 'The first hours of your day set the foundation for everything that follows. Learn how to design a morning routine that works for your lifestyle.' },
      { type: 'image', url: 'https://picsum.photos/seed/morningroutine/640/360', caption: 'Start your day with intention' },
      { type: 'text', content: 'Wake up at a consistent time, even on weekends. Your body clock thrives on regularity. Within a week of consistent wake times, you will notice improved energy and clearer thinking.' },
      { type: 'text', content: 'Resist the urge to check your phone for the first thirty minutes. Use that time for something that nourishes you: a short walk, journaling, or simply sitting with your coffee in silence.' },
    ],
    category: 'Lifestyle',
    author: 'Jane Smith',
    date: '2026-08-02',
    image: 'https://picsum.photos/seed/morning/640/360',
    readTime: '4 min read',
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    await User.deleteMany({});
    await Blog.deleteMany({});
    await Comment.deleteMany({});
    console.log('Cleared existing data');

    const createdUser = await User.create(users[0]);
    console.log(`Created user: ${createdUser.name} (${createdUser.email})`);

    const blogsWithAuthor = blogs.map((b) => ({
      ...b,
      authorId: createdUser.id,
    }));
    const createdBlogs = await Blog.insertMany(blogsWithAuthor);
    console.log(`Created ${createdBlogs.length} blog posts`);

    const sampleComments = [
      { blogId: createdBlogs[0].id, userId: createdUser.id, userName: createdUser.name, content: 'Great overview of React 19! The use() hook is a game changer.' },
      { blogId: createdBlogs[0].id, userId: createdUser.id, userName: createdUser.name, content: 'Actions make form handling so much cleaner. No more boilerplate.' },
      { blogId: createdBlogs[3].id, userId: createdUser.id, userName: createdUser.name, content: 'The CSS-first config is brilliant. No more JS config files!' },
    ];
    await Comment.insertMany(sampleComments);
    console.log(`Created ${sampleComments.length} comments`);

    await Blog.findByIdAndUpdate(createdBlogs[0].id, { commentCount: 2, $push: { likes: createdUser.id } });
    await Blog.findByIdAndUpdate(createdBlogs[3].id, { commentCount: 1, $push: { likes: createdUser.id } });
    console.log('Updated like/comment counts');

    console.log('Seed completed!');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
}

seed();
