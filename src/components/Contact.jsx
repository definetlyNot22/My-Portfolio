function Contact() {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="relative bg-surface border border-line rounded-2xl p-10 md:p-14 text-center overflow-hidden">
          <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-gradient-to-br from-violet/25 to-pink/20 blur-3xl"></div>

          <div className="relative">
            <div className="font-mono text-xs text-blue mb-2">07 · contact</div>
            <h2 className="font-display text-3xl font-bold mb-3">Let's build something</h2>
            <p className="text-gray-400 mb-8">
              Open to software engineering internships — reach out any time.
            </p>

            <div className="flex gap-4 justify-center flex-wrap">
              <a
                href="mailto:nilanshums7@gmail.com"
                className="font-mono text-sm px-6 py-3 rounded-full bg-gradient-to-r from-violet to-pink text-white font-medium hover:opacity-90 transition"
              >
                Email me
              </a>
              <a
                href="https://github.com/definetlyNot22"
                className="font-mono text-sm px-6 py-3 rounded-full border border-line hover:border-violet hover:text-violet transition"
              >
                GitHub ↗
              </a>
              <a
                href="https://linkedin.com/in/nilanshu-tiwary"
                className="font-mono text-sm px-6 py-3 rounded-full border border-line hover:border-violet hover:text-violet transition"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
