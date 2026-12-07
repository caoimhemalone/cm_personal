function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl" aria-labelledby="about-heading">
      <header>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-coral-orange">
          A little about me
        </p>
        <h1 id="about-heading" className="mt-3 text-3xl font-bold sm:text-4xl">
          Software engineer based in Dublin
        </h1>
      </header>

      <div className="mt-8 space-y-6 text-base leading-7 text-stone-300">
        <p>
          I’m Caoimhe, a full-stack software engineer interested in building
          helpful products and thoughtful web experiences. I’m based in Dublin,
          Ireland.
        </p>
        <p>
          I enjoy working across the stack, from shaping a clear, responsive
          interface to building the systems and integrations that support it.
          My projects include React websites and WordPress-powered experiences.
        </p>
        <p>
          I care about making software useful, accessible, and straightforward
          to maintain. Take a look at my projects to see some of the work I’ve
          delivered.
        </p>
      </div>

      <a
        href="https://www.linkedin.com/in/caoimhemalone/"
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-stone-900 hover:bg-stone-200"
      >
        Connect on LinkedIn
      </a>
    </article>
  )
}

export default AboutPage
