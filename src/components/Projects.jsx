// src/components/Projects.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ArrowRight, Filter, Eye, Star, Users } from 'lucide-react';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredProject, setHoveredProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Nexus E-Ticaret Platformu",
      description: "Modern React ve Node.js tabanlı, yüksek performanslı e-ticaret çözümü. Gerçek zamanlı stok takibi, AI destekli öneri sistemi ve çoklu ödeme entegrasyonu.",
      technologies: ["React", "TypeScript", "Node.js", "MongoDB", "Stripe", "Redis"],
      image: "/project1.jpg",
      demo: "#",
      github: "#",
      category: "fullstack",
      featured: true,
      stats: { stars: 124, forks: 45, users: '2K+' }
    },
    {
      id: 2,
      title: "TaskFlow Pro",
      description: "Takım yönetimi için gelişmiş görev yönetim uygulaması. Gerçek zamanlı işbirliği, zaman takibi ve detaylı analitik raporlar.",
      technologies: ["React", "Firebase", "Material-UI", "Chart.js", "PWA"],
      image: "/project2.jpg",
      demo: "#",
      github: "#",
      category: "frontend",
      featured: true,
      stats: { stars: 89, forks: 23, users: '1.5K+' }
    },
    {
      id: 3,
      title: "WeatherSphere AI",
      description: "Yapay zeka destekli hava durumu tahmin platformu. Gelişmiş harita entegrasyonu, tahmin analizleri ve kişiselleştirilmiş uyarılar.",
      technologies: ["Next.js", "Python", "TensorFlow", "Mapbox", "WebSocket"],
      image: "/project3.jpg",
      demo: "#",
      github: "#",
      category: "fullstack",
      featured: false,
      stats: { stars: 67, forks: 18, users: '800+' }
    },
    {
      id: 4,
      title: "SocialPulse Analytics",
      description: "Sosyal medya hesapları için gelişmiş analiz ve raporlama aracı. Otomatik raporlama, rekabet analizi ve performans metrikleri.",
      technologies: ["Vue.js", "Express.js", "PostgreSQL", "D3.js", "OAuth"],
      image: "/project4.jpg",
      demo: "#",
      github: "#",
      category: "fullstack",
      featured: false,
      stats: { stars: 156, forks: 34, users: '3K+' }
    },
    {
      id: 5,
      title: "CodeCanvas IDE",
      description: "Modern web tabanlı kod editörü. Gerçek zamanlı işbirliği, syntax highlighting ve entegre terminal desteği.",
      technologies: ["React", "Monaco Editor", "WebSocket", "Docker", "JWT"],
      image: "/project5.jpg",
      demo: "#",
      github: "#",
      category: "frontend",
      featured: true,
      stats: { stars: 203, forks: 67, users: '5K+' }
    },
    {
      id: 6,
      title: "HealthTrack Pro",
      description: "Sağlık takibi ve fitness uygulaması. Wearable entegrasyonu, AI destekli öneriler ve detaylı sağlık raporları.",
      technologies: ["React Native", "Node.js", "MongoDB", "GraphQL", "AWS"],
      image: "/project6.jpg",
      demo: "#",
      github: "#",
      category: "mobile",
      featured: false,
      stats: { stars: 45, forks: 12, users: '500+' }
    }
  ];

  const filters = [
    { key: 'all', label: 'Tüm Projeler', count: projects.length },
    { key: 'featured', label: 'Öne Çıkanlar', count: projects.filter(p => p.featured).length },
    { key: 'fullstack', label: 'Full Stack', count: projects.filter(p => p.category === 'fullstack').length },
    { key: 'frontend', label: 'Frontend', count: projects.filter(p => p.category === 'frontend').length },
    { key: 'mobile', label: 'Mobile', count: projects.filter(p => p.category === 'mobile').length }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : activeFilter === 'featured'
    ? projects.filter(project => project.featured)
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 px-6 bg-gradient-to-br from-gray-900 to-gray-800 relative overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-full px-6 py-3 mb-6"
          >
            <Eye size={20} className="text-green-400" />
            <span className="text-gray-300 font-medium">Portfolio</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Son <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">Projelerim</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Modern teknolojilerle geliştirdiğim innovatif çözümler ve başarı hikayeleri
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`group flex items-center gap-3 px-5 py-3 rounded-2xl font-semibold transition-all duration-300 border backdrop-blur-sm ${
                activeFilter === filter.key
                  ? 'bg-gradient-to-r from-green-500 to-cyan-500 text-white shadow-2xl border-transparent'
                  : 'bg-gray-800/50 text-gray-400 border-gray-700 hover:border-gray-600 hover:text-white'
              }`}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Filter size={16} />
              {filter.label}
              <span className={`px-2 py-1 rounded-full text-xs ${
                activeFilter === filter.key 
                  ? 'bg-white/20 text-white' 
                  : 'bg-gray-700 text-gray-400'
              }`}>
                {filter.count}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid - DÜZELTİLMİŞ KISIM */}
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              className={`group relative bg-gray-800/50 backdrop-blur-sm rounded-3xl overflow-hidden border transition-all duration-500 ${
                project.featured 
                  ? 'border-green-500/30 hover:border-green-400' 
                  : 'border-gray-700 hover:border-gray-600'
              } ${project.featured ? 'ring-2 ring-green-500/20' : ''}`}
              onHoverStart={() => setHoveredProject(project.id)}
              onHoverEnd={() => setHoveredProject(null)}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              {/* Featured Badge */}
              {project.featured && (
                <div className="absolute top-4 left-4 z-20">
                  <div className="flex items-center gap-1 bg-gradient-to-r from-green-500 to-cyan-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    <Star size={12} className="fill-current" />
                    Öne Çıkan
                  </div>
                </div>
              )}

              {/* Project Image */}
              <div className="relative h-48 bg-gradient-to-br from-gray-700 to-gray-900 overflow-hidden">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent z-10" />
                
                {/* Hover Actions */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-center justify-center z-20">
                  <AnimatePresence>
                    {hoveredProject === project.id && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="flex gap-4"
                      >
                        <motion.a
                          href={project.demo}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="bg-white text-gray-900 p-4 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300"
                        >
                          <ExternalLink size={20} />
                        </motion.a>
                        <motion.a
                          href={project.github}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="bg-gray-900 text-white p-4 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 border border-gray-700"
                        >
                          <Github size={20} />
                        </motion.a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Placeholder Image */}
                <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gray-600/50 rounded-2xl flex items-center justify-center mx-auto mb-2 backdrop-blur-sm">
                      <Code2 size={24} />
                    </div>
                    <span className="font-semibold text-gray-400">Proje Görseli</span>
                  </div>
                </div>
              </div>
              
              {/* Project Content */}
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-green-400 group-hover:to-cyan-400 group-hover:bg-clip-text transition-all duration-300 flex-1">
                    {project.title}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
                    project.category === 'frontend' 
                      ? 'bg-blue-500/20 text-blue-400 border-blue-400/30'
                      : project.category === 'fullstack'
                      ? 'bg-purple-500/20 text-purple-400 border-purple-400/30'
                      : 'bg-green-500/20 text-green-400 border-green-400/30'
                  }`}>
                    {project.category}
                  </span>
                </div>
                
                {/* Description */}
                <p className="text-gray-400 mb-4 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, index) => (
                    <motion.span 
                      key={tech}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="px-3 py-1 bg-gray-700/50 text-gray-300 rounded-full text-sm font-medium border border-gray-600 backdrop-blur-sm hover:bg-gray-600/50 transition-all duration-300"
                      whileHover={{ scale: 1.05 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-yellow-400" />
                      <span>{project.stats.stars}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Github size={14} />
                      <span>{project.stats.forks}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users size={14} className="text-blue-400" />
                      <span>{project.stats.users}</span>
                    </div>
                  </div>
                  
                  {/* Project Link */}
                  <motion.a
                    href={project.demo}
                    className="flex items-center text-cyan-400 font-semibold text-sm group/link"
                    whileHover={{ x: 5 }}
                  >
                    Detaylar
                    <ArrowRight size={16} className="ml-2 group-hover/link:translate-x-1 transition-transform" />
                  </motion.a>
                </div>
              </div>

              {/* Hover Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-3xl p-8 border border-gray-700">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Bir sonraki projenizde birlikte çalışalım!
            </h3>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
              Yeni bir projeye başlamak veya mevcut projenizi geliştirmek için iletişime geçin.
            </p>
            <motion.a
              href="#contact"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-green-500 to-cyan-500 text-white px-8 py-4 rounded-2xl font-semibold hover:shadow-2xl transition-all duration-300 group"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Proje Teklifiniz Var mı?</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Code2 icon component
const Code2 = (props) => (
  <svg
    {...props}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m18 16 4-4-4-4" />
    <path d="m6 8-4 4 4 4" />
    <path d="m14.5 4-5 16" />
  </svg>
);

export default Projects;