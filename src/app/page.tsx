import Link from "next/link";

export default function Home() {
  return (
    <main className="page-wrap">
      <section className="hero panel">
        <p className="eyebrow">Game Studio · Product Team · Creative Systems</p>
        <h1>
          We craft high-energy social products that feel alive.
        </h1>
        <p className="hero-copy">
          OHIN Studio is currently building mobile-first experiences and expanding into
          modern web solutions, interactive motion systems, and immersive digital products.
        </p>
        <div className="hero-actions">
          <a
            href="https://play.google.com/store/apps/details?id=com.ammoru.truthordare"
            target="_blank"
            rel="noreferrer"
            className="cta cta-primary"
          >
            Get DuoDare on Play Store
          </a>
          <Link href="/solutions" className="cta cta-ghost">
            Explore Solutions
          </Link>
        </div>
      </section>

      <section className="grid-showcase">
        <article className="tile panel">
          <h2>DuoDare</h2>
          <p>
            Real-time truth-or-dare gameplay for couples and friends, with room systems,
            moderation controls, ad-based unlock flows, and fast multiplayer turns.
          </p>
        </article>
        <article className="tile panel">
          <h2>Web Solutions</h2>
          <p>
            We are moving into premium web experiences: branded landing pages, legal and
            compliance infrastructure, and animation-rich interactive UIs.
          </p>
        </article>
        <article className="tile panel">
          <h2>Trust & Compliance</h2>
          <p>
            Privacy-first legal docs, platform-safe content policies, and ad ecosystem
            readiness including app-ads verification and transparent user messaging.
          </p>
        </article>
      </section>

      <section className="legal-quick panel">
        <h2>Policies and Support</h2>
        <div className="legal-links">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms & Conditions</Link>
          <Link href="/community-guidelines">Community Guidelines</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </section>
    </main>
  );
}
