'use client';

const ProjectsSection = () => {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Platform e-commerce modern dengan fitur lengkap seperti keranjang belanja, payment gateway, dan admin dashboard. Dibangun dengan Next.js, TypeScript, dan Stripe.',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Stripe', 'PostgreSQL'],
      image: '/api/placeholder/400/250',
      liveDemo: 'https://ecommerce-demo.vercel.app',
      sourceCode: 'https://github.com/adhiseptian/ecommerce-platform',
      featured: true
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Aplikasi manajemen tugas dengan fitur drag & drop, real-time collaboration, dan notifikasi. Menggunakan React, Node.js, dan Socket.io.',
      technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Express.js'],
      image: '/api/placeholder/400/250',
      liveDemo: 'https://taskmanager-demo.vercel.app',
      sourceCode: 'https://github.com/adhiseptian/task-manager',
      featured: true
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'Dashboard cuaca interaktif dengan visualisasi data real-time, forecast 7 hari, dan peta interaktif. Mengintegrasikan multiple weather APIs.',
      technologies: ['Vue.js', 'Chart.js', 'OpenWeather API', 'Mapbox'],
      image: '/api/placeholder/400/250',
      liveDemo: 'https://weather-dashboard-demo.vercel.app',
      sourceCode: 'https://github.com/adhiseptian/weather-dashboard',
      featured: false
    },
    {
      id: 4,
      title: 'Blog CMS',
      description: 'Content Management System untuk blog dengan editor WYSIWYG, SEO optimization, dan analytics dashboard. Dibangun dengan Laravel dan React.',
      technologies: ['Laravel', 'React', 'MySQL', 'TinyMCE', 'Google Analytics'],
      image: '/api/placeholder/400/250',
      liveDemo: 'https://blog-cms-demo.vercel.app',
      sourceCode: 'https://github.com/adhiseptian/blog-cms',
      featured: false
    },
    {
      id: 5,
      title: 'Real Estate Platform',
      description: 'Platform properti dengan pencarian advanced, virtual tour, dan sistem booking. Menggunakan Next.js, Prisma, dan Google Maps API.',
      technologies: ['Next.js', 'Prisma', 'PostgreSQL', 'Google Maps API'],
      image: '/api/placeholder/400/250',
      liveDemo: 'https://realestate-demo.vercel.app',
      sourceCode: 'https://github.com/adhiseptian/real-estate-platform',
      featured: true
    },
    {
      id: 6,
      title: 'Fitness Tracker',
      description: 'Aplikasi tracking fitness dengan monitoring workout, nutrition tracking, dan progress analytics. Dibangun dengan React Native dan Firebase.',
      technologies: ['React Native', 'Firebase', 'Chart.js', 'AsyncStorage'],
      image: '/api/placeholder/400/250',
      liveDemo: null,
      sourceCode: 'https://github.com/adhiseptian/fitness-tracker',
      featured: false
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Proyek Saya
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Berikut adalah beberapa proyek yang telah saya kerjakan, menampilkan keahlian dalam berbagai teknologi dan domain.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Proyek Unggulan</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                  <div className="text-white text-2xl font-bold">
                    {project.title.split(' ').map(word => word[0]).join('')}
                  </div>
                </div>
                
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h4>
                  <p className="text-gray-600 mb-4 line-clamp-3">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, index) => (
                      <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-medium">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex gap-3">
                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-blue-600 text-white text-center py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
                      >
                        Live Demo
                      </a>
                    )}
                    <a
                      href={project.sourceCode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 border border-gray-300 text-gray-700 text-center py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm"
                    >
                      Source Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Other Projects */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Proyek Lainnya</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="h-32 bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center">
                  <div className="text-white text-lg font-bold">
                    {project.title.split(' ').map(word => word[0]).join('')}
                  </div>
                </div>
                
                <div className="p-4">
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{project.title}</h4>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-1 mb-3">
                    {project.technologies.slice(0, 2).map((tech, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 2 && (
                      <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                        +{project.technologies.length - 2}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-blue-600 text-white text-center py-1.5 px-3 rounded text-xs hover:bg-blue-700 transition-colors"
                      >
                        Demo
                      </a>
                    )}
                    <a
                      href={project.sourceCode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 border border-gray-300 text-gray-700 text-center py-1.5 px-3 rounded text-xs hover:bg-gray-50 transition-colors"
                    >
                      Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;