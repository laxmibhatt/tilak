import React, { useState, useEffect } from 'react';
import { Menu, X, ChefHat, Award, Users, Clock, Phone, Mail, MapPin, Star, Utensils, Trophy, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollAnimation } from './components/ScrollAnimation';
import { WhatsAppButton } from './components/WhatsAppButton';
import cvImage from './assets/cv-2.png';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' }
  ];

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const skills = [
    { name: 'Kitchen Management', level: 3, icon: Utensils },
    { name: 'Team Leadership', level: 4, icon: Users },
    { name: 'Food Presentation', level: 3, icon: Award },
    { name: 'Menu Development', level: 2, icon: Trophy },
    { name: 'Cooking Skills', level: 4, icon: ChefHat }
  ];

  const experiences = [
    {
      year: '2024 - Current',
      restaurant: "Anu's Wine and Dine",
      location: '#182 Vijaya Palace',
      role: 'North Indian Chef',
      description: 'Currently leading North Indian cuisine preparation with focus on authentic flavors and modern presentation techniques.',
      image: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      year: '2023 - 2024',
      restaurant: 'BRIJ ROSAI',
      location: 'Rajistan, Aagra Road',
      role: 'North Indian Chef', 
      description: 'Specialized in traditional North Indian dishes while implementing modern cooking techniques and menu innovations.',
      image: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      year: '2022 - 2023',
      restaurant: 'PANCHGAON RESTAURANT',
      location: 'Gurugram (HR), IND',
      role: 'North Indian Chef',
      description: 'Developed expertise in regional North Indian cuisines and gained experience in high-volume restaurant operations.',
      image: 'https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const galleryImages = [
    'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg?auto=compress&cs=tinysrgb&w=800'
  ];

  const languages = ['English', 'Hindi', 'Nepali'];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <motion.nav 
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrollY > 50 ? 'bg-black/95 backdrop-blur-lg shadow-2xl' : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
            >
              <div className="relative">
                <ChefHat className="h-10 w-10 text-yellow-400" />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full animate-pulse"></div>
              </div>
              <span className="font-bold text-2xl bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                Tirth Raj Bhatt
              </span>
            </motion.div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-1">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-6 py-3 rounded-full transition-all duration-300 font-medium ${
                    activeSection === item.id
                      ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black shadow-lg'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <motion.button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white hover:text-yellow-400 transition-colors p-2"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {isMenuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
              </motion.button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                className="md:hidden bg-black/95 backdrop-blur-lg border-t border-gray-800"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="px-2 pt-2 pb-3 space-y-1">
                  {navItems.map((item, index) => (
                    <motion.button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`block px-4 py-3 rounded-lg w-full text-left transition-all duration-200 ${
                        activeSection === item.id
                          ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-semibold'
                          : 'text-gray-300 hover:text-white hover:bg-white/10'
                      }`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {item.label}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Home Section */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'url(https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1920)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              transform: `translateY(${scrollY * 0.5}px)`
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <span className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 py-2 rounded-full font-bold text-sm tracking-wider uppercase">
                    Master Chef
                  </span>
                </motion.div>
                
                <motion.h1 
                  className="text-6xl lg:text-8xl font-bold leading-tight"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <span className="text-white">TIRTH</span>
                  <br />
                  <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
                    RAJ BHATT
                  </span>
                </motion.h1>
                
                <motion.div
                  className="inline-block bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-4 rounded-full font-bold text-xl shadow-2xl"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 }}
                  whileHover={{ scale: 1.05 }}
                >
                  NORTH INDIAN CHEF
                </motion.div>
              </div>
              
              <motion.p 
                className="text-xl text-gray-300 leading-relaxed max-w-2xl"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                Crafting extraordinary culinary experiences with over 4 years of expertise in 
                authentic North Indian cuisine. Passionate about blending traditional flavors 
                with modern presentation techniques.
              </motion.p>
              
              <motion.div 
                className="flex flex-wrap gap-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
              >
                <motion.button 
                  onClick={() => window.open(cvImage, '_blank')}
                  className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-2xl"
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(251, 191, 36, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  Download CV
                </motion.button>
                
                <motion.button 
                  onClick={() => scrollToSection('contact')}
                  className="border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black px-8 py-4 rounded-full font-bold text-lg transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Hire Me Now
                </motion.button>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="flex justify-center lg:justify-end"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              <div className="relative">
                <motion.div 
                  className="w-96 h-96 rounded-full overflow-hidden shadow-2xl border-4 border-yellow-400"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img 
                    src="https://i.postimg.cc/wxRSS8St/til.jpg" 
                    alt="Chef Tirth Raj Bhatt"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <motion.div 
                  className="absolute -top-4 -right-4 bg-gradient-to-r from-yellow-400 to-orange-500 p-4 rounded-full shadow-2xl"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <ChefHat className="h-8 w-8 text-black" />
                </motion.div>
                <motion.div 
                  className="absolute -bottom-4 -left-4 bg-gradient-to-r from-orange-500 to-red-500 p-4 rounded-full shadow-2xl"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Heart className="h-8 w-8 text-white" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <div className="text-center mb-20">
              <h2 className="text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                  About Me
                </span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Passionate about creating memorable dining experiences through authentic North Indian cuisine
              </p>
            </div>
          </ScrollAnimation>

          <div className="grid lg:grid-cols-3 gap-8 mb-20">
            {[
              { icon: Award, title: 'Culinary Excellence', desc: 'Over 4 years of experience in prestigious restaurants, bringing authentic North Indian flavors with modern presentation.' },
              { icon: Users, title: 'Team Leadership', desc: 'Proven track record in leading kitchen teams and maintaining high standards in fast-paced environments.' },
              { icon: Clock, title: 'Continuous Learning', desc: 'Always exploring new techniques while staying true to traditional North Indian cooking methods.' }
            ].map((item, index) => (
              <ScrollAnimation key={index} delay={index * 0.2}>
                <motion.div 
                  className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl shadow-2xl border border-gray-700 hover:border-yellow-400 transition-all duration-300"
                  whileHover={{ scale: 1.05, y: -10 }}
                >
                  <item.icon className="h-16 w-16 text-yellow-400 mb-6" />
                  <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{item.desc}</p>
                </motion.div>
              </ScrollAnimation>
            ))}
          </div>

          <ScrollAnimation>
            <div className="bg-gradient-to-r from-green-300 via-orange-400 to-green-500 rounded-3xl p-12 text-black">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-3xl font-bold mb-6">Education & Languages</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-black rounded-full"></div>
                      <p className="text-lg font-semibold">Secondary Level (S.E.E) - 2020-2021</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-black rounded-full"></div>
                      <p className="text-lg font-semibold">Basics in Computer - 2022</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-3xl font-bold mb-6">Languages</h3>
                  <div className="flex flex-wrap gap-4">
                    {languages.map((language) => (
                      <motion.span 
                        key={language} 
                        className="bg-black/20 px-6 py-3 rounded-full text-lg font-bold"
                        whileHover={{ scale: 1.1 }}
                      >
                        {language}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <div className="text-center mb-20">
              <h2 className="text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                  My Skills
                </span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Expertise built through years of hands-on experience in professional kitchens
              </p>
            </div>
          </ScrollAnimation>

          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <ScrollAnimation key={skill.name} delay={index * 0.1}>
                <motion.div 
                  className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl shadow-2xl border border-gray-700 hover:border-yellow-400 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <skill.icon className="h-8 w-8 text-yellow-400" />
                      <h3 className="text-xl font-bold text-white">{skill.name}</h3>
                    </div>
                    <div className="flex space-x-1">
                      {[...Array(4)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: index * 0.1 + i * 0.1 }}
                        >
                          <Star
                            className={`h-6 w-6 ${
                              i < skill.level ? 'text-yellow-400 fill-current' : 'text-gray-600'
                            }`}
                          />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3">
                    <motion.div
                      className="bg-gradient-to-r from-yellow-400 to-orange-500 h-3 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${(skill.level / 4) * 100}%` }}
                      transition={{ duration: 1.5, delay: index * 0.2 }}
                    ></motion.div>
                  </div>
                </motion.div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <div className="text-center mb-20">
              <h2 className="text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                  Work Experience
                </span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                A journey through prestigious restaurants and diverse culinary environments
              </p>
            </div>
          </ScrollAnimation>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <ScrollAnimation key={index} direction={index % 2 === 0 ? 'left' : 'right'}>
                <motion.div 
                  className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl shadow-2xl border border-gray-700 hover:border-yellow-400 transition-all duration-300 overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="grid lg:grid-cols-2 gap-0">
                    <div className="p-12">
                      <div className="text-yellow-400 font-bold text-xl mb-2">{exp.year}</div>
                      <h3 className="text-3xl font-bold text-white mb-2">{exp.restaurant}</h3>
                      <p className="text-orange-400 font-semibold text-lg mb-4">{exp.location}</p>
                      <div className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-2 rounded-full font-bold text-sm mb-6">
                        {exp.role}
                      </div>
                      <p className="text-gray-300 leading-relaxed text-lg">{exp.description}</p>
                    </div>
                    <div className="relative h-64 lg:h-auto">
                      <img 
                        src={exp.image} 
                        alt={exp.restaurant}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    </div>
                  </div>
                </motion.div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <div className="text-center mb-20">
              <h2 className="text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                  Culinary Gallery
                </span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                A visual journey through my culinary creations and kitchen expertise
              </p>
            </div>
          </ScrollAnimation>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryImages.map((image, index) => (
              <ScrollAnimation key={index} delay={index * 0.1}>
                <motion.div 
                  className="relative group overflow-hidden rounded-2xl shadow-2xl"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img 
                    src={image} 
                    alt={`Culinary creation ${index + 1}`}
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-white font-semibold text-lg">Culinary Creation</p>
                      <p className="text-gray-300 text-sm">Authentic North Indian Cuisine</p>
                    </div>
                  </div>
                </motion.div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <div className="text-center mb-20">
              <h2 className="text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                  Get In Touch
                </span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Ready to bring authentic North Indian cuisine to your establishment
              </p>
            </div>
          </ScrollAnimation>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <ScrollAnimation direction="left">
              <div className="space-y-8">
                {[
                  { icon: Phone, title: 'Phone', info: '6393806347', link: 'tel:6393806347' },
                  { icon: Mail, title: 'Email', info: 'tilakrajbhatt69@gmail.com', link: 'mailto:tilakrajbhatt69@gmail.com' },
                  { icon: MapPin, title: 'Location', info: 'Jhalari, Kanchanpur', link: '#' }
                ].map((contact, index) => (
                  <motion.div 
                    key={index}
                    className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl shadow-2xl border border-gray-700 hover:border-yellow-400 transition-all duration-300"
                    whileHover={{ scale: 1.02, y: -5 }}
                  >
                    <div className="flex items-center space-x-6">
                      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-4 rounded-full">
                        <contact.icon className="h-8 w-8 text-black" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white mb-2">{contact.title}</h3>
                        <a 
                          href={contact.link}
                          className="text-gray-300 hover:text-yellow-400 transition-colors text-lg"
                        >
                          {contact.info}
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ))}

                <div className="pt-8">
                  <WhatsAppButton 
                    phoneNumber="9763305695"
                    message="Hello Chef Tirth! I'm interested in discussing culinary opportunities with you."
                    className="w-full justify-center text-lg py-4"
                  />
                </div>
              </div>
            </ScrollAnimation>

            {/* Contact Form */}
            <ScrollAnimation direction="right">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-12 rounded-3xl shadow-2xl border border-gray-700">
                <h3 className="text-3xl font-bold text-white mb-8">Send a Message</h3>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-300 mb-3">Name</label>
                      <input
                        type="text"
                        className="w-full px-6 py-4 bg-gray-700 border border-gray-600 rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200 text-white placeholder-gray-400"
                        placeholder="Your Name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-300 mb-3">Email</label>
                      <input
                        type="email"
                        className="w-full px-6 py-4 bg-gray-700 border border-gray-600 rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200 text-white placeholder-gray-400"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-300 mb-3">Subject</label>
                    <input
                      type="text"
                      className="w-full px-6 py-4 bg-gray-700 border border-gray-600 rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200 text-white placeholder-gray-400"
                      placeholder="Inquiry Subject"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-300 mb-3">Message</label>
                    <textarea
                      rows={6}
                      className="w-full px-6 py-4 bg-gray-700 border border-gray-600 rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200 text-white placeholder-gray-400 resize-none"
                      placeholder="Tell me about your requirements..."
                    ></textarea>
                  </div>
                  <motion.button
                    type="submit"
                    className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black py-4 px-8 rounded-xl font-bold text-lg transition-all duration-200 shadow-2xl"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Send Message
                  </motion.button>
                </form>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            className="flex items-center justify-center space-x-3 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <ChefHat className="h-8 w-8 text-yellow-400" />
            <span className="font-bold text-2xl bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Tirth Raj Bhatt
            </span>
          </motion.div>
          <p className="text-gray-400 text-lg">
            © 2024 Tirth Raj Bhatt. Bringing authentic North Indian cuisine to your establishment.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;