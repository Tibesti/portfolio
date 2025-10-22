'use client';

import { motion } from 'framer-motion';
// import Image from 'next/image';
import Button from '@/components/Button';
import Card from '@/components/Card';
import Footer from '@/components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-800 via-gray-900 to-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 font-heading">
                Hi, I&apos;m <span className="text-gray-300">Tobiloba</span>
              </h1>
              <p className="text-xl lg:text-2xl mb-8 text-gray-100 font-body">
                A multidimensional professional bridging technology and energy innovation
              </p>
              <p className="text-lg mb-8 text-gray-200 font-body">
                I specialize in creating technological solutions that drive energy efficiency, 
                renewable energy systems, and sustainable innovation. My expertise spans both 
                software development and energy technology, enabling me to build solutions 
                that make a real impact.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="secondary" href="/tech-projects">
                  View Tech Projects
                </Button>
                <Button variant="outline" href="/energy-projects">
                  Explore Energy Solutions
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="relative">
                <div className="w-80 h-80 bg-gradient-to-br from-white/20 to-white/5 rounded-full flex items-center justify-center backdrop-blur-sm shadow-2xl">
                  <div className="w-64 h-64 bg-gradient-to-br from-white/30 to-white/10 rounded-full flex items-center justify-center shadow-xl">
                    <div className="w-48 h-48 bg-gradient-to-br from-white/40 to-white/20 rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-6xl font-bold">T</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Professional Experience</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Combining technical expertise with energy sector knowledge to create innovative solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Software Development",
                description: "Full-stack development with modern technologies including React, Node.js, Python, and cloud platforms.",
                icon: "💻"
              },
              {
                title: "Energy Technology",
                description: "Specialized knowledge in renewable energy systems, smart grids, and energy analytics.",
                icon: "⚡"
              },
              {
                title: "Project Management",
                description: "Leading cross-functional teams to deliver complex technical and energy projects on time and within budget.",
                icon: "📊"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="text-center h-full">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Education & Qualifications</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Strong academic foundation in both technology and energy fields
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                degree: "Computer Science",
                institution: "University Name",
                year: "2020-2024",
                description: "Specialized in software engineering, data structures, and algorithms with focus on energy applications."
              },
              {
                degree: "Energy Technology",
                institution: "Technical Institute",
                year: "2019-2021",
                description: "Advanced studies in renewable energy systems, smart grid technology, and energy efficiency solutions."
              }
            ].map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-1">{edu.degree}</h3>
                      <p className="text-gray-700 font-medium mb-2">{edu.institution}</p>
                      <p className="text-gray-500 text-sm mb-3">{edu.year}</p>
                      <p className="text-gray-600">{edu.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Certifications</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional certifications validating expertise in key technologies and energy solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "AWS Certified Solutions Architect",
              "Certified Energy Manager (CEM)",
              "Google Cloud Professional Developer",
              "Project Management Professional (PMP)",
              "Certified Information Systems Security Professional (CISSP)",
              "LEED Green Associate"
            ].map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <span className="text-white font-bold text-xl">✓</span>
                  </div>
                  <h3 className="font-semibold text-gray-900">{cert}</h3>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteering Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Volunteering & Community Impact</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Giving back to the community through technology education and environmental initiatives
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                organization: "Tech for Good Initiative",
                role: "Lead Developer",
                duration: "2022 - Present",
                description: "Developing open-source tools for environmental monitoring and renewable energy optimization in underserved communities.",
                impact: "Helped 15+ communities implement sustainable energy solutions"
              },
              {
                organization: "Code for Climate",
                role: "Mentor & Trainer",
                duration: "2021 - Present",
                description: "Teaching coding and energy technology concepts to students in rural areas, focusing on practical applications.",
                impact: "Trained 200+ students in sustainable technology practices"
              }
            ].map((volunteer, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-gray-600 to-gray-800 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-1">{volunteer.organization}</h3>
                      <p className="text-gray-700 font-medium mb-2">{volunteer.role}</p>
                      <p className="text-gray-500 text-sm mb-3">{volunteer.duration}</p>
                      <p className="text-gray-600 mb-3">{volunteer.description}</p>
                      <div className="bg-gradient-to-r from-gray-100 to-gray-200 rounded-lg p-3">
                        <p className="text-sm font-medium text-gray-700">
                          <span className="text-gray-800">Impact:</span> {volunteer.impact}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended Blogs Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Recommended Reads</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Latest insights on technology, energy innovation, and sustainable solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "The Future of Smart Grids",
                excerpt: "Exploring how AI and IoT are revolutionizing energy distribution networks.",
                tags: ["Energy", "AI", "IoT"],
                readTime: "5 min read"
              },
              {
                title: "Building Sustainable Tech Solutions",
                excerpt: "Best practices for creating environmentally conscious software applications.",
                tags: ["Sustainability", "Tech", "Green"],
                readTime: "7 min read"
              },
              {
                title: "Renewable Energy Data Analytics",
                excerpt: "How big data is optimizing renewable energy generation and storage.",
                tags: ["Analytics", "Renewable", "Data"],
                readTime: "6 min read"
              }
            ].map((blog, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card>
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2 mb-3">
                        {blog.tags.map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="px-2 py-1 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 text-xs font-medium rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{blog.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">{blog.excerpt}</p>
                    <p className="text-gray-500 text-xs">{blog.readTime}</p>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    Read More
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-12"
          >
            <Button href="/blogs" size="lg">
              View All Blogs
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What People Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Testimonials from colleagues, clients, and collaborators
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Project Manager, GreenTech Solutions",
                content: "Tobiloba's ability to bridge technology and energy domains is exceptional. His solutions have helped us reduce energy consumption by 30%.",
                rating: 5
              },
              {
                name: "Michael Chen",
                role: "CTO, EnergyStart",
                content: "Working with Tobiloba has been transformative. His technical expertise combined with energy sector knowledge is rare and valuable.",
                rating: 5
              },
              {
                name: "Dr. Emily Rodriguez",
                role: "Research Director, Sustainable Energy Institute",
                content: "Tobiloba's innovative approach to energy technology challenges has led to breakthrough solutions in our research projects.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card>
                  <div className="mb-4">
                    <div className="flex mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="text-yellow-400 text-lg">★</span>
                      ))}
                    </div>
                    <p className="text-gray-600 italic mb-4">&quot;{testimonial.content}&quot;</p>
                    <div className="border-t pt-4">
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-primary-green text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;