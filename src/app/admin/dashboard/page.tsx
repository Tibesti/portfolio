'use client';

import { motion } from 'framer-motion';
import Card from '@/components/Card';
import Button from '@/components/Button';

const AdminDashboard = () => {
  const stats = [
    { label: 'Total Blog Posts', value: '24', icon: '📝', change: '+3 this month' },
    { label: 'Tech Projects', value: '12', icon: '💻', change: '+1 this month' },
    { label: 'Energy Projects', value: '8', icon: '⚡', change: '+2 this month' },
    { label: 'Tech Stack Items', value: '15', icon: '🛠️', change: '+1 this month' }
  ];

  const recentActivity = [
    { type: 'blog', action: 'Published new article', title: 'The Future of Smart Grids', time: '2 hours ago' },
    { type: 'project', action: 'Added new project', title: 'Solar Farm Optimization', time: '1 day ago' },
    { type: 'tech', action: 'Updated tech stack', title: 'Added React Native', time: '3 days ago' },
    { type: 'blog', action: 'Updated article', title: 'Building Sustainable Tech', time: '1 week ago' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary-green rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">T</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-gray-600">Manage your portfolio content</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" href="/">
                View Site
              </Button>
              <Button variant="primary" href="/admin/login">
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-primary-green">{stat.change}</p>
                  </div>
                  <div className="w-12 h-12 bg-primary-green/10 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">{stat.icon}</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Card>
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h3>
              <div className="space-y-4">
                <Button variant="primary" href="/admin/blogs" className="w-full justify-start">
                  📝 Manage Blogs
                </Button>
                <Button variant="outline" href="/admin/projects" className="w-full justify-start">
                  💻 Manage Projects
                </Button>
                <Button variant="outline" href="/admin/tech-stack" className="w-full justify-start">
                  🛠️ Manage Tech Stack
                </Button>
                <Button variant="outline" href="/admin/blogs" className="w-full justify-start">
                  ➕ Add New Blog Post
                </Button>
                <Button variant="outline" href="/admin/projects" className="w-full justify-start">
                  ➕ Add New Project
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <Card>
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h3>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-primary-green/10 rounded-lg flex items-center justify-center">
                      <span className="text-lg">
                        {activity.type === 'blog' ? '📝' : activity.type === 'project' ? '💻' : '🛠️'}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{activity.action}</p>
                      <p className="text-sm text-gray-600">{activity.title}</p>
                    </div>
                    <span className="text-sm text-gray-500">{activity.time}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
