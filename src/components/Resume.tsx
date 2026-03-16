import React from 'react';
import { motion } from 'motion/react';
import { X, Download, Mail, Phone, MapPin, Globe, Github, Linkedin, ExternalLink } from 'lucide-react';

interface ResumeProps {
  onClose: () => void;
}

export const Resume: React.FC<ResumeProps> = ({ onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-ninja-dark overflow-y-auto"
    >
      {/* Header Controls */}
      <div className="sticky top-0 z-[110] bg-ninja-dark/80 backdrop-blur-md border-b border-white/5 py-4 px-6 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-naruto-orange rounded-full flex items-center justify-center">
            <div className="w-5 h-5 border-2 border-white rounded-full" />
          </div>
          <div>
            <h1 className="text-xl font-display font-black tracking-tighter">SANJAY SHETTIGAR</h1>
            <p className="text-[10px] font-bold uppercase tracking-widest text-naruto-orange">Full Stack Developer • Ninja Coder</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a 
            href="/sanjayresume.pdf" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest transition-all"
          >
            <ExternalLink className="w-4 h-4" />
            View PDF
          </a>
          <a 
            href="/sanjayresume.pdf" 
            download="Sanjay_Resume.pdf"
            className="flex items-center gap-2 px-4 py-2 bg-naruto-orange hover:bg-naruto-orange/80 text-white rounded-full text-xs font-bold uppercase tracking-widest transition-all"
          >
            <Download className="w-4 h-4" />
            Download PDF
          </a>
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest transition-all"
          >
            Print
          </button>
          <button 
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center bg-white/5 text-white border border-white/10 rounded-full hover:bg-white/10 transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Resume Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Sidebar Info */}
          <div className="space-y-12">
            {/* Contact Info */}
            <section>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-6 flex items-center gap-2">
                <div className="w-1 h-1 bg-naruto-orange rounded-full" />
                Contact Information
              </h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-naruto-orange/50 transition-colors">
                    <Mail className="w-4 h-4 text-gray-400 group-hover:text-naruto-orange" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase font-bold">Email</p>
                    <p className="text-sm font-medium">sanjay.1si23cs161@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-naruto-orange/50 transition-colors">
                    <Phone className="w-4 h-4 text-gray-400 group-hover:text-naruto-orange" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase font-bold">Phone</p>
                    <p className="text-sm font-medium">+91 72594 50415</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-naruto-orange/50 transition-colors">
                    <MapPin className="w-4 h-4 text-gray-400 group-hover:text-naruto-orange" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase font-bold">Location</p>
                    <p className="text-sm font-medium">Tumakuru, Karnataka, India</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Skills Matrix */}
            <section>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-6 flex items-center gap-2">
                <div className="w-1 h-1 bg-naruto-orange rounded-full" />
                Technical Arsenal
              </h2>
              <div className="space-y-6">
                <div>
                  <p className="text-[10px] text-naruto-orange uppercase font-black mb-3 tracking-widest">Languages</p>
                  <div className="flex flex-wrap gap-2">
                    {['C', 'Java', 'Python', 'JavaScript'].map(skill => (
                      <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-[11px] font-bold text-gray-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-naruto-orange uppercase font-black mb-3 tracking-widest">Databases & Backend</p>
                  <div className="flex flex-wrap gap-2">
                    {['SQL', 'MongoDB', 'SQLite', 'Flask', 'SQLAlchemy', 'Pandas'].map(skill => (
                      <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-[11px] font-bold text-gray-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-naruto-orange uppercase font-black mb-3 tracking-widest">Tools & Platforms</p>
                  <div className="flex flex-wrap gap-2">
                    {['Git', 'GitHub', 'Visual Studio', 'Vercel'].map(skill => (
                      <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-[11px] font-bold text-gray-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Education */}
            <section>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-6 flex items-center gap-2">
                <div className="w-1 h-1 bg-naruto-orange rounded-full" />
                Academy Training
              </h2>
              <div className="space-y-6">
                <div className="relative pl-4 border-l border-white/10">
                  <div className="absolute top-0 left-[-4.5px] w-2 h-2 rounded-full bg-naruto-orange" />
                  <p className="text-[10px] text-naruto-orange font-bold uppercase tracking-widest">2023 — 2026</p>
                  <h3 className="text-sm font-bold mt-1">Bachelor of Engineering</h3>
                  <p className="text-xs text-gray-400">Computer Science & Engineering</p>
                  <p className="text-[10px] text-gray-500 mt-1">Siddaganga Institute of Technology Tumkur</p>
                  <p className="text-[10px] text-naruto-orange mt-1 font-bold">CGPA: 8.5</p>
                </div>
                <div className="relative pl-4 border-l border-white/10">
                  <div className="absolute top-0 left-[-4.5px] w-2 h-2 rounded-full bg-gray-600" />
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">2020 — 2022</p>
                  <h3 className="text-sm font-bold mt-1">Excellent PU College</h3>
                  <p className="text-xs text-gray-400">Senior Secondary Education</p>
                  <p className="text-[10px] text-gray-500 mt-1">Kundapura, Karnataka</p>
                  <p className="text-[10px] text-gray-400 mt-1 font-bold">Percentage: 91.66%</p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Main Content */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Professional Summary */}
            <section>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-6 flex items-center gap-2">
                <div className="w-1 h-1 bg-naruto-orange rounded-full" />
                Ninja Way (Summary)
              </h2>
              <p className="text-lg font-medium leading-relaxed text-gray-200">
                Highly motivated Computer Science student with a strong foundation in C, Java, and Python. 
                Experienced in building scalable web platforms and anomaly detection systems. 
                Passionate about solving complex problems through modular architecture and real-time data processing.
              </p>
            </section>

            {/* Projects */}
            <section>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-8 flex items-center gap-2">
                <div className="w-1 h-1 bg-naruto-orange rounded-full" />
                S-Rank Missions (Projects)
              </h2>
              <div className="space-y-8">
                <div className="group p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-naruto-orange/30 transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold group-hover:text-naruto-orange transition-colors">Machine Learning Based Crop Yield Prediction</h3>
                    <div className="flex gap-2">
                      <Github className="w-4 h-4 text-gray-500 hover:text-white cursor-pointer" />
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-400 list-disc list-inside">
                    <li>Developed a scalable hospital management system integrating queuing models and bed availability.</li>
                    <li>Designed user interfaces for Admins, Doctors, and Patients to streamline workflows.</li>
                    <li>Implemented real-time updates for bed allotment and medical supplies inventory.</li>
                  </ul>
                </div>

                <div className="group p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-naruto-orange/30 transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold group-hover:text-naruto-orange transition-colors">Solar Anomaly Detection System</h3>
                    <div className="flex gap-2">
                      <Github className="w-4 h-4 text-gray-500 hover:text-white cursor-pointer" />
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-400 list-disc list-inside">
                    <li>Designed a web-based dashboard to detect abnormal behavior in solar power generation data.</li>
                    <li>Applied Isolation Forest and statistical techniques for anomaly detection.</li>
                    <li>Developed interactive dashboards showing power trends, anomalies, and performance metrics.</li>
                  </ul>
                </div>

                <div className="group p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-naruto-orange/30 transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold group-hover:text-naruto-orange transition-colors">Event Management Platform</h3>
                    <div className="flex gap-2">
                      <Github className="w-4 h-4 text-gray-500 hover:text-white cursor-pointer" />
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-400 list-disc list-inside">
                    <li>Built a full-stack event management web application using Python, Flask, SQLite, and SQLAlchemy.</li>
                    <li>Implemented secure authentication, event creation, and ticketing system.</li>
                    <li>Integrated Stripe payments and QR-based ticket verification.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Achievements */}
            <section>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-6 flex items-center gap-2">
                <div className="w-1 h-1 bg-naruto-orange rounded-full" />
                Scrolls of Honor
              </h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl">
                  <div className="w-2 h-2 rounded-full bg-naruto-orange" />
                  <div>
                    <p className="text-sm font-bold">Technorats Hackathon</p>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">Secured 8th position out of 90+ teams</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Extracurriculars */}
            <section>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-6 flex items-center gap-2">
                <div className="w-1 h-1 bg-naruto-orange rounded-full" />
                Extra Missions
              </h2>
              <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                <h3 className="text-lg font-bold mb-2">GeeksForGeeks SIT Chapter</h3>
                <p className="text-[10px] text-naruto-orange font-bold uppercase tracking-widest mb-4">Sep 2023 — Present</p>
                <ul className="space-y-2 text-sm text-gray-400 list-disc list-inside">
                  <li>Organized and managed the Pitcathon with 150+ participants.</li>
                  <li>Led Hack and Seek, a coding contest with 450+ participants.</li>
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Footer Branding */}
      <div className="max-w-5xl mx-auto px-6 py-12 border-t border-white/5 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-gray-600">
          Generated via the Will of Fire • 2026
        </p>
      </div>
    </motion.div>
  );
};
