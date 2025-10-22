'use client';

import { motion } from 'framer-motion';
import Card from '@/components/Card';
import Button from '@/components/Button';
import Footer from '@/components/Footer';

const EnergyProjects = () => {
  const projects = [
    {
      id: 1,
      title: "Solar Farm Optimization System",
      description: "Advanced monitoring and optimization system for large-scale solar farms, increasing energy output by 15% through predictive analytics and automated panel adjustments.",
      image: "/api/placeholder/400/300",
      impact: "15% increase in energy output",
      location: "California, USA",
      scale: "50MW Solar Farm",
      technologies: ["IoT Sensors", "Machine Learning", "Predictive Analytics", "Automated Controls"]
    },
    {
      id: 2,
      title: "Microgrid Energy Management",
      description: "Intelligent microgrid system for remote communities, combining solar, wind, and battery storage with smart load balancing and demand response capabilities.",
      image: "/api/placeholder/400/300",
      impact: "40% reduction in energy costs",
      location: "Rural Kenya",
      scale: "500kW Microgrid",
      technologies: ["Smart Grid", "Battery Storage", "Load Balancing", "Demand Response"]
    },
    {
      id: 3,
      title: "Wind Energy Forecasting Platform",
      description: "AI-powered platform for accurate wind energy forecasting, helping grid operators optimize energy distribution and reduce reliance on fossil fuel backup.",
      image: "/api/placeholder/400/300",
      impact: "25% improvement in forecast accuracy",
      location: "Texas, USA",
      scale: "200MW Wind Farm",
      technologies: ["Artificial Intelligence", "Weather Modeling", "Grid Integration", "Real-time Analytics"]
    },
    {
      id: 4,
      title: "Energy Storage Optimization",
      description: "Smart battery management system for grid-scale energy storage, optimizing charge/discharge cycles to maximize efficiency and extend battery life.",
      image: "/api/placeholder/400/300",
      impact: "30% improvement in storage efficiency",
      location: "Germany",
      scale: "100MWh Storage System",
      technologies: ["Battery Management", "Grid Integration", "Optimization Algorithms", "Predictive Maintenance"]
    },
    {
      id: 5,
      title: "Hydroelectric Plant Modernization",
      description: "Modernization of aging hydroelectric infrastructure with smart sensors, automated controls, and predictive maintenance systems to improve efficiency and reliability.",
      image: "/api/placeholder/400/300",
      impact: "20% increase in plant efficiency",
      location: "Norway",
      scale: "150MW Hydro Plant",
      technologies: ["Smart Sensors", "Automated Controls", "Predictive Maintenance", "Digital Twins"]
    },
    {
      id: 6,
      title: "Community Solar Program",
      description: "Community-based solar energy program enabling residents to invest in shared solar installations, reducing individual costs and increasing renewable energy adoption.",
      image: "/api/placeholder/400/300",
      impact: "60% cost reduction for participants",
      location: "Colorado, USA",
      scale: "5MW Community Solar",
      technologies: ["Community Solar", "Energy Sharing", "Smart Meters", "Mobile App"]
    }
  ];

  const categories = ["All", "Solar", "Wind", "Storage", "Microgrid", "Hydro", "Community"];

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
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">Energy Projects</h1>
            <p className="text-xl lg:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto">
              Sustainable energy solutions that drive innovation and create positive environmental impact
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
                      <span className="text-4xl">⚡</span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-gradient-to-r from-gray-700 to-gray-900 text-white text-xs font-medium rounded-full shadow-lg">
                        {project.scale}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{project.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">{project.description}</p>
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-700 font-medium text-sm">📍</span>
                        <span className="text-gray-600 text-sm">{project.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-700 font-medium text-sm">📊</span>
                        <span className="text-gray-600 text-sm">{project.scale}</span>
                      </div>
                      <div className="bg-gradient-to-r from-gray-100 to-gray-200 rounded-lg p-3">
                        <p className="text-sm font-medium text-gray-700">
                          <span className="text-gray-800">Impact:</span> {project.impact}
                        </p>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Technologies:</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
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
                      <Button variant="primary" size="sm" href="#" className="flex-1">
                        Learn More
                      </Button>
                      <Button variant="outline" size="sm" href="#" className="flex-1">
                        Case Study
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Project Impact</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quantifiable results from our energy projects worldwide
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "MW Clean Energy Generated", icon: "⚡" },
              { number: "50K+", label: "Tons CO2 Reduced Annually", icon: "🌱" },
              { number: "25+", label: "Countries Served", icon: "🌍" },
              { number: "95%", label: "Client Satisfaction Rate", icon: "⭐" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-white text-2xl">{stat.icon}</span>
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Ready to Power the Future?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Let&apos;s work together to create sustainable energy solutions that make a real difference. 
              Whether you&apos;re looking to optimize existing systems or implement new renewable energy projects, 
              I&apos;m here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg" href="/contact">
                Start a Project
              </Button>
              <Button variant="outline" size="lg" href="/tech-projects">
                View Tech Projects
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EnergyProjects;
