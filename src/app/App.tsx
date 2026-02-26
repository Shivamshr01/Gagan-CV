import { Mail, Phone, MapPin, GraduationCap, Briefcase, User, Home, ExternalLink, Smartphone, Globe, Lightbulb } from 'lucide-react';
import { motion } from 'motion/react';
import profileImg from "../assets/38ae7783c391ac9ab8738e8c0c733ff50b433674.png";

export default function App() {
  const websites = [
    { name: 'RunHotel', url: 'https://runhotel.io/' },
    { name: 'Tabla Tunes', url: 'https://tablatunes.com/' },
    { name: 'Airshell', url: 'https://airshells.com/' },
    { name: 'BTG Global', url: 'https://btgglobal.ca/' },
    { name: 'Showok', url: 'https://www.showok.net/' },
    { name: 'Blueerrand', url: 'https://blueerrand.com/' },
  ];

  const apps = [
    { name: 'RunHotel', url: 'https://apps.apple.com/us/app/runhotel/id6544800943' },
    { name: 'Tabla Tunes', url: 'https://play.google.com/store/apps/details?id=com.tabla.tunes&hl=en_IN' },
    { name: 'Sepio Guard', url: 'https://apps.apple.com/us/app/sepio-guard/id1457727931' },
    { name: 'BTG Global', url: 'https://play.google.com/store/apps/details?id=com.btgglobal.rna' },
    { name: 'Chhappanbhog', url: 'https://play.google.com/store/apps/details?id=com.chhappanbhog&hl=en_IN&gl=US' },
    { name: 'Knock Knock', url: 'https://apps.apple.com/us/app/knock-knock-roommates/id1533784001' },
    { name: 'NewImage Fitness', url: 'https://apps.apple.com/us/app/new-image-fitness-workouts/id1448147924' },
    { name: 'Konexit', url: 'https://apps.apple.com/mv/app/konexit/id6476103059' },
    { name: 'ParkOne', url: 'https://play.google.com/store/apps/details?id=dk.parkone.ParkOne&hl=en_IN' },
    { name: 'DriveOne', url: 'https://play.google.com/store/apps/details?id=eu.driveone&hl=en_IN' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-4 md:p-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto"
      >
        {/* Header Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-gradient-to-r from-purple-800/40 to-pink-800/40 backdrop-blur-sm rounded-3xl p-6 md:p-8 mb-6 border border-purple-500/20"
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Profile Picture */}
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex-shrink-0"
            >
              <img src={profileImg} alt="Gagan Sharma" className="w-32 h-32 rounded-2xl shadow-2xl object-cover border-4 border-white" />
            </motion.div>

            {/* Name and Title */}
            <div className="flex-1 text-center md:text-left">
              <p className="text-purple-300 text-sm tracking-widest mb-2">AI-ENHANCED DESIGN SPECIALIST</p>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-2">
                GAGAN
              </h1>
              <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-4">
                SHARMA
              </h1>
              <p className="text-gray-300 text-lg mb-4">UI/UX Designer with AI-Powered Workflow Expertise</p>
              
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <div className="bg-purple-900/50 backdrop-blur-sm px-4 py-2 rounded-lg border border-purple-500/30">
                  <p className="text-2xl font-bold text-pink-400">7</p>
                  <p className="text-xs text-gray-400">Years Exp.</p>
                </div>
                <div className="bg-purple-900/50 backdrop-blur-sm px-4 py-2 rounded-lg border border-purple-500/30">
                  <p className="text-2xl font-bold text-cyan-400">4</p>
                  <p className="text-xs text-gray-400">Companies</p>
                </div>
                <div className="bg-purple-900/50 backdrop-blur-sm px-4 py-2 rounded-lg border border-purple-500/30">
                  <p className="text-2xl font-bold text-purple-400">UI/UX</p>
                  <p className="text-xs text-gray-400">Specialty</p>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex items-center gap-2 text-gray-300">
                <Phone className="w-4 h-4 text-purple-400" />
                <span>+91-86859-69652</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Mail className="w-4 h-4 text-purple-400" />
                <span className="text-xs">Moudgillgagan0106@gmail.com</span>
              </div>
              <a 
                href="https://www.behance.net/gaganmoudg9be13#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-purple-300 hover:text-pink-400 transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M6.5 4.5C3.5 4.5 2 6.5 2 8.5c0 1.5.5 3 3 3.5-2 .5-3.5 2-3.5 4 0 2.5 2 4.5 5 4.5h6V4.5h-6zM8 8h3c1 0 1.5.5 1.5 1.5S12 11 11 11H8V8zm3.5 9H8v-3.5h3.5c1.2 0 2 .8 2 1.8 0 .9-.8 1.7-2 1.7z"/>
                  <path d="M15 6h6v1.5h-6z"/>
                  <path d="M20.5 10c-2.5 0-4.5 2-4.5 4.5s2 4.5 4.5 4.5 4.5-2 4.5-4.5-2-4.5-4.5-4.5zm0 7c-1.4 0-2.5-1.1-2.5-2.5S19.1 12 20.5 12s2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5z"/>
                </svg>
                <span>Behance Profile</span>
              </a>
              <a 
                href="https://dribbble.com/gaganmoudgill196/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-purple-300 hover:text-pink-400 transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.6 0 12 0zm8.4 7.6c1.1 1.5 1.8 3.5 1.8 5.6 0 .3 0 .6-.1.9-2.1-.4-4.3-.6-6.4-.6-1.1 0-2.2.1-3.3.2-.2-.5-.4-1-.7-1.5 2.8-1.1 5.2-2.7 7-4.6h.1c.6 0 1.1 0 1.6 0zm-2.8-1.4c-1.7 1.7-3.9 3.2-6.3 4.2-1.1-2-2.4-3.8-3.9-5.4 1.6-.6 3.3-.9 5.1-.9 2 0 3.8.5 5.4 1.4-.1.2-.2.5-.3.7zm-7.5-3c1.6 1.6 2.9 3.5 4 5.5-2.2.8-4.6 1.2-7 1.2-.5 0-1 0-1.5-.1.4-2.7 1.7-5.1 3.7-6.7.3 0 .5.1.8.1zm-6.5 8.7c0-.2 0-.4.1-.6.5 0 1 .1 1.5.1 2.6 0 5.2-.5 7.6-1.4.2.5.4.9.6 1.4-3.3 1-6.1 3-7.9 5.6-1.3-1.4-2-3.3-2-5.1 0 0 .1 0 .1 0zm3.3 6.6c1.7-2.4 4.2-4.2 7.2-5.1.8 2.1 1.4 4.3 1.7 6.6-1.1.4-2.3.6-3.5.6-2 0-3.9-.7-5.4-2.1zm7.6 1.8c-.4-2.2-1-4.4-1.8-6.4.9-.1 1.8-.2 2.7-.2 2 0 4 .2 5.9.6-.3 3.3-2.3 6.1-5.2 7.5-.4-.5-.9-1-1.6-1.5z"/>
                </svg>
                <span>Dribble Profile</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* About Me */}
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">About Me</h2>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                I'm a UI/UX designer with 7 years of hands-on experience designing mobile apps and web platforms. I enjoy solving real user problems through thoughtful, practical design. My goal is always to create experiences that are not only visually appealing but also easy to use and aligned with business needs.
              </p>
            </motion.div>

            {/* Location */}
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 border border-cyan-500/20"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-cyan-600 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">Location</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-orange-400 font-semibold mb-1">PERMANENT</p>
                  <p className="text-gray-300 text-sm">
                    #67, Patel Nagar, Yamuna nagar (135001)<br />
                    Haryana
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Education */}
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 border border-orange-500/20"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">Education</h2>
              </div>
              <div className="space-y-4">
                <div className="border-l-2 border-orange-400 pl-4">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    <h3 className="font-bold text-white text-sm">DESIGN DIPLOMA</h3>
                  </div>
                  <p className="text-orange-400 text-xs mb-1">2015-2016</p>
                  <p className="text-gray-400 text-xs">
                    Diploma in design engineering<br />
                    A2IT InternEdge internship and industrial training, Mohali, Punjab.
                  </p>
                </div>
                <div className="border-l-2 border-orange-400 pl-4">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    <h3 className="font-bold text-white text-sm">POLYTECHNIC</h3>
                  </div>
                  <p className="text-orange-400 text-xs mb-1">2012-2015</p>
                  <p className="text-gray-400 text-xs">
                    Diploma in Automobile Engg.<br />
                    Govt Polytechnic College, Ambala city, Haryana
                  </p>
                </div>
                <div className="border-l-2 border-orange-400 pl-4">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                    <h3 className="font-bold text-white text-sm">MATRICULATION</h3>
                  </div>
                  <p className="text-orange-400 text-xs mb-1">2010</p>
                  <p className="text-gray-400 text-xs">
                    Haryana Education Board<br />
                    Yamuna High School, Camp, Yamuna nagar, Haryana
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Tools & Skills */}
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 border border-pink-500/20"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-pink-600 rounded-xl flex items-center justify-center text-white text-lg font-bold">
                  ⚡
                </div>
                <h2 className="text-xl font-bold text-white">Tools & Skills</h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-900/50 rounded-lg p-3 flex items-center gap-2 border border-purple-500/20 hover:border-purple-400 transition-colors">
                  <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 flex-shrink-0">
                    <path d="M8 24c2.208 0 4-1.792 4-4v-4H8c-2.208 0-4 1.792-4 4s1.792 4 4 4z" fill="#0ACF83"/>
                    <path d="M4 12c0-2.208 1.792-4 4-4h4v8H8c-2.208 0-4-1.792-4-4z" fill="#A259FF"/>
                    <path d="M4 4c0-2.208 1.792-4 4-4h4v8H8C5.792 8 4 6.208 4 4z" fill="#F24E1E"/>
                    <path d="M12 0h4c2.208 0 4 1.792 4 4s-1.792 4-4 4h-4V0z" fill="#FF7262"/>
                    <path d="M20 12c0 2.208-1.792 4-4 4s-4-1.792-4-4 1.792-4 4-4 4 1.792 4 4z" fill="#1ABCFE"/>
                  </svg>
                  <span className="text-white text-sm font-medium">Figma</span>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-3 flex items-center gap-2 border border-purple-500/20 hover:border-purple-400 transition-colors">
                  <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold flex-shrink-0">Ps</div>
                  <span className="text-white text-sm font-medium">Photoshop</span>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-3 flex items-center gap-2 border border-purple-500/20 hover:border-purple-400 transition-colors">
                  <div className="w-6 h-6 bg-gradient-to-br from-pink-500 to-purple-600 rounded flex items-center justify-center text-white text-xs font-bold flex-shrink-0">Xd</div>
                  <span className="text-white text-sm font-medium">Adobe XD</span>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-3 flex items-center gap-2 border border-purple-500/20 hover:border-purple-400 transition-colors">
                  <div className="w-6 h-6 bg-orange-600 rounded flex items-center justify-center text-white text-xs font-bold flex-shrink-0">Ai</div>
                  <span className="text-white text-sm font-medium">Illustrator</span>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-3 flex items-center gap-2 border border-purple-500/20 hover:border-purple-400 transition-colors">
                  <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 flex-shrink-0">
                    <circle cx="12" cy="12" r="10" fill="url(#canva-gradient)"/>
                    <path d="M15.5 9c-.8 0-1.5.7-1.5 1.5v3c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5v-3c0-.8-.7-1.5-1.5-1.5z" fill="white"/>
                    <path d="M10 9c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2" stroke="white" strokeWidth="1.5" fill="none"/>
                    <defs>
                      <linearGradient id="canva-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#00C4CC"/>
                        <stop offset="100%" stopColor="#7D2AE8"/>
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="text-white text-sm font-medium">Canva</span>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-3 flex items-center gap-2 border border-purple-500/20 hover:border-purple-400 transition-colors">
                  <div className="w-6 h-6 bg-gradient-to-br from-indigo-600 to-blue-500 rounded flex items-center justify-center text-white text-xs font-bold flex-shrink-0">S</div>
                  <span className="text-white text-sm font-medium">Synthesia</span>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-3 flex items-center gap-2 border border-purple-500/20 hover:border-purple-400 transition-colors">
                  <div className="w-6 h-6 bg-gray-900 border border-gray-600 rounded flex items-center justify-center text-white text-xs font-bold flex-shrink-0">VN</div>
                  <span className="text-white text-sm font-medium">VN Editor</span>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-3 flex items-center gap-2 border border-purple-500/20 hover:border-purple-400 transition-colors">
                  <div className="w-6 h-6 bg-purple-700 rounded flex items-center justify-center text-white text-xs font-bold flex-shrink-0">Ae</div>
                  <span className="text-white text-sm font-medium">After Effects</span>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-3 flex items-center gap-2 border border-purple-500/20 hover:border-purple-400 transition-colors">
                  <div className="w-6 h-6 bg-yellow-500 rounded flex items-center justify-center text-white text-xs font-bold flex-shrink-0">Sk</div>
                  <span className="text-white text-sm font-medium">Sketch</span>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-3 flex items-center gap-2 border border-purple-500/20 hover:border-purple-400 transition-colors">
                  <div className="w-6 h-6 bg-red-600 rounded flex items-center justify-center text-white text-xs font-bold flex-shrink-0">B</div>
                  <span className="text-white text-sm font-medium">Balsamiq</span>
                </div>
              </div>
            </motion.div>

            {/* Technical Skills */}
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 border border-cyan-500/20"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-cyan-600 rounded-xl flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">Technical Skills</h2>
              </div>
              <div className="space-y-3">
                <div className="bg-gray-900/50 rounded-lg p-3 border border-cyan-500/20">
                  <p className="text-cyan-300 font-semibold text-sm">UX Research & Wireframing</p>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-3 border border-cyan-500/20">
                  <p className="text-cyan-300 font-semibold text-sm">Prototyping (Figma, Adobe XD)</p>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-3 border border-cyan-500/20">
                  <p className="text-cyan-300 font-semibold text-sm">AI-Assisted Design Workflows</p>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-3 border border-cyan-500/20">
                  <p className="text-cyan-300 font-semibold text-sm">Prompt Engineering for Design</p>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-3 border border-cyan-500/20">
                  <p className="text-cyan-300 font-semibold text-sm">Video editing</p>
                </div>
                <div className="bg-gray-900/50 rounded-lg p-3 border border-cyan-500/20">
                  <p className="text-cyan-300 font-semibold text-sm mb-1">Generative AI Tools</p>
                  <p className="text-gray-400 text-xs">ChatGPT, Gemini 3.1 pro, UxStudio, Imagine.art, Midjourney, Genspark.ai.</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Work Experience */}
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-pink-600 rounded-xl flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Work Experience</h2>
                    <p className="text-sm text-gray-400">Professional Journey</p>
                  </div>
                </div>
                <div className="bg-cyan-900/50 px-3 py-1 rounded-full border border-cyan-500/30">
                  <span className="text-cyan-300 text-sm font-semibold">4 Companies</span>
                </div>
              </div>

              <div className="space-y-4">
                <motion.div 
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.6 }}
                  className="relative pl-6 pb-4 border-l-2 border-cyan-500"
                >
                  <div className="absolute left-0 top-0 w-3 h-3 bg-cyan-400 rounded-full -translate-x-[7px]"></div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-white">CROPSLY SOLUTIONS PVT. LTD.</h3>
                      <p className="text-cyan-400 text-sm">UI/UX Designer</p>
                    </div>
                    <div className="bg-green-900/50 px-3 py-1 rounded-full border border-green-500/30">
                      <span className="text-green-300 text-xs font-semibold">Current</span>
                    </div>
                  </div>
                  <p className="text-cyan-400 text-sm mb-2">Mar 2024 - Present</p>
                  <p className="text-gray-400 text-sm">
                    I spearhead the design and optimization of a key product, driving user engagement and satisfaction through innovative, data-driven solutions.
                  </p>
                </motion.div>

                <motion.div 
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.7 }}
                  className="relative pl-6 pb-4 border-l-2 border-cyan-500"
                >
                  <div className="absolute left-0 top-0 w-3 h-3 bg-cyan-400 rounded-full -translate-x-[7px]"></div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-white">ENACT ESERVICES PVT. LTD.</h3>
                      <p className="text-cyan-400 text-sm">UI/Ux Designer</p>
                    </div>
                    <span className="text-cyan-400 text-sm font-semibold">May 2019 - Nov 2023</span>
                  </div>
                  <p className="text-gray-400 text-sm">
                    With 4 years as Senior UI/UX Designer, I lead user-centric product design from concept to launch, mentor junior designers, and align strategies with business goals to deliver impactful experiences.
                  </p>
                </motion.div>

                <motion.div 
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.8 }}
                  className="relative pl-6 pb-4 border-l-2 border-pink-500"
                >
                  <div className="absolute left-0 top-0 w-3 h-3 bg-pink-400 rounded-full -translate-x-[7px]"></div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-white">BECKON DELVE INFOTECH PVT. LTD.</h3>
                      <p className="text-pink-400 text-sm">Web Designer</p>
                    </div>
                    <span className="text-pink-400 text-sm font-semibold">Jul 2018 - Apr 2019</span>
                  </div>
                  <p className="text-gray-400 text-sm">
                    As a Junior Web Designer, I assisted in creating and maintaining responsive websites, focusing on clean design and user-friendly interfaces.
                  </p>
                </motion.div>

                <motion.div 
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.9 }}
                  className="relative pl-6 pb-4 border-l-2 border-pink-500"
                >
                  <div className="absolute left-0 top-0 w-3 h-3 bg-pink-400 rounded-full -translate-x-[7px]"></div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-white">TB INFOTECH PVT.LTD.</h3>
                      <p className="text-pink-400 text-sm">Trainee Web Designer</p>
                    </div>
                    <span className="text-pink-400 text-sm font-semibold">Dec 2017 - Jun 2018</span>
                  </div>
                  <p className="text-gray-400 text-sm">
                    As a Trainee Web Designer, I assisted in creating website layouts and learned essential design tools and practices.
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* Live Projects */}
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.0 }}
              className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                  <ExternalLink className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Live Projects</h2>
                  <p className="text-sm text-gray-400">Apps and Websites</p>
                </div>
              </div>

              {/* Websites Section */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Globe className="w-5 h-5 text-cyan-400" />
                  <h3 className="text-lg font-bold text-cyan-400">Websites</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-3">
                  {websites.map((project, index) => (
                    <motion.a
                      key={index}
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3, delay: 1.1 + index * 0.05 }}
                      className="group bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-4 border border-cyan-500/30 hover:border-cyan-400 transition-all hover:shadow-lg hover:shadow-cyan-500/20 hover:scale-105"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-lg flex items-center justify-center text-white">
                            <Globe className="w-4 h-4" />
                          </div>
                          <span className="text-white font-medium text-sm group-hover:text-cyan-300 transition-colors">
                            {project.name}
                          </span>
                        </div>
                        <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-cyan-400 transition-colors" />
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Apps Section */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Smartphone className="w-5 h-5 text-pink-400" />
                  <h3 className="text-lg font-bold text-pink-400">Apps</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-3">
                  {apps.map((project, index) => (
                    <motion.a
                      key={index}
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3, delay: 1.4 + index * 0.05 }}
                      className="group bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-4 border border-purple-500/30 hover:border-pink-400 transition-all hover:shadow-lg hover:shadow-pink-500/20 hover:scale-105"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center text-white">
                            <Smartphone className="w-4 h-4" />
                          </div>
                          <span className="text-white font-medium text-sm group-hover:text-pink-300 transition-colors">
                            {project.name}
                          </span>
                        </div>
                        <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-pink-400 transition-colors" />
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Skills Categories */}
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.2 }}
              className="grid md:grid-cols-3 gap-4"
            >
              <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 border border-pink-500/20 text-center hover:border-pink-400 transition-colors">
                <h3 className="text-white font-bold mb-2">UI/UX Design</h3>
                <p className="text-pink-400 text-sm">Mobile, Web & Graphics</p>
              </div>
              <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 border border-cyan-500/20 text-center hover:border-cyan-400 transition-colors">
                <h3 className="text-white font-bold mb-2">Prototyping</h3>
                <p className="text-cyan-400 text-sm">Figma, XD & Ai</p>
              </div>
              <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20 text-center hover:border-purple-400 transition-colors">
                <h3 className="text-white font-bold mb-2">Design Systems</h3>
                <p className="text-purple-400 text-sm">Apple Human & Material design</p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
