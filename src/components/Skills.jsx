// src/components/Skills.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Palette, Database, Smartphone, Cloud, GitBranch, Zap, Cpu } from 'lucide-react';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('frontend');

  const skillCategories = {
    frontend: {
      title: "Frontend",
      icon: Code2,
      color: "from-blue-500 to-cyan-500",
      skills: [
        { name: 'React', level: 95, icon: '⚛️' },
        { name: 'TypeScript', level: 90, icon: '📘' },
        { name: 'JavaScript', level: 95, icon: '🟨' },
        { name: 'Next.js', level: 88, icon: '▲' },
        { name: 'Tailwind CSS', level: 92, icon: '🎨' },
        { name: 'HTML/CSS', level: 98, icon: '🌐' }
      ]
    },
    backend: {
      title: "Backend", 
      icon: Database,
      color: "from-green-500 to-emerald-500",
      skills: [
        { name: 'Node.js', level: 85, icon: '🟢' },
        { name: 'Python', level: 80, icon: '🐍' },
        { name: 'PostgreSQL', level: 75, icon: '🐘' },
        { name: 'MongoDB', level: 70, icon: '🍃' },
        { name: 'Express.js', level: 82, icon: '🚂' },
        { name: 'REST API', level: 88, icon: '🔗' }
      ]
    },
    tools: {
      title: "Araçlar",
      icon: Zap,
      color: "from-orange-500 to-red-500", 
      skills: [
        { name: 'Git', level: 90, icon: '📚' },
        { name: 'VS Code', level: 95, icon: '💻' },
        { name: 'Figma', level: 75, icon: '🎨' },
        { name: 'Docker', level: 65, icon: '🐳' },
        { name: 'Webpack', level: 70, icon: '📦' },
        { name: 'Jest', level: 80, icon: '🧪' }
      ]
    }
  };

  const currentCategory = skillCategories[activeCategory];

  return (
    <section id="skills" className="py-20 px-6 bg-gradient-to-br from-gray-800 to-gray-900 relative overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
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
            <Zap size={20} className="text-yellow-400" />
            <span className="text-gray-300 font-medium">Teknolojiler</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Yeteneklerim & <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Teknolojiler</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Modern teknolojiler ve araçlarla profesyonel çözümler geliştiriyorum
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {Object.entries(skillCategories).map(([key, category]) => (
            <motion.button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-semibold transition-all duration-300 border ${
                activeCategory === key
                  ? `bg-gradient-to-r ${category.color} text-white shadow-2xl border-transparent`
                  : 'bg-gray-800/50 text-gray-400 border-gray-700 hover:border-gray-600 hover:text-white'
              }`}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <category.icon size={20} />
              {category.title}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {currentCategory.skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-gray-600 transition-all duration-500"
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="text-2xl">{skill.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-blue-400 group-hover:bg-clip-text transition-all duration-300">
                      {skill.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-20 bg-gray-700 rounded-full h-2">
                        <motion.div
                          className={`h-2 rounded-full bg-gradient-to-r ${currentCategory.color}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: index * 0.2 + 0.3 }}
                        />
                      </div>
                      <span className="text-sm text-gray-400">{skill.level}%</span>
                    </div>
                  </div>
                </div>
                <motion.div
                  className={`w-3 h-3 rounded-full bg-gradient-to-r ${currentCategory.color} opacity-0 group-hover:opacity-100`}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              
              {/* Skill Level Indicator */}
              <div className="flex gap-1">
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-1 rounded-full transition-all duration-300 ${
                      i < skill.level / 10
                        ? `bg-gradient-to-r ${currentCategory.color}`
                        : 'bg-gray-700'
                    } ${i < skill.level / 10 ? 'group-hover:scale-y-150' : ''}`}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Diğer Teknolojiler
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Vue.js', 'Svelte', 'GraphQL', 'Firebase', 'AWS', 'Redis',
              'Sass', 'WebGL', 'Three.js', 'PWA', 'JWT', 'OAuth'
            ].map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-xl text-gray-300 hover:text-white hover:border-gray-600 transition-all duration-300 backdrop-blur-sm"
                whileHover={{ scale: 1.05, y: -2 }}
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;