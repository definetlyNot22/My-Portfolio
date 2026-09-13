function Projects() {
  const projects = [
    {
        id: "005",
        title: "TriHealth AI",
        desc: "Full-stack AI healthcare platform featuring intelligent recommendation logic, serverless FastAPI backend, and persistent PostgreSQL appointment scheduling with instant QR confirmation.",
        tags: ["FastAPI", "PostgreSQL", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    },
    {
      id: "004",
      title: "Personal Portfolio Website",
      desc: "This site — a React + Vite + Tailwind portfolio with a terminal-style hero and a commit-log timeline for projects.",
      tags: ["React", "Vite", "Tailwind CSS"],
    },
    {
      id: "003",
      title: "COVID-19 Bed Slot Booking System",
      desc: "Hospital bed booking platform with auth, bookings, and hospital listing routes. FastAPI backend with a MySQL hospitals database; React + Vite frontend with dashboard and booking flows.",
      tags: ["React", "FastAPI", "MySQL"],
    },
    {
      id: "002",
      title: "Spotify Clone",
      desc: "Frontend clone of Spotify's interface, focused on layout, player UI, and interaction details.",
      tags: ["HTML", "CSS", "JavaScript"],
    },
    {
      id: "001",
      title: "Netflix Clone",
      desc: "Early landing-page project focused on layout and CSS fundamentals — a pixel-close recreation of Netflix's marketing page.",
      tags: ["HTML", "CSS"],
    },
  ]

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="font-mono text-xs text-blue mb-2">02 · projects</div>
        <h2 className="font-display text-3xl font-bold mb-10">Recent commits</h2>

        <div className="border-l-2 border-line ml-1.5">
          {projects.map((p) => (
            <div key={p.id} className="group relative pl-8 pb-10 last:pb-0">
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-ink border-2 border-line group-hover:border-violet transition-colors duration-300"></div>

              <div className="flex items-baseline gap-3 flex-wrap mb-1.5">
                <span className="font-mono text-xs text-gray-500">#{p.id}</span>
                <span className="font-display text-lg font-bold group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-violet group-hover:to-pink transition-all duration-300">
                  {p.title}
                </span>
              </div>

              <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-out">
                <div className="overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <p className="text-gray-400 text-sm max-w-xl mb-3 mt-2">{p.desc}</p>
                  <div className="flex gap-2 flex-wrap mb-3">
                    {p.tags.map((t) => (
                      <span key={t} className="font-mono text-xs text-blue border border-line rounded-full px-3 py-1">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4 font-mono text-xs pb-1">
                    <a href="#" className="text-violet hover:underline">Repo ↗</a>
                    <a href="#" className="text-violet hover:underline">Live demo ↗</a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
