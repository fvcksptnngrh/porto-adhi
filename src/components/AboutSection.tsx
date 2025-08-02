'use client';

const AboutSection = () => {
  const skills = {
    languages: ['JavaScript', 'TypeScript', 'Python', 'Java', 'PHP', 'Go'],
    frameworks: ['React', 'Next.js', 'Node.js', 'Express.js', 'Spring Boot', 'Laravel', 'Vue.js'],
    databases: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'SQLite'],
    tools: ['Git', 'Docker', 'AWS', 'Vercel', 'Netlify', 'VS Code', 'Postman', 'Figma']
  };

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Tentang Saya
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* About Text */}
          <div className="space-y-6">
            <p className="text-lg text-gray-600 leading-relaxed">
              Halo! Saya Adhi Septian, seorang Software Engineer yang passionate dalam membangun 
              solusi digital inovatif. Saya memiliki pengalaman dalam pengembangan aplikasi web 
              full-stack dengan fokus pada performa, skalabilitas, dan user experience yang optimal.
            </p>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              Saya senang mengeksplorasi teknologi terbaru dan selalu berusaha untuk terus belajar 
              dan berkembang. Saat ini saya fokus pada pengembangan aplikasi web modern menggunakan 
              React, Next.js, dan teknologi cloud computing.
            </p>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              Ketika tidak sedang coding, saya menikmati waktu untuk membaca tentang teknologi terbaru, 
              berkontribusi pada proyek open source, dan berbagi pengetahuan dengan komunitas developer.
            </p>
          </div>
          
          {/* Profile Image Placeholder */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-80 h-80 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl shadow-2xl flex items-center justify-center">
              <div className="text-white text-6xl font-bold">
                AS
              </div>
            </div>
          </div>
        </div>
        
        {/* Skills Section */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Keahlian & Teknologi
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Languages */}
            <div className="bg-gray-50 p-6 rounded-xl">
              <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
                Languages
              </h4>
              <div className="space-y-2">
                {skills.languages.map((skill, index) => (
                  <span key={index} className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mr-2 mb-2">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Frameworks */}
            <div className="bg-gray-50 p-6 rounded-xl">
              <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <svg className="w-6 h-6 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                Frameworks
              </h4>
              <div className="space-y-2">
                {skills.frameworks.map((skill, index) => (
                  <span key={index} className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium mr-2 mb-2">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Databases */}
            <div className="bg-gray-50 p-6 rounded-xl">
              <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <svg className="w-6 h-6 text-purple-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                </svg>
                Databases
              </h4>
              <div className="space-y-2">
                {skills.databases.map((skill, index) => (
                  <span key={index} className="inline-block bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium mr-2 mb-2">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Tools */}
            <div className="bg-gray-50 p-6 rounded-xl">
              <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <svg className="w-6 h-6 text-orange-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Tools & Platforms
              </h4>
              <div className="space-y-2">
                {skills.tools.map((skill, index) => (
                  <span key={index} className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium mr-2 mb-2">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;