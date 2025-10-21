'use client';

import { motion } from 'framer-motion';
import Button from '@/components/Button';
import Footer from '@/components/Footer';

const BlogDetail = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  // In a real app, you'd fetch this data based on the ID
  const blog = {
    id: id,
    title: "The Future of Smart Grids: How AI is Revolutionizing Energy Distribution",
    content: `
      <p>The energy sector is undergoing a profound transformation, driven by the integration of artificial intelligence and machine learning technologies. Smart grids, once a futuristic concept, are now becoming a reality that promises to revolutionize how we generate, distribute, and consume electricity.</p>

      <h2>The Evolution of Power Grids</h2>
      <p>Traditional power grids were designed for a one-way flow of electricity from large, centralized power plants to consumers. This model, while effective for decades, faces significant challenges in today's world of renewable energy sources, electric vehicles, and increasing demand for reliability and efficiency.</p>

      <p>Smart grids represent the next generation of electrical infrastructure, incorporating digital technology, sensors, and communication networks to create an intelligent, self-healing system that can adapt to changing conditions in real-time.</p>

      <h2>AI-Powered Optimization</h2>
      <p>Artificial intelligence is at the heart of smart grid optimization. Machine learning algorithms analyze vast amounts of data from sensors, weather stations, and consumer usage patterns to predict energy demand and optimize distribution.</p>

      <p>These systems can:</p>
      <ul>
        <li>Predict energy demand with unprecedented accuracy</li>
        <li>Automatically reroute power during outages</li>
        <li>Integrate renewable energy sources seamlessly</li>
        <li>Optimize energy storage systems</li>
        <li>Enable demand response programs</li>
      </ul>

      <h2>Real-World Applications</h2>
      <p>Several utilities worldwide are already implementing AI-powered smart grid technologies with remarkable results. For example, Pacific Gas & Electric has deployed AI systems that can predict and prevent power outages, reducing downtime by 30%.</p>

      <p>In Europe, smart grid projects are enabling communities to achieve energy independence through microgrids that can operate independently or connect to the main grid as needed.</p>

      <h2>The Future Outlook</h2>
      <p>As AI technology continues to advance, we can expect even more sophisticated smart grid capabilities. The integration of quantum computing could enable real-time optimization of entire national power systems, while advances in edge computing will bring intelligence closer to the point of consumption.</p>

      <p>The future of energy distribution is intelligent, adaptive, and sustainable. Smart grids powered by AI are not just an evolution of existing infrastructure—they represent a fundamental transformation that will enable a cleaner, more efficient, and more reliable energy future.</p>
    `,
    author: "Tobiloba",
    date: "2024-01-15",
    readTime: "8 min read",
    tags: ["AI", "Smart Grid", "Energy", "Technology"],
    image: "/api/placeholder/800/400"
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex flex-wrap gap-2 mb-6">
              {blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-white/20 text-white text-sm font-medium rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">{blog.title}</h1>
            <div className="flex items-center space-x-6 text-gray-100">
              <span>{blog.author}</span>
              <span>•</span>
              <span>{blog.date}</span>
              <span>•</span>
              <span>{blog.readTime}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-xl shadow-lg p-8 lg:p-12"
          >
            <div className="prose prose-lg max-w-none">
              <div 
                className="text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: blog.content }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Author Bio */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gray-50 rounded-xl p-8"
          >
            <div className="flex items-start space-x-6">
              <div className="w-20 h-20 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-2xl">T</span>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">About Tobiloba</h3>
                <p className="text-gray-600 mb-4">
                  A multidimensional professional bridging technology and energy innovation. 
                  With expertise in both software development and energy technology, I create 
                  solutions that drive sustainability and efficiency.
                </p>
                <div className="flex space-x-4">
                  <Button variant="outline" size="sm" href="/contact">
                    Get In Touch
                  </Button>
                  <Button variant="outline" size="sm" href="/tech-projects">
                    View Projects
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Related Articles</h2>
            <p className="text-xl text-gray-600">Continue exploring technology and energy innovation</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Building Sustainable Tech Solutions",
                excerpt: "Best practices for creating environmentally conscious software applications.",
                tags: ["Sustainability", "Development"],
                readTime: "6 min read"
              },
              {
                title: "Renewable Energy Data Analytics",
                excerpt: "How big data is optimizing renewable energy generation and storage.",
                tags: ["Analytics", "Renewable Energy"],
                readTime: "7 min read"
              },
              {
                title: "IoT Sensors in Energy Management",
                excerpt: "Real-time monitoring and optimization through Internet of Things technology.",
                tags: ["IoT", "Energy Management"],
                readTime: "6 min read"
              }
            ].map((article, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex flex-wrap gap-2 mb-3">
                        {article.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 text-xs font-medium rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{article.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{article.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-sm">{article.readTime}</span>
                  <Button variant="outline" size="sm">
                    Read More
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Back to Blogs */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Button variant="primary" size="lg" href="/blogs">
              ← Back to All Articles
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogDetail;
