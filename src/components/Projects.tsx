import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, ShieldCheck, ChevronDown, ChevronUp, AlertCircle, CheckCircle2 } from 'lucide-react';

const projects = [
  {
    id: "solar",
    title: "Solar Anomaly Detection",
    rank: "S-Rank",
    desc: "A web-based dashboard to detect abnormal behavior in solar power generation using Isolation Forest.",
    fullDesc: "This project addresses the critical need for monitoring solar energy efficiency. By leveraging machine learning, specifically the Isolation Forest algorithm, the system can identify subtle anomalies in power output that might indicate hardware failure or environmental shading.",
    challenges: "Handling noisy sensor data and ensuring real-time processing of high-frequency telemetry.",
    solutions: "Implemented robust data cleaning pipelines and optimized the Django backend to handle asynchronous data ingestion.",
    tech: ["Python", "Machine Learning", "Django"],
    image: "/fig3.webp",
    github: "https://github.com/Sanjayshettigar",
    demo: null
  },
  {
    id: "crop",
    title: "Crop Yield Prediction",
    rank: "A-Rank",
    desc: "Agricultural platform predicting crop yield using historical data and regression models.",
    fullDesc: "A data-driven approach to precision agriculture. The platform analyzes soil quality, weather patterns, and historical yield data to provide farmers with accurate predictions and actionable insights for the upcoming season.",
    challenges: "Integrating diverse datasets with varying formats and temporal resolutions.",
    solutions: "Developed a custom ETL (Extract, Transform, Load) process to normalize data and used ensemble regression models for higher accuracy.",
    tech: ["Django", "Python", "ML"],
    image: "/Screenshot 2026-03-15 221923.png",
    github: "https://github.com/Sanjayshettigar/Crop-Yield-Prediction-Platform",
    demo: "https://github.com/Sanjayshettigar/Crop-Yield-Prediction-Platform" // Placeholder for demo
  },
  {
    id: "event",
    title: "Event Management System",
    rank: "B-Rank",
    desc: "A comprehensive system for managing events, built with the Django framework.",
    fullDesc: "A full-featured management portal designed for large-scale events. It handles everything from attendee registration and ticketing to schedule management and real-time notifications.",
    challenges: "Managing complex database relationships and ensuring a smooth user experience under high traffic.",
    solutions: "Utilized Django's ORM optimization techniques and implemented Redis caching for frequently accessed event data.",
    tech: ["Django", "Python", "SQL"],
    image: "/Screenshot 2026-03-16 123004.png",
    github: "https://github.com/Sanjayshettigar",
    demo: null
  },
  {
    id: "exam",
    title: "Exam Panel System",
    rank: "B-Rank",
    desc: "An online examination portal featuring secure authentication and result management.",
    fullDesc: "A secure and scalable platform for conducting online assessments. It features a proctoring interface, automated grading for objective questions, and a comprehensive result analytics dashboard.",
    challenges: "Preventing unauthorized access and ensuring data integrity during active exam sessions.",
    solutions: "Implemented multi-factor authentication and a robust session management system with periodic state persistence.",
    tech: ["JavaScript", "SQL", "HTML/CSS"],
    image: "/Screenshot_10.webp",
    github: "https://github.com/Sanjayshettigar",
    demo: null
  }
];

export const Projects = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.21, 0.47, 0.32, 0.98]
      }
    }
  };

  return (
    <section id="projects" className="py-24 px-6 bg-black/30">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold chakra-text-glow">Ninja Missions</h2>
            <p className="text-gray-400 mt-2">Completed assignments from the Hokage's office.</p>
          </div>
          <div className="flex gap-2">
            <span className="px-4 py-1 rounded-full border border-naruto-orange text-naruto-orange text-xs font-bold uppercase tracking-widest">S-Rank Specialist</span>
          </div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start"
        >
          {projects.map((project) => {
            const isExpanded = expandedId === project.id;
            
            return (
              <motion.div
                key={project.id}
                layout
                variants={itemVariants}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                onClick={() => toggleExpand(project.id)}
                className={`group relative bg-ninja-gray border border-white/5 rounded-2xl overflow-hidden hover:border-naruto-orange/30 transition-all cursor-pointer ${isExpanded ? 'lg:col-span-2 ring-2 ring-naruto-orange/50' : ''}`}
              >
                <div className="flex flex-col h-full">
                  <div className={`relative overflow-hidden ${isExpanded ? 'h-48 md:h-64' : 'aspect-video'}`}>
                    <a 
                      href={project.demo || project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="block w-full h-full cursor-alias"
                      title={project.demo ? "View Live Demo" : "Open Project Repository"}
                    >
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </a>
                    <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-2 border border-naruto-orange/50 pointer-events-none">
                      <ShieldCheck className="w-3 h-3 text-naruto-orange" />
                      <span className="text-[10px] font-bold text-naruto-orange uppercase">{project.rank}</span>
                    </div>
                  </div>
                  
                  <div className="p-6 flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-2xl font-bold group-hover:text-naruto-orange transition-colors">{project.title}</h3>
                      {isExpanded ? <ChevronUp className="text-naruto-orange" /> : <ChevronDown className="text-gray-500" />}
                    </div>
                    
                    <p className={`text-gray-400 text-sm mb-4 ${isExpanded ? '' : 'line-clamp-2'}`}>
                      {isExpanded ? project.fullDesc : project.desc}
                    </p>
                    
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="space-y-6 mt-6 pt-6 border-t border-white/10"
                        >
                          <div className="space-y-3">
                            <div className="flex items-center gap-2 text-red-400 text-xs font-bold uppercase tracking-widest">
                              <AlertCircle className="w-4 h-4" /> Challenges
                            </div>
                            <p className="text-sm text-gray-300 leading-relaxed italic">
                              "{project.challenges}"
                            </p>
                          </div>

                          <div className="space-y-3">
                            <div className="flex items-center gap-2 text-green-400 text-xs font-bold uppercase tracking-widest">
                              <CheckCircle2 className="w-4 h-4" /> Solutions
                            </div>
                            <p className="text-sm text-gray-300 leading-relaxed">
                              {project.solutions}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    
                    <div className="flex flex-wrap gap-2 my-6">
                      {project.tech.map(t => (
                        <span key={t} className="text-[10px] bg-white/5 px-2 py-1 rounded border border-white/10 text-gray-300">{t}</span>
                      ))}
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-white/5">
                      <div className="flex gap-4">
                        <a 
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-gray-400 hover:text-white transition-colors"
                        >
                          <Github className="w-5 h-5" />
                        </a>
                      </div>
                      <a 
                        href="#" 
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-2 text-naruto-orange font-bold text-sm hover:underline"
                      >
                        View Scroll <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
