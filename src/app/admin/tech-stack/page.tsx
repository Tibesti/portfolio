'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '@/components/Card';
import Button from '@/components/Button';

const AdminTechStack = () => {
  const [techStack, setTechStack] = useState([
    { id: 1, name: 'React', icon: '⚛️', category: 'Frontend' },
    { id: 2, name: 'Node.js', icon: '🟢', category: 'Backend' },
    { id: 3, name: 'Python', icon: '🐍', category: 'Backend' },
    { id: 4, name: 'TypeScript', icon: '📘', category: 'Language' },
    { id: 5, name: 'AWS', icon: '☁️', category: 'Cloud' },
    { id: 6, name: 'MongoDB', icon: '🍃', category: 'Database' }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newTech, setNewTech] = useState({
    name: '',
    icon: '',
    category: 'Frontend'
  });

  const handleAddTech = (e: React.FormEvent) => {
    e.preventDefault();
    const tech = {
      id: techStack.length + 1,
      name: newTech.name,
      icon: newTech.icon,
      category: newTech.category
    };
    setTechStack([...techStack, tech]);
    setNewTech({ name: '', icon: '', category: 'Frontend' });
    setShowAddForm(false);
  };

  const categories = ['Frontend', 'Backend', 'Database', 'Cloud', 'Language', 'Tool', 'Framework'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <Button variant="outline" href="/admin/dashboard" size="sm">
                ← Dashboard
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Tech Stack Management</h1>
                <p className="text-gray-600">Manage your technology stack</p>
              </div>
            </div>
            <Button variant="primary" onClick={() => setShowAddForm(true)}>
              Add New Tech
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Add Tech Form */}
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <Card>
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Add New Technology</h3>
              <form onSubmit={handleAddTech} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Technology Name
                    </label>
                    <input
                      type="text"
                      value={newTech.name}
                      onChange={(e) => setNewTech({...newTech, name: e.target.value})}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green focus:border-transparent"
                      placeholder="React, Node.js, etc."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Icon/Emoji
                    </label>
                    <input
                      type="text"
                      value={newTech.icon}
                      onChange={(e) => setNewTech({...newTech, icon: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green focus:border-transparent"
                      placeholder="⚛️, 🟢, etc."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select
                      value={newTech.category}
                      onChange={(e) => setNewTech({...newTech, category: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-green focus:border-transparent"
                    >
                      {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Button type="submit" variant="primary">
                    Save Technology
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setShowAddForm(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          </motion.div>
        )}

        {/* Tech Stack Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary-green/10 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">{tech.icon}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{tech.name}</h3>
                      <p className="text-sm text-gray-600">{tech.category}</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                      Delete
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminTechStack;
