function About() {
  const stats = [
    { k: "DEGREE", v: "B.Tech CSE, Class of 2027" },
    { k: "FOCUS", v: "Full-Stack · DSA · SQL" },
    { k: "STACK", v: "React · FastAPI · MySQL" },
  ]

  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="font-mono text-xs text-blue mb-2">01 · about</div>
        <h2 className="font-display text-3xl font-bold mb-10">Background</h2>

        <div className="grid md:grid-cols-[1.3fr_1fr] gap-10 items-start">
          <div className="animate-fade-up opacity-0 space-y-4 text-gray-400 leading-relaxed">
            <p>
              I'm a Computer Science undergrad at KCC Institute of Technology,
              Greater Noida, graduating in 2027. My focus is full-stack
              development — pairing React front ends with FastAPI and MySQL
              back ends — alongside consistent DSA and SQL practice.
            </p>
            <p>
              I track my learning publicly in a repo called{" "}
              <span className="text-blue">My-Coding-Journey</span>, and I'm
              currently building out my portfolio ahead of internship
              applications.
            </p>
          </div>

          <div className="space-y-3">
            {stats.map(({ k, v }, i) => (
              <div
                key={k}
                style={{ animationDelay: `${i * 120}ms` }}
                className="animate-fade-up opacity-0 relative bg-surface border border-line rounded-xl p-5 overflow-hidden"
              >
                <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-gradient-to-br from-violet/15 to-pink/15 blur-2xl"></div>
                <div className="relative font-mono text-xs text-violet mb-1">{k}</div>
                <div className="relative text-sm">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About