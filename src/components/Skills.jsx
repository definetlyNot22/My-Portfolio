import {
  SiCplusplus,
  SiPython,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiFastapi,
  SiMysql,
  SiGit,
  SiGithub,
} from "react-icons/si"
import { FaJava } from "react-icons/fa"

function Skills() {
  const groups = [
    {
      label: "Languages",
      items: [
        { name: "C++", icon: SiCplusplus },
        { name: "Python", icon: SiPython },
        { name: "Java", icon: FaJava },
      ],
    },
    {
      label: "Frontend",
      items: [
        { name: "HTML5", icon: SiHtml5 },
        { name: "CSS3", icon: SiCss },
        { name: "JavaScript", icon: SiJavascript },
        { name: "React", icon: SiReact },
        { name: "Tailwind CSS", icon: SiTailwindcss },
      ],
    },
    {
      label: "Backend",
      items: [
        { name: "Node.js", icon: SiNodedotjs },
        { name: "FastAPI", icon: SiFastapi },
        { name: "MySQL", icon: SiMysql },
      ],
    },
    {
      label: "Tools",
      items: [
        { name: "Git", icon: SiGit },
        { name: "GitHub", icon: SiGithub },
      ],
    },
  ]

  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="font-mono text-xs text-blue mb-2">03 · skills</div>
        <h2 className="font-display text-3xl font-bold mb-10">Toolbox</h2>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {groups.map((g, gi) => (
            <div
              key={g.label}
              style={{ animationDelay: `${gi * 120}ms` }}
              className="animate-fade-up opacity-0 relative bg-surface border border-line rounded-2xl p-6 overflow-hidden"
            >
              <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-gradient-to-br from-violet/15 to-blue/15 blur-2xl"></div>

              <h3 className="relative font-display text-center text-base font-bold mb-6 bg-gradient-to-r from-violet to-pink bg-clip-text text-transparent">
                {g.label}
              </h3>

              <div className="relative grid grid-cols-2 gap-3">
                {g.items.map(({ name, icon: Icon }) => (
                  <div
                    key={name}
                    className="flex flex-col items-center justify-center gap-2 bg-ink/60 border border-line rounded-xl py-4 px-2 hover:border-violet/60 hover:-translate-y-1 transition-all duration-300"
                  >
                    <Icon className="text-2xl text-blue" />
                    <span className="text-xs text-center text-gray-300">{name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
