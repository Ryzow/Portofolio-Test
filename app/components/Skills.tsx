export default function Skills() {
  const skills = [
    {
      category: "Frontend Development",
      technologies: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"]
    },
    {
      category: "Tools & Technologies",
      technologies: ["Git", "GitHub", "VS Code", "Figma", "Vercel", "Netlify"]
    },
    {
      category: "API Integration",
      technologies: ["REST APIs", "GraphQL", "Axios", "SWR", "React Query"]
    }
  ]

  return (
    <section id="skills" className="section-padding bg-slate-800/50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Skills & <span className="text-cyan-400">Technologies</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            I specialize in modern frontend technologies with a focus on performance, 
            accessibility, and user experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skillGroup, index) => (
            <div
              key={skillGroup.category}
              className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-cyan-500/30 transition-colors duration-300"
            >
              <h3 className="text-xl font-semibold mb-4 text-cyan-400">
                {skillGroup.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {skillGroup.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-2 bg-slate-700/50 rounded-lg text-slate-300 text-sm font-medium hover:bg-cyan-500/20 hover:text-cyan-300 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}