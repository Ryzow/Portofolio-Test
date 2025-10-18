import Image from 'next/image'
import Link from 'next/link'

export default function Hero() {
  return (
    <section id="home" className="section-padding pt-32">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Hi, Im{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Sastra
              </span>
            </h1>
            <h2 className="text-xl sm:text-2xl text-slate-300 mb-8">
              Frontend Developer specializing in{' '}
              <span className="text-cyan-400 font-semibold">Next.js</span> and{' '}
              <span className="text-cyan-400 font-semibold">Modern Web</span>
            </h2>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
              I create fast, responsive, and user-friendly web applications 
              using cutting-edge technologies. Focused on delivering exceptional 
              digital experiences.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="#projects"
                className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/25"
              >
                View My Work
              </Link>
              <Link
                href="#contact"
                className="px-8 py-3 border border-slate-600 rounded-lg font-semibold hover:bg-slate-800 transition-colors"
              >
                Get In Touch
              </Link>
            </div>
          </div>

          {/* Profile Image */}
          <div className="relative group justify-center lg:justify-end flex">
            <div className="relative">
              <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-cyan-500/30 shadow-2xl shadow-cyan-500/20 group-hover:border-cyan-400 transition-colors duration-300">
                <div className="w-full h-full bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center">
                  <span className="text-slate-400">Profile Image</span>
                </div>
              </div>
              {/* Animated background effect */}
              <div className="absolute inset-0 rounded-full bg-cyan-500/10 blur-xl group-hover:blur-2xl transition-all duration-300 -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}