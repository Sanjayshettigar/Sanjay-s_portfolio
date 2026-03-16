import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, MapPin, Mail, Github, CheckCircle2, Sparkles } from 'lucide-react';

export const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    message: ''
  });

  const validate = () => {
    const newErrors = {
      name: '',
      email: '',
      message: ''
    };
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = 'Shinobi name is required';
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Village email is required';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Mission details are required';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    setIsSubmitting(true);
    
    // Simulate a "summoning" delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset after some time
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
      setErrors({ name: '', email: '', message: '' });
    }, 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-[#f4e4bc] text-ninja-dark p-8 md:p-16 rounded-sm shadow-2xl scroll-texture min-h-[600px] flex flex-col justify-center"
        >
          {/* Scroll Handles */}
          <div className="absolute -left-4 top-0 bottom-0 w-8 bg-[#8b4513] rounded-full shadow-inner hidden md:block" />
          <div className="absolute -right-4 top-0 bottom-0 w-8 bg-[#8b4513] rounded-full shadow-inner hidden md:block" />
          
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                className="relative z-10"
              >
                <div className="text-center mb-12">
                  <motion.div 
                    animate={isSubmitting ? { rotate: 360 } : {}}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-20 h-20 mx-auto mb-6 border-4 border-ninja-dark rounded-full flex items-center justify-center"
                  >
                    <div className="w-12 h-12 border-2 border-ninja-dark rounded-full flex items-center justify-center">
                      <div className="w-4 h-4 bg-ninja-dark rounded-full" />
                    </div>
                  </motion.div>
                  <h2 className="text-4xl font-display font-bold uppercase tracking-tighter">Summoning Scroll</h2>
                  <p className="text-ninja-dark/70 font-medium">
                    {isSubmitting ? "Performing Hand Signs..." : "Send a message to the Hidden Leaf"}
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider">Shinobi Name</label>
                      <input 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        type="text" 
                        className={`w-full bg-transparent border-b-2 p-2 outline-none transition-colors ${errors.name ? 'border-red-500' : 'border-ninja-dark/20 focus:border-ninja-dark'}`}
                        placeholder="Naruto Uzumaki"
                      />
                      {errors.name && <p className="text-red-500 text-[10px] font-bold uppercase">{errors.name}</p>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider">Village Email</label>
                      <input 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        type="email" 
                        className={`w-full bg-transparent border-b-2 p-2 outline-none transition-colors ${errors.email ? 'border-red-500' : 'border-ninja-dark/20 focus:border-ninja-dark'}`}
                        placeholder="hokage@leaf.gov"
                      />
                      {errors.email && <p className="text-red-500 text-[10px] font-bold uppercase">{errors.email}</p>}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider">Mission Details</label>
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className={`w-full bg-transparent border-2 p-4 outline-none transition-colors rounded-lg ${errors.message ? 'border-red-500' : 'border-ninja-dark/20 focus:border-ninja-dark'}`}
                      placeholder="I have an S-Rank mission for you..."
                    />
                    {errors.message && <p className="text-red-500 text-[10px] font-bold uppercase">{errors.message}</p>}
                  </div>

                  <motion.button
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full bg-ninja-dark text-white py-4 rounded-lg font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${isSubmitting ? 'opacity-70 cursor-wait' : 'hover:bg-ninja-dark/90'}`}
                  >
                    {isSubmitting ? (
                      <>Summoning... <Sparkles className="w-4 h-4 animate-spin" /></>
                    ) : (
                      <>Release Jutsu <Send className="w-4 h-4" /></>
                    )}
                  </motion.button>
                </form>

                <div className="mt-12 pt-12 border-t border-ninja-dark/10 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm font-bold">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4" /> SIT Tumkur, Karnataka
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4" /> sanjayshettigar2442006@gmail.com
                  </div>
                  <div className="flex items-center gap-3">
                    <Github className="w-4 h-4" /> Sanjayshettigar
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center space-y-6 py-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 12 }}
                  className="w-24 h-24 bg-green-500 rounded-full mx-auto flex items-center justify-center text-white shadow-lg"
                >
                  <CheckCircle2 className="w-12 h-12" />
                </motion.div>
                <h3 className="text-3xl font-display font-bold uppercase">Message Summoned!</h3>
                <p className="text-ninja-dark/70 max-w-md mx-auto">
                  Your mission details have been sent via messenger hawk. I will respond as soon as I return from my current mission.
                </p>
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 5 }}
                  className="h-1 bg-ninja-dark/10 rounded-full overflow-hidden max-w-xs mx-auto"
                >
                  <div className="h-full bg-ninja-dark w-full" />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

