import { SiLeetcode, SiHackerrank, SiGeeksforgeeks } from "react-icons/si"
import { FiCode } from "react-icons/fi"

function CodingProfiles() {
  const platforms = [
    {
      name: "LeetCode",
      icon: SiLeetcode,
      url: "https://leetcode.com/u/Nilanshutiwary/",
    },
    {
      name: "HackerRank",
      icon: SiHackerrank,
      url: "https://www.hackerrank.com/profile/nilanshums7",
    },
    {
      name: "GeeksforGeeks",
      icon: SiGeeksforgeeks,
      url: "https://www.geeksforgeeks.org/profile/nilans3fgm",
    },
    {
      name: "Naukri Code360",
      icon: FiCode,
      url: "https://www.naukri.com/code360/profile/013ee25e-089a-4d5b-88fd-5484abb4b37d",
    },
  ]

  return (
    <section id="coding-profiles" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="font-mono text-xs text-blue mb-2">06 · problem solving</div>
        <h2 className="font-display text-3xl font-bold mb-10">Where I Practice</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {platforms.map((p, i) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ animationDelay: `${i * 100}ms` }}
              className="animate-fade-up opacity-0 relative bg-surface border border-line rounded-2xl p-6 overflow-hidden group hover:border-violet/60 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-gradient-to-br from-violet/20 to-pink/15 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-ink/60 border border-line flex items-center justify-center">
                  <p.icon className="text-2xl text-blue" />
                </div>
                <span className="font-display text-sm font-bold">{p.name}</span>
                <span className="font-mono text-xs text-violet opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  View Profile ↗
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CodingProfiles
