function Hero() {
  return (
    <header id="home" className="pt-20 pb-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT: text content */}
        <div>
          <div className="inline-block mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-violet/20 to-pink/20 border border-violet/40 font-mono text-xs text-violet">
            Welcome to my Portfolio
          </div>

          <h1 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-4">
            Hi! I'm{" "}
            <span className="bg-gradient-to-r from-violet to-pink bg-clip-text text-transparent">
              Nilanshu Tiwary
            </span>
            , a Full-Stack Developer
          </h1>

          <p className="text-gray-400 max-w-md mb-8">
            Final-year Computer Science student building full-stack applications
            with React and FastAPI, backed by daily DSA and SQL practice.
            Currently preparing for software engineering internships.
          </p>

          <div className="flex gap-4 flex-wrap">
            <a
              href="#projects"
              className="font-mono text-sm px-6 py-3 rounded-full bg-gradient-to-r from-violet to-pink text-white font-medium hover:opacity-90 transition inline-flex items-center gap-2"
            >
              View Projects <span>→</span>
            </a>
            <a
              href="/resume.pdf"
              download
              className="font-mono text-sm px-6 py-3 rounded-full border border-line hover:border-violet hover:text-violet transition inline-flex items-center gap-2"
            >
              Download CV <span>↓</span>
            </a>
            <a
              href="https://github.com/definetlyNot22"
              className="font-mono text-sm px-6 py-3 rounded-full border border-line hover:border-violet hover:text-violet transition"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        {/* RIGHT: profile photo */}
        <div className="relative h-80 md:h-96 flex items-center justify-center">
          {/* glow behind the photo */}
          <div className="absolute w-64 h-64 rounded-full bg-gradient-to-br from-violet/40 to-blue/30 blur-3xl"></div>

          {/* photo with gradient ring border */}
          <div className="relative w-72 h-72 rounded-full p-1.5 bg-gradient-to-br from-violet to-pink">
            <div className="w-full h-full rounded-full overflow-hidden bg-ink">
              <img
                src="/profile.png"
                alt="Nilanshu Tiwary"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* small floating dot accent */}
          <div className="absolute top-6 right-8 w-3 h-3 rounded-full bg-pink shadow-[0_0_20px_4px_rgba(236,72,153,0.5)]"></div>
        </div>

      </div>
    </header>
  )
}

export default Hero
