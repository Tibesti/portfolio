'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '@/components/Card';
import Button from '@/components/Button';
import Footer from '@/components/Footer';

const Blogs = () => {
  const [selectedTag, setSelectedTag] = useState('All');

  const blogs = [
    {
      id: 1,
      title: "The Future of Smart Grids: How AI is Revolutionizing Energy Distribution",
      excerpt: "Exploring how artificial intelligence and machine learning are transforming traditional power grids into intelligent, self-healing networks that optimize energy distribution in real-time.",
      content: "Full blog content here...",
      author: "Tobiloba",
      date: "2024-01-15",
      readTime: "8 min read",
      tags: ["AI", "Smart Grid", "Energy", "Technology"],
      image: "/api/placeholder/600/400",
      featured: true
    },
    {
      id: 2,
      title: "Building Sustainable Tech Solutions: A Developer's Guide",
      excerpt: "Best practices for creating environmentally conscious software applications, from energy-efficient coding to green hosting and sustainable development workflows.",
      content: "Full blog content here...",
      author: "Tobiloba",
      date: "2024-01-10",
      readTime: "6 min read",
      tags: ["Sustainability", "Development", "Green Tech"],
      image: "/api/placeholder/600/400",
      featured: false
    },
    {
      id: 3,
      title: "Renewable Energy Data Analytics: Optimizing Solar and Wind Generation",
      excerpt: "How big data analytics is revolutionizing renewable energy generation, from predictive maintenance to weather-based optimization strategies.",
      content: "Full blog content here...",
      author: "Tobiloba",
      date: "2024-01-05",
      readTime: "7 min read",
      tags: ["Analytics", "Renewable Energy", "Data Science"],
      image: "/api/placeholder/600/400",
      featured: false
    },
    {
      id: 4,
      title: "Microgrids: Empowering Communities with Local Energy Independence",
      excerpt: "The rise of microgrids and how they're enabling communities to achieve energy independence while reducing costs and environmental impact.",
      content: "Full blog content here...",
      author: "Tobiloba",
      date: "2023-12-28",
      readTime: "5 min read",
      tags: ["Microgrid", "Community", "Energy Independence"],
      image: "/api/placeholder/600/400",
      featured: false
    },
    {
      id: 5,
      title: "IoT Sensors in Energy Management: Real-Time Monitoring and Optimization",
      excerpt: "How Internet of Things sensors are transforming energy management systems, enabling real-time monitoring and automated optimization.",
      content: "Full blog content here...",
      author: "Tobiloba",
      date: "2023-12-20",
      readTime: "6 min read",
      tags: ["IoT", "Energy Management", "Sensors"],
      image: "/api/placeholder/600/400",
      featured: false
    },
    {
      id: 6,
      title: "Blockchain in Energy Trading: Decentralizing Power Markets",
      excerpt: "Exploring how blockchain technology is enabling peer-to-peer energy trading and creating new opportunities for renewable energy adoption.",
      content: "Full blog content here...",
      author: "Tobiloba",
      date: "2023-12-15",
      readTime: "9 min read",
      tags: ["Blockchain", "Energy Trading", "Decentralization"],
      image: "/api/placeholder/600/400",
      featured: false
    }
  ];

  const allTags = ['All', ...Array.from(new Set(blogs.flatMap(blog => blog.tags)))];
  const filteredBlogs = selectedTag === 'All' ? blogs : blogs.filter(blog => blog.tags.includes(selectedTag));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">Blog</h1>
            <p className="text-xl lg:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto">
              Insights on technology, energy innovation, and sustainable solutions
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Blog */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Featured Article</h2>
            {(() => {
              const featuredBlog = blogs.find(blog => blog.featured);
              return featuredBlog ? (
                <Card className="overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="relative">
                      <div className="w-full h-64 bg-gradient-to-br from-primary-green/20 to-primary-green-dark/20 flex items-center justify-center">
                        <span className="text-6xl">📝</span>
                      </div>
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-gradient-to-r from-gray-700 to-gray-900 text-white text-xs font-medium rounded-full shadow-lg">
                          Featured
                        </span>
                      </div>
                    </div>
                    <div className="p-6 lg:p-0 flex flex-col justify-center">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {featuredBlog.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 text-xs font-medium rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">{featuredBlog.title}</h3>
                      <p className="text-gray-600 mb-6 leading-relaxed">{featuredBlog.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>{featuredBlog.author}</span>
                          <span>•</span>
                          <span>{featuredBlog.date}</span>
                          <span>•</span>
                          <span>{featuredBlog.readTime}</span>
                        </div>
                        <Button variant="primary" href={`/blogs/${featuredBlog.id}`}>
                          Read More
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ) : null;
            })()}
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-6 py-2 rounded-full border transition-all duration-200 font-medium shadow-lg hover:shadow-xl ${
                  selectedTag === tag
                    ? 'bg-gradient-to-r from-gray-700 to-gray-900 text-white border-transparent'
                    : 'border-gray-700 text-gray-700 hover:bg-gradient-to-r hover:from-gray-700 hover:to-gray-900 hover:text-white'
                }`}
              >
                {tag}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Blogs Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((blog, index) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden h-full flex flex-col">
                  <div className="relative">
                    <div className="w-full h-48 bg-gradient-to-br from-primary-green/20 to-primary-green-dark/20 flex items-center justify-center">
                      <span className="text-4xl">📝</span>
                    </div>
                    {blog.featured && (
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 bg-gradient-to-r from-gray-700 to-gray-900 text-white text-xs font-medium rounded-full shadow-lg">
                          Featured
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {blog.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2">{blog.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed flex-1">{blog.excerpt}</p>
                    
                    <div className="mt-auto">
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <span>{blog.author}</span>
                        <span>{blog.readTime}</span>
                      </div>
                      <Button variant="outline" size="sm" href={`/blogs/${blog.id}`} className="w-full">
                        Read Article
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Stay Updated
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Get the latest insights on technology and energy innovation delivered to your inbox
            </p>
            <div className="max-w-md mx-auto flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green focus:border-transparent"
              />
              <Button variant="primary">
                Subscribe
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blogs;
