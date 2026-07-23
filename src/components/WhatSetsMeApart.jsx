import { FiZap, FiCalendar, FiLayers, FiCheckCircle, FiUsers, FiCpu } from "react-icons/fi"

function WhatSetsMeApart() {
  const qualities = [
    {
      icon: FiZap,
      title: "Fast Learner",
      desc: "Picks up new tools and technologies quickly and puts them to use right away.",
    },
    {
      icon: FiCalendar,
      title: "Consistent Practice",
      desc: "Daily DSA and coding practice, building steady progress over time.",
    },
    {
      icon: FiLayers,
      title: "Strong Fundamentals",
      desc: "Solid grounding in DSA and SQL, not just framework-level knowledge.",
    },
    {
      icon: FiCheckCircle,
      title: "Detail-Oriented",
      desc: "Careful, clean code with attention to the small things that matter.",
    },
    {
      icon: FiUsers,
      title: "Team Player",
      desc: "Believes in collaboration, and comfortable leading or supporting a team.",
    },
    {
      icon: FiCpu,
      title: "Effective AI Use",
      desc: "Uses AI tools deliberately and in the right direction — as leverage, not a crutch.",
    },
  ]

  return (
    <section id="qualities" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="font-mono text-xs text-blue mb-2">05 · what sets me apart</div>
        <h2 className="font-display text-3xl font-bold mb-10">Beyond the Stack</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {qualities.map((q, i) => (
            <div
              key={q.title}
              style={{ animationDelay: `${i * 100}ms` }}
              className="animate-fade-up opacity-0 relative bg-surface border border-line rounded-2xl p-6 overflow-hidden group hover:border-violet/60 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-gradient-to-br from-violet/20 to-pink/15 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet/20 to-pink/20 border border-violet/30 flex items-center justify-center mb-4">
                  <q.icon className="text-lg text-violet" />
                </div>
                <h3 className="font-display text-base font-bold mb-2">{q.title}</h3>
                <p className="text-gray-400 text-sm">{q.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhatSetsMeApart
