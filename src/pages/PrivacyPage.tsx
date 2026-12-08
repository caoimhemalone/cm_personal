function PrivacyPage() {
  return (
    <article className="project-article mx-auto max-w-3xl" aria-labelledby="privacy-heading">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-coral-orange">
        Privacy
      </p>
      <h1 id="privacy-heading" className="mt-3 text-3xl font-bold sm:text-4xl">
        Privacy policy
      </h1>
      <p className="mt-3 text-sm text-stone-400">Last updated: 8 December 2026</p>

      <div className="mt-8 space-y-8 text-base leading-7 text-stone-300">
        <section>
          <h2>Who is responsible for your data?</h2>
          <p>
            This website, keyvah.dev, is operated by Caoimhe Kearney, based in
            Ireland. For privacy questions or requests, contact me through{' '}
            <a
              className="underline underline-offset-4"
              href="https://www.linkedin.com/in/caoimhemalone/"
              rel="noreferrer"
              target="_blank"
            >
              LinkedIn
            </a>
            .
          </p>
        </section>

        <section>
          <h2>Information this website processes</h2>
          <p>
            When you visit, the hosting provider and the provider serving the
            portfolio content may process technical information needed to deliver
            and protect the site, such as your IP address, requested page, time of
            request, browser and device details, and referral address. The exact
            logs and retention periods depend on the hosting and content
            management providers used for the live site.
          </p>
          <p>
            The site currently has no contact form or account registration. It
            retrieves published project and experience content from a WordPress
            content management system. If you follow a social link, the relevant
            service receives your request and handles your information under its
            own privacy policy.
          </p>
        </section>

        <section>
          <h2>Cookies, local storage and analytics</h2>
          <p>
            The site stores your analytics choice in your browser’s local storage
            for up to six months so it can remember whether you accepted or
            rejected optional analytics. This preference storage is used only to
            remember your choice.
          </p>
          <p>
            The site loads Google Tag Manager only after consent and sends it
            page-view events. When a GA4 tag is configured in that container,
            Google Analytics 4 can process page URLs, referrers, browser and
            device details, engagement information, and a pseudonymous
            identifier in first-party cookies. For visitors in the EEA, Google
            says it uses IP addresses to derive approximate location and discards
            them before logging data. Analytics storage is blocked until you opt
            in. You may withdraw or change your choice using Cookie settings at
            the bottom of the site.
          </p>
          <p>
            The site also loads the Poppins typeface from Google Fonts. When your
            browser requests that font, Google may receive technical connection
            information such as your IP address and browser details. The site
            does not currently embed third-party videos.
          </p>
        </section>

        <section>
          <h2>Why information is processed</h2>
          <p>
            Technical information is used by service providers to deliver the
            website, maintain security, and troubleshoot service issues. The
            intended legal basis is legitimate interests in operating and
            securing the website. The legal basis for Analytics processing is
            your consent. You can use the site without accepting analytics.
          </p>
        </section>

        <section>
          <h2>Sharing and international transfers</h2>
          <p>
            Information may be processed by the website host, the WordPress
            content management host, and Google when your browser requests Google
            Fonts. Their infrastructure may be located outside Ireland or the
            European Economic Area. These providers handle data under their own
            terms and privacy information. If a GA4 tag is configured, Google may
            process Analytics data under its applicable data processing terms
            and transfer safeguards.
          </p>
        </section>

        <section>
          <h2>Your rights</h2>
          <p>
            Depending on the circumstances, you may have rights to access,
            correct, erase, restrict or object to the processing of your personal
            data, and to lodge a complaint with the Irish Data Protection
            Commission. To exercise a right, contact me using the LinkedIn link
            above. You can change your analytics choice at any time through Cookie
            settings.
          </p>
        </section>

        <section>
          <h2>Changes to this policy</h2>
          <p>
            This policy may be updated when the site’s hosting, features or
            analytics configuration changes. The date at the top shows when it
            was last revised.
          </p>
        </section>
      </div>
    </article>
  )
}

export default PrivacyPage
