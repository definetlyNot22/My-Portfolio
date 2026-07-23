import { useState, useEffect } from "react"

function Navbar() {
  const links = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Journey", href: "#journey" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Qualities", href: "#qualities" },
    { label: "Practice", href: "#coding-profiles" },
    { label: "Contact", href: "#contact" },
  ]

  const [active, setActive] = useState("home")

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      {
        // a thin horizontal band near the vertical center of the screen —
        // whichever section crosses it becomes "active"
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0,
      }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="sticky top-0 z-50 pt-6 px-6">
      <div className="max-w-5xl mx-auto flex items-center justify-between bg-surface/70 backdrop-blur-md border border-line rounded-full px-3 py-2">
        <div className="flex items-center gap-0.5 font-mono text-sm overflow-x-auto">
          {links.map((link) => {
            const isActive = active === link.href.slice(1)
            return (
              <a
                key={link.label}
                href={link.href}
                className={
                  isActive
                    ? "shrink-0 px-3 py-2 rounded-full bg-gradient-to-r from-violet to-pink text-white font-medium transition-colors duration-300"
                    : "shrink-0 px-3 py-2 rounded-full text-gray-400 hover:text-white transition-colors duration-300"
                }
              >
                {link.label}
              </a>
            )
          })}
        </div>
        <a
          href="#contact"
          className="shrink-0 ml-3 font-mono text-xs px-5 py-2.5 rounded-full border border-line hover:border-violet hover:text-violet transition"
        >
          Let's Connect
        </a>
      </div>
    </nav>
  )
}

export default Navbar
