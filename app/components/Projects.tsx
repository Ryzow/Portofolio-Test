import Link from 'next/link'

export default function Projects() {
  const projects = [
    {
      title: "Project 1",
      description: "Modern web application built with Next.js and Tailwind CSS",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
      status: "Coming Soon"
    },
    {
      title: "Project 2",
      description: "Responsive dashboard with real-time data visualization",
      technologies: ["React", "Chart.js", "API Integration"],
      status: "In Development"
    },
    {
      title: "Project 3",
      description: "E-commerce platform with modern UI/UX design",
      technologies: ["Next.js", "Stripe", "Headless CMS"],
      status: "Planned"
    }
  ]

  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Featured <span className="text-cyan-400">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Here are some of my recent projects. Each project demonstrates different 
            aspects of modern frontend development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 group"
            >
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-sm font-medium">
                  {project.status}
                </span>
              </div>
              
              <h3 className="text-xl font-semibold mb-3 group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>
              
              <p className="text-slate-400 mb-4 leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-slate-700/50 rounded text-slate-300 text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="text-slate-500 text-sm italic">
                Project details coming soon...
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/projects"
            className="inline-flex items-center px-6 py-3 border border-slate-600 rounded-lg font-semibold hover:bg-slate-800 transition-colors group"
          >
            View All Projects
            <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}