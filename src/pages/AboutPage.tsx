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

      <img
        src="/headshot.JPG"
        alt="Caoimhe Kearney"
        className="mx-auto mt-8 aspect-[16/9] w-4/5 rounded-2xl object-cover object-center sm:aspect-[2/1] sm:w-full"
      />

      <div className="mt-8 space-y-6 text-base leading-7 text-stone-300">
        <p>I'm Caoimhe (key-vah), a full-stack software developer based in Dublin, Ireland, with over eight years of professional experience building web applications and digital products.</p>

        <p>Throughout my career, I've worked across a range of projects, from multi-brand websites and content platforms to sports betting applications and API-driven products. My experience spans PHP, Laravel, React, JavaScript and WordPress, with a particular interest in frontend development and creating intuitive, responsive user experiences.</p>

        <p>I've also taken on lead developer responsibilities, working with distributed teams, making technical decisions and guiding projects from initial concepts through to production. Alongside my full-time roles, I've worked independently as a freelance developer, delivering websites end to end for clients across different industries.</p>

        <p>I enjoy solving practical problems, exploring new technologies and building software that's useful, accessible and straightforward to maintain.</p>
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
