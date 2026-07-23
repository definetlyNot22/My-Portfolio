function CareerJourney() {
  const milestones = [
    {
      year: "2021",
      title: "Class 10",
      desc: "Completed from DAV Public School(CBSE).",
      badge: "80%",
    },
    {
      year: "2023",
      title: "Class 12",
      desc: "Completed from DAV Public School(CBSE).",
      badge: "70%",
    },
    {
      year: "2023",
      title: "College Begins",
      desc: "Started B.Tech in Computer Science & Engineering at KCC Institute of Technology.",
    },
    {
      year: "2024",
      title: "DSA with C++",
      desc: "Started Data Structures & Algorithms in C++, and went deeper into Python.",
    },
    {
      year: "2025",
      title: "First Projects",
      desc: "Built projects with HTML & CSS, then moved on to JavaScript, React, and Tailwind CSS.",
    },
    {
      year: "2026",
      title: "Backend & Tools",
      desc: "Learned MySQL, FastAPI, Git, and GitHub.",
    },
    {
      year: "Now",
      title: "4th Year — Open to Internships",
      desc: "Final-year student, building projects and preparing for software engineering internships.",
      current: true,
    },
  ]

  return (
    <section id="journey" className="py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="font-mono text-xs text-blue mb-2">02 · journey</div>
        <h2 className="font-display text-3xl font-bold mb-12">Career Roadmap</h2>

        <div className="border-l-2 border-line ml-1.5">
          {milestones.map((m, i) => (
            <div
              key={i}
              style={{ animationDelay: `${i * 100}ms` }}
              className="group animate-fade-up opacity-0 relative pl-8 pb-10 last:pb-0"
            >
              <div
                className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 transition-colors duration-300 ${
                  m.current
                    ? "bg-pink border-pink"
                    : "bg-ink border-line group-hover:border-violet"
                }`}
              >
                {m.current && (
                  <span className="absolute inset-0 rounded-full bg-pink/70 animate-ping"></span>
                )}
              </div>

              <div className="flex items-baseline gap-3 flex-wrap mb-1.5">
                <span className="font-mono text-xs text-gray-500">{m.year}</span>
                <span className="font-display text-lg font-bold group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-violet group-hover:to-pink transition-all duration-300">
                  {m.title}
                </span>
                {m.current && (
                  <span className="font-mono text-[10px] text-pink border border-pink/50 rounded-full px-2 py-0.5">
                    now
                  </span>
                )}
              </div>

              <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-out">
                <div className="overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <p className="text-gray-400 text-sm max-w-lg mt-2">{m.desc}</p>
                  {m.badge && (
                    <span className="inline-block mt-2 font-mono text-xs text-blue border border-line rounded-full px-3 py-0.5">
                      {m.badge}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CareerJourney