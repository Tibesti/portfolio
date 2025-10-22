'use client';

import { motion } from 'framer-motion';
import Card from '@/components/Card';
import Button from '@/components/Button';
import Footer from '@/components/Footer';

const TechProjects = () => {
  const projects = [
    {
      id: 1,
      title: "Smart Energy Dashboard",
      description: "A comprehensive dashboard for monitoring and optimizing energy consumption in commercial buildings using IoT sensors and machine learning algorithms.",
      image: "/api/placeholder/400/300",
      techStack: ["React", "Node.js", "Python", "MongoDB", "TensorFlow"],
      liveUrl: "#",
      githubUrl: "#",
      category: "Full Stack"
    },
    {
      id: 2,
      title: "Renewable Energy Calculator",
      description: "Web application that calculates optimal renewable energy solutions for residential and commercial properties based on location, usage patterns, and budget.",
      image: "/api/placeholder/400/300",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Chart.js"],
      liveUrl: "#",
      githubUrl: "#",
      category: "Frontend"
    },
    {
      id: 3,
      title: "Energy Trading Platform",
      description: "Blockchain-based platform for peer-to-peer energy trading, enabling consumers to buy and sell renewable energy directly.",
      image: "/api/placeholder/400/300",
      techStack: ["Solidity", "Web3.js", "React", "Node.js", "PostgreSQL"],
      liveUrl: "#",
      githubUrl: "#",
      category: "Blockchain"
    },
    {
      id: 4,
      title: "IoT Energy Monitoring System",
      description: "Real-time energy monitoring system using IoT devices and cloud infrastructure to track and analyze energy usage patterns.",
      image: "/api/placeholder/400/300",
      techStack: ["Arduino", "Raspberry Pi", "AWS IoT", "Python", "React"],
      liveUrl: "#",
      githubUrl: "#",
      category: "IoT"
    },
    {
      id: 5,
      title: "Carbon Footprint Tracker",
      description: "Mobile application that helps users track their carbon footprint and provides personalized recommendations for reducing environmental impact.",
      image: "/api/placeholder/400/300",
      techStack: ["React Native", "Firebase", "Node.js", "MongoDB"],
      liveUrl: "#",
      githubUrl: "#",
      category: "Mobile"
    },
    {
      id: 6,
      title: "Smart Grid Analytics",
      description: "Advanced analytics platform for smart grid optimization using machine learning to predict energy demand and optimize distribution.",
      image: "/api/placeholder/400/300",
      techStack: ["Python", "Apache Spark", "Kubernetes", "React", "D3.js"],
      liveUrl: "#",
      githubUrl: "#",
      category: "Data Science"
    }
  ];

  const categories = ["All", "Full Stack", "Frontend", "Blockchain", "IoT", "Mobile", "Data Science"];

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
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">Tech Projects</h1>
            <p className="text-xl lg:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto">
              Innovative technology solutions that bridge software development with energy efficiency and sustainability
            </p>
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
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 rounded-full border border-gray-700 text-gray-700 hover:bg-gradient-to-r hover:from-gray-700 hover:to-gray-900 hover:text-white transition-all duration-200 font-medium shadow-lg hover:shadow-xl"
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden">
                  <div className="relative">
                    <div className="w-full h-48 bg-gradient-to-br from-gray-500/20 via-gray-600/20 to-gray-700/20 flex items-center justify-center">
                      <span className="text-4xl">💻</span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-gradient-to-r from-gray-700 to-gray-900 text-white text-xs font-medium rounded-full shadow-lg">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{project.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">{project.description}</p>
                    
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Tech Stack:</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <Button variant="primary" size="sm" href={project.liveUrl} className="flex-1">
                        Live Demo
                      </Button>
                      <Button variant="outline" size="sm" href={project.githubUrl} className="flex-1">
                        GitHub
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Interested in Collaborating?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              I&apos;m always excited to work on innovative projects that combine technology with sustainability. 
              Let&apos;s discuss how we can create something amazing together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg" href="/contact">
                Get In Touch
              </Button>
              <Button variant="outline" size="lg" href="/energy-projects">
                View Energy Projects
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TechProjects;
