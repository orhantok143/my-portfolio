// src/components/About.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Palette, Zap, Users, Rocket, Target } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Rocket,
      title: 'Hızlı Geliştirme',
      description: 'Modern araçlar ve metodolojiler ile hızlı ve etkili çözümler üretiyorum.',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      icon: Target,
      title: 'Hedef Odaklı',
      description: 'Proje hedeflerine ulaşmak için stratejik planlama ve disiplinli çalışma.',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: Code2,
      title: 'Temiz Kod',
      description: 'Okunabilir, sürdürülebilir ve ölçeklenebilir kod yazmaya özen gösteriyorum.',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Palette,
      title: 'Modern Tasarım',
      description: 'Kullanıcı deneyimini ön planda tutan modern ve responsive arayüzler.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Zap,
      title: 'Performans',
      description: 'Yüksek performanslı ve optimize edilmiş uygulamalar geliştiriyorum.',
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Users,
      title: 'Takım Çalışması',
      description: 'Ekip uyumu ve verimli iletişim ile başarılı sonuçlar elde ediyorum.',
      gradient: 'from-indigo-500 to-purple-500'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { 
      y: 50, 
      opacity: 0,
      scale: 0.8
    },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="about" className="py-20 px-6 bg-gradient-to-br from-gray-900 to-gray-800 relative overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-full px-6 py-3 mb-6"
          >
            <Users size={20} className="text-blue-400" />
            <span className="text-gray-300 font-medium">Hakkımda</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Neler <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Yapıyorum?</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Modern web teknolojileri ve en iyi uygulamalarla 
            <span className="text-blue-400"> kullanıcı odaklı</span>, 
            <span className="text-purple-400"> performanslı</span> ve 
            <span className="text-cyan-400"> ölçeklenebilir</span> çözümler geliştiriyorum.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 hover:border-gray-600 transition-all duration-500 overflow-hidden"
              whileHover={{ 
                y: -10,
                scale: 1.02
              }}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              {/* Icon */}
              <div className={`relative w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon size={28} className="text-white" />
                <div className="absolute inset-0 bg-white/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                {feature.description}
              </p>

              {/* Hover Effect */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { number: '50+', label: 'Tamamlanan Proje', suffix: '' },
            { number: '2', label: 'Yıl Deneyim', suffix: '+' },
            { number: '100', label: 'Memnun Müşteri', suffix: '%' },
            { number: '24/7', label: 'Destek', suffix: '' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center p-6 bg-gray-800/30 rounded-2xl border border-gray-700 backdrop-blur-sm"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                {stat.number}<span className="text-blue-400">{stat.suffix}</span>
              </div>
              <div className="text-gray-400 text-sm font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;